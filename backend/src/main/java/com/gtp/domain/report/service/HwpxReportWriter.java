package com.gtp.domain.report.service;

import com.gtp.domain.report.dto.ReportRequest;
import com.gtp.domain.report.dto.ReportRequest.Block;
import com.gtp.global.exception.CustomException;
import com.gtp.global.exception.ErrorCode;
import kr.dogfoot.hwpxlib.object.HWPXFile;
import kr.dogfoot.hwpxlib.object.content.header_xml.RefList;
import kr.dogfoot.hwpxlib.object.content.context_hpf.ManifestItem;
import kr.dogfoot.hwpxlib.object.content.header_xml.enumtype.HorizontalAlign2;
import kr.dogfoot.hwpxlib.object.content.header_xml.enumtype.ImageEffect;
import kr.dogfoot.hwpxlib.object.content.header_xml.enumtype.LineType2;
import kr.dogfoot.hwpxlib.object.content.header_xml.enumtype.LineWidth;
import kr.dogfoot.hwpxlib.object.content.header_xml.references.BorderFill;
import kr.dogfoot.hwpxlib.object.content.header_xml.references.CharPr;
import kr.dogfoot.hwpxlib.object.content.header_xml.references.ParaPr;
import kr.dogfoot.hwpxlib.object.content.header_xml.references.borderfill.Border;
import kr.dogfoot.hwpxlib.object.content.section_xml.ParaListCore;
import kr.dogfoot.hwpxlib.object.content.section_xml.SectionXMLFile;
import kr.dogfoot.hwpxlib.object.content.section_xml.enumtype.*;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.Para;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.Run;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.object.Picture;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.object.Table;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.object.table.Tc;
import kr.dogfoot.hwpxlib.object.content.section_xml.paragraph.object.table.Tr;
import kr.dogfoot.hwpxlib.tool.blankfilemaker.BlankFileMaker;
import kr.dogfoot.hwpxlib.writer.HWPXWriter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.Iterator;
import java.util.List;
import java.util.regex.Pattern;

/**
 * 보고서 내용(ReportRequest)을 한글 HWPX 파일로 만든다(hwpxlib — 빈 문서에 글자·문단·테두리 모양을 더하고 문단·표를 붙인다).
 * 서식은 하나로 고정: 제목(20pt 굵게 가운데) · 부제(9pt 회색 오른쪽) · 소제목(13pt 굵게 남색) · 본문(10pt) ·
 * 표(실선 테두리, 머리줄·합계 줄은 연파랑 바탕 굵게, 숫자는 오른쪽) · 안내(9pt 회색). 용지 A4 세로, 기본 여백.
 * 요청마다 새 Builder를 만들어 상태를 공유하지 않는다(동시 요청 안전).
 */
@Slf4j
@Component
public class HwpxReportWriter {

    static final int MAX_BLOCKS = 300;
    static final int MAX_ITEMS = 300;
    static final int MAX_COLUMNS = 12;
    static final int MAX_ROWS = 2000;
    static final int MAX_CELLS = 20000;
    static final int MAX_TEXT = 5000;
    static final int MAX_TITLE = 200;
    static final int MAX_IMAGES = 30;
    /** 그림 한 장(디코딩 뒤) / 모든 그림 합계 바이트 */
    static final int MAX_IMAGE_BYTES = 3 * 1024 * 1024;
    static final int MAX_IMAGE_TOTAL_BYTES = 20 * 1024 * 1024;
    /** 그림 한 변 최대 픽셀(압축 폭탄 방지 — 픽셀을 풀지 않고 머리말에서 크기만 읽어 검사) */
    static final int MAX_IMAGE_SIDE = 6000;

    public byte[] write(ReportRequest req) {
        validate(req);
        try {
            return new Builder().build(req);
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            log.error("[보고서] HWPX 만들기 실패: {}", req.title(), e);
            throw new CustomException(ErrorCode.REPORT_BUILD_FAILED);
        }
    }

    /* ───────── 입력 검사 ───────── */

    private static void validate(ReportRequest req) {
        if (req == null || req.title() == null || req.title().isBlank()) throw invalid("제목이 비어 있습니다.");
        if (req.title().length() > MAX_TITLE) throw invalid("제목은 " + MAX_TITLE + "자까지 쓸 수 있습니다.");
        checkText(req.subtitle());
        List<Block> blocks = req.blocks() == null ? List.of() : req.blocks();
        if (blocks.size() > MAX_BLOCKS) throw invalid("본문 조각은 " + MAX_BLOCKS + "개까지 넣을 수 있습니다.");
        int cells = 0;
        int images = 0;
        long imageBytes = 0;
        for (Block b : blocks) {
            if (b == null || b.type() == null) throw invalid("본문 조각의 종류(type)가 없습니다.");
            switch (b.type()) {
                case "heading", "paragraph", "note" -> {
                    if (b.text() == null) throw invalid(b.type() + "에 text가 없습니다.");
                    checkText(b.text());
                }
                case "bullets" -> {
                    if (b.items() == null || b.items().isEmpty()) throw invalid("bullets에 items가 없습니다.");
                    if (b.items().size() > MAX_ITEMS) throw invalid("글머리표는 " + MAX_ITEMS + "개까지 넣을 수 있습니다.");
                    b.items().forEach(HwpxReportWriter::checkText);
                }
                case "table" -> {
                    int cols = b.columns() == null ? 0 : b.columns().size();
                    if (cols == 0 || cols > MAX_COLUMNS) throw invalid("표의 칸 수는 1~" + MAX_COLUMNS + "개여야 합니다.");
                    List<List<String>> rows = b.rows() == null ? List.of() : b.rows();
                    if (rows.size() > MAX_ROWS) throw invalid("표의 줄은 " + MAX_ROWS + "줄까지 넣을 수 있습니다.");
                    b.columns().forEach(HwpxReportWriter::checkText);
                    for (List<String> r : rows) {
                        if (r == null || r.size() != cols) throw invalid("표의 모든 줄은 머리줄과 칸 수(" + cols + ")가 같아야 합니다.");
                        r.forEach(HwpxReportWriter::checkText);
                    }
                    if (b.footer() != null && b.footer().size() != cols) throw invalid("합계 줄의 칸 수가 머리줄과 다릅니다.");
                    if (b.align() != null && b.align().size() != cols) throw invalid("align의 개수가 칸 수와 다릅니다.");
                    if (b.widths() != null) {
                        if (b.widths().size() != cols) throw invalid("widths의 개수가 칸 수와 다릅니다.");
                        for (Integer w : b.widths()) if (w == null || w <= 0 || w > 100) throw invalid("widths는 1~100 사이 숫자여야 합니다.");
                    }
                    cells += cols * (rows.size() + 2);
                    if (cells > MAX_CELLS) throw invalid("표 칸이 너무 많습니다(전체 " + MAX_CELLS + "칸까지).");
                }
                case "image" -> {
                    if (++images > MAX_IMAGES) throw invalid("그림은 " + MAX_IMAGES + "장까지 넣을 수 있습니다.");
                    if (b.image() == null || b.image().isBlank()) throw invalid("image 조각에 그림 내용이 없습니다.");
                    // base64 4글자 = 3바이트 — 풀기 전에 길이로 먼저 거른다
                    long approx = (long) base64Body(b.image()).length() * 3 / 4;
                    if (approx > MAX_IMAGE_BYTES) throw invalid("그림 한 장은 " + (MAX_IMAGE_BYTES >> 20) + "MB까지 넣을 수 있습니다.");
                    imageBytes += approx;
                    if (imageBytes > MAX_IMAGE_TOTAL_BYTES) throw invalid("그림 전체 크기가 너무 큽니다(" + (MAX_IMAGE_TOTAL_BYTES >> 20) + "MB까지).");
                    if (b.width() != null && (b.width() < 10 || b.width() > 100)) throw invalid("그림 width는 10~100(%)이어야 합니다.");
                    checkText(b.text());
                }
                default -> throw invalid("알 수 없는 본문 조각 종류입니다: " + b.type());
            }
        }
    }

    private static void checkText(String s) {
        if (s != null && s.length() > MAX_TEXT) throw invalid("글 한 칸은 " + MAX_TEXT + "자까지 쓸 수 있습니다.");
    }

    private static CustomException invalid(String message) {
        return new CustomException(ErrorCode.REPORT_INVALID, message);
    }

    /** "data:image/png;base64,AAAA" → "AAAA" */
    static String base64Body(String s) {
        int comma = s.startsWith("data:") ? s.indexOf(',') : -1;
        return comma >= 0 ? s.substring(comma + 1) : s;
    }

    /** 그림 하나: 바이트·형식(png|jpg)·픽셀 크기 */
    record DecodedImage(byte[] bytes, String ext, int width, int height) {
    }

    /** base64를 풀고, PNG·JPEG인지 머리 바이트로 확인한 뒤 픽셀을 풀지 않고 크기만 읽는다 */
    static DecodedImage decodeImage(String data) {
        byte[] bytes;
        try {
            bytes = Base64.getMimeDecoder().decode(base64Body(data));
        } catch (IllegalArgumentException e) {
            throw invalid("그림 내용(base64)을 읽을 수 없습니다.");
        }
        if (bytes.length > MAX_IMAGE_BYTES) throw invalid("그림 한 장은 " + (MAX_IMAGE_BYTES >> 20) + "MB까지 넣을 수 있습니다.");
        String ext;
        if (bytes.length > 8 && (bytes[0] & 0xFF) == 0x89 && bytes[1] == 'P' && bytes[2] == 'N' && bytes[3] == 'G') ext = "png";
        else if (bytes.length > 3 && (bytes[0] & 0xFF) == 0xFF && (bytes[1] & 0xFF) == 0xD8 && (bytes[2] & 0xFF) == 0xFF) ext = "jpg";
        else throw invalid("그림은 PNG나 JPEG만 넣을 수 있습니다.");
        try (ImageInputStream in = ImageIO.createImageInputStream(new ByteArrayInputStream(bytes))) {
            Iterator<ImageReader> readers = ImageIO.getImageReaders(in);
            if (!readers.hasNext()) throw invalid("그림을 읽을 수 없습니다.");
            ImageReader reader = readers.next();
            try {
                reader.setInput(in);
                int w = reader.getWidth(0);
                int h = reader.getHeight(0);
                if (w <= 0 || h <= 0 || w > MAX_IMAGE_SIDE || h > MAX_IMAGE_SIDE) {
                    throw invalid("그림 크기는 가로·세로 " + MAX_IMAGE_SIDE + "픽셀까지입니다.");
                }
                return new DecodedImage(bytes, ext, w, h);
            } finally {
                reader.dispose();
            }
        } catch (IOException e) {
            throw invalid("그림을 읽을 수 없습니다.");
        }
    }

    /** XML 1.0에 넣을 수 없는 제어 문자를 지운다(탭은 공백으로). 줄바꿈은 호출하는 쪽이 문단으로 나눈다 */
    static String clean(String s) {
        if (s == null) return "";
        StringBuilder sb = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '\t') sb.append(' ');
            else if (c >= 0x20 && c != 0xFFFE && c != 0xFFFF && !Character.isSurrogate(c)) sb.append(c);
            else if (Character.isHighSurrogate(c) && i + 1 < s.length() && Character.isLowSurrogate(s.charAt(i + 1))) {
                sb.append(c).append(s.charAt(++i));
            }
        }
        return sb.toString();
    }

    /* ───────── 문서 조립(요청마다 새로) ───────── */

    private static final class Builder {
        /** 본문 폭(A4 59528 - 좌우 여백 8504×2), 단위 HWPUNIT(1/7200인치) */
        static final long TEXT_WIDTH = 42520;
        static final long ROW_HEIGHT = 1800;
        static final Pattern NUMERIC = Pattern.compile("^[-+]?[\\d,]+(\\.\\d+)?\\s*(%|건|개|명|원|㎡|km|MB|GB)?$");

        /** 화면 1픽셀(96dpi) = 7200/96 HWPUNIT — 한글이 그림 원본 크기를 적는 단위 */
        static final long PX_TO_HWPUNIT = 75;

        int seq = 1000;
        int imageSeq = 0;
        String cpTitle, cpHeading, cpBold, cpNote, ppCenter, ppRight, ppKeepLeft, ppKeepCenter, bfCell, bfHead;

        byte[] build(ReportRequest req) throws Exception {
            HWPXFile file = BlankFileMaker.make();
            defineStyles(file.headerXMLFile().refList());
            SectionXMLFile sec = file.sectionXMLFileList().get(0);

            addText(sec, clean(req.title()), cpTitle, ppCenter);
            if (req.subtitle() != null && !req.subtitle().isBlank()) addText(sec, clean(req.subtitle()), cpNote, ppRight);

            List<Block> blocks = req.blocks() == null ? List.of() : req.blocks();
            for (Block b : blocks) {
                switch (b.type()) {
                    case "heading" -> {
                        addText(sec, "", "0", "0");
                        addText(sec, clean(b.text()), cpHeading, ppKeepLeft); // 소제목이 쪽 끝에 홀로 남지 않게 다음 문단과 붙임
                    }
                    case "paragraph" -> {
                        for (String line : b.text().split("\\r?\\n", -1)) addText(sec, clean(line), "0", "0");
                    }
                    case "bullets" -> {
                        for (String item : b.items()) addText(sec, "  • " + clean(item), "0", "0");
                    }
                    case "note" -> {
                        addText(sec, "", "0", "0"); // 앞 내용(특히 표)과 붙지 않게 한 줄 띄움
                        for (String line : b.text().split("\\r?\\n", -1)) addText(sec, clean(line), cpNote, "0");
                    }
                    case "table" -> addTable(sec, b);
                    case "image" -> {
                        addImage(file, sec, decodeImage(b.image()), b.width() == null ? 100 : b.width());
                        if (b.text() != null && !b.text().isBlank()) addText(sec, clean(b.text()), cpNote, ppCenter);
                        addText(sec, "", "0", "0"); // 다음 내용과 붙지 않게 한 줄 띄움
                    }
                    default -> throw new IllegalStateException(b.type());
                }
            }
            return HWPXWriter.toBytes(file);
        }

        /**
         * 그림을 문서에 넣는다: 파일 묶음(content.hpf 목록)에 BinData/imageN.확장자로 싣고,
         * 가운데 정렬 문단에 글자처럼 취급하는 그림 개체를 놓는다(쪽 하나보다 작으므로 나뉠 일이 없다).
         * 크기는 본문 폭 × widthPercent, 높이는 원본 비율대로.
         */
        void addImage(HWPXFile file, SectionXMLFile sec, DecodedImage img, int widthPercent) {
            String itemId = "image" + (++imageSeq);
            ManifestItem item = file.contentHPFFile().manifest().addNew();
            item.idAnd(itemId).hrefAnd("BinData/" + itemId + "." + img.ext())
                    .mediaTypeAnd("png".equals(img.ext()) ? "image/png" : "image/jpeg").embeddedAnd(true);
            item.createAttachedFile();
            item.attachedFile().data(img.bytes());

            long w = TEXT_WIDTH * widthPercent / 100;
            long h = Math.max(1, w * img.height() / img.width());
            long pxW = img.width() * PX_TO_HWPUNIT;
            long pxH = img.height() * PX_TO_HWPUNIT;

            Run run = newPara(sec, ppKeepCenter).addNewRun();
            run.charPrIDRef("0");
            Picture pic = run.addNewPicture();
            pic.idAnd(String.valueOf(seq++)).zOrderAnd(0).numberingTypeAnd(NumberingType.PICTURE)
                    .textWrapAnd(TextWrapMethod.TOP_AND_BOTTOM).textFlowAnd(TextFlowSide.BOTH_SIDES)
                    .lockAnd(false).dropcapstyleAnd(DropCapStyle.None);
            pic.hrefAnd("").groupLevelAnd((short) 0).instidAnd(String.valueOf(seq++)).reverseAnd(false);
            pic.createOffset();
            pic.offset().set(0L, 0L);
            pic.createOrgSz();
            pic.orgSz().widthAnd(w).height(h);
            pic.createCurSz();
            pic.curSz().widthAnd(w).height(h);
            pic.createFlip();
            pic.flip().horizontalAnd(false).verticalAnd(false);
            pic.createRotationInfo();
            pic.rotationInfo().angleAnd((short) 0).centerXAnd(w / 2).centerYAnd(h / 2).rotateimageAnd(true);
            pic.createRenderingInfo();
            pic.renderingInfo().addNewTransMatrix().e1And(1f).e2And(0f).e3And(0f).e4And(0f).e5And(1f).e6And(0f);
            pic.renderingInfo().addNewScaMatrix().e1And(1f).e2And(0f).e3And(0f).e4And(0f).e5And(1f).e6And(0f);
            pic.renderingInfo().addNewRotMatrix().e1And(1f).e2And(0f).e3And(0f).e4And(0f).e5And(1f).e6And(0f);
            pic.createImgRect();
            pic.imgRect().createPt0();
            pic.imgRect().pt0().xAnd(0L).y(0L);
            pic.imgRect().createPt1();
            pic.imgRect().pt1().xAnd(w).y(0L);
            pic.imgRect().createPt2();
            pic.imgRect().pt2().xAnd(w).y(h);
            pic.imgRect().createPt3();
            pic.imgRect().pt3().xAnd(0L).y(h);
            pic.createImgClip();
            pic.imgClip().leftAnd(0L).rightAnd(pxW).topAnd(0L).bottom(pxH);
            pic.createInMargin();
            pic.inMargin().leftAnd(0L).rightAnd(0L).topAnd(0L).bottom(0L);
            pic.createImgDim();
            pic.imgDim().dimwidthAnd(pxW).dimheight(pxH);
            pic.createImg();
            pic.img().binaryItemIDRefAnd(itemId).brightAnd(0).contrastAnd(0).effectAnd(ImageEffect.REAL_PIC).alpha(0f);
            pic.createSZ();
            pic.sz().widthAnd(w).widthRelToAnd(WidthRelTo.ABSOLUTE).heightAnd(h)
                    .heightRelToAnd(HeightRelTo.ABSOLUTE).protectAnd(false);
            pic.createPos();
            pic.pos().treatAsCharAnd(true).affectLSpacingAnd(false).flowWithTextAnd(true).allowOverlapAnd(false)
                    .holdAnchorAndSOAnd(false).vertRelToAnd(VertRelTo.PARA).horzRelToAnd(HorzRelTo.COLUMN)
                    .vertAlignAnd(VertAlign.TOP).horzAlignAnd(HorzAlign.LEFT).vertOffsetAnd(0L).horzOffset(0L);
            pic.createOutMargin();
            pic.outMargin().leftAnd(0L).rightAnd(0L).topAnd(0L).bottom(0L);
            run.addNewT();
        }

        /** 빈 문서의 기존 모양을 복제해 필요한 글자·문단·테두리 모양을 더한다 */
        void defineStyles(RefList ref) {
            CharPr base = ref.charProperties().get(0);
            cpTitle = addCharPr(ref, base, 2000, true, "#000000");
            cpHeading = addCharPr(ref, base, 1300, true, "#1F3864");
            cpBold = addCharPr(ref, base, 1000, true, "#000000");
            cpNote = addCharPr(ref, base, 900, false, "#666666");

            ParaPr pbase = ref.paraProperties().get(0);
            ppCenter = addParaPr(ref, pbase, HorizontalAlign2.CENTER, false);
            ppRight = addParaPr(ref, pbase, HorizontalAlign2.RIGHT, false);
            ppKeepLeft = addParaPr(ref, pbase, HorizontalAlign2.JUSTIFY, true);
            ppKeepCenter = addParaPr(ref, pbase, HorizontalAlign2.CENTER, true);

            BorderFill bbase = ref.borderFills().get(0);
            bfCell = addBorderFill(ref, bbase, null);
            bfHead = addBorderFill(ref, bbase, "#DCE6F2");
        }

        String addCharPr(RefList ref, CharPr base, int height, boolean bold, String color) {
            CharPr cp = base.clone();
            String id = String.valueOf(ref.charProperties().count());
            cp.idAnd(id).heightAnd(height).textColorAnd(color);
            if (bold) cp.createBold();
            ref.charProperties().add(cp);
            return id;
        }

        /** keepWithNext = 다음 문단과 같은 쪽에 둠(소제목·그림 아래 설명이 떨어지지 않게) */
        String addParaPr(RefList ref, ParaPr base, HorizontalAlign2 align, boolean keepWithNext) {
            ParaPr pp = base.clone();
            String id = String.valueOf(ref.paraProperties().count());
            pp.idAnd(id);
            pp.align().horizontal(align);
            if (keepWithNext) {
                if (pp.breakSetting() == null) pp.createBreakSetting();
                pp.breakSetting().keepWithNextAnd(true);
            }
            ref.paraProperties().add(pp);
            return id;
        }

        String addBorderFill(RefList ref, BorderFill base, String fillColor) {
            BorderFill bf = base.clone();
            String id = String.valueOf(ref.borderFills().count() + 1); // borderFill id는 1부터
            bf.idAnd(id);
            for (Border b : List.of(bf.leftBorder(), bf.rightBorder(), bf.topBorder(), bf.bottomBorder())) {
                b.typeAnd(LineType2.SOLID).widthAnd(LineWidth.MM_0_12).color("#000000");
            }
            bf.diagonal().typeAnd(LineType2.NONE);
            if (fillColor != null) {
                bf.createFillBrush();
                bf.fillBrush().createWinBrush();
                bf.fillBrush().winBrush().faceColorAnd(fillColor).hatchColorAnd("#999999").alphaAnd(0f);
            }
            ref.borderFills().add(bf);
            return id;
        }

        Para newPara(ParaListCore list, String paraPr) {
            Para p = list.addNewPara();
            p.idAnd(String.valueOf(seq++)).paraPrIDRefAnd(paraPr).styleIDRefAnd("0")
                    .pageBreakAnd(false).columnBreakAnd(false).merged(false);
            return p;
        }

        void addText(ParaListCore list, String text, String charPr, String paraPr) {
            Run run = newPara(list, paraPr).addNewRun();
            run.charPrIDRef(charPr);
            if (text.isEmpty()) run.addNewT();
            else run.addNewT().addText(text);
        }

        void addTable(SectionXMLFile sec, Block b) {
            int cols = b.columns().size();
            List<List<String>> rows = b.rows() == null ? List.of() : b.rows();
            boolean hasFooter = b.footer() != null;
            int rowCnt = 1 + rows.size() + (hasFooter ? 1 : 0);
            long[] widths = columnWidths(cols, b.widths());

            Run run = newPara(sec, "0").addNewRun();
            run.charPrIDRef("0");
            Table t = run.addNewTable();
            t.idAnd(String.valueOf(seq++)).zOrderAnd(0).numberingTypeAnd(NumberingType.TABLE)
                    .textWrapAnd(TextWrapMethod.TOP_AND_BOTTOM).textFlowAnd(TextFlowSide.BOTH_SIDES)
                    .lockAnd(false).dropcapstyleAnd(DropCapStyle.None);
            // 쪽을 넘기면 칸 단위로 나누고 머리줄을 다음 쪽에도 반복
            t.pageBreakAnd(TablePageBreak.CELL).repeatHeaderAnd(true).rowCntAnd((short) rowCnt).colCntAnd((short) cols)
                    .cellSpacingAnd(0).borderFillIDRefAnd(bfCell).noAdjustAnd(false);
            t.createSZ();
            t.sz().widthAnd(TEXT_WIDTH).widthRelToAnd(WidthRelTo.ABSOLUTE).heightAnd(ROW_HEIGHT * rowCnt)
                    .heightRelToAnd(HeightRelTo.ABSOLUTE).protectAnd(false);
            t.createPos();
            // 글자처럼 취급(treatAsChar)하면 쪽에서 나뉘지 않고 통째로 밀리거나 잘린다 — 문단에 붙은 일반 개체로 둔다
            t.pos().treatAsCharAnd(false).affectLSpacingAnd(false).flowWithTextAnd(true).allowOverlapAnd(false)
                    .holdAnchorAndSOAnd(false).vertRelToAnd(VertRelTo.PARA).horzRelToAnd(HorzRelTo.COLUMN)
                    .vertAlignAnd(VertAlign.TOP).horzAlignAnd(HorzAlign.LEFT).vertOffsetAnd(0L).horzOffset(0L);
            t.createOutMargin();
            t.outMargin().leftAnd(283L).rightAnd(283L).topAnd(283L).bottom(283L);
            t.createInMargin();
            t.inMargin().leftAnd(510L).rightAnd(510L).topAnd(141L).bottom(141L);

            int r = 0;
            addRow(t, r++, true, b.columns(), null, widths);
            for (List<String> row : rows) addRow(t, r++, false, row, b.align(), widths);
            if (hasFooter) addRow(t, r, true, b.footer(), b.align(), widths);
            run.addNewT();
        }

        /** 비율(widths)대로 본문 폭을 나눈다. 없으면 같게. 나머지는 마지막 칸에 */
        static long[] columnWidths(int cols, List<Integer> ratio) {
            long[] w = new long[cols];
            long sum = 0;
            int total = 0;
            for (int i = 0; i < cols; i++) total += ratio == null ? 1 : ratio.get(i);
            for (int i = 0; i < cols; i++) {
                w[i] = TEXT_WIDTH * (ratio == null ? 1 : ratio.get(i)) / total;
                sum += w[i];
            }
            w[cols - 1] += TEXT_WIDTH - sum;
            return w;
        }

        /** head = 머리줄·합계 줄(굵게, 연파랑 바탕). align이 없으면 머리줄은 가운데, 숫자 칸은 오른쪽, 나머지는 왼쪽 */
        void addRow(Table t, int rowIdx, boolean head, List<String> cells, List<String> align, long[] widths) {
            Tr tr = t.addNewTr();
            for (int c = 0; c < cells.size(); c++) {
                String text = clean(cells.get(c));
                Tc tc = tr.addNewTc();
                tc.nameAnd("").headerAnd(rowIdx == 0).hasMarginAnd(false).protectAnd(false).editableAnd(false)
                        .dirtyAnd(false).borderFillIDRefAnd(head ? bfHead : bfCell);
                tc.createSubList();
                tc.subList().idAnd("").textDirectionAnd(TextDirection.HORIZONTAL).lineWrapAnd(LineWrapMethod.BREAK)
                        .vertAlignAnd(VerticalAlign2.CENTER).linkListIDRefAnd("0").linkListNextIDRefAnd("0")
                        .textWidthAnd(0).textHeightAnd(0).hasTextRefAnd(false).hasNumRefAnd(false);
                String pp = paraFor(rowIdx == 0, head && rowIdx > 0, text, align == null ? null : align.get(c));
                addText(tc.subList(), text, head ? cpBold : "0", pp);
                tc.createCellAddr();
                tc.cellAddr().colAddrAnd((short) c).rowAddr((short) rowIdx);
                tc.createCellSpan();
                tc.cellSpan().colSpanAnd((short) 1).rowSpan((short) 1);
                tc.createCellSz();
                tc.cellSz().widthAnd(widths[c]).height(ROW_HEIGHT);
                tc.createCellMargin();
                tc.cellMargin().leftAnd(510L).rightAnd(510L).topAnd(141L).bottom(141L);
            }
        }

        String paraFor(boolean headerRow, boolean footerRow, String text, String align) {
            if (headerRow) return ppCenter;
            // 합계 줄은 숫자만 오른쪽, 나머지("합계" 등)는 가운데
            if (footerRow) return NUMERIC.matcher(text.trim()).matches() ? ppRight : ppCenter;
            if (align != null) {
                return switch (align) {
                    case "center" -> ppCenter;
                    case "right" -> ppRight;
                    default -> "0";
                };
            }
            return NUMERIC.matcher(text.trim()).matches() ? ppRight : "0";
        }
    }

    /** 내려받을 파일 이름: 경로·예약 문자를 지우고 80자로 자른 뒤 .hwpx를 붙인다 */
    public static String fileNameOf(ReportRequest req) {
        String base = req.fileName() != null && !req.fileName().isBlank() ? req.fileName() : req.title();
        String cleaned = clean(base).replaceAll("[\\\\/:*?\"<>|]", "_").replaceAll("\\s+", " ").trim();
        if (cleaned.toLowerCase().endsWith(".hwpx")) cleaned = cleaned.substring(0, cleaned.length() - 5);
        if (cleaned.isEmpty() || cleaned.chars().allMatch(ch -> ch == '.' || ch == '_')) cleaned = "보고서";
        if (cleaned.length() > 80) cleaned = cleaned.substring(0, 80);
        return cleaned + ".hwpx";
    }
}

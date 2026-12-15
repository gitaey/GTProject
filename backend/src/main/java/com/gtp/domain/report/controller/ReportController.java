package com.gtp.domain.report.controller;

import com.gtp.domain.report.dto.ReportRequest;
import com.gtp.domain.report.service.HwpxReportWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;

/**
 * 보고서 내려받기 — 화면이 보낸 내용(제목·문단·표)을 한글 파일로 돌려준다.
 * 내용은 요청에 다 들어 있으므로 DB를 읽지 않고 저장하지도 않는다. 로그인 사용자만(SecurityConfig).
 */
@RestController
@RequestMapping("/api/report")
@RequiredArgsConstructor
public class ReportController {

    /** 한글 HWPX 파일 형식(한/글 설치 시 등록되는 MIME) */
    private static final MediaType HWPX = MediaType.parseMediaType("application/haansofthwpx");

    private final HwpxReportWriter writer;

    @PostMapping("/hwpx")
    public ResponseEntity<byte[]> hwpx(@RequestBody ReportRequest request) {
        byte[] bytes = writer.write(request);
        return ResponseEntity.ok()
                .contentType(HWPX)
                .cacheControl(CacheControl.noStore())
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment()
                        .filename(HwpxReportWriter.fileNameOf(request), StandardCharsets.UTF_8).build().toString())
                .body(bytes);
    }
}

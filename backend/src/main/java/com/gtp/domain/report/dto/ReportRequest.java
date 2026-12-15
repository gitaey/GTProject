package com.gtp.domain.report.dto;

import java.util.List;

/**
 * 한글(HWPX) 보고서 내용. 어느 화면이든 이 모양으로 보내면 같은 서식의 보고서가 나온다.
 *
 * @param title    제목(필수)
 * @param subtitle 제목 아래 오른쪽 작은 글(작성일·작성자 등, 선택)
 * @param fileName 내려받을 파일 이름(확장자 없이, 선택 — 없으면 제목)
 * @param blocks   위에서 아래로 놓을 본문 조각
 */
public record ReportRequest(String title, String subtitle, String fileName, List<Block> blocks) {

    /**
     * 본문 조각 하나. type에 따라 쓰는 칸이 다르다.
     * <ul>
     *   <li>heading — text(소제목)</li>
     *   <li>paragraph — text(줄바꿈은 문단 나눔)</li>
     *   <li>bullets — items(글머리표 목록)</li>
     *   <li>table — columns(머리줄), rows(본문), footer(합계 줄, 선택), align(칸별 left·center·right, 선택), widths(칸 너비 비율, 선택)</li>
     *   <li>note — text(작은 회색 글, ※ 안내 등)</li>
     *   <li>image — image(PNG·JPEG의 base64, "data:image/png;base64," 앞머리 허용), width(본문 폭 대비 %, 10~100, 기본 100),
     *       text(그림 아래 가운데 설명, 선택). 차트는 화면이 그림으로 그려 이 조각으로 보낸다</li>
     * </ul>
     */
    public record Block(
            String type,
            String text,
            List<String> items,
            List<String> columns,
            List<List<String>> rows,
            List<String> footer,
            List<String> align,
            List<Integer> widths,
            String image,
            Integer width
    ) {
    }
}

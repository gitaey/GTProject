package com.gtp.domain.log.dto;

import java.time.LocalDate;
import java.util.List;

/**
 * 기간별 접속 통계(보고서·차트용). 날짜·시각은 저장된 접속 시각(한국 시각으로 저장된 값) 그대로 나눈다.
 *
 * @param from      시작일(포함)
 * @param to        종료일(포함)
 * @param total     기간 전체 접속 수
 * @param userCount 기간에 접속한 사용자 수
 * @param daily     날짜별 접속 수 — 기간의 모든 날짜가 빠짐없이 들어 있다(접속 없는 날은 0)
 * @param hourly    시간대별 접속 수 — 0~23시, 길이 24
 * @param users     사용자별 접속 수(많은 순, 상위 {@code TOP_USERS}명)
 * @param pages     화면별 접속 수(많은 순, 상위 {@code TOP_PAGES}개)
 */
public record AccessLogSummaryResponse(
        LocalDate from,
        LocalDate to,
        long total,
        long userCount,
        List<DayCount> daily,
        List<Long> hourly,
        List<UserCount> users,
        List<PageCount> pages
) {
    public static final int TOP_USERS = 20;
    public static final int TOP_PAGES = 15;

    public record DayCount(LocalDate date, long count) {
    }

    public record UserCount(String userId, long count) {
    }

    /** title은 그 화면에 기록된 제목 하나(없으면 null) */
    public record PageCount(String path, String title, long count) {
    }
}

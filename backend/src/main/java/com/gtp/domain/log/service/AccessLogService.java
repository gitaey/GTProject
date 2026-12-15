package com.gtp.domain.log.service;

import com.gtp.domain.log.dto.AccessLogRequest;
import com.gtp.domain.log.dto.AccessLogResponse;
import com.gtp.domain.log.dto.AccessLogStatsResponse;
import com.gtp.domain.log.dto.AccessLogSummaryResponse;
import com.gtp.domain.log.entity.AccessLog;
import com.gtp.domain.log.repository.AccessLogRepository;
import com.gtp.global.exception.CustomException;
import com.gtp.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AccessLogService {

    private final AccessLogRepository accessLogRepository;

    @Transactional
    public void save(String userId, AccessLogRequest req) {
        AccessLog log = AccessLog.builder()
                .userId(userId)
                .path(req.getPath())
                .pageTitle(req.getPageTitle())
                .build();
        accessLogRepository.save(log);
    }

    @Transactional(readOnly = true)
    public Page<AccessLogResponse> findAll(Pageable pageable) {
        return accessLogRepository.findAllByOrderByAccessedAtDesc(pageable)
                .map(AccessLogResponse::new);
    }

    /** 한 번에 볼 수 있는 최대 기간(일) */
    public static final int MAX_SUMMARY_DAYS = 366;

    /**
     * 기간별 접속 통계(from~to, 양 끝 포함). 접속 시각은 저장된 값 그대로 날짜·시로 나눈다
     * (봇 로그 통계와 같은 기준 — 한국 시각으로 저장돼 있다고 본다).
     */
    @Transactional(readOnly = true)
    public AccessLogSummaryResponse getSummary(LocalDate from, LocalDate to) {
        if (from == null || to == null || to.isBefore(from)) {
            throw new CustomException(ErrorCode.INVALID_INPUT, "기간이 올바르지 않습니다(시작일 ≤ 종료일).");
        }
        long days = ChronoUnit.DAYS.between(from, to) + 1;
        if (days > MAX_SUMMARY_DAYS) {
            throw new CustomException(ErrorCode.INVALID_INPUT, "기간은 최대 " + MAX_SUMMARY_DAYS + "일까지 볼 수 있습니다.");
        }
        LocalDateTime start = from.atStartOfDay();
        LocalDateTime end = to.plusDays(1).atStartOfDay();

        Map<LocalDate, Long> byDay = new HashMap<>();
        for (Object[] row : accessLogRepository.countByDay(start, end)) {
            byDay.put(toLocalDate(row[0]), ((Number) row[1]).longValue());
        }
        List<AccessLogSummaryResponse.DayCount> daily = new ArrayList<>();
        long total = 0;
        for (LocalDate d = from; !d.isAfter(to); d = d.plusDays(1)) {
            long c = byDay.getOrDefault(d, 0L);
            total += c;
            daily.add(new AccessLogSummaryResponse.DayCount(d, c));
        }

        Long[] hours = new Long[24];
        Arrays.fill(hours, 0L);
        for (Object[] row : accessLogRepository.countByHour(start, end)) {
            int h = ((Number) row[0]).intValue();
            if (h >= 0 && h < 24) hours[h] = ((Number) row[1]).longValue();
        }

        List<AccessLogSummaryResponse.UserCount> users = accessLogRepository
                .countByUserBetween(start, end, PageRequest.of(0, AccessLogSummaryResponse.TOP_USERS)).stream()
                .map(r -> new AccessLogSummaryResponse.UserCount((String) r[0], ((Number) r[1]).longValue()))
                .toList();
        List<AccessLogSummaryResponse.PageCount> pages = accessLogRepository
                .countByPathBetween(start, end, PageRequest.of(0, AccessLogSummaryResponse.TOP_PAGES)).stream()
                .map(r -> new AccessLogSummaryResponse.PageCount((String) r[0], (String) r[1], ((Number) r[2]).longValue()))
                .toList();

        return new AccessLogSummaryResponse(from, to, total, accessLogRepository.countDistinctUsers(start, end),
                daily, List.of(hours), users, pages);
    }

    /** 네이티브 쿼리의 날짜 칸은 드라이버에 따라 java.sql.Date 또는 LocalDate로 온다 */
    private static LocalDate toLocalDate(Object v) {
        if (v instanceof LocalDate d) return d;
        if (v instanceof java.sql.Date d) return d.toLocalDate();
        return LocalDate.parse(String.valueOf(v));
    }

    @Transactional(readOnly = true)
    public List<AccessLogStatsResponse> getStats() {
        return accessLogRepository.countByUserId().stream()
                .map(row -> new AccessLogStatsResponse((String) row[0], (Long) row[1]))
                .collect(Collectors.toList());
    }
}

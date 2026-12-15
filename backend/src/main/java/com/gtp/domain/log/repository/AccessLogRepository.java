package com.gtp.domain.log.repository;

import com.gtp.domain.log.entity.AccessLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface AccessLogRepository extends JpaRepository<AccessLog, Long> {

    Page<AccessLog> findAllByOrderByAccessedAtDesc(Pageable pageable);

    @Query("SELECT a.userId, COUNT(a) FROM AccessLog a GROUP BY a.userId ORDER BY COUNT(a) DESC")
    List<Object[]> countByUserId();

    /* ───── 기간 통계(보고서용) — 모두 [from, to) 반열린 구간, 읽기 전용 ───── */

    @Query("SELECT COUNT(DISTINCT a.userId) FROM AccessLog a WHERE a.accessedAt >= :from AND a.accessedAt < :to")
    long countDistinctUsers(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    /** [날짜(java.sql.Date), 수] */
    @Query(value = "SELECT CAST(accessed_at AS date) AS d, COUNT(*) FROM tbl_access_log "
            + "WHERE accessed_at >= :from AND accessed_at < :to GROUP BY d ORDER BY d", nativeQuery = true)
    List<Object[]> countByDay(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    /** [시(0~23, 숫자), 수] */
    @Query(value = "SELECT CAST(EXTRACT(HOUR FROM accessed_at) AS integer) AS h, COUNT(*) FROM tbl_access_log "
            + "WHERE accessed_at >= :from AND accessed_at < :to GROUP BY h", nativeQuery = true)
    List<Object[]> countByHour(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    /** [userId, 수] 많은 순 */
    @Query("SELECT a.userId, COUNT(a) FROM AccessLog a WHERE a.accessedAt >= :from AND a.accessedAt < :to "
            + "GROUP BY a.userId ORDER BY COUNT(a) DESC, a.userId")
    List<Object[]> countByUserBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to, Pageable pageable);

    /** [path, 제목 하나, 수] 많은 순 */
    @Query("SELECT a.path, MAX(a.pageTitle), COUNT(a) FROM AccessLog a WHERE a.accessedAt >= :from AND a.accessedAt < :to "
            + "GROUP BY a.path ORDER BY COUNT(a) DESC, a.path")
    List<Object[]> countByPathBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to, Pageable pageable);
}

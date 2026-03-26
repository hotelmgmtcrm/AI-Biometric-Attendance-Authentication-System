package com.biotrack.core.repositories;

import com.biotrack.core.entities.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<AttendanceRecord, Long> {
    List<AttendanceRecord> findByUserIdAndOrganizationId(Long userId, Long organizationId);
    List<AttendanceRecord> findByOrganizationId(Long organizationId);
    
    List<AttendanceRecord> findAllByOrganizationIdOrderByCheckInTimeDesc(Long organizationId);
    List<AttendanceRecord> findTop10ByOrganizationIdOrderByCheckInTimeDesc(Long organizationId);

    // Get today's attendance for a user
    @Query("SELECT a FROM AttendanceRecord a WHERE a.user.id = :userId AND a.createdAt >= :startOfDay AND a.createdAt <= :endOfDay")
    Optional<AttendanceRecord> findUserAttendanceToday(
        @Param("userId") Long userId,
        @Param("startOfDay") LocalDateTime startOfDay,
        @Param("endOfDay") LocalDateTime endOfDay
    );
}

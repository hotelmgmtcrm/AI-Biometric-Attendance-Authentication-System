package com.biotrack.modules.attendance;

import com.biotrack.core.entities.AttendanceRecord;
import com.biotrack.core.repositories.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AttendanceReportService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public List<Map<String, Object>> getOrganizationReport(Long orgId, LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(LocalTime.MAX);

        List<AttendanceRecord> records = attendanceRepository.findByOrganizationId(orgId);
        
        // Filter for specific day in memory for MVP (can be optimized in query later)
        return records.stream()
                .filter(r -> r.getCreatedAt().isAfter(startOfDay) && r.getCreatedAt().isBefore(endOfDay))
                .map(r -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("userName", r.getUser().getFullName());
                    map.put("username", r.getUser().getUsername());
                    map.put("time", r.getCheckInTime());
                    map.put("status", r.getStatus());
                    map.put("deviceId", r.getDeviceIdentifier());
                    map.put("confidence", r.getConfidenceScore());
                    return map;
                })
                .collect(Collectors.toList());
    }

    public Map<String, Object> getDailyStats(Long orgId, LocalDate date) {
        List<Map<String, Object>> records = getOrganizationReport(orgId, date);
        
        long present = records.stream().filter(r -> r.get("status").toString().equals("PRESENT")).count();
        long late = records.stream().filter(r -> r.get("status").toString().equals("LATE")).count();
        long mismatch = records.stream().filter(r -> r.get("status").toString().equals("MISMATCH")).count();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", records.size());
        stats.put("present", present);
        stats.put("late", late);
        stats.put("suspicious", mismatch);
        stats.put("date", date);
        
        return stats;
    }
}

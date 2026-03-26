package com.biotrack.modules.attendance;

import com.biotrack.core.entities.AttendanceRecord;
import com.biotrack.core.enums.AttendanceStatus;
import com.biotrack.core.repositories.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public Map<String, Object> getAnalytics(Long orgId, int days) {
        LocalDateTime startFilter = LocalDateTime.now().minusDays(days);
        List<AttendanceRecord> records = attendanceRepository.findByOrganizationId(orgId).stream()
                .filter(r -> r.getCreatedAt().isAfter(startFilter))
                .collect(Collectors.toList());

        Map<String, Object> result = new HashMap<>();
        result.put("trends", getTrends(records, days));
        result.put("heatmap", getHourlyHeatmap(records));
        result.put("statusDistribution", getStatusDistribution(records));
        
        return result;
    }

    private List<Map<String, Object>> getTrends(List<AttendanceRecord> records, int days) {
        Map<LocalDate, Long> countsByDate = records.stream()
                .filter(r -> r.getStatus() == AttendanceStatus.PRESENT || r.getStatus() == AttendanceStatus.LATE)
                .collect(Collectors.groupingBy(r -> r.getCreatedAt().toLocalDate(), Collectors.counting()));

        List<Map<String, Object>> trendList = new ArrayList<>();
        for (int i = days; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            Map<String, Object> point = new HashMap<>();
            point.put("date", date.toString());
            point.put("count", countsByDate.getOrDefault(date, 0L));
            trendList.add(point);
        }
        return trendList;
    }

    private int[] getHourlyHeatmap(List<AttendanceRecord> records) {
        int[] hourlyDistribution = new int[24];
        for (AttendanceRecord record : records) {
            int hour = record.getCreatedAt().getHour();
            hourlyDistribution[hour]++;
        }
        return hourlyDistribution;
    }

    private Map<AttendanceStatus, Long> getStatusDistribution(List<AttendanceRecord> records) {
        return records.stream()
                .collect(Collectors.groupingBy(AttendanceRecord::getStatus, Collectors.counting()));
    }
}

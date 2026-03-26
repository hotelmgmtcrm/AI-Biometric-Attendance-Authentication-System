package com.biotrack.modules.attendance;

import com.biotrack.core.entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private AttendanceReportService reportService;

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/daily")
    @PreAuthorize("hasRole('ORG_ADMIN') or hasRole('MANAGER')")
    public ResponseEntity<?> getDailyReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        
        LocalDate queryDate = (date != null) ? date : LocalDate.now();
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long orgId = currentUser.getOrganization().getId();

        List<Map<String, Object>> records = reportService.getOrganizationReport(orgId, queryDate);
        return ResponseEntity.ok(records);
    }

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ORG_ADMIN') or hasRole('MANAGER')")
    public ResponseEntity<?> getStats(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        
        LocalDate queryDate = (date != null) ? date : LocalDate.now();
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long orgId = currentUser.getOrganization().getId();

        Map<String, Object> stats = reportService.getDailyStats(orgId, queryDate);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/analytics")
    @PreAuthorize("hasRole('ORG_ADMIN')")
    public ResponseEntity<?> getAnalytics(
            @RequestParam(defaultValue = "30") int days) {
        
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long orgId = currentUser.getOrganization().getId();

        Map<String, Object> analytics = analyticsService.getAnalytics(orgId, days);
        return ResponseEntity.ok(analytics);
    }
}

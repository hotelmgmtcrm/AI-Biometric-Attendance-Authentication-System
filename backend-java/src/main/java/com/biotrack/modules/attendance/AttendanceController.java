package com.biotrack.modules.attendance;

import com.biotrack.core.entities.AttendanceRecord;
import com.biotrack.core.entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @PostMapping("/mark")
    public ResponseEntity<?> markAttendance(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "deviceId", defaultValue = "UNKNOWN") String deviceId) {
        try {
            User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            AttendanceRecord record = attendanceService.markAttendance(currentUser, file, deviceId);
            return ResponseEntity.ok(record);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/org/{orgId}")
    public ResponseEntity<List<AttendanceRecord>> getAllByOrg(@PathVariable Long orgId) {
        return ResponseEntity.ok(attendanceService.getAllByOrganizationId(orgId));
    }

    @GetMapping("/latest")
    public ResponseEntity<List<AttendanceRecord>> getLatest() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(attendanceService.getRecentByOrg(currentUser.getOrganization().getId()));
    }
}

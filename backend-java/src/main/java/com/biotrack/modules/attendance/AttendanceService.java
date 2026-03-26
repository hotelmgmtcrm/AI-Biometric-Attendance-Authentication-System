package com.biotrack.modules.attendance;

import com.biotrack.core.entities.AttendanceRecord;
import com.biotrack.core.entities.Organization;
import com.biotrack.core.entities.User;
import com.biotrack.core.enums.AttendanceStatus;
import com.biotrack.core.repositories.AttendanceRepository;
import com.biotrack.modules.biometric.BiometricService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private BiometricService biometricService;

    @Transactional
    public AttendanceRecord markAttendance(User user, MultipartFile file, String deviceId) throws IOException {
        Organization org = user.getOrganization();
        
        // 1. Biometric Verification
        Map<String, Object> verificationResult = biometricService.verifyFace(user.getId(), file);

        AttendanceRecord record = new AttendanceRecord();
        record.setUser(user);
        record.setOrganization(org);
        record.setDeviceIdentifier(deviceId);
        record.setCheckInTime(LocalDateTime.now());
        
        boolean isMatch = (boolean) verificationResult.getOrDefault("match", false);
        Double confidence = (Double) verificationResult.getOrDefault("confidence_score", 0.0);
        record.setConfidenceScore(confidence);

        if (!isMatch) {
            record.setStatus(AttendanceStatus.MISMATCH);
            record.setReason("Face mismatch or no face found.");
            return attendanceRepository.save(record);
        }

        // 2. Business Logic (Is it already marked today?)
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(LocalTime.MAX);
        
        Optional<AttendanceRecord> existingForToday = attendanceRepository.findUserAttendanceToday(user.getId(), startOfDay, endOfDay);
        
        if (existingForToday.isPresent()) {
            record.setStatus(AttendanceStatus.PRESENT);
            record.setReason("Duplicate attempt ignored. Already present.");
            return record; // Don't save duplicate
        }

        // 3. Late Logic
        // In a real app, this would come from an 'AttendancePolicy' entity
        LocalTime shiftStart = LocalTime.of(9, 0); // Hardcoded for MVP
        LocalTime nowTime = LocalTime.now();
        
        if (nowTime.isAfter(shiftStart.plusMinutes(org.getLateGraceInMinutes()))) {
            record.setStatus(AttendanceStatus.LATE);
        } else {
            record.setStatus(AttendanceStatus.PRESENT);
        }

        return attendanceRepository.save(record);
    }

    public List<AttendanceRecord> getAllByOrganizationId(Long orgId) {
        return attendanceRepository.findAllByOrganizationIdOrderByCheckInTimeDesc(orgId);
    }

    public List<AttendanceRecord> getRecentByOrg(Long orgId) {
        // Return last 10 records for the real-time feed
        return attendanceRepository.findTop10ByOrganizationIdOrderByCheckInTimeDesc(orgId);
    }
}

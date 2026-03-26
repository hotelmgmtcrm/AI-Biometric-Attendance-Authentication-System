package com.biotrack.core.entities;

import com.biotrack.core.enums.AttendanceStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance_records")
@Getter
@Setter
public class AttendanceRecord extends BaseEntity {
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organization_id", nullable = false)
    private Organization organization;

    @Enumerated(EnumType.STRING)
    private AttendanceStatus status;

    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;

    // From which device/IP it was marked
    private String deviceIdentifier;
    private String location; // GPS coordinates if mobile

    // Confidence from the AI
    private Double confidenceScore;
    
    @Column(columnDefinition = "TEXT")
    private String reason; // "Late by traffic", "System Error"
}

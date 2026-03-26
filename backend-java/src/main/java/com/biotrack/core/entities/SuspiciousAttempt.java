package com.biotrack.core.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "suspicious_attempts")
@Getter
@Setter
public class SuspiciousAttempt extends BaseEntity {
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User claimedUser; // The user who was attempting check-in (if known)

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "organization_id", nullable = false)
    private Organization organization;

    private Double confidenceScore;
    private Double livenessScore;

    @Column(columnDefinition = "TEXT")
    private String reason; // "Liveness Failed", "Face Mismatch", "Duplicate detected"

    private String deviceId;
    private String ipAddress;
    
    // In Phase 2, this would point to an S3 URL
    private String thumbnailImageUrl; 
    
    private boolean reviewed = false;
    private String adminNotes;
}

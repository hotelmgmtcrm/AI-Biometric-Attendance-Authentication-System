package com.biotrack.core.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "biometric_data")
@Getter
@Setter
public class BiometricData extends BaseEntity {
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(columnDefinition = "TEXT")
    private String faceEmbedding; // JSON or CSV of 128 elements

    @Column(columnDefinition = "TEXT")
    private String voiceEmbedding;

    @Column(columnDefinition = "TEXT")
    private String bodyProfile;

    // To prevent outdated biometric profiles (e.g. child growing up)
    private Long enrollmentVersion = 1L;
    
    private boolean verified = false;
}

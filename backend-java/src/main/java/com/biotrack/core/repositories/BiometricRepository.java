package com.biotrack.core.repositories;

import com.biotrack.core.entities.BiometricData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BiometricRepository extends JpaRepository<BiometricData, Long> {
    Optional<BiometricData> findByUserId(Long userId);
    Optional<BiometricData> findByUserUsername(String username);
}

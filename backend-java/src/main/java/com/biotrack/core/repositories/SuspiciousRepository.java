package com.biotrack.core.repositories;

import com.biotrack.core.entities.SuspiciousAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SuspiciousRepository extends JpaRepository<SuspiciousAttempt, Long> {
    List<SuspiciousAttempt> findByOrganizationId(Long organizationId);
    List<SuspiciousAttempt> findByOrganizationIdAndReviewed(Long organizationId, boolean reviewed);
}

package com.biotrack.core.services;

import com.biotrack.core.entities.Organization;
import com.biotrack.core.entities.SuspiciousAttempt;
import com.biotrack.core.entities.User;
import com.biotrack.core.repositories.SuspiciousRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SuspiciousService {

    @Autowired
    private SuspiciousRepository repository;

    @Transactional
    public void flagAttempt(Organization org, User user, String reason, Double confidence, Double liveness, String deviceId) {
        SuspiciousAttempt attempt = new SuspiciousAttempt();
        attempt.setOrganization(org);
        attempt.setClaimedUser(user);
        attempt.setReason(reason);
        attempt.setConfidenceScore(confidence);
        attempt.setLivenessScore(liveness);
        attempt.setDeviceId(deviceId);
        repository.save(attempt);
    }

    public List<SuspiciousAttempt> getUnreviewed(Long orgId) {
        return repository.findByOrganizationIdAndReviewed(orgId, false);
    }

    @Transactional
    public void markAsReviewed(Long attemptId, String notes) {
        SuspiciousAttempt attempt = repository.findById(attemptId)
                .orElseThrow(() -> new RuntimeException("Attempt not found"));
        attempt.setReviewed(true);
        attempt.setAdminNotes(notes);
        repository.save(attempt);
    }
}

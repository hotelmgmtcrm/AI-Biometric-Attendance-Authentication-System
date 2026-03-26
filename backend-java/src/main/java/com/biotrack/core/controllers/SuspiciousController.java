package com.biotrack.core.controllers;

import com.biotrack.core.entities.SuspiciousAttempt;
import com.biotrack.core.entities.User;
import com.biotrack.core.services.SuspiciousService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/suspicious")
public class SuspiciousController {

    @Autowired
    private SuspiciousService suspiciousService;

    @GetMapping("/active")
    @PreAuthorize("hasRole('ORG_ADMIN')")
    public ResponseEntity<List<SuspiciousAttempt>> getActiveSuspicious() {
        User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return ResponseEntity.ok(suspiciousService.getUnreviewed(currentUser.getOrganization().getId()));
    }

    @PostMapping("/review/{id}")
    @PreAuthorize("hasRole('ORG_ADMIN')")
    public ResponseEntity<?> reviewAttempt(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            suspiciousService.markAsReviewed(id, body.get("notes"));
            return ResponseEntity.ok(Map.of("message", "Review completed successfully."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

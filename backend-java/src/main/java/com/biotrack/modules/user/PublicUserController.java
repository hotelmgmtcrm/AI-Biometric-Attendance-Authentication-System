package com.biotrack.modules.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public/users")
public class PublicUserController {
    @Autowired
    private UserManagementService userService;

    @GetMapping
    public ResponseEntity<?> getUsers() {
        // HQ Workspace ID: 1
        return ResponseEntity.ok(userService.getOrganizationUsers(1L));
    }
}

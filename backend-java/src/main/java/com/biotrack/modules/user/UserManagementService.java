package com.biotrack.modules.user;

import com.biotrack.core.entities.Organization;
import com.biotrack.core.entities.User;
import com.biotrack.core.repositories.UserRepository;
import com.biotrack.modules.user.dto.UserCreateDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class UserManagementService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public List<User> bulkCreate(Organization organization, List<UserCreateDTO> dtos) {
        List<User> createdUsers = new ArrayList<>();
        
        for (UserCreateDTO dto : dtos) {
            if (userRepository.existsByUsername(dto.getUsername())) continue;
            
            User user = new User();
            user.setUsername(dto.getUsername());
            user.setEmail(dto.getEmail());
            user.setFullName(dto.getFullName());
            user.setPhoneNumber(dto.getPhoneNumber());
            user.setRole(dto.getRole());
            user.setOrganization(organization);
            
            // Random password for initial account
            String tempPassword = UUID.randomUUID().toString().substring(0, 8);
            user.setPassword(passwordEncoder.encode(tempPassword));
            
            createdUsers.add(userRepository.save(user));
            
            // TODO: In Phase 2, email the temporary password to the user
            System.out.println("User Created: " + dto.getUsername() + " | Temp Password: " + tempPassword);
        }
        
        return createdUsers;
    }
    
    public List<User> getOrganizationUsers(Long orgId) {
        // This would be a paginated repo call in Phase 2
        return userRepository.findAll().stream()
                .filter(u -> u.getOrganization() != null && u.getOrganization().getId().equals(orgId))
                .toList();
    }
}

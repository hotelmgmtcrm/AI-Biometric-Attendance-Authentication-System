package com.biotrack.config;

import com.biotrack.core.entities.User;
import com.biotrack.core.entities.Organization;
import com.biotrack.core.enums.Role;
import com.biotrack.core.repositories.UserRepository;
import com.biotrack.core.repositories.OrganizationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    OrganizationRepository organizationRepository;

    @Autowired
    PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        if (organizationRepository.count() == 0) {
            Organization org = new Organization();
            org.setName("BioTrack HQ");
            org.setDomain("biotrack.ai");
            org.setActive(true);
            organizationRepository.save(org);
            System.out.println(">>> SEED DATA LOADED: Org BioTrack HQ");
        }

        Organization org = organizationRepository.findAll().get(0);
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@biotrack.ai");
            admin.setPassword(encoder.encode("password"));
            admin.setRole(Role.SUPER_ADMIN);
            admin.setActive(true);
            admin.setOrganization(org);
            userRepository.save(admin);
            System.out.println(">>> SEED DATA LOADED: admin / password");
        }
    }
}

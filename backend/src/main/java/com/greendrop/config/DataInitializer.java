package com.greendrop.config;

import com.greendrop.model.User;
import com.greendrop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create test users if they don't exist
        if (userRepository.findByEmail("test@example.com").isEmpty()) {
            User testUser = new User("test@example.com", passwordEncoder.encode("password123"), "Test User");
            testUser.setPoints(100);
            userRepository.save(testUser);
            System.out.println("Created test user: test@example.com / password123");
        }

        if (userRepository.findByEmail("admin@greendrop.com").isEmpty()) {
            User adminUser = new User("admin@greendrop.com", passwordEncoder.encode("admin123"), "Admin User");
            adminUser.setPoints(500);
            userRepository.save(adminUser);
            System.out.println("Created admin user: admin@greendrop.com / admin123");
        }
    }
}
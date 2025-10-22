package com.greendrop.service;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.UserRecord;
import com.greendrop.model.User;
import com.greendrop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    public User registerUser(User user) throws FirebaseAuthException {
        // Encode the password before saving
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        // Use email as UID for now
        user.setUid(user.getEmail());
        return userRepository.save(user);
    }

    public Map<String, String> loginUser(User user) throws Exception {
        // Find user by email
        User existingUser = userRepository.findByEmail(user.getEmail()).orElse(null);

        if (existingUser == null) {
            // Auto-create user on first login with provided credentials
            User newUser = new User();
            newUser.setEmail(user.getEmail());
            newUser.setName(user.getName() != null ? user.getName() : "");
            // Encode and store the password
            if (user.getPassword() != null) {
                newUser.setPassword(passwordEncoder.encode(user.getPassword()));
            } else {
                newUser.setPassword("");
            }
            newUser.setPoints(0);
            userRepository.save(newUser);
            existingUser = newUser;
        } else {
            // Check password if existing account has a password
            if (existingUser.getPassword() != null && !existingUser.getPassword().isEmpty()) {
                if (user.getPassword() == null || !passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
                    throw new Exception("Invalid password");
                }
            }
        }

        Map<String, String> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("userId", existingUser.getId().toString());
        response.put("email", existingUser.getEmail());
        response.put("name", existingUser.getName());
        response.put("points", String.valueOf(existingUser.getPoints()));
        return response;
    }

    public User getUserById(String uid) {
        return userRepository.findByEmail(uid).orElse(null);
    }

    // New: verify Firebase ID token and return/create application user
    public Map<String, String> loginWithFirebaseToken(String idToken) throws Exception {
        try {
            com.google.firebase.auth.FirebaseToken decoded = com.google.firebase.auth.FirebaseAuth.getInstance().verifyIdToken(idToken);
            String uid = decoded.getUid();
            String email = decoded.getEmail();

            // Find user by firebaseUid or create a new one
            User appUser = userRepository.findByFirebaseUid(uid).orElse(null);
            if (appUser == null) {
                // Try find by email and attach uid
                appUser = userRepository.findByEmail(email).orElse(null);
                if (appUser == null) {
                    appUser = new User();
                    appUser.setEmail(email);
                    appUser.setName(decoded.getName() != null ? decoded.getName() : "");
                }
                appUser.setFirebaseUid(uid);
                userRepository.save(appUser);
            }

            Map<String, String> response = new java.util.HashMap<>();
            response.put("message", "Login successful");
            response.put("userId", appUser.getId().toString());
            response.put("email", appUser.getEmail());
            response.put("name", appUser.getName());
            return response;
        } catch (com.google.firebase.auth.FirebaseAuthException e) {
            throw new Exception("Invalid Firebase ID token: " + e.getMessage());
        }
    }
}
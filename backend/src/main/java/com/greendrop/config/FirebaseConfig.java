package com.greendrop.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.springframework.context.annotation.Configuration;

import javax.annotation.PostConstruct;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;

@Configuration
public class FirebaseConfig {

    // Initialize Firebase Admin SDK if a service account is available either via
    // GOOGLE_APPLICATION_CREDENTIALS env var or a classpath resource
    @PostConstruct
    public void initialize() {
        try {
            InputStream serviceAccount = null;
            String envPath = System.getenv("GOOGLE_APPLICATION_CREDENTIALS");

            if (envPath != null && !envPath.isEmpty() && Files.exists(Paths.get(envPath))) {
                serviceAccount = new FileInputStream(envPath);
            } else {
                serviceAccount = this.getClass().getClassLoader().getResourceAsStream("firebase-service-account.json");
            }

            if (serviceAccount == null) {
                System.out.println("Firebase service account not found; Firebase Admin not initialized.");
                return;
            }

            if (FirebaseApp.getApps().isEmpty()) {
                FirebaseOptions options = new FirebaseOptions.Builder()
                        .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                        .build();
                FirebaseApp.initializeApp(options);
                System.out.println("Initialized Firebase Admin SDK");
            }
        } catch (IOException e) {
            System.err.println("Failed to initialize Firebase Admin SDK: " + e.getMessage());
        }
    }
}
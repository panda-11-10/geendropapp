Firebase integration (backend)
=================================

This file documents how to enable Firebase Admin SDK locally for the backend.

1) Create a Firebase project and generate a service account JSON
   - Go to Firebase Console → Project Settings → Service accounts → Generate new private key
   - Download the JSON. This file is sensitive; do NOT commit it to source control.

2) Place the JSON locally
   - Option A (recommended): set environment variable `GOOGLE_APPLICATION_CREDENTIALS` to the absolute path of the JSON file.
     Example (PowerShell):
     ```powershell
     $env:GOOGLE_APPLICATION_CREDENTIALS='C:\path\to\firebase-service-account.json'
     mvn spring-boot:run
     ```

   - Option B: copy the JSON to `backend/src/main/resources/firebase-service-account.json`. This is convenient for local dev but still DO NOT commit that file.

3) The backend will attempt to read credentials from `GOOGLE_APPLICATION_CREDENTIALS` first, then from the classpath resource `firebase-service-account.json`.

4) Do not commit the JSON. Add it to your global or repository `.gitignore`.

5) After starting the backend, the `AuthService.loginWithFirebaseToken(String idToken)` method can be used to verify tokens and map to local users.

If you need help generating a test ID token from the frontend, I can provide step-by-step instructions.
# Firebase Integration for GreenDrop

## Overview
This document outlines the integration of Firebase services within the GreenDrop application, which focuses on plastic bottle recycling. Firebase provides a robust backend solution for user authentication, data storage, and real-time updates, making it an ideal choice for this project.

## Firebase Setup

1. **Create a Firebase Project**
   - Go to the [Firebase Console](https://console.firebase.google.com/).
   - Click on "Add project" and follow the prompts to create a new project named "GreenDrop".

2. **Add Firebase Authentication**
   - In the Firebase console, navigate to the "Authentication" section.
   - Click on "Get Started" and enable the desired sign-in methods (e.g., Email/Password).

3. **Add Firestore Database**
   - Navigate to the "Firestore Database" section.
   - Click on "Create database" and choose the appropriate security rules for your application.

4. **Generate Service Account Key**
   - Go to "Project Settings" > "Service accounts".
   - Click on "Generate new private key" to download the `firebase-service-account.json` file.
   - Place this file in the `backend/src/main/resources/` directory.

## Backend Integration

### Dependencies
Add the following dependencies to your `pom.xml` for Firebase Admin SDK:

```xml
<dependency>
    <groupId>com.google.firebase</groupId>
    <artifactId>firebase-admin</artifactId>
    <version>8.1.0</version>
</dependency>
```

### Firebase Configuration
In `FirebaseConfig.java`, initialize Firebase with the service account credentials:

```java
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.FileInputStream;
import java.io.IOException;

@Configuration
public class FirebaseConfig {

    @Bean
    public void firebaseInit() throws IOException {
        FileInputStream serviceAccount =
                new FileInputStream("src/main/resources/firebase-service-account.json");

        FirebaseOptions options = new FirebaseOptions.Builder()
                .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                .setDatabaseUrl("https://<YOUR-FIREBASE-PROJECT-ID>.firebaseio.com")
                .build();

        FirebaseApp.initializeApp(options);
    }
}
```

### User Authentication
In `AuthService.java`, implement methods for user registration and login using Firebase Authentication:

```java
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.UserRecord;

public class AuthService {

    public UserRecord createUser(String email, String password) throws FirebaseAuthException {
        UserRecord.CreateRequest request = new UserRecord.CreateRequest()
                .setEmail(email)
                .setPassword(password);
        return FirebaseAuth.getInstance().createUser(request);
    }

    // Additional methods for login and user management
}
```

## Frontend Integration

### Firebase Configuration
In `firebaseConfig.js`, add your Firebase project configuration:

```javascript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
```

## Conclusion
Integrating Firebase into the GreenDrop application provides a seamless user experience for authentication and data management. Ensure to follow best practices for security and data handling as you develop the application further.
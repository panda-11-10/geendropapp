# GreenDrop Architecture

## Overview
GreenDrop is a web application designed to facilitate the recycling of plastic bottles. The application aims to make recycling seamless and rewarding for users, encouraging sustainable practices through gamification and instant rewards. The architecture of GreenDrop is divided into three main components: the backend, the web client, and the admin panel.

## Architecture Components

### 1. Backend
The backend is built using Spring Boot, providing a robust framework for developing RESTful APIs. It handles user authentication, bottle scanning, and reward management. Key components include:

- **GreenDropApplication.java**: The main entry point for the Spring Boot application.
- **Controllers**:
  - **AuthController**: Manages user authentication and registration.
  - **ScanController**: Processes bottle scanning requests and classifies bottles.
  - **RewardsController**: Handles reward points calculation and redemption.
- **Services**:
  - **AuthService**: Contains business logic for user authentication.
  - **ScanService**: Processes scanned data and interacts with the bottle classification logic.
  - **RewardsService**: Manages reward points and user achievements.
- **Models**:
  - **User**: Represents user details.
  - **ScanRecord**: Represents a record of scanned bottles.
  - **RewardTransaction**: Represents transactions for redeeming rewards.
- **Repositories**:
  - **UserRepository**: Accesses user data.
  - **ScanRepository**: Accesses scan records.
- **Utilities**:
  - **BottleClassifier**: Classifies bottles based on size and material.
- **Configuration**:
  - **FirebaseConfig**: Configures Firebase services for Firestore integration.
  - **SecurityConfig**: Configures security settings for authentication.

### 2. Web Client
The web client is developed using React, providing a modern and responsive user interface. Key components include:

- **App.js**: The main application component that sets up routing.
- **CameraScanner.js**: Provides a webcam interface for scanning bottles.
- **Login.js**: Handles user login functionality.
- **Wallet.js**: Displays the user's wallet and reward points.
- **Leaderboard.js**: Displays the leaderboard based on user achievements.

### 3. Admin Panel
The admin panel is built using Vaadin, allowing administrators to manage user data and monitor recycling activities. Key components include:

- **AdminApplication.java**: The main entry point for the Vaadin admin application.
- **Views**:
  - **LeaderboardView**: Displays the leaderboard for users.
  - **AchievementsView**: Displays user achievements.
- **Service**:
  - **AdminService**: Contains business logic for managing admin functionalities.

## Database and Firebase Integration
The application uses Firebase for user authentication and Firestore for storing user data, scan records, and reward transactions. The integration is handled through the FirebaseConfig class in the backend.

## Deployment
GreenDrop can be deployed on cloud platforms that support Java applications, such as Heroku or AWS. The deployment process is documented in the `deployment.md` file.

## Conclusion
The architecture of GreenDrop is designed to provide a seamless and rewarding recycling experience for users while ensuring secure and efficient management of data through a well-structured backend and user-friendly frontend.
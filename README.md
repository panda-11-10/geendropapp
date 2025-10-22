# GreenDrop

GreenDrop is a web application designed to facilitate the recycling of plastic bottles. The application aims to make recycling seamless and rewarding for users, encouraging sustainable practices through gamification and user engagement.

## Features

- **User Authentication**: Secure login and registration using Firebase Authentication.
- **Bottle Scanning**: Utilize webcam functionality to scan plastic bottles and classify them by size and material.
- **Rewards System**: Users earn instant rewards for scanning bottles, which can be redeemed at local stores and partners.
- **Gamification**: Leaderboards, streaks, and achievements to motivate users to recycle consistently.
- **User Wallet**: A dedicated section for users to view their rewards and redeem points.

## Project Structure

The project is divided into three main components:

1. **Backend**: Built with Spring Boot, responsible for handling business logic, user authentication, and managing rewards.
   - Java code is organized into controllers, services, models, and repositories.
   - Firebase integration for user management and data storage.

2. **Web Client**: A React-based frontend application that provides a user-friendly interface for interacting with the backend.
   - Components for scanning bottles, user login, viewing rewards, and displaying leaderboards.

3. **Vaadin Admin**: An admin panel for managing users, rewards, and viewing analytics related to recycling activities.

## Getting Started

### Prerequisites

- Java 11 or higher
- Maven
- Node.js and npm
- Firebase account for authentication and database services

### Setup Instructions

1. **Clone the Repository**:
   ```
   git clone <repository-url>
   cd GreenDrop
   ```

2. **Backend Setup**:
   - Navigate to the `backend` directory.
   - Update the `application.yml` file with your Firebase credentials and database settings.
   - Run the backend application:
     ```
     mvn spring-boot:run
     ```

3. **Web Client Setup**:
   - Navigate to the `web-client` directory.
   - Install dependencies:
     ```
     npm install
     ```
   - Start the web client:
     ```
     npm start
     ```

4. **Vaadin Admin Setup**:
   - Navigate to the `vaadin-admin` directory.
   - Run the admin application:
     ```
     mvn spring-boot:run
     ```

## Documentation

For detailed information on architecture, Firebase integration, and deployment instructions, please refer to the `docs` directory.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
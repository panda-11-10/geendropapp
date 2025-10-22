# GreenDrop Web Client

Welcome to the GreenDrop web client! This application is designed to facilitate the recycling of plastic bottles by providing a seamless and rewarding experience for users. Below are the details on how to set up and run the application.

## Features

- **User Authentication**: Secure login and registration using Firebase Authentication.
- **Bottle Scanning**: Use your webcam to scan plastic bottles and classify them by size and material.
- **Rewards System**: Earn points for recycling, view your wallet, and redeem rewards at local stores.
- **Leaderboards**: Compete with other users based on recycling achievements and maintain streaks.

## Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Firebase account for authentication and database services

## Getting Started

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd GreenDrop/web-client
   ```

2. **Install Dependencies**:
   Run the following command to install the required npm packages:
   ```bash
   npm install
   ```

3. **Firebase Configuration**:
   - Create a Firebase project and enable Authentication.
   - Add your Firebase configuration to `src/firebase/firebaseConfig.js`.

4. **Run the Application**:
   Start the development server with:
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:3000`.

## Directory Structure

- **public/**: Contains the static files, including the main HTML file.
- **src/**: Contains the React application source code.
  - **components/**: Contains React components for various functionalities.
  - **firebase/**: Contains Firebase configuration and initialization.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to the Firebase team for providing excellent tools for authentication and database management.
- Special thanks to the open-source community for their contributions and support.
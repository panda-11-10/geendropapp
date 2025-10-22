# Deployment Instructions for GreenDrop

## Prerequisites
Before deploying the GreenDrop application, ensure you have the following installed:
- Java Development Kit (JDK) 11 or higher
- Apache Maven
- Node.js and npm (for the web client)
- Firebase account and project set up

## Backend Deployment

1. **Clone the Repository**
   Clone the GreenDrop repository from your version control system.

   ```bash
   git clone <repository-url>
   cd GreenDrop/backend
   ```

2. **Configure Firebase**
   - Place your `firebase-service-account.json` file in the `src/main/resources` directory.
   - Update the `application.yml` file with your Firebase project settings.

3. **Build the Backend**
   Use Maven to build the backend application.

   ```bash
   mvn clean install
   ```

4. **Run the Backend**
   Start the Spring Boot application.

   ```bash
   mvn spring-boot:run
   ```

   The backend will run on `http://localhost:8080` by default.

## Frontend Deployment

1. **Navigate to the Web Client Directory**
   Change to the web-client directory.

   ```bash
   cd ../web-client
   ```

2. **Install Dependencies**
   Install the required npm packages.

   ```bash
   npm install
   ```

3. **Configure Firebase**
   Update the `firebaseConfig.js` file with your Firebase project settings.

4. **Run the Frontend**
   Start the React application.

   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000` by default.

## Accessing the Application
Once both the backend and frontend are running, you can access the GreenDrop application by navigating to `http://localhost:3000` in your web browser.

## Additional Notes
- Ensure that your Firebase rules allow read and write access as needed for the application.
- For production deployment, consider using a cloud service provider (e.g., AWS, Google Cloud) to host your backend and frontend applications.
- Monitor logs for both backend and frontend for any issues during deployment.

## Conclusion
You have successfully deployed the GreenDrop application. Encourage users to start recycling and earning rewards!
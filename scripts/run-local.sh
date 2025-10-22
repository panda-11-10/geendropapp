#!/bin/bash

# Navigate to the backend directory and run the Spring Boot application
cd ../backend
mvn spring-boot:run &

# Navigate to the web-client directory and start the React application
cd ../web-client
npm start &

# Wait for a few seconds to ensure both applications are up
sleep 5

echo "GreenDrop application is running locally!"
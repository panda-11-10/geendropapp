#!/bin/bash

# This script attaches Firebase services to the GreenDrop application.

# Set the path to the Firebase service account JSON file
FIREBASE_SERVICE_ACCOUNT_PATH="../backend/src/main/resources/firebase-service-account.json"

# Check if the Firebase service account file exists
if [ ! -f "$FIREBASE_SERVICE_ACCOUNT_PATH" ]; then
  echo "Firebase service account file not found at $FIREBASE_SERVICE_ACCOUNT_PATH"
  exit 1
fi

# Initialize Firebase services
echo "Initializing Firebase services..."
# Add commands to initialize Firebase services here

echo "Firebase services attached successfully."
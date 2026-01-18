# Firebase Setup Instructions

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard:
   - Enter project name
   - Enable/disable Google Analytics (optional)
   - Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

## Step 3: Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select a location (choose closest to your users)
5. Click **Enable**

### Firestore Security Rules (for production)

Update your Firestore rules to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Mentors can read/write their own data
    match /mentors/{mentorId} {
      allow read, write: if request.auth != null && request.auth.uid == mentorId;
    }
    
    // Users can create and read their own assessments
    match /assessments/{assessmentId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Contact form submissions (authenticated users only)
    match /contacts/{contactId} {
      allow create: if request.auth != null;
      allow read: if false; // Only admins can read
    }
  }
}
```

## Step 4: Get Firebase Configuration

1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Select **Project settings**
3. Scroll down to **Your apps** section
4. Click the **Web** icon (`</>`) to add a web app
5. Register your app with a nickname (e.g., "Career Discovery Platform")
6. Copy the Firebase configuration object

## Step 5: Update Firebase Config in Your Project

1. Open `src/config/firebase.js`
2. Replace the placeholder values with your actual Firebase config:

```javascript
export const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

## Step 6: Test the Integration

1. Start your local server: `python -m http.server 8000`
2. Open `http://localhost:8000`
3. Try registering a new user
4. Check Firebase Console:
   - **Authentication** → Should show the new user
   - **Firestore Database** → Should show user document in `users` collection

## Firestore Collections Structure

Your Firestore database will have these collections:

### `users`
- Document ID: User's UID
- Fields: name, email, age, gender, state, city, contact, screenVisibility, screenReader, preferredLanguage, createdAt

### `mentors`
- Document ID: Mentor's UID
- Fields: name, email, relation, phone, createdAt

### `assessments`
- Document ID: Auto-generated
- Fields: userId, name, age, interests (array), responses (object), freeText, completedAt, timestamp

### `contacts`
- Document ID: Auto-generated
- Fields: name, email, subject, message, submittedAt, timestamp

## Troubleshooting

### CORS Errors
- Make sure you're running the site through a local server (not opening HTML file directly)
- Check that Firebase config is correct

### Authentication Errors
- Verify Email/Password is enabled in Firebase Console
- Check browser console for specific error messages

### Firestore Permission Errors
- Make sure Firestore is enabled
- Check security rules match your needs
- For development, you can use test mode (allows read/write for 30 days)

### Module Import Errors
- Ensure you're using ES6 modules (`type="module"` in script tag)
- Check that all import paths are correct

## Next Steps

After Firebase is set up:
1. Test user registration
2. Test user login
3. Test assessment submission
4. Verify data appears in Firestore
5. Update security rules for production use

# Test User Setup for Firebase Authentication

## Problem
When trying to login, you're getting a Firebase error. This is likely because:
1. The test user doesn't exist in Firebase Authentication
2. Firebase Authentication is not properly configured
3. The user credentials are incorrect

## Solution: Create a Test User

### Option 1: Create Test User via Registration (Recommended)

1. **Start your local server:**
   ```bash
   python -m http.server 8000
   ```

2. **Open the website:**
   ```
   http://localhost:8000
   ```

3. **Register a new test user:**
   - Click "Register" in the top navigation
   - Fill in the registration form:
     - **Name:** Test User
     - **Age:** 25
     - **Gender:** (Select any)
     - **State:** (Select any)
     - **City:** (Enter any city)
     - **Contact:** +911234567890
     - **Email:** `test@example.com` (or any email you prefer)
     - **Password:** `test1234` (or any password you prefer - minimum 6 characters)
     - **Screen Visibility:** (Select any)
     - **Screen Reader:** (Check if needed)
     - **Preferred Language:** (Select any)
   - Click "Create Account"
   - You should be automatically logged in and redirected to the dashboard

4. **Verify in Firebase Console:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project: `dis-proj`
   - Go to **Authentication** → **Users**
   - You should see your test user listed

### Option 2: Create Test User via Firebase Console

1. **Go to Firebase Console:**
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Select your project: `dis-proj`

2. **Navigate to Authentication:**
   - Click on **Authentication** in the left sidebar
   - Click on **Users** tab

3. **Add a new user:**
   - Click **Add user** button
   - Enter:
     - **Email:** `test@example.com`
     - **Password:** `test1234`
   - Click **Add user**

4. **Create User Document in Firestore:**
   - Go to **Firestore Database** in Firebase Console
   - Click on **users** collection (or create it if it doesn't exist)
   - Click **Add document**
   - Use the **User UID** from Authentication as the document ID
   - Add these fields:
     ```json
     {
       "uid": "USER_UID_FROM_AUTH",
       "name": "Test User",
       "email": "test@example.com",
       "age": 25,
       "gender": "Other",
       "state": "Delhi",
       "city": "New Delhi",
       "contact": "+911234567890",
       "screenVisibility": "Normal",
       "screenReader": false,
       "preferredLanguage": "English",
       "isMentor": false,
       "createdAt": "2024-01-01T00:00:00.000Z"
     }
     ```
   - Click **Save**

5. **Test Login:**
   - Go back to your website
   - Click "Login"
   - Enter:
     - **Email:** `test@example.com`
     - **Password:** `test1234`
   - Click "Login"
   - You should be redirected to the dashboard

## Troubleshooting

### Error: "Firebase: Error (auth/user-not-found)"
- **Solution:** The user doesn't exist. Create the user using Option 1 or Option 2 above.

### Error: "Firebase: Error (auth/wrong-password)"
- **Solution:** The password is incorrect. Either:
  - Reset the password in Firebase Console (Authentication → Users → Select user → Reset password)
  - Or create a new user with a known password

### Error: "Firebase: Error (auth/invalid-email)"
- **Solution:** The email format is invalid. Use a valid email format like `test@example.com`

### Error: "Firebase: Error (auth/email-already-in-use)"
- **Solution:** The email is already registered. Either:
  - Use a different email
  - Or login with the existing account

### Error: "Firebase: Error (auth/network-request-failed)"
- **Solution:** Check your internet connection and Firebase configuration in `src/config/firebase.js`

### Error: "Firebase: Error (auth/too-many-requests)"
- **Solution:** Too many failed login attempts. Wait a few minutes and try again.

### User exists in Authentication but login fails
- **Check:** Make sure the user document exists in Firestore `users` collection
- **Check:** Verify the UID in Firestore matches the UID in Authentication

## Quick Test Credentials

After creating a test user, you can use these credentials:

```
Email: test@example.com
Password: test1234
```

**Note:** Replace these with your actual test user credentials if you used different values.

## Verify Firebase Configuration

Make sure your Firebase configuration in `src/config/firebase.js` matches your Firebase project:

1. Go to Firebase Console → Project Settings → General
2. Scroll to "Your apps" section
3. Find your web app configuration
4. Compare with `src/config/firebase.js`

The configuration should look like:
```javascript
export const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "dis-proj.firebaseapp.com",
    projectId: "dis-proj",
    storageBucket: "dis-proj.firebasestorage.app",
    messagingSenderId: "254036652246",
    appId: "1:254036652246:web:...",
    measurementId: "G-..."
};
```

## Still Having Issues?

1. **Check Browser Console:**
   - Press F12 to open Developer Tools
   - Go to Console tab
   - Look for any error messages
   - Share the error message for further troubleshooting

2. **Check Firebase Console:**
   - Verify Authentication is enabled
   - Verify Email/Password provider is enabled
   - Check Firestore Database is created and in test mode

3. **Verify Network:**
   - Make sure you're connected to the internet
   - Check if Firebase services are accessible (not blocked by firewall)

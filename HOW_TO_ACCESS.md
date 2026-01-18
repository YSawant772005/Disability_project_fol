# How to Access Your Website

## Step-by-Step Instructions

1. **The server is already running** on port 8000

2. **Open your web browser** (Chrome, Firefox, Edge, etc.)

3. **Type this URL in the address bar:**
   ```
   http://localhost:8000
   ```
   OR
   ```
   http://127.0.0.1:8000
   ```

4. **Press Enter** - The website should load!

## If the Page Doesn't Load:

### Check 1: Is the server running?
- Look at your terminal/command prompt
- You should see: `Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...`
- If you don't see this, the server might not be running

### Check 2: Try these URLs:
- `http://localhost:8000`
- `http://127.0.0.1:8000`
- `http://0.0.0.0:8000`

### Check 3: Check browser console for errors
- Press `F12` to open Developer Tools
- Click on the "Console" tab
- Look for any red error messages
- Common issues:
  - CORS errors (if opening file directly instead of through server)
  - Module import errors

### Check 4: Make sure you're using the server
- **DON'T** just double-click `index.html` to open it
- **DO** use the server URL: `http://localhost:8000`

## If You Need to Restart the Server:

1. **Stop the current server:**
   - In the terminal where it's running, press `Ctrl + C`

2. **Start it again:**
   ```bash
   python -m http.server 8000
   ```

3. **Then open:** `http://localhost:8000` in your browser

## What You Should See:

- A homepage with "Discover your strengths. Plan your future."
- Navigation menu at the top
- Success stories section
- "How It Works" section
- Footer at the bottom

## Test Login:

**Important:** Before you can login, you need to create a test user in Firebase. See `TEST_USER_SETUP.md` for detailed instructions.

### Quick Steps:
1. **First, register a new user:**
   - Click "Register" in the top right
   - Fill in the registration form
   - Use email: `test@example.com` and password: `test1234` (or any credentials you prefer)
   - Click "Create Account"
   - You'll be automatically logged in

2. **Or create user via Firebase Console:**
   - See `TEST_USER_SETUP.md` for detailed instructions

3. **Then login:**
   - Click "Login" in the top right
   - Use the email and password you registered with
   - You'll be redirected to the dashboard

**Note:** If you get a Firebase error, the test user doesn't exist yet. Create one using the steps above or see `TEST_USER_SETUP.md` for troubleshooting.

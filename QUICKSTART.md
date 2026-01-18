# Quick Start Guide

## Running the Application

### Method 1: Using Python (Recommended for quick testing)

1. Open a terminal/command prompt
2. Navigate to the project directory:
   ```bash
   cd "C:\DIS PROJ"
   ```
3. Start a simple HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Or Python 2
   python -m SimpleHTTPServer 8000
   ```
4. Open your browser and go to: `http://localhost:8000`

### Method 2: Using Node.js

1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open your browser and go to: `http://localhost:8000`

### Method 3: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Testing the Application

### Test User Credentials
- **Email**: test@example.com
- **Password**: test1234

### Key Features to Test

1. **Home Page**: Browse success stories and learn about the platform
2. **Registration**: 
   - Try registering as a user
   - Try registering with a mentor/guardian
3. **Login**: Use the test credentials above
4. **Assessment**: Complete the multi-step assessment
5. **Results**: View personalized career recommendations
6. **Career Paths**: Explore detailed career roadmaps
7. **Success Stories**: Filter and read inspiring stories

## Accessibility Testing

- **Keyboard Navigation**: Try navigating using only Tab, Enter, and Arrow keys
- **Screen Reader**: Test with NVDA (Windows) or VoiceOver (Mac)
- **Focus Indicators**: All interactive elements should show clear focus states
- **Color Contrast**: All text should be readable

## Next Steps for Integration

1. **Firebase Setup**:
   - Replace mock authentication in `src/js/app.js`
   - Set up Firestore database for user data
   - Implement real API calls

2. **ML Model Integration**:
   - Replace rule-based scoring in `src/utils/scoring.js`
   - Add NLP processing for free-text analysis
   - Enhance recommendation engine

3. **Dynamic Content**:
   - Replace mock data in `src/data/mockData.js` with API calls
   - Set up admin panel for managing assessment questions
   - Implement dynamic career path generation

## Troubleshooting

### Module Import Errors
- Make sure you're running a local server (not opening HTML file directly)
- Check browser console for CORS errors

### Styling Issues
- Clear browser cache
- Check that `src/styles/main.css` is loading correctly

### JavaScript Errors
- Open browser developer console (F12)
- Check for any error messages
- Ensure all module imports are correct

## Browser Compatibility

Tested and works on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

For best experience, use a modern browser with ES6 module support.

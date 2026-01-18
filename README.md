# Career Discovery Platform

An accessible, responsive web application for a disability-focused career and assessment platform.

## Features

- **Accessible Design**: WCAG-compliant with keyboard navigation, screen reader support, and proper ARIA labels
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Assessment Tool**: Multi-step assessment to identify strengths and career paths
- **Career Recommendations**: Personalized career suggestions based on assessment results
- **Success Stories**: Inspiring stories from people with disabilities
- **Resource Access**: Information about courses, training, and government schemes

## Project Structure

```
.
├── index.html              # Main HTML file
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/              # Page components
│   │   ├── Home.js
│   │   ├── Register.js
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── Assessment.js
│   │   ├── Results.js
│   │   ├── CareerPath.js
│   │   ├── SuccessStories.js
│   │   ├── About.js
│   │   └── Contact.js
│   ├── data/               # Mock data
│   │   └── mockData.js
│   ├── utils/              # Utility functions
│   │   └── scoring.js
│   ├── styles/             # CSS styles
│   │   └── main.css
│   └── js/                 # Main application logic
│       └── app.js
└── README.md
```

## Getting Started

### Option 1: Simple HTTP Server (Python)

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

### Option 2: Node.js HTTP Server

```bash
npx http-server -p 8000
```

### Option 3: VS Code Live Server

Use the Live Server extension in VS Code to run the project.

## Testing

For testing purposes, use these credentials:
- **Email**: test@example.com
- **Password**: test1234

## TODO: Integration Points

The following areas are marked for future integration:

1. **Firebase Integration**: 
   - User authentication
   - Database for user profiles, assessments, and results
   - File storage for documents

2. **ML/NLP Models**:
   - Replace rule-based scoring in `src/utils/scoring.js` with ML models
   - Implement natural language processing for free-text analysis
   - Enhanced career recommendation engine

3. **API Endpoints**:
   - Replace mock data in `src/data/mockData.js` with real API calls
   - Assessment question management
   - Dynamic career path generation

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- High contrast colors
- Screen reader friendly
- Minimum touch target sizes (44x44px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational and development purposes.

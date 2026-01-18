# Complete Implementation Plan - Assessment System Enhancement

## Overview
This document outlines all changes and additions required for the enhanced assessment system with user authentication, pre-assessment forms, domain extraction, gesture fixes, and Firestore-ready question system.

---

## TASK 1: DOMAIN EXTRACTION FROM WORD FILES

### Files to Create:
1. **`assessment/js/domain-extractor.js`** - Service to extract and parse domains from Word documents
2. **`assessment/js/word-parser.js`** - Helper for parsing Word document content (if needed server-side)

### Implementation Approach:
- Since Word documents cannot be directly parsed in browser JavaScript, we'll:
  1. Create a manual domain mapping based on common career domains
  2. Provide a service that can be extended to parse Word files server-side
  3. Store extracted domains in Firestore for dynamic loading

### Domains to Extract (Manual Mapping):
Based on standard career guidance for disabilities, domains include:
- Education & Academia
- IT & Technology  
- Media & Entertainment
- Government & Civil Services
- Business & Entrepreneurship
- Sports & Adaptive Fitness
- Arts & Creative Fields
- Gaming & Esports
- Finance & Accounting
- NGOs & Social Impact
- Research & Academia
- Content Creation
- Skill-Based & Vocational
- Freelancing & Remote Work
- Health, Wellness & Advocacy

### Code Changes:
- Update `career-mapper.js` to load domains from Firestore
- Add domain extraction service
- Update `career-domains.html` to filter by assessment results

---

## TASK 2: PRE-ASSESSMENT USER DETAILS FORM

### Files to Create:
1. **`assessment/pre-assessment-form.html`** - Standalone form page (optional)
2. **Update `assessment.html`** - Add form before assessment starts

### Form Fields:
- **Full Name** (text input, required)
- **Age** (number input, required, min: 13, max: 100)
- **Interests** (multi-select checkboxes or tags):
  - Technology
  - Education
  - Arts & Creative
  - Business
  - Healthcare
  - Sports
  - Media & Entertainment
  - Government Services
  - Social Work
  - Research
  - "Not sure" option
- **Future Career Ideas** (textarea, optional)
- **Additional Details** (textarea, optional):
  - Location preference
  - Work environment preference
  - Any other relevant information

### Logic:
- If interests selected → Filter domains by interests + disability results
- If "Not sure" → Show all domains filtered only by disability
- Form data stored in Firestore linked to user UID

### Code Changes:
- Add form step before assessment in `assessment.html`
- Create form validation
- Store form data in Firestore with user UID
- Update domain filtering logic in `career-mapper.js`

---

## TASK 3: DATA HANDLING & USER LINKING (CRITICAL)

### Firestore Collections Structure:

#### Collection: `assessments`
```javascript
{
  userId: string,              // Firebase Auth UID (REQUIRED)
  assessmentId: string,        // Unique assessment ID
  preAssessmentData: {
    fullName: string,
    age: number,
    interests: array,
    careerIdeas: string,
    additionalDetails: string
  },
  universalAnswers: array,     // 40 universal question answers
  detectedDisabilities: array, // Detected disabilities from screening
  disabilityAnswers: object,   // Detailed answers per disability
  assessmentResults: array,    // Final results with severity
  careerPaths: object,         // Generated career paths
  completedAt: timestamp,
  createdAt: timestamp
}
```

#### Collection: `userProfiles`
```javascript
{
  userId: string,              // Firebase Auth UID (primary key)
  email: string,
  name: string,
  assessments: array,          // Array of assessment IDs
  createdAt: timestamp,
  lastAssessmentAt: timestamp
}
```

### Security Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own assessments
    match /assessments/{assessmentId} {
      allow read, write: if request.auth != null && 
                            resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
    }
    
    // Users can only access their own profile
    match /userProfiles/{userId} {
      allow read, write: if request.auth != null && 
                            request.auth.uid == userId;
    }
  }
}
```

### Code Changes:
- Update `firebase-service.js` to require authentication
- Remove guest user fallback
- Add user profile creation/update
- Link all data to authenticated user UID
- Add assessment ID generation
- Update all Firestore writes to include userId

---

## TASK 4: FIX HAND-GESTURE / WEBCAM ISSUE

### Current Problem:
- Head movement and noise detected as Yes/No
- Low confidence predictions accepted
- No gesture validation

### Solution:
1. **Increase Confidence Threshold**: From 0.65 to 0.85
2. **Add Gesture Validation**: Require consistent gesture for multiple frames
3. **Improve Neutral Detection**: Better filtering of non-gestures
4. **Add Confidence Display**: Show user confidence level
5. **Require Hold Time**: Increase hold time for gesture confirmation

### Code Changes in `assessment.html`:
- Update `CONFIDENCE_THRESHOLD` from 0.65 to 0.85
- Add gesture consistency check (require 5+ consecutive frames)
- Improve neutral detection logic
- Add visual feedback for confidence level
- Increase `HOLD_TIME_MS` if needed

---

## TASK 5: FUTURE-READY ASSESSMENT QUESTIONS

### Current State:
- Questions hard-coded in JavaScript arrays
- Not scalable for database-driven questions

### Target State:
- Questions fetched from Firestore
- Dynamic question loading
- Question versioning support
- Fallback to hard-coded questions if Firestore unavailable

### Firestore Structure:

#### Collection: `assessmentQuestions`
```javascript
{
  questionId: string,
  questionType: 'universal' | 'disability-specific',
  disabilityKey: string,        // For disability-specific questions
  questionText: string,
  questionNumber: number,
  weight: number,               // For scoring
  isActive: boolean,
  version: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Code Changes:
1. **Create `assessment/js/question-service.js`**:
   - `loadQuestions()` - Fetch from Firestore
   - `getUniversalQuestions()` - Get 40 universal questions
   - `getDisabilityQuestions(disabilityKey)` - Get disability-specific questions
   - Fallback to hard-coded questions

2. **Update `assessment.html`**:
   - Replace hard-coded question arrays with service calls
   - Add loading state for questions
   - Cache questions in memory after first load

3. **Maintain Backward Compatibility**:
   - Keep hard-coded questions as fallback
   - Graceful degradation if Firestore unavailable

---

## FILE-WISE CHANGES SUMMARY

### New Files to Create:

1. **`assessment/js/domain-extractor.js`**
   - Domain extraction service
   - Firestore integration for domain storage

2. **`assessment/js/question-service.js`**
   - Question loading from Firestore
   - Fallback to hard-coded questions

3. **`assessment/js/user-service.js`**
   - User profile management
   - Assessment linking to users

4. **`assessment/pre-assessment-form.html`** (Optional)
   - Standalone form page

### Files to Modify:

1. **`assessment/assessment.html`**
   - Add pre-assessment form step
   - Fix gesture detection thresholds
   - Integrate question service
   - Update Firebase service calls
   - Require authentication

2. **`assessment/js/firebase-service.js`**
   - Require authentication (remove guest fallback)
   - Add user profile functions
   - Add assessment ID generation
   - Link all data to user UID

3. **`assessment/js/career-mapper.js`**
   - Add interest-based filtering
   - Load domains from Firestore (with fallback)
   - Filter by user interests + disabilities

4. **`assessment/career-domains.html`**
   - Filter domains by interests
   - Show interest-matched domains first

---

## IMPLEMENTATION STEPS

### Step 1: Authentication Integration
1. Update `firebase-service.js` to require auth
2. Add auth check in `assessment.html`
3. Redirect to login if not authenticated

### Step 2: Pre-Assessment Form
1. Add form HTML in `assessment.html`
2. Add form validation
3. Store form data in Firestore
4. Link to user UID

### Step 3: Domain Extraction & Filtering
1. Create domain extractor service
2. Add manual domain mapping
3. Update career mapper for interest filtering
4. Update domain display logic

### Step 4: Gesture Detection Fix
1. Update confidence thresholds
2. Add gesture consistency check
3. Improve neutral detection
4. Test gesture accuracy

### Step 5: Question Service
1. Create question service
2. Add Firestore question structure
3. Update assessment.html to use service
4. Add fallback mechanism

### Step 6: Testing & Validation
1. Test authentication flow
2. Test form submission
3. Test domain filtering
4. Test gesture detection
5. Test question loading

---

## ACCESSIBILITY REQUIREMENTS

All implementations must:
- Be WCAG 2.1 AA compliant
- Support keyboard navigation
- Work with screen readers
- Use semantic HTML
- Provide clear error messages
- Support high contrast mode
- Use simple, clear language

---

## SECURITY REQUIREMENTS

- All Firestore operations require authentication
- User can only access their own data
- Input validation on all forms
- Sanitize user inputs
- Use Firebase security rules
- No sensitive data in localStorage

---

## FUTURE SCALABILITY

- Questions stored in Firestore for easy updates
- Domains can be updated without code changes
- Multiple assessments per user supported
- Assessment versioning support
- Analytics-ready data structure

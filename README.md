# Inclusive Career Discovery Platform

An accessibility-first, WCAG 2.1â€“aligned web application designed to help differently-abled individuals assess functional strengths, explore compatible career domains, and access training and government support resources.

---

## Problem Statement

Conventional career guidance and job platforms assume uniform sensory, motor, and cognitive interactionâ€”leaving differently-abled job seekers without structured guidance tailored to their actual functional profile and workplace accommodations.

## Target Users

- **Differently-Abled Students & Job Seekers:** Discover suitable career domains through a low-friction, accessible assessment flow.
- **Career Counselors & Caregivers:** Review domain-level profiles and curated training/government scheme resources.

## Key Features Implemented

- **9-Domain Functional Assessment (`src/utils/scoring.js`):** Evaluates `vision`, `hearing`, `mobility`, `handUse`, `learning`, `communication`, `behavior`, `selfCare`, and `dailyActivities` across a 4-point scale (`Mild`, `Moderate`, `Severe`).
- **Accessible Dark-Theme UI & WCAG 2.1 Focus:** High-contrast dark palette, keyboard navigation, focus states, ARIA landmarks, and dedicated accessibility guidance (`WCAG_2.1_COMPLIANCE_SUMMARY.md`).
- **Career Domain Mapping & Resources:** Multi-step assessment module (`assessment/`) with career-domain mapping (`career-mapper.js`, `domain-extractor.js`), success stories, and Firebase authentication/storage (`src/config/firebase.js`).
- **Hands-Free Gesture Exploration (`assessment/`):** MediaPipe 21-hand-landmark experiment supporting `YES` / `NO` / `IDLE` gesture inputs alongside standard keyboard/mouse controls.

## Architecture & Repository Layout

- `index.html` & `src/` â€” Modular HTML/CSS/JS SPA (`Home`, `Assessment`, `Results`, `CareerPath`, `Dashboard`, `Resources`, `SuccessStories`, `Accessibility`) + Firebase services (`authService.js`, `dbService.js`).
- `assessment/` â€” Standalone multi-page assessment & domain-mapper flow (`assessment.html`, `career-domains.html`, `career-paths.html`, `js/career-mapper.js`).
- `docs/` / root guides â€” WCAG 2.1 compliance documentation and Firebase setup instructions.

## Local Setup

```bash
npm install
npm start
# Serves locally at http://127.0.0.1:8000
```

Configure Firebase credentials in `src/config/firebase.js` (see `FIREBASE_SETUP.md`) if testing authenticated persistence.

## Known Limitations & Roadmap

- **Rule-Based V1 Scoring:** Current assessment recommendations use deterministic rule-based domain scoring (`src/utils/scoring.js`) rather than an ML model.
- **Frontend Consolidation:** Unifying the root `src/` SPA and `assessment/` static module into a single cohesive navigation flow and removing legacy `.BACKUP` files (cleaned on `docs/portfolio-polish`) is the next engineering milestone.
- **Automated Accessibility CI:** Integrate `axe-core` / Lighthouse CI checks on every pull request.


## My Role & Product Management Contributions (@YSawant772005)

- **Role:** Product Designer & Accessibility Lead (User Empathy -> Inclusive Scoring -> WCAG 2.1 UX)
- **Pragmatic AI Restraint:** Chose transparent, deterministic 9-domain functional scoring (ision, hearing, mobility, handUse, learning, communication, ehavior, selfCare, dailyActivities) over black-box generative AI for career recommendations, reserving MediaPipe 21-hand-landmark vision strictly for optional YES / NO / IDLE gesture accessibility.
- **Accessibility Standards:** Driven by WCAG 2.1 contrast, keyboard navigation, and documented visual accessibility audits (WCAG_2.1_COMPLIANCE_SUMMARY.md).

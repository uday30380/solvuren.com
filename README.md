# Solvuren Healthcare Solutions

Production React + Vite + Tailwind CSS + Firebase web application built from the Google Stitch design system (**Solvuren Healthcare Solutions Portal**).

## Tech Stack

- **Frontend:** React 18, Vite 6, JavaScript, Tailwind CSS 3 (`@tailwindcss/forms`), React Router DOM 6, Lucide React, Framer Motion
- **Backend (Ready to Connect):** Firebase Authentication, Cloud Firestore, Cloud Functions v2

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your Firebase Web App credentials (`VITE_FIREBASE_*`). Never commit `.env` or any Firebase Admin SDK service-account private keys.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Routes Implemented

- `/` — Home
- `/about` — About Us
- `/services` — Services overview (all 6 services)
- `/services/medical-billing-coding` — Medical Billing & Coding
- `/services/revenue-cycle-management` — Revenue Cycle Management (RCM)
- `/services/insurance-verification` — Insurance Verification & Credentialing
- `/services/denial-management` — Denial Management & Appeals
- `/services/patient-representative` — Patient Representative Service
- `/services/medical-scribe` — Medical Scribe
- `/who-we-serve` — Who We Serve (12 medical specialties)
- `/consultation` — Free Consultation form (Firestore `consultations` collection)
- `/contact` — Contact Us form (Firestore `contact_inquiries` collection)
- `/privacy-policy` — Privacy Policy (template — requires legal review before launch)
- `/terms` — Terms & Conditions (template — requires legal review before launch)
- `/admin` — Protected Admin Lead Management Dashboard (Firebase Auth + admin claim/registry)
- `*` — Branded 404 Not Found page

## Firebase Deployment & Admin Setup

1. Enable **Email/Password** authentication and **Cloud Firestore** in the Firebase Console.
2. Deploy Firestore rules and indexes:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```
3. Optional (recommended for server-side duplicate checks and callable validation):
   ```bash
   cd functions && npm install && cd ..
   firebase deploy --only functions
   ```
   Then set `VITE_USE_CLOUD_FUNCTIONS=true` in `.env`.
4. Grant Administrator Access for `/admin`:
   - Create a user in **Firebase Authentication**.
   - Either set custom claim `admin: true` via Firebase Admin SDK (`admin.auth().setCustomUserClaims(uid, { admin: true })`), **or**
   - Create a document at `admins/{uid}` in Cloud Firestore with `{ active: true }`.
   - Client code can never self-assign admin access (`firestore.rules` blocks all writes to `/admins`).

## Editable Placeholders & Official Logo

- Exact brand palette sampled from the official uploaded Solvuren logo: Navy `#00264A` (deep `#001B35`), Teal `#029688` (accessible text `#006B60`, dark-surface accent `#16BDA8`), configured in [`src/styles/tokens.css`](./src/styles/tokens.css).
- Extracted transparent logo assets are stored in `public/images/` (`solvuren-logo.png`, `solvuren-logo-dark.png`, `solvuren-mark.png`, `solvuren-mark-dark.png`) and favicons in `public/favicon.png` and `public/apple-touch-icon.png`.
- Contact details, legal entity name, hours, and effective date are centralized in [`src/data/company.js`](./src/data/company.js).

## Healthcare Data & Compliance Notice

- Public consultation and contact forms are strictly for **business contact inquiries**. Do not collect patient medical records or Protected Health Information (PHI) through public forms.
- Using Firebase alone does not establish HIPAA compliance. Formal HIPAA readiness requires organizational safeguards, risk analysis, workforce policies, and executed Business Associate Agreements (BAAs) with eligible service providers.

# Info'sWorld IT Services Website

Responsive Angular website for Info'sWorld IT Services Pvt. Ltd. and its technology training programmes in Pune.

## Requirements

- Node.js compatible with Angular CLI 16
- Angular CLI 16.2.15
- npm

## Setup

```powershell
npm install
npm start
```

Run these commands from the Angular project directory.

Open `http://localhost:4200/`.

## Production Build

```powershell
npm run build
```

Build output: `dist/infos-world/`.

## Routes

- `/` — Home
- `/about` — About Us
- `/services` — Our Services
- `/training` — Training Programs
- `/training/:courseId` — Course Details
- `/internships` — Internship Programs
- `/why-choose-us` — Why Choose Us
- `/register` — Student Registration
- `/contact` — Contact Us
- `/privacy-policy` — Privacy Policy
- `/terms-and-conditions` — Terms and Conditions

## Architecture

- `core/` — application configuration
- `layouts/` — shared header and footer
- `features/` — route-level website pages
- `models/` — typed course and internship interfaces
- `services/` — course content, form and SEO services

The application uses standalone Angular components and lazy-loaded route components.

## Forms and Integrations

The Contact Us form currently uses a frontend mock service and does not submit to an API. Student Registration uses EmailJS and WhatsApp Click-to-Chat; see [REGISTRATION_NOTIFICATION_SETUP.md](./REGISTRATION_NOTIFICATION_SETUP.md) for setup.

Update public contact details in `src/app/core/app.config.ts` after business approval.

The footer page-visit total uses a Vercel serverless endpoint and Upstash Redis. Configure the server-side Redis environment values before deployment; see [VISITOR_COUNTER_SETUP.md](./VISITOR_COUNTER_SETUP.md).

## Deployment

Build the production output and deploy `dist/infos-world/` to the approved static hosting service. Configure server-side routing so unknown application routes return `index.html` for Angular Router deep links.

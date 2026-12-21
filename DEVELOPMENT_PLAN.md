# Info'sWorld Website — Development Plan

## Status
Phase 1 requirements analysis is complete. Implementation will start only after the user reviews the extracted requirements and sitemap.

## Phase 1 — Requirements Analysis
- [x] Inspect workspace structure.
- [x] Locate reference PDFs.
- [x] Extract readable text from both PDFs.
- [x] Catalog courses, internships, eligibility, benefits and contact details.
- [x] Inspect PDF image resource counts.
- [x] Create requirements, sitemap and development-plan documents.

## Phase 2 — Project Foundation
- Add standalone Angular architecture.
- Configure routes and lazy-loaded feature areas.
- Add centralized app configuration for brand and contact details.
- Create shared models and mock course/internship services.
- Establish global design tokens and responsive styles.

## Phase 3 — Shared Layout
- Create header, mobile navigation, footer and page shell.
- Add accessible skip/navigation behavior.
- Configure SEO metadata service and route title updates.
- Add loading and notification components.

## Phase 4 — Public Pages
- Home
- About Us
- Services
- Training catalogue and course detail
- Internship catalogue
- Why Choose Us
- Privacy Policy
- Terms and Conditions

## Phase 5 — Forms and Actions
- Reactive student registration form.
- Reactive contact form.
- Field validation and user feedback.
- Integration-ready Angular submission service.
- WhatsApp, email and telephone actions.

## Phase 6 — Quality and Responsive Validation
- Run production build.
- Resolve Angular template, TypeScript and SCSS errors.
- Test routes and forms.
- Check desktop, tablet and mobile breakpoints.
- Check browser console and accessibility basics.

## Angular Architecture
- `core/` — configuration, layout services and route/page metadata.
- `shared/` — reusable UI components, models, pipes and directives.
- `layouts/` — public site shell.
- `features/` — home, about, services, training, internships, registration, contact and policy pages.
- `models/` — course, internship and form-domain interfaces.
- `services/` — content and integration-ready submission services.

## Data Strategy
- Use typed mock data until a backend contract is confirmed.
- Keep API calls behind Angular services.
- Never present mock submissions as sent to a real backend.
- Use clear success UI only after the selected submission service resolves.

## Testing Strategy
- Unit-test route and form validation behavior where practical.
- Use Angular production build as the compile gate.
- Run the app and inspect primary routes and form interactions.
- Record any unresolved backend or asset dependencies.

## Acceptance Gate
Implementation is complete only when:
- production build succeeds,
- all agreed routes render,
- all visible actions navigate or perform an approved action,
- forms validate and expose success/error states,
- no fake company information or metrics are visible,
- responsive behavior is verified,
- README and setup instructions are complete.

# Info'sWorld Student Registration Notifications

## Frontend flow and privacy

The existing `/register` page validates student details in Angular Reactive Forms. On submit, the browser sends one EmailJS template request to the Info'sWorld administration email. The page shows success only after EmailJS confirms delivery. It does not store form values in localStorage or sessionStorage.

The WhatsApp action appears only after successful email delivery and explicit form consent. It opens the official `https://wa.me/<number>?text=<encoded-message>` URL in a new tab. It does not send the message automatically; the student reviews the prefilled text and presses Send in WhatsApp.

This is a frontend-only integration. EmailJS public configuration is visible to visitors, and a browser form cannot provide strong server-side spam protection or guarantee that a request came from a legitimate student. Restrict the EmailJS public key to the production website domain, set provider-side rate limits/captcha protections if available, monitor EmailJS usage, and never put an EmailJS private key in this Angular application.

## Configure EmailJS

1. Create an EmailJS account and verify `team@infosworld.org`.
2. Add an Email Service connected to the approved Info'sWorld administration mailbox. Copy its **Service ID**.
3. Create an Email Template:
   - **To email:** fixed value `team@infosworld.org` (do not use a visitor-controlled template variable)
   - **Subject:** fixed value `New Student Registration – Info'sWorld`
   - **Reply-to:** `{{email}}`
   - Include these template variables in the message body:

     ```text
     Student Full Name: {{full_name}}
     Email Address: {{email}}
     Phone Number: {{phone}}
     Current Degree: {{degree}}
     College / Institution: {{college}}
     Programme Type: {{programme_type}}
     Programme Interested In: {{programme}}
     Preferred Contact Method: {{contact_method}}
     Registration Date and Time: {{registration_date}}
     ```

4. Copy the template's **Template ID** and the account's **Public Key**. Do not use or add a private key.
5. Set `emailJs.publicKey`, `emailJs.serviceId`, and `emailJs.templateId` in both:
   - `src/environments/environment.ts` for local development
   - `src/environments/environment.prod.ts` for production builds
6. Configure the EmailJS allowed website origins to include the local development origin and the production Info'sWorld domain. The public key and IDs are browser-visible configuration, not secrets.

If any EmailJS value is empty, the form reports that email notification is not configured and does not show a successful-registration message.

## Configure WhatsApp

Set `registrationWhatsAppNumber` in both environment files to the Info'sWorld admin number in international digits only (country code plus number, no `+`, spaces, or punctuation). The current value, `919284563723`, reuses the existing website WhatsApp contact.

The student must check the privacy consent box before submitting. The form explains that details are shared with WhatsApp only when the student clicks **Send Registration Details on WhatsApp**. The button is shown only after EmailJS success.

## Local testing

1. Configure the development EmailJS values.
2. Run `npm start` and open `/register`.
3. Try empty fields, a malformed email, a non-10-digit/invalid Indian mobile number, and a name shorter than three characters. Confirm field-specific errors and that invalid forms cannot submit.
4. Submit valid data for a Course and an Internship. Confirm the loading state prevents repeated clicks, the success card appears only after EmailJS success, and the entered form data remains visible.
5. Temporarily use an invalid EmailJS service/template ID to verify an error is shown and neither success nor the WhatsApp action appears.
6. On success, inspect the prefilled WhatsApp details and confirm the message is not sent until the user presses Send in WhatsApp.
7. Check the layout at desktop and mobile widths.
8. Run `npm test -- --watch=false --include='**/registration.component.spec.ts' --include='**/whatsapp-notification.service.spec.ts'` and `npm run build`.

Do not use real student details in test submissions unless the Info'sWorld team has approved the test and mailbox.

## Vercel deployment

Use the existing Vercel project and static-site deployment; no serverless/backend function is needed for this feature.

- Build command: `npm run build`
- Angular output directory: `dist/infos-world`
- Set the production EmailJS IDs/public key and WhatsApp number in `src/environments/environment.prod.ts` before deploying. The Angular values are embedded in the browser bundle, so only use the EmailJS **public** key.
- Commit and deploy the updated build through the existing Vercel workflow. Keep the site's current Angular SPA rewrite/fallback so direct navigation to `/register` continues to work.
- After deployment, test one approved registration from the production origin and confirm EmailJS accepts that origin. Avoid sending real student data for routine deployment checks.

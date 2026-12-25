# Info'sWorld Page-Visit Counter

## How the counter works

The footer shows **Page visits**, not unique people. The frontend requests `/api/visits` once for the initial route and after each completed Angular route navigation. A Vercel serverless function atomically increments the `infosworld:page-visits` key in Upstash Redis and returns the shared total.

The app does not create or store a visitor ID, cookie, or student/visitor profile. Because the endpoint is public, bots or direct requests can inflate the total; this is an informational page-view counter, not a security or billing metric. The UI displays an unavailable status rather than inventing a count when the API or Redis is not configured.

## Configure Upstash and Vercel

1. Create an Upstash Redis database in the account used for the Info'sWorld site.
2. From the database's REST API section, copy the REST URL and REST token.
3. In the Vercel project, open **Settings → Environment Variables** and add:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. Apply the variables to the Production environment (and Preview if preview deployments should show the counter). Keep the token server-side; it is used only by `api/visits.ts` and must never be copied into Angular environment files.
5. Deploy the project. Vercel discovers the TypeScript function under `api/` and publishes it at `/api/visits` alongside the Angular static site.

The API accepts only same-origin `POST` requests and responds with `Cache-Control: no-store`. It stores only the aggregate integer counter key in Redis.

## Local testing

Angular's `ng serve` serves the frontend but does not run Vercel API functions. For a local end-to-end check, install/use the Vercel CLI and run `vercel dev` after linking the Vercel project and configuring its local environment values. Do not commit `.env.local` or Redis credentials.

Run `npm test -- --watch=false --include='**/visitor-counter.service.spec.ts'` for the Angular HTTP service tests and `npm run build` for the production Angular build. The Vercel function is deployed separately from Angular's `dist/infos-world` output.

## Privacy note

The footer counter records route page views, not identified users. Vercel and Upstash process requests to host and store the aggregate count. Review the applicable provider privacy terms and obtain any required business/legal approval before enabling the counter on the public site.

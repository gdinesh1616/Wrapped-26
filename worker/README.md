# Message Delivery Worker (Cloudflare Workers + Resend)

Handles `POST /api/message` from the Wrapped frontend, validates and rate-limits incoming notes, checks strict CORS origins, and sends emails via Resend without exposing any credentials to the browser.

## 1. Install Worker Dependencies

```bash
cd worker
npm install
```

## 2. Configure Local Secrets

Copy `.dev.vars.example` to `.dev.vars` (never commit `.dev.vars`):

```bash
cp .dev.vars.example .dev.vars
```

Fill in:
- `RESEND_API_KEY`: Your Resend API key
- `TO_EMAIL`: Destination inbox address
- `FROM_EMAIL`: Verified Resend sender address (e.g. `Wrapped Notes <notes@yourdomain.com>` or `onboarding@resend.dev` during Resend sandbox testing)
- `ALLOWED_ORIGINS`: Comma-separated allowed origins (e.g. `http://localhost:5173,http://127.0.0.1:5173`)

## 3. Run Locally & Run Automated Tests

Run unit/integration tests (all validation, CORS, method, rate-limit, and Resend error cases):

```bash
npm test
```

Start the local Worker:

```bash
npx wrangler dev
```

Point the frontend's local `.env` to the local Worker URL:

```env
VITE_MESSAGE_API_URL=http://127.0.0.1:8787/api/message
```

## 4. Test Email Delivery Locally via `curl`

```bash
curl -i -X POST http://127.0.0.1:8787/api/message \
  -H "Origin: http://localhost:5173" \
  -H "Content-Type: application/json" \
  -d '{"name":"Praneeth","message":"Testing real delivery from local Wrangler"}'
```

## 5. Deploy to Cloudflare

1. Update `ALLOWED_ORIGINS` in `wrangler.toml` to include your deployed GitHub Pages origin (`https://YOUR_USERNAME.github.io`, origin only without repository path).
2. Authenticate Wrangler if needed (`npx wrangler login`).
3. Store production secrets securely in Cloudflare:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put TO_EMAIL
npx wrangler secret put FROM_EMAIL
```

4. Deploy:

```bash
npx wrangler deploy
```

5. Set the resulting `https://<worker-subdomain>.workers.dev/api/message` URL as `VITE_MESSAGE_API_URL` in your GitHub Actions / production build configuration (Phase 6).

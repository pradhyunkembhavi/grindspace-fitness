# GRINDSPACE FITNESS — Deployment & Security Guide

**Architecture:**
- **Frontend:** Vercel (`client/`, React + Vite)
- **Backend:** Render (`server/`, Node.js + Express)
- **Database:** MongoDB Atlas (`grindspace_fitness`)
- **Payments:** Demo UPI QR Checkout Simulation (`DEMO — No real money will be transferred`; real payment gateway integration removed)

---

## 1. Pre-Deployment Security & Credential Rotation

### 1.1 Verify Git Exclusions
Root `.gitignore` excludes `.env` and `.env.*` while preserving `.env.example`. Before initializing or pushing to Git:
```bash
git status
git ls-files | grep "\.env"   # Should only show .env.example files
```

### 1.2 Rotate Credentials Before Production Launch
If any credentials were shared or used during local development, rotate all three before deploying:

1. **MongoDB Atlas Database Password:**
   - Open **MongoDB Atlas → Database Access** → Edit your database user → **Edit Password** → Generate a strong random password (avoid unencoded `@`, `#`, `?`, `/`, `%`, `&` or URL-encode them).
   - Update `MONGODB_URI` in `server/.env` (local) and in Render's Environment Variables.
2. **JWT Secret (`JWT_SECRET`):**
   - Generate a new 64-byte cryptographic secret:
     ```bash
     node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
     ```
   - Set the new value in `server/.env` and Render Environment Variables. (Rotating `JWT_SECRET` immediately invalidates all previously issued JWT cookies.)
3. **Administrator Password (`ADMIN_PASSWORD`):**
   - Log in as the existing administrator or update `ADMIN_PASSWORD` in `server/.env`, then rotate via **Profile → Change Password** (or update the admin user document securely) using a strong unique password (minimum 12+ characters). Never commit `ADMIN_PASSWORD` to Git.

---

## 2. Backend Deployment (Render)

A Blueprint file (`render.yaml`) is included at the repository root.

1. Push the repository to GitHub (confirming no `.env` files are tracked).
2. In **Render → New → Blueprint** (or **New Web Service**):
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Configure **Environment Variables** in Render:
   - `NODE_ENV=production`
   - `PORT=5000` (or Render's assigned port)
   - `CLIENT_URL=https://<your-vercel-app>.vercel.app` *(exact origin, no trailing slash; comma-separated if using a custom domain)*
   - `MONGODB_URI=<rotated Atlas connection string>`
   - `JWT_SECRET=<rotated 64-byte hex secret>`
   - `JWT_EXPIRES_IN=7d`
   - `RESEND_API_KEY=<Resend API key for password reset emails>`
   - `EMAIL_FROM=<verified sender address>`
   - `DEMO_TEST_EMAILS=<comma-separated authorized test email addresses for Demo QR simulation>`
4. In **MongoDB Atlas → Network Access**, allow Render's outbound IPs (or `0.0.0.0/0` if dynamic IPs are used on Render Free tier).
5. Seed the 4 predefined membership plans (`₹2,000`, `₹5,000`, `₹9,000`, `₹12,000`) and initial admin account if deploying to a fresh database:
   ```bash
   npm run seed:plans
   npm run seed:admin
   ```

---

## 3. Frontend Deployment (Vercel)

`client/vercel.json` is configured with SPA rewrites so all React Router routes (`/about`, `/memberships`, `/dashboard/*`, `/admin/*`, `/checkout`) resolve cleanly on refresh.

1. In **Vercel → Add New Project**, import the GitHub repository.
2. Set **Root Directory** to `client`.
3. **Framework Preset:** `Vite` (`npm run build`, output directory `dist`).
4. Add **Environment Variable**:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
5. Deploy and copy the resulting `https://...vercel.app` URL into Render's `CLIENT_URL` environment variable.

---

## 4. Production Cookie, CORS & CSRF Behavior

- **HTTP-Only Cookies:** When `NODE_ENV=production`, `gs_token` is issued with `httpOnly: true`, `secure: true`, and `sameSite: 'none'` so cross-origin requests between Vercel and Render work over HTTPS.
- **CORS:** Strictly restricted to origins listed in `CLIENT_URL` (`credentials: true`).
- **CSRF Protection:** All non-webhook state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) verify the `Origin` header against `CLIENT_URL` and require `X-Requested-With: XMLHttpRequest` in production.
- **Proxy Trust:** `app.set('trust proxy', 1)` is enabled in `server/app.js` for Render's reverse proxy.

---

## 5. Demo Payment Simulation

- Real payment gateway integration (Razorpay) has been permanently removed.
- Checkout uses a non-payable Demo UPI QR simulation restricted to accounts listed in `DEMO_TEST_EMAILS`.
- Simulated payments are stored separately in `DemoPayment` and `DemoMembership` collections and never activate real paid memberships.

---

## 6. Missing Business & Legal Information (Required Before Public Launch)

The following items currently use placeholders and must be updated with real business details before public commercial launch:
- **Contact Details (`client/src/components/Footer.jsx`):** Physical gym street address, phone number, support email (`[Gym Street Address Placeholder, City]`, `[+91 00000 00000]`, `[contact@grindspace.example]`), and social profile URLs.
- **Legal Drafts:** Draft routes `/privacy-policy`, `/terms`, and `/demo-payment-disclaimer` are live and linked in the footer; replace the bracketed entity and contact placeholders in those pages before commercial launch.
- **SEO & Assets:** `client/public/favicon.svg`, `client/public/robots.txt`, and `client/public/sitemap.xml` are included for `https://grindspace-fitness.vercel.app`.

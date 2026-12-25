# GRINDSPACE FITNESS — Design & Architecture Audit

**Document Version:** 1.0  
**Date:** 2026-12-25  
**Source of Truth:** `prd.md` & `design-preference/` (Google Stitch Export)  
**Status:** Audit Complete (Pre-Implementation)

---

## 1. Project Structure Discovered

At the time of this audit, the workspace root (`c:\Users\Pradhyun\Downloads\GRINDSPACE Fitness`) contains only the Product Requirements Document and the exported Google Stitch UI/UX design package. No application source code (`client/`, `server/`), package manifests, or dependencies exist yet.

```text
GRINDSPACE Fitness/
├── design-preference/
│   └── stitch_grindspace_fitness_ui_ux_platform/
│       └── stitch_grindspace_fitness_ui_ux_platform/
│           ├── 01._homepage/
│           ├── 02._about_facilities/
│           ├── 03._membership_plans/
│           ├── 04._registration/
│           ├── 05._login/
│           ├── 06._checkout/
│           ├── 07._payment_success/
│           ├── 08._payment_failure/
│           ├── 09._user_dashboard_overview/
│           ├── 10._user_membership_details/
│           ├── 11._user_payment_history/
│           ├── 12._user_profile/
│           ├── 13._admin_dashboard_overview/
│           ├── 14._admin_user_management/
│           ├── 15._admin_membership_management/
│           ├── 16._admin_payment_management/
│           └── grindspace_fitness_design_system.md
└── prd.md
```

---

## 2. PRD Summary

- **Product:** Grindspace Fitness — a full-stack, dark-themed gym membership platform in **INR (₹)**.
- **Brand Tagline:** *BUILT BY DISCIPLINE. DEFINED BY GRIND.*
- **Fixed Membership Plans (Calendar-Month Duration):**
  - **Monthly:** 1 Month — `₹2,000` (`200000` paise)
  - **Quarterly:** 3 Months — `₹5,000` (`500000` paise)
  - **Half Yearly:** 6 Months — `₹9,000` (`900000` paise) *(visually highlighted)*
  - **Yearly:** 12 Months — `₹12,000` (`1200000` paise)
- **Core Capabilities:**
  - Public marketing pages (Homepage, About & Facilities, Membership Plans).
  - Secure authentication (Register, Login, Logout, HTTP-only JWT cookies, bcrypt password hashing, role-based access for `USER` and `ADMIN`).
  - Razorpay Standard Checkout + Orders API + server-side signature verification + idempotent webhook reconciliation (`WebhookEvents` collection).
  - Membership lifecycle states (`PENDING`, `ACTIVE`, `SCHEDULED`, `EXPIRED`, `CANCELLED`) with automatic renewal scheduling so new purchases start after an active membership expires.
  - Authenticated User Dashboard (Overview, My Membership, Payment History, Profile & Password Change).
  - Authenticated Admin Dashboard (Overview stats/charts, User Management + status toggle, Membership Management, Payment Management).
- **Mandated Tech Stack:**
  - **Frontend:** React.js, Vite, JavaScript, Tailwind CSS, React Router DOM, Axios, Lucide React.
  - **Backend:** Node.js, Express.js, JavaScript, Mongoose (MongoDB Atlas), JWT, bcrypt, Razorpay SDK.

---

## 3. Exported Design Folder Structure & Format

- **Actual Format:** Static **HTML5 + Tailwind CSS (via `cdn.tailwindcss.com`) + inline `<script>` Tailwind config & minimal DOM scripts**. There are **no React (`.jsx`/`.tsx`) components** in the export.
- Each of the 16 screen directories contains:
  - `code.html` — Complete standalone HTML markup with embedded Tailwind configuration and Google Fonts links.
  - `screen.png` — Full-page rendered design reference screenshot.
  - `images/` *(present in screens `01`, `02`, `04`, `05`)* — Local PNG photography assets referenced via relative paths (`images/image_*.png`).

---

## 4. Available Screens (Inventory vs. PRD)

All **16 core screens** defined in the PRD are present in `design-preference/`:

| # | Exported Folder | PRD Section | Page / Role | Key Elements Verified |
|---|---|---|---|---|
| 01 | `01._homepage` | 7.1 | Public — Homepage | Navbar, Hero (*YOUR LIMITS ARE MADE TO BE BROKEN.*), About, Facilities, 4-plan Membership Preview (`₹2,000`–`₹12,000`), Testimonials, FAQ, Footer |
| 02 | `02._about_facilities` | 7.2 | Public — About & Facilities | Brand philosophy, 5 facility areas, equipment highlights, photography |
| 03 | `03._membership_plans` | 7.3 | Public — Membership Plans | *INVEST IN YOUR DISCIPLINE.* heading, 4 fixed plans with exact INR prices, highlighted 6-month plan |
| 04 | `04._registration` | 7.4 | Auth — Registration | Full Name, Email, Phone, Password, Confirm Password, Create Account CTA, Login link, split-screen gym visual |
| 05 | `05._login` | 7.5 | Auth — Login | Email, Password, Forgot Password link, Register link, split-screen gym visual |
| 06 | `06._checkout` | 7.6 | User — Checkout | Plan summary, duration, INR total, Razorpay payment initiation button (no raw card fields) |
| 07 | `07._payment_success` | 7.7 | User — Payment Success | *YOU'RE OFFICIALLY IN.*, Transaction ID, plan, amount, start/expiry dates, Dashboard CTA |
| 08 | `08._payment_failure` | 7.8 | User — Payment Failure | Failure notice, transaction info, Retry Payment & Return to Memberships CTAs |
| 09 | `09._user_dashboard_overview` | 7.9 | User — Overview | 260px sidebar, welcome header, active membership card, remaining validity, recent payment |
| 10 | `10._user_membership_details` | 7.9 | User — My Membership | Plan details, status badge (`ACTIVE`/`SCHEDULED`/`EXPIRED`), start/expiry, renewal CTA |
| 11 | `11._user_payment_history` | 7.9 | User — Payment History | Transaction table (ID, Plan, Amount, Date, Status) |
| 12 | `12._user_profile` | 7.9 | User — Profile | Profile edit form (Name, Email, Phone) + Change Password section |
| 13 | `13._admin_dashboard_overview` | 8.2 | Admin — Overview | Admin sidebar, KPI cards (Users, Active/Scheduled/Expired Memberships, Payments), SVG chart, recent activity |
| 14 | `14._admin_user_management` | 8.3 | Admin — Users | Search/filter controls, user table, account status management |
| 15 | `15._admin_membership_management` | 8.4 | Admin — Memberships | Customer, plan, start/expiry dates, status filters |
| 16 | `16._admin_payment_management` | 8.5 | Admin — Payments | Transaction ID, customer, plan, amount, date, payment status, search/filter |

---

## 5. Available Assets

- **Design System Specification:** `grindspace_fitness_design_system.md` (colors, typography scale, spacing, radii, motion tokens, voice/content rules).
- **Photography (`images/*.png`):** 15 PNG files across 4 folders, representing **8 unique images** (screens `02` and `05` reuse assets from `01` and `04` respectively):
  - `01._homepage/images/image_1.png` through `image_7.png` (Hero + About + 5 Facilities)
  - `02._about_facilities/images/image_1.png` through `image_6.png` (matches `01` `image_2`–`image_7`)
  - `04._registration/images/image_1.png` (Auth split-screen gym visual)
  - `05._login/images/image_1.png` (matches `04` `image_1`)
- **Reference Screenshots:** 16 `screen.png` files (one per screen).
- **SVG Assets:** 1 inline `<svg>` chart in `13._admin_dashboard_overview/code.html`; all other UI icons use Google Material Symbols Outlined font ligatures.

---

## 6. Design System Analysis

- **Color Palette (Dark-Mode Native):**
  - Primary Canvas: `#090909` | Secondary Surface: `#111111` | Card Surface: `#171717` | Elevated Surface: `#1F1F1F`
  - Primary Accent: `#C6FF00` (Electric Lime, paired with `#090909` text/icons)
  - Text: `#FFFFFF` (Primary), `#A3A3A3` (Secondary)
  - Borders: `#292929` (hairlines), `#404040` (outline)
  - Semantic: Success `#22C55E`, Error `#EF4444`, Warning `#F59E0B`
- **Typography:**
  - **Display / Headings / CTA Labels:** `Space Grotesk` (700/600, uppercase display headlines with tight negative tracking).
  - **Body / UI Controls:** `Instrument Sans` (loaded in all 16 HTML files; `Inter` also appears in `01` and `14`).
  - **Tabular / IDs / Pricing / Dates:** `Space Mono` with `tabular-nums`.
- **Layout & Navigation:**
  - Public pages: Sticky top navbar (`Home`, `About`, `Facilities`, `Memberships`, `Contact`, `Login`, `Join Now`) + 12-column `max-w-[1280px]` grid.
  - Dashboards (User & Admin): Persistent `260px` left sidebar on desktop (`lg:`) collapsing to a mobile drawer at tablet (`768px`) and mobile (`390px`) breakpoints.
- **Shapes & Motion:**
  - Border radius `10px`–`16px` (`DEFAULT: 10px`, `md: 12px`, `lg: 16px`, `full: 9999px` for status pills).
  - Crisp `150ms`–`240ms` transitions (`cubic-bezier(0.2, 0, 0, 1)`).

---

## 7. Missing Screens, Assets & Design Inconsistencies

1. **Missing `components/` Sticker Sheets:** `grindspace_fitness_design_system.md` references `@components/badge.html`, `@components/button.html`, `@components/card.html`, `@components/input-field.html`, `@components/table.html`, and `@components/typography.html`, which are **not present** in the exported directory. Reusable React components must be extracted directly from the 16 `code.html` screens.
2. **Icon Library Mismatch:** All 16 Stitch HTML files use **Material Symbols Outlined** (`<span class="material-symbols-outlined">`), whereas the PRD (Section 3.1) mandates **Lucide React** (`lucide-react`). All icons must be mapped to `lucide-react` equivalents during React implementation.
3. **Body Font Minor Variance:** `prd.md` (Section 4.3) suggests `Inter` or `Manrope`, while the Stitch design system and HTML exports standardize on **Instrument Sans** (with `Space Grotesk` and `Space Mono`). Recommend keeping `Instrument Sans` to match the exported Stitch designs, or confirming if `Inter` is preferred.
4. **Missing Forgot Password Screen:** `05._login/code.html` includes a "Forgot Password" link (per PRD 7.5 & 9.5), but there is no dedicated Forgot Password HTML screen in the 16 exports. A matching screen/route should be built using the `05._login` split-screen layout.
5. **Footer Legal/Contact Pages:** `01._homepage` footer links to Privacy Policy, Terms & Conditions, and Contact; no standalone exported screens exist for legal pages (can be lightweight static routes or sections using the public layout).
6. **Nested Export Folder & Duplicated Images:** `stitch_grindspace_fitness_ui_ux_platform` is nested twice inside `design-preference/`, and 7 of the 15 PNG images are duplicates across folders. During React initialization, deduplicate the 8 unique images into `client/src/assets/images/` and optimize them for web delivery.

---

## 8. Recommended Frontend Architecture (`client/`)

Using **React + Vite + JavaScript + Tailwind CSS + React Router DOM + Axios + Lucide React**:

```text
client/
├── public/
├── src/
│   ├── assets/images/          # 8 deduplicated, optimized gym photography assets
│   ├── components/
│   │   ├── common/             # Button, Badge, Card, Input, Modal, Table, Spinner, EmptyState
│   │   ├── layout/             # PublicNavbar, PublicFooter, DashboardSidebar, MobileDrawer
│   │   └── membership/         # PlanCard, StatusBadge, RazorpayCheckoutButton
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   ├── AuthLayout.jsx      # Split-screen layout from 04/05
│   │   ├── UserDashboardLayout.jsx
│   │   └── AdminDashboardLayout.jsx
│   ├── pages/
│   │   ├── public/             # HomePage, AboutFacilitiesPage, MembershipPlansPage
│   │   ├── auth/               # RegisterPage, LoginPage, ForgotPasswordPage
│   │   ├── checkout/           # CheckoutPage, PaymentSuccessPage, PaymentFailurePage
│   │   ├── user/               # UserOverviewPage, MyMembershipPage, PaymentHistoryPage, ProfilePage
│   │   └── admin/              # AdminOverviewPage, AdminUsersPage, AdminMembershipsPage, AdminPaymentsPage
│   ├── context/                # AuthContext (session hydration via GET /api/auth/me)
│   ├── hooks/                  # useAuth, useRazorpay
│   ├── services/               # api.js (Axios withCredentials: true), authService, planService, paymentService, membershipService, adminService
│   ├── utils/                  # formatCurrency (INR), formatDate (DD MMM YYYY), validators
│   ├── App.jsx                 # Route guards (ProtectedRoute, AdminRoute)
│   └── main.jsx
├── tailwind.config.js          # Exact Stitch design tokens (#090909, #C6FF00, Space Grotesk, Instrument Sans, Space Mono)
└── .env.example                # VITE_API_URL, VITE_RAZORPAY_KEY_ID
```

---

## 9. Recommended Backend Architecture (`server/`)

Using **Node.js + Express.js + Mongoose (MongoDB Atlas) + JWT (HTTP-only cookies) + bcrypt + Razorpay**:

```text
server/
├── config/
│   ├── db.js                   # MongoDB Atlas connection
│   └── razorpay.js             # Razorpay SDK instance
├── controllers/
│   ├── authController.js       # register, login, logout, getMe
│   ├── planController.js       # getPlans
│   ├── paymentController.js    # createOrder, verifyPayment, handleWebhook, getMyPayments
│   ├── membershipController.js # getMyMemberships
│   ├── userController.js       # updateProfile, changePassword
│   └── adminController.js      # getDashboardStats, getUsers, getMemberships, getPayments, updateUserStatus
├── middleware/
│   ├── authMiddleware.js       # JWT HTTP-only cookie verification
│   ├── roleMiddleware.js       # ADMIN role guard
│   ├── rateLimiter.js          # Auth endpoint rate limiting
│   ├── validateMiddleware.js   # Input sanitization & validation
│   └── errorMiddleware.js      # Centralized safe error handler
├── models/
│   ├── User.js                 # fullName, email (unique), phone, passwordHash, role (USER|ADMIN), accountStatus
│   ├── MembershipPlan.js       # name, durationMonths, price, currency, isActive
│   ├── Membership.js           # userId, planId, startDate, expiryDate, status, paymentId
│   ├── Payment.js              # userId, membershipId, razorpayOrderId (unique), razorpayPaymentId (unique sparse), amount, currency, paymentStatus, verificationStatus
│   └── WebhookEvent.js         # eventId (unique), eventType, processingStatus, receivedAt, processedAt
├── routes/                     # authRoutes, planRoutes, paymentRoutes, membershipRoutes, userRoutes, adminRoutes
├── services/
│   └── membershipService.js    # Calendar-month expiry math, ACTIVE vs SCHEDULED renewal logic, idempotent activation
├── scripts/
│   ├── seedPlans.js            # Idempotent seed for the 4 fixed INR plans
│   └── seedAdmin.js            # Secure CLI script to create initial ADMIN account
├── app.js                      # Express setup (CORS, cookie-parser, raw body parser for /api/payments/webhook)
├── server.js
└── .env.example                # PORT, MONGO_URI, JWT_SECRET, CLIENT_URL, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
```

---

## 10. Implementation Sequence

Following the PRD's phase-by-phase workflow:

1. **Phase 3 — Project Initialization:** Initialize `client/` (Vite + React + Tailwind + tokens) and `server/` (Express + Mongoose), `.gitignore`, `.env.example`, and deduplicated image assets.
2. **Phase 5 — Backend Core & Auth:** MongoDB Atlas connection, `User` & `MembershipPlan` models, `seedPlans.js` & `seedAdmin.js`, JWT HTTP-only cookie auth, rate limiting, and profile endpoints.
3. **Phase 6 — Razorpay & Membership Engine:** `Membership`, `Payment`, and `WebhookEvent` models, `membershipService.js` (calendar-month + scheduled renewal logic), Razorpay order creation, HMAC signature verification, and raw-body webhook handler.
4. **Phase 5b — Admin APIs:** Dashboard aggregations, paginated/filterable Users, Memberships, Payments, and user status toggle.
5. **Phase 4 — Frontend UI & Dashboards:** Build shared design-system components (`lucide-react`), Public pages (`01`–`03`), Auth pages (`04`–`05` + Forgot Password), Checkout & Payment Result pages (`06`–`08`), User Dashboard (`09`–`12`), and Admin Dashboard (`13`–`16`).
6. **Phase 7 — Integration & Testing:** End-to-end verification of auth, Razorpay test payments, signature/webhook idempotency, renewal scheduling, RBAC, and `1440px` / `768px` / `390px` responsiveness.
7. **Phase 8 — Deployment:** Production env vars, CORS, HTTPS cookie flags, and live Razorpay webhook configuration.

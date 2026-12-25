# GRINDSPACE FITNESS
## Product Requirements Document (PRD)

**Project Name:** Grindspace Fitness  
**Document Version:** 1.0  
**Project Type:** Full-Stack Gym Membership Website  
**Currency:** Indian Rupee (INR)  
**Status:** Development Planning  

---

# 1. PROJECT OVERVIEW

## 1.1 Introduction

Grindspace Fitness is a premium gym membership and fitness website designed to provide users with a seamless online experience for exploring gym facilities, creating accounts, purchasing memberships, and managing their fitness subscriptions.

The platform will feature a modern, premium dark-themed user interface, secure user authentication, online membership payments through Razorpay, and a dedicated administrator dashboard.

The application will be developed using React.js for the frontend, Node.js and Express.js for the backend, MongoDB Atlas for database management, and Razorpay for payment processing.

Google Stitch will be used for UI/UX design, while Google Antigravity will be used as the AI-assisted development environment.

## 1.2 Project Vision

To create a premium digital fitness platform that makes gym membership registration, purchasing, and management simple, secure, and accessible.

## 1.3 Brand Identity

**Brand Name:** GRINDSPACE FITNESS

**Tagline:** BUILT BY DISCIPLINE. DEFINED BY GRIND.

**Brand Personality:**
- Premium
- Bold
- Athletic
- Disciplined
- Modern
- Powerful
- Minimalist

The website should communicate a high-end fitness brand rather than a generic gym website.

---

# 2. PROJECT OBJECTIVES

The primary objectives are:

1. Develop a premium and responsive gym website.
2. Implement secure user registration and authentication.
3. Allow users to explore and purchase gym memberships.
4. Integrate Razorpay for online payments.
5. Automatically activate memberships following verified successful payments.
6. Allow users to view membership details and expiry dates.
7. Provide users with payment history.
8. Develop a dedicated administrator dashboard.
9. Allow administrators to monitor users, memberships, and transactions.
10. Maintain secure, reliable, and scalable backend architecture.

---

# 3. TECHNOLOGY STACK

## 3.1 Frontend

- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React Icons

Responsibilities:
- Display all website pages.
- Handle user interactions.
- Implement responsive layouts.
- Communicate with backend APIs.
- Display authentication and payment states.
- Render user and administrator dashboards.

## 3.2 Backend

- Node.js
- Express.js
- JavaScript
- REST API architecture
- JSON Web Tokens (JWT)
- bcrypt
- Mongoose

Responsibilities:
- User authentication and authorization.
- Membership plan management.
- Payment order creation.
- Payment verification.
- Membership activation and expiration management.
- User and administrator operations.

## 3.3 Database

**Database:** MongoDB Atlas

**ODM:** Mongoose

The database will store:
- User information.
- Membership plans.
- Membership records.
- Payment transactions.

## 3.4 Payment Gateway

**Payment Provider:** Razorpay

Integration requirements:
- Razorpay Orders API.
- Razorpay Standard Checkout.
- Server-side payment signature verification.
- Razorpay webhooks.
- Payment transaction records.
- Test mode and production mode configuration.

## 3.5 Development Tools

- Google Stitch — UI/UX design.
- Google Antigravity — AI-assisted coding and development.
- Visual Studio Code — optional code editor.
- Git — version control.
- GitHub — source code repository.
- MongoDB Atlas — cloud database.

---

# 4. BRAND DESIGN SYSTEM

The complete application must follow one consistent design system.

## 4.1 Design Direction

Create a premium, modern, dark-themed fitness experience inspired by high-end international gym brands.

The interface should feature:
- Cinematic gym photography.
- Industrial-inspired visual elements.
- Bold typography.
- High-contrast layouts.
- Spacious sections.
- Minimalistic UI components.
- Subtle transitions and animations.
- Premium membership cards.

Avoid generic templates, excessive gradients, unnecessary decorations, and inconsistent styling.

## 4.2 Color Palette

| Element | Color |
|---|---|
| Primary Background | #090909 |
| Secondary Background | #111111 |
| Card Background | #171717 |
| Primary Accent | #C6FF00 |
| Primary Text | #FFFFFF |
| Secondary Text | #A3A3A3 |
| Borders | #292929 |
| Success | #22C55E |
| Error | #EF4444 |

## 4.3 Typography

Suggested fonts:

- Headings: Space Grotesk or Sora.
- Body text: Inter or Manrope.

Typography should be bold, clean, modern, and readable.

## 4.4 Component Styling

- Consistent button styles.
- Subtle card borders.
- Rounded corners between 10px and 16px.
- Consistent spacing.
- Responsive layouts.
- Smooth hover transitions.
- Clear active and disabled states.

The same design language must be used throughout the customer and administrator interfaces.

---

# 5. USER ROLES

The application will support two primary user roles.

## 5.1 Regular User

A regular user should be able to:

- Register an account.
- Log in and log out.
- View the homepage.
- Explore gym facilities.
- View membership plans.
- Purchase memberships.
- Complete online payments.
- View current membership information.
- View membership start and expiry dates.
- View payment history.
- Manage basic profile information.

## 5.2 Administrator

An administrator should be able to:

- Log in through an authorized administrator account.
- View dashboard statistics.
- View registered users.
- View active memberships.
- View scheduled memberships.
- View expired memberships.
- View payment transactions.
- Search and filter records.
- Manage user account status.

Administrator accounts must not be created through public registration.

Administrator permissions must be checked on the backend.

---

# 6. MEMBERSHIP PLANS

Grindspace Fitness will offer four fixed membership plans.

| Plan | Duration | Price |
|---|---|---:|
| Monthly | 1 Month | ₹2,000 |
| Quarterly | 3 Months | ₹5,000 |
| Half Yearly | 6 Months | ₹9,000 |
| Yearly | 12 Months | ₹12,000 |

## 6.1 Membership Features

Each membership card should display:

- Membership name.
- Membership duration.
- Price in INR.
- Membership features.
- Purchase button.

The six-month plan can receive visual prominence through a highlighted design.

No additional pricing, discounts, or membership plans should be introduced without administrator approval.

## 6.2 Membership Duration Logic

Membership durations must be calculated using calendar months.

For example:
- One month means one calendar month.
- Three months means three calendar months.
- Six months means six calendar months.
- Twelve months means twelve calendar months.

The backend will calculate membership start and expiry dates.

## 6.3 Membership Status

The system should support:

- PENDING: Payment is awaiting confirmation.
- ACTIVE: Membership is currently valid.
- SCHEDULED: Membership has been purchased but will begin after the current active membership.
- EXPIRED: Membership validity has ended.
- CANCELLED: Membership has been cancelled where applicable.

## 6.4 Membership Renewal

Users should be able to purchase another membership.

If a user purchases a new membership while an existing membership is active, the new membership should begin after the existing membership expires.

The system must prevent overlapping membership periods.

Membership activation and renewal calculations must be handled by the backend.

---

# 7. WEBSITE PAGES AND FUNCTIONAL REQUIREMENTS

## 7.1 Homepage

The homepage is the primary landing page.

It should contain:

### Navigation Bar
- Grindspace Fitness logo.
- Home.
- About.
- Facilities.
- Memberships.
- Contact.
- Login.
- Join Now.

### Hero Section

Main heading:

YOUR LIMITS ARE MADE TO BE BROKEN.

Supporting text:

"More than a gym. A space built for discipline, strength, and transformation. Your journey starts here."

Buttons:
- Explore Memberships.
- Discover Grindspace.

Use cinematic gym photography with a dark overlay and electric-lime highlights.

### About Section

Heading:

MORE THAN JUST A WORKOUT.

Introduce the brand, its philosophy, and its approach to fitness.

### Facilities Section

Display the following facilities:

- Strength Training.
- Cardio Training.
- Functional Training.
- Personal Training.
- Modern Equipment.

Use premium photography and visually consistent feature cards.

### Membership Preview

Display the four membership plans with their exact prices.

Each card should have a button linking to the membership selection flow.

### Testimonials

Display a testimonial section using clearly identified sample content until genuine customer testimonials are available.

### FAQ Section

Include:
- How do I purchase a membership?
- Can I renew my membership?
- How can I check my membership expiry?
- Which payment methods are supported?
- How do I contact the gym?

### Footer

Include:
- Brand logo.
- Quick navigation links.
- Membership links.
- Contact information placeholders.
- Social media placeholders.
- Privacy Policy.
- Terms and Conditions.

Do not invent actual business contact details.

## 7.2 About and Facilities Page

Display:
- Brand introduction.
- Gym philosophy.
- Facilities.
- Training environment.
- Equipment highlights.
- Supporting photography.

The page should maintain the homepage design system.

## 7.3 Membership Plans Page

Heading:

INVEST IN YOUR DISCIPLINE.

Display all four membership plans.

Each card should show:
- Plan name.
- Duration.
- Price.
- Features.
- Choose Plan button.

Selecting a plan should take the user to login or registration if not authenticated, and then to checkout.

## 7.4 Registration Page

The registration page must contain:

- Full Name.
- Email Address.
- Phone Number.
- Password.
- Confirm Password.
- Create Account button.
- Link to Login.

Functional requirements:
- All required fields must be validated.
- Email must be unique.
- Password must meet security requirements.
- Password and confirm password must match.
- Password visibility toggle must be available.
- Display appropriate error and success messages.

## 7.5 Login Page

Fields:
- Email Address.
- Password.

Additional features:
- Login button.
- Forgot Password link.
- Registration link.
- Password visibility toggle.
- Authentication error messages.

## 7.6 Checkout Page

Display the selected membership and a complete order summary.

Information:
- Plan Name.
- Membership Duration.
- Membership Price.
- Total Amount.
- Currency.

Include:
- Razorpay payment initiation.
- Secure payment indicator.
- Pay Now button.

Do not collect or store raw card numbers or banking credentials in the Grindspace Fitness database.

The actual payment process should be handled by Razorpay Checkout.

### Payment States

The checkout flow must support:
- Processing.
- Successful.
- Failed.
- Cancelled.

## 7.7 Payment Success Page

Heading:

YOU'RE OFFICIALLY IN.

Display:
- Payment confirmation.
- Membership plan.
- Amount paid.
- Transaction ID.
- Membership status.
- Membership start date.
- Membership expiry date.
- Go to Dashboard button.

A successful browser redirect alone must never activate a membership.

The membership status must be based on backend payment verification.

## 7.8 Payment Failure Page

Display:
- Payment failure message.
- Transaction information when available.
- Retry payment button.
- Return to Memberships button.
- Support information placeholder.

Unsuccessful payments must not activate memberships.

## 7.9 User Dashboard

Create a separate authenticated dashboard.

### Sidebar Navigation

- Overview.
- My Membership.
- Payment History.
- Profile.
- Logout.

### Dashboard Overview

Display:
- Welcome message.
- User information.
- Current membership status.
- Membership name.
- Membership start date.
- Membership expiry date.
- Remaining validity.
- Recent payment.

### My Membership Page

Display:
- Membership plan.
- Duration.
- Start date.
- Expiry date.
- Status.
- Renewal option.

Show clear visual indicators for ACTIVE, SCHEDULED, and EXPIRED memberships.

### Payment History Page

Display a transaction table containing:

- Transaction ID.
- Membership Plan.
- Amount.
- Payment Date.
- Payment Status.

Include:
- Loading state.
- Empty state.
- Error state.

### Profile Page

Display:
- Full Name.
- Email.
- Phone Number.

Allow editing of permitted profile information.

Provide a secure change-password interface.

---

# 8. ADMINISTRATOR DASHBOARD

The application must include a separate administrator interface.

The administrator dashboard should feel like a premium SaaS management platform.

## 8.1 Admin Navigation

Sidebar:
- Overview.
- Users.
- Memberships.
- Payments.
- Logout.

## 8.2 Admin Overview

Display statistic cards:

- Total Registered Users.
- Active Memberships.
- Scheduled Memberships.
- Expired Memberships.
- Total Successful Payments.

Include appropriate visual charts and recent activity sections.

Statistics must be fetched from actual database records.

## 8.3 User Management

Display:
- User Name.
- Email.
- Phone Number.
- Registration Date.
- Account Status.
- Membership Status.
- Actions.

Features:
- Search users.
- Filter users.
- View user details.
- Manage account status.

## 8.4 Membership Management

Display:
- Customer.
- Membership Plan.
- Start Date.
- Expiry Date.
- Status.

Allow administrators to inspect membership records and their associated payments.

## 8.5 Payment Management

Display:
- Transaction ID.
- Customer.
- Membership Plan.
- Amount.
- Payment Date.
- Payment Status.

Support search and filtering.

Financial information must be based on verified payment records.

---

# 9. AUTHENTICATION AND AUTHORIZATION

## 9.1 Registration

When a user registers:
1. Validate submitted data.
2. Check whether the email already exists.
3. Hash the password using bcrypt.
4. Create the user record.
5. Establish an authenticated session.
6. Redirect the user to the appropriate page.

## 9.2 Login

When a user logs in:
1. Validate credentials.
2. Find the user by email.
3. Compare the password with the stored password hash.
4. Issue an authenticated JWT session.
5. Store the session in a secure HTTP-only cookie.
6. Redirect the user to their dashboard.

## 9.3 Authorization

The application must use role-based authorization.

Regular users must not access administrator APIs.

Administrators must be able to access authorized management APIs.

All authorization checks must happen on the backend, not just through frontend route protection.

## 9.4 Logout

Logout must invalidate the active authentication session and clear the authentication cookie.

## 9.5 Password Recovery

The UI should include a Forgot Password screen.

Actual password recovery will require a secure, time-limited reset-token workflow and an email delivery provider.

This integration can be implemented as a separate feature after the core registration and login flow.

---

# 10. PAYMENT INTEGRATION — RAZORPAY

Razorpay will handle online membership payments.

## 10.1 Payment Workflow

1. The user selects a membership plan.
2. The frontend requests a new payment order from the backend.
3. The backend validates the selected plan.
4. The backend retrieves the authoritative plan price.
5. The backend creates a Razorpay order.
6. The backend returns the order details to the frontend.
7. The frontend opens Razorpay Checkout.
8. The user completes payment.
9. Razorpay returns the payment response.
10. The frontend submits the payment identifiers and signature to the backend.
11. The backend verifies the Razorpay payment signature.
12. The backend records the verified payment.
13. The membership is activated or scheduled.
14. A webhook provides additional payment-status reconciliation.

## 10.2 Payment Security

- Razorpay Key Secret must only exist on the backend.
- Razorpay webhook secret must only exist on the backend.
- Payment amounts must always be calculated on the backend.
- The frontend must not be trusted to determine membership prices.
- The payment signature must be verified server-side.
- Webhook signatures must be verified using the original raw request body.
- Duplicate webhook events must not create duplicate memberships.
- Failed payments must not activate memberships.

## 10.3 Payment Configuration

Support:
- Razorpay Test Mode.
- Razorpay Live Mode.

Production credentials must be configured through environment variables.

## 10.4 Payment Amounts

Razorpay accepts payment amounts in the smallest currency unit.

| Membership | INR | Amount to Razorpay |
|---|---:|---:|
| 1 Month | ₹2,000 | 200000 paise |
| 3 Months | ₹5,000 | 500000 paise |
| 6 Months | ₹9,000 | 900000 paise |
| 1 Year | ₹12,000 | 1200000 paise |

All payment amounts must be integers in the appropriate currency unit.

---

# 11. DATABASE ARCHITECTURE

The project will use MongoDB Atlas with Mongoose.

The following collections are required.

## 11.1 Users Collection

Fields:

- _id
- fullName
- email
- phone
- passwordHash
- role
- accountStatus
- createdAt
- updatedAt

Roles:
- USER
- ADMIN

Email must have a unique index.

## 11.2 MembershipPlans Collection

Fields:

- _id
- name
- durationMonths
- price
- currency
- isActive
- createdAt
- updatedAt

The four initial membership plans must be inserted through a controlled seed process.

## 11.3 Memberships Collection

Fields:

- _id
- userId
- planId
- startDate
- expiryDate
- status
- paymentId
- createdAt
- updatedAt

The userId and planId fields must reference their corresponding database documents.

## 11.4 Payments Collection

Fields:

- _id
- userId
- membershipId
- razorpayOrderId
- razorpayPaymentId
- amount
- currency
- paymentStatus
- verificationStatus
- createdAt
- updatedAt

Razorpay transaction identifiers must be stored with suitable uniqueness protections.

## 11.5 Webhook Events Collection

Fields:

- _id
- eventId
- eventType
- processingStatus
- receivedAt
- processedAt

This collection will support safe webhook processing and prevent duplicate event handling.

---

# 12. BACKEND API ARCHITECTURE

Use REST API architecture.

All APIs should follow consistent response structures and proper HTTP status codes.

## 12.1 Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| POST | /api/auth/logout | Logout user |
| GET | /api/auth/me | Get authenticated user |

## 12.2 Membership Plan APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/plans | Get available plans |

## 12.3 Payment APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/payments/create-order | Create Razorpay order |
| POST | /api/payments/verify | Verify payment |
| POST | /api/payments/webhook | Process Razorpay webhooks |
| GET | /api/payments/me | Get user's payment history |

## 12.4 Membership APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/memberships/me | Get user's memberships |

## 12.5 Profile APIs

| Method | Endpoint | Purpose |
|---|---|---|
| PUT | /api/users/me | Update user profile |
| PUT | /api/users/change-password | Change password |

## 12.6 Administrator APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/admin/dashboard | Dashboard statistics |
| GET | /api/admin/users | List users |
| GET | /api/admin/memberships | List memberships |
| GET | /api/admin/payments | List payment records |
| PATCH | /api/admin/users/:id/status | Manage account status |

All administrator endpoints must require authenticated administrator authorization.

List endpoints should support pagination and appropriate filtering.

---

# 13. PROJECT FOLDER STRUCTURE

Use the following structure.

```text
Grindspace-Fitness/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── auth/
│   │   │   ├── user/
│   │   │   └── admin/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── scripts/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── design/
│   ├── homepage/
│   ├── authentication/
│   ├── memberships/
│   ├── checkout/
│   ├── user-dashboard/
│   ├── admin-dashboard/
│   └── design-system/
│
├── docs/
│   └── PRD.md
│
├── README.md
└── .gitignore
```

The actual folder structure may be refined during development, but frontend, backend, design assets, and documentation must remain logically separated.

---

# 14. SECURITY REQUIREMENTS

Security is a priority throughout the application.

Requirements:

1. Use bcrypt for password hashing.
2. Use secure HTTP-only authentication cookies.
3. Configure SameSite and Secure cookie settings appropriately for the deployment environment.
4. Never expose private credentials in frontend code.
5. Store secrets in environment variables.
6. Exclude .env files from Git.
7. Validate and sanitize user input.
8. Use authentication middleware.
9. Use administrator authorization middleware.
10. Configure CORS for trusted application origins.
11. Apply rate limiting to authentication endpoints.
12. Verify Razorpay payment signatures.
13. Verify webhook signatures.
14. Implement duplicate-payment and duplicate-webhook protection.
15. Prevent unauthorized access to user information.
16. Use secure production error handling.
17. Avoid storing card information or unnecessary sensitive payment data.

---

# 15. NON-FUNCTIONAL REQUIREMENTS

## Performance
- Optimize images.
- Avoid unnecessary frontend rendering.
- Use efficient MongoDB queries.
- Implement pagination for large tables.
- Keep the application responsive.

## Usability
- Clear navigation.
- Consistent visual elements.
- Readable typography.
- Helpful form validation.
- Clear success and error messages.

## Responsiveness

Support:
- Desktop: 1440px.
- Tablet: 768px.
- Mobile: 390px.

Mobile layouts must be properly designed rather than simply shrinking desktop content.

## Maintainability
- Reusable React components.
- Logical folder organization.
- Modular backend architecture.
- Consistent naming conventions.
- Clear API documentation.
- Meaningful error handling.

---

# 16. TESTING REQUIREMENTS

The completed system must be tested thoroughly.

## 16.1 Authentication Testing

- Successful registration.
- Duplicate email registration.
- Invalid registration data.
- Successful login.
- Incorrect password.
- Protected route access.
- Logout.

## 16.2 Membership Testing

- Display all four plans.
- Verify correct pricing.
- Verify duration calculations.
- Purchase membership.
- Renew an active membership.
- Verify scheduled membership logic.
- Verify expiry status.

## 16.3 Payment Testing

- Successful Razorpay test payment.
- Failed payment.
- Cancelled payment.
- Invalid payment signature.
- Duplicate verification request.
- Duplicate webhook event.
- Incorrect payment amount.
- Verify that failed payments never activate memberships.

## 16.4 Dashboard Testing

- User sees only their own records.
- Membership status is displayed correctly.
- Payment history is accurate.
- Admin can view the appropriate records.
- Regular users cannot access administrator APIs.

## 16.5 Responsive Testing

Verify the website on desktop, tablet, and mobile screen sizes.

---

# 17. DEPLOYMENT REQUIREMENTS

The application should be prepared for production deployment.

Possible deployment services:

Frontend:
- Vercel or Netlify.

Backend:
- Render or another Node.js hosting platform.

Database:
- MongoDB Atlas.

Payment:
- Razorpay Live Mode.

Deployment requirements:
- Configure production environment variables.
- Configure CORS and trusted origins.
- Enable HTTPS.
- Configure production database access.
- Set up Razorpay live credentials.
- Configure the production webhook URL.
- Test payment verification in the production environment.
- Ensure secrets are not committed to GitHub.

---

# 18. PROJECT DEVELOPMENT PHASES

Development must follow a structured, milestone-based workflow.

### Phase 1 — Project Planning
- Finalize requirements.
- Finalize project structure.
- Prepare PRD.
- Establish development conventions.

### Phase 2 — UI/UX Design
- Create the design system in Google Stitch.
- Generate all requested website screens.
- Ensure consistency.
- Export design files.
- Organize files inside the design directory.

### Phase 3 — Project Initialization
- Configure Antigravity.
- Initialize React and Vite.
- Initialize Node.js and Express.
- Configure Git.
- Configure environment examples.

### Phase 4 — Frontend Development
- Build reusable components.
- Implement homepage.
- Build authentication pages.
- Build membership pages.
- Build checkout screens.
- Build user dashboard.
- Build admin dashboard.
- Implement responsive layouts.

### Phase 5 — Backend Development
- Configure Express.
- Connect MongoDB Atlas.
- Build Mongoose models.
- Implement authentication.
- Implement authorization.
- Build membership APIs.
- Build dashboard APIs.

### Phase 6 — Razorpay Integration
- Configure Razorpay.
- Implement order creation.
- Implement checkout.
- Implement signature verification.
- Implement webhooks.
- Connect successful payments to membership activation.

### Phase 7 — Integration and Testing
- Connect React to backend APIs.
- Test authentication.
- Test all membership workflows.
- Test Razorpay test payments.
- Test dashboard functionality.
- Fix bugs.

### Phase 8 — Deployment
- Prepare production environment.
- Deploy frontend.
- Deploy backend.
- Connect production database.
- Configure Razorpay.
- Perform final production testing.

---

# 19. SCOPE LIMITATIONS

The initial release focuses on gym membership purchasing and management.

The following features are not part of the first release unless added through a future approved requirement:

- Trainer appointment booking.
- Online workout programs.
- Diet planning.
- Class scheduling.
- Attendance tracking.
- QR-based gym entry.
- Coupon and discount management.
- Automatic recurring membership billing.
- Mobile application.
- Live chat.

The architecture should remain modular enough to support future expansion.

---

# 20. PROJECT ACCEPTANCE CRITERIA

The project will be considered complete when:

1. The public website displays all required information.
2. All membership plans and prices are correct.
3. Users can register successfully.
4. Users can log in and log out.
5. Protected routes work correctly.
6. Users can purchase memberships.
7. Razorpay payments work in test mode.
8. Payment signatures are verified on the backend.
9. Memberships activate only after verified payment.
10. Membership expiry dates are calculated correctly.
11. Renewal logic works correctly.
12. Users can view their membership details.
13. Users can view their transaction history.
14. Administrators can view users, memberships, and payments.
15. Unauthorized users cannot access administrator functionality.
16. The website is responsive across supported devices.
17. Database and payment credentials are securely configured.
18. The application is ready for production deployment.

---

# 21. INSTRUCTIONS FOR THE AI CODING AGENT

Google Antigravity will be used to develop this project.

The AI coding agent must follow these instructions:

1. Read this PRD completely before beginning development.
2. Inspect the existing project folders before creating files.
3. Treat this PRD as the primary source of product requirements.
4. Use the Google Stitch exported designs as the visual reference.
5. Follow the established design system consistently.
6. Do not replace the requested technology stack without approval.
7. Do not change membership prices or durations.
8. Do not implement dummy payment verification.
9. Never expose secrets in frontend source code.
10. Implement authentication and authorization on the backend.
11. Use modular, reusable components.
12. Write clean and maintainable code.
13. Provide proper loading, success, and error states.
14. Test each milestone before proceeding.
15. Do not silently skip requested functionality.
16. Do not invent business details such as address or contact number.
17. Update project documentation when implementation changes.

### Development Workflow

Work phase by phase.

Before starting each phase:
- Inspect the existing code.
- Identify the required files.
- Explain the implementation plan.

After completing each phase:
- Report the files created or modified.
- Explain what has been implemented.
- Run appropriate tests.
- Report errors and unresolved issues.
- Wait for the next development instruction rather than unnecessarily implementing unrelated features.

Do not build the entire application in one uncontrolled generation.

---

# END OF PRODUCT REQUIREMENTS DOCUMENT

**Project:** Grindspace Fitness  
**Primary Goal:** A secure, premium, full-stack gym membership purchasing and management platform.

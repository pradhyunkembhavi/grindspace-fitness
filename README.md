# GRINDSPACE FITNESS

**Built by discipline. Defined by grind.**

A full-stack, dark-themed gym membership platform for exploring facilities, registering accounts, purchasing memberships in INR via Razorpay, and managing subscriptions through dedicated User and Admin dashboards.

---

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript, Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, JWT (HTTP-only cookies), bcrypt, Helmet, express-rate-limit
- **Database:** MongoDB Atlas
- **Payments:** Razorpay (Orders API, Standard Checkout, Webhooks)

---

## Folder Structure

```text
GRINDSPACE Fitness/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── auth/
│   │   │   ├── user/
│   │   │   └── admin/
│   │   ├── services/
│   │   └── utils/
│   └── .env.example
├── server/                 # Node.js + Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── .env.example
├── design-preference/      # Google Stitch exported UI/UX designs (reference)
├── docs/
│   └── DESIGN_AUDIT.md
└── prd.md
```

---

## Environment Configuration

1. **Frontend (`client/.env`):** Copy `client/.env.example` to `client/.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
2. **Backend (`server/.env`):** Copy `server/.env.example` to `server/.env` and fill in your credentials:
   ```env
   PORT=5000
   CLIENT_URL=http://localhost:5173
   MONGODB_URI=
   JWT_SECRET=
   RAZORPAY_KEY_ID=
   RAZORPAY_KEY_SECRET=
   RAZORPAY_WEBHOOK_SECRET=
   ```

> Never commit `.env` files to version control.

---

## Installation & Development

### Frontend
```bash
cd client
npm install
npm run dev
```

### Backend
```bash
cd server
npm install
npm run dev
```

The backend API health check is available at `GET http://localhost:5000/api/health`.

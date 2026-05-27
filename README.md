# 🏏 CriceLite Premium — Fantasy Cricket Web App

A full-stack, production-grade fantasy cricket application with real-money contests, live scores, predictions, and an admin panel.

---
## 🌐 Live Demo
🚀 [Live Demo – Cricelite Premium](https://fantasy-cricket-app-lkn8.onrender.com)
> Note: Initial load may take a few seconds because the application is hosted on Render free tier.

## ✨ Features

### User
- Splash, Onboarding, Login, Signup, OTP Verification
- Home Dashboard with live match widgets
- Browse IPL, ODI, T20I, Test, PSL, BBL, The Hundred & more
- Join Fantasy Contests — pick 11 players, set C/VC
- Live Match screen with real-time score simulation
- Win Predictions with multipliers (up to 5x)
- Wallet: Add Money, Withdraw, Transaction history
- Leaderboard, Rewards & Challenges, Referral Program
- Notifications, Profile, Settings

### Admin
- Dashboard with KPI stats
- Manage Matches & Contests
- Approve/Reject Deposits & Withdrawals
- User Management (view, suspend)
- Revenue Analytics with bar charts
- Fraud Monitoring

---

## 🗂 File Structure

```
fantasy-cricket-app/
├── client/                     # Frontend (pure HTML/CSS/JS)
│   ├── index.html              # Single-page app shell
│   ├── css/
│   │   └── styles.css          # Full design system
│   └── js/
│       ├── data.js             # Mock data, state, helpers
│       ├── renderers.js        # All screen renderers
│       ├── admin.js            # Admin panel
│       └── app.js              # Boot, auth handlers, navigation
│
├── server/                     # Node.js + Express backend
│   ├── app.js                  # Express entry point
│   ├── middleware/
│   │   └── auth.js             # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Match.js
│   │   ├── Contest.js
│   │   └── Other.js            # FantasyTeam, Transaction, Prediction, Notification
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── walletController.js
│   │   └── mainController.js   # matches, contests, teams, predictions, admin
│   └── routes/
│       ├── auth.js
│       ├── users.js
│       ├── matches.js
│       ├── contests.js
│       ├── teams.js
│       ├── predictions.js
│       ├── wallet.js
│       ├── leaderboard.js
│       ├── notifications.js
│       └── admin.js
│
├── database/
│   └── seed.js                 # Database seeder with demo data
│
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 2. Install dependencies
```bash
cd fantasy-cricket-app
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET
```

### 4. Seed the database
```bash
npm run seed
```

### 5. Start the server
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### 6. Open in browser
```
http://localhost:5000
```

---

## 🔑 Demo Credentials

| Role  | Email                    | Password   |
|-------|--------------------------|------------|
| User  | rohan@demo.com           | demo123    |
| Admin | admin@cricelite.com      | admin123   |

---

## 🌐 API Reference

### Auth
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | /api/auth/register    | Register user      |
| POST   | /api/auth/login       | Login              |
| GET    | /api/auth/me          | Get current user   |
| POST   | /api/auth/verify-otp  | Verify phone OTP   |

### Matches
| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| GET    | /api/matches      | List all matches     |
| GET    | /api/matches/:id  | Get match details    |
| POST   | /api/matches      | Create match (admin) |
| PUT    | /api/matches/:id  | Update match (admin) |

### Contests
| Method | Endpoint          | Description            |
|--------|-------------------|------------------------|
| GET    | /api/contests     | List contests          |
| GET    | /api/contests/:id | Contest details        |
| POST   | /api/contests     | Create contest (admin) |

### Teams
| Method | Endpoint    | Description       |
|--------|-------------|-------------------|
| POST   | /api/teams  | Join & save team  |
| GET    | /api/teams/my | My teams         |

### Wallet
| Method | Endpoint                   | Description          |
|--------|----------------------------|----------------------|
| GET    | /api/wallet                | Wallet + transactions|
| POST   | /api/wallet/deposit        | Add money            |
| POST   | /api/wallet/withdraw       | Request withdrawal   |
| GET    | /api/wallet/transactions   | Transaction history  |

### Predictions
| Method | Endpoint            | Description       |
|--------|---------------------|-------------------|
| POST   | /api/predictions    | Make prediction   |
| GET    | /api/predictions/my | My predictions    |

### Admin (requires admin token)
| Method | Endpoint                           | Description           |
|--------|------------------------------------|-----------------------|
| GET    | /api/admin/stats                   | Dashboard KPIs        |
| GET    | /api/admin/users                   | All users             |
| PUT    | /api/admin/users/:id/suspend       | Suspend/activate user |
| GET    | /api/admin/transactions            | All transactions      |
| PUT    | /api/admin/withdrawals/:id/approve | Approve withdrawal    |
| PUT    | /api/admin/withdrawals/:id/reject  | Reject withdrawal     |
| POST   | /api/admin/contests/results        | Declare results       |

---

## 🏆 Prediction Logic

```
Selected Team Win Multiplier × Invested Amount = Payout

Example:
  India Win = 1.90x
  User invests ₹500
  India wins → Payout = ₹500 × 1.90 = ₹950
```

## 💰 Wallet Logic

```
Deposit → wallet.balance
Bonus credited → wallet.bonus  (used first when joining)
Contest win → wallet.winnings
Withdrawal → deducts winnings first, then balance
Admin approval → status: pending → success
```

---

## 🛡 Security Features
- JWT authentication (30-day tokens)
- bcrypt password hashing (12 rounds)
- Helmet.js HTTP security headers
- CORS configured
- Rate limiting (200 req/15min general, 20 req/15min auth)
- Input validation
- Admin-only route protection

---

## 📦 Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend  | Node.js, Express.js     |
| Database | MongoDB + Mongoose      |
| Auth     | JWT + bcryptjs          |
| Security | Helmet, CORS, Rate Limit|

---

Built with ❤️ — CriceLite Premium v1.0.0

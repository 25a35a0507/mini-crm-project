# 📋 LeadTrack — Client Lead Management System (Mini CRM)

A production-ready MERN stack CRM for managing client leads from website contact forms.

**Stack:** MongoDB · Express · React (Vite) · Node.js · JWT · Chart.js

---

## ✨ Features

- 🔐 **JWT Authentication** — secure login, protected routes, password hashing with bcrypt
- 📊 **Dashboard** — live stats cards + Bar & Doughnut charts via Chart.js
- 👥 **Lead Management** — full CRUD with search, filter, sort, pagination
- 📈 **Reports** — analytics with monthly growth chart, source breakdown
- 📤 **Export** — one-click CSV download + PDF print dialog
- 👤 **Profile** — edit name/email/avatar, change password
- 🎨 **Modern UI** — dark navy/indigo design system, responsive layout

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### 1. Clone / Extract the project

```bash
cd mini-crm
```

### 2. Set up the server

```bash
cd server
cp ../.env.example .env
# Edit .env and add your MongoDB URI and a JWT secret
npm install
npm run dev
```

Server runs on **http://localhost:5000**

### 3. Set up the client

```bash
cd ../client
npm install
npm run dev
```

Client runs on **http://localhost:5173**

---

## 🔑 Default Login

| Field    | Value           |
|----------|-----------------|
| Email    | admin@gmail.com |
| Password | Admin@123       |

The default admin is created automatically on first server start.

---

## 🗄️ MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) → create free cluster
2. **Database Access** → Add user with password → note credentials
3. **Network Access** → Add IP `0.0.0.0/0` (allow all) for development
4. **Clusters** → Connect → Drivers → copy the connection string
5. Replace `<username>` and `<password>` in your `.env` MONGODB_URI

**If you see DNS SRV errors**, use the direct connection string format:
```
mongodb://username:password@cluster0-shard-00-00.xxxxx.mongodb.net:27017,cluster0-shard-00-01.xxxxx.mongodb.net:27017,cluster0-shard-00-02.xxxxx.mongodb.net:27017/mini-crm?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin&retryWrites=true&w=majority
```

---

## 📁 Folder Structure

```
mini-crm/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx      # Sidebar + Topbar shell
│   │   │   ├── LeadForm.jsx    # Reusable lead form
│   │   │   └── StatusBadge.jsx # Status pill component
│   │   ├── context/
│   │   │   ├── AuthContext.jsx # JWT auth state
│   │   │   └── ToastContext.jsx# Toast notifications
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Leads.jsx
│   │   │   ├── AddLead.jsx
│   │   │   ├── EditLead.jsx
│   │   │   ├── LeadDetail.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios instance + interceptors
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css           # Complete design system
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     # Express + Node backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Login, register, profile
│   │   ├── leadController.js   # Lead CRUD
│   │   └── reportController.js # Aggregation analytics
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect middleware
│   ├── models/
│   │   ├── User.js             # User schema + bcrypt hook
│   │   └── Lead.js             # Lead schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   └── reportRoutes.js
│   ├── server.js               # Entry point + seed admin
│   └── package.json
│
├── .env.example
└── README.md
```

---

## 🔌 API Reference

### Auth
| Method | Endpoint             | Auth | Description        |
|--------|----------------------|------|--------------------|
| POST   | /api/auth/login      | ❌   | Login              |
| POST   | /api/auth/register   | ❌   | Register           |
| GET    | /api/auth/profile    | ✅   | Get my profile     |
| PUT    | /api/auth/profile    | ✅   | Update profile/pwd |

### Leads
| Method | Endpoint             | Auth | Description                     |
|--------|----------------------|------|---------------------------------|
| GET    | /api/leads           | ✅   | List (search, filter, paginate) |
| POST   | /api/leads           | ✅   | Create lead                     |
| GET    | /api/leads/:id       | ✅   | Get single lead                 |
| PUT    | /api/leads/:id       | ✅   | Update lead                     |
| DELETE | /api/leads/:id       | ✅   | Delete lead                     |

### Reports
| Method | Endpoint    | Auth | Description       |
|--------|-------------|------|-------------------|
| GET    | /api/reports | ✅  | Analytics summary |

---

## 🚢 Deployment

**Backend → Render**
1. Push to GitHub
2. New Web Service on Render → connect repo → root dir: `server`
3. Build: `npm install` · Start: `npm start`
4. Add environment variables (MONGODB_URI, JWT_SECRET, NODE_ENV=production, CLIENT_URL)

**Frontend → Vercel**
1. New project on Vercel → connect repo → root dir: `client`
2. Build: `npm run build` · Output: `dist`
3. Add env var: `VITE_API_URL` if needed

---

## 🎨 Design System

| Token       | Value     | Usage              |
|-------------|-----------|-------------------|
| `--navy`    | `#0F1629` | Page background   |
| `--slate`   | `#1E2A45` | Cards, sidebar    |
| `--indigo`  | `#4F6EF7` | Primary action    |
| `--mint`    | `#22C9A0` | Success/Converted |
| `--amber`   | `#F5A623` | Warning/Contacted |
| `--red`     | `#EF4444` | Danger/Delete     |

---

Built with ❤️ using the MERN stack.

# PrepLens — AI Interview Prep

Upload your resume, paste a job description, and get an AI-generated interview prep report:
a match score, the questions you're likely to face, your skill gaps, a day-by-day prep plan,
and a resume rewritten for that job as a downloadable PDF.

Built with **Node.js / Express / MongoDB** on the backend and **React / Vite / Tailwind CSS** on the frontend,
using **Google Gemini** for generation.

---

## Features

| | |
|---|---|
| **Match score** | 0–100 score showing how well the resume fits the job |
| **Interview questions** | Technical and behavioral questions, each with the interviewer's intent and how to answer |
| **Skill gaps** | Missing skills ranked by severity (high / medium / low) |
| **Preparation plan** | Day-wise plan with tasks you can tick off (progress saved in the browser) |
| **Tailored resume PDF** | AI rewrites the resume for the job; Puppeteer renders it to an A4 PDF |
| **Accounts** | Register / login with JWT access + refresh tokens in httpOnly cookies |
| **UI** | Dark theme, 3D spinning login/register card, skeleton loaders, toasts, responsive layout |

---

## How it works

```
                 ┌──────────────────────── Frontend (React + Vite) ────────────────────────┐
                 │  Auth card · Dashboard · New report form · Report view · PDF download     │
                 └───────────────┬──────────────────────────────────────────────────────────┘
                                 │  /api/v1  (axios, cookies, auto token refresh)
                 ┌───────────────▼────────────── Backend (Express 5) ──────────────────────┐
                 │  auth routes ── JWT + bcrypt ──────────────────────────► MongoDB Atlas   │
                 │                                                          (users, reports) │
                 │  POST /interview ─ Multer (PDF, memory) ─ pdf-parse ─┐                    │
                 │                                                      ▼                    │
                 │                     Zod schema ─► JSON Schema ─► Gemini (structured JSON) │
                 │                                                                           │
                 │  GET /resume/pdf ─ Gemini writes HTML ─► Puppeteer (headless Chrome) ─► PDF│
                 └───────────────────────────────────────────────────────────────────────────┘
```

1. **Report generation:** the uploaded PDF is parsed to text and sent to Gemini with the job description.
   The response is forced into a JSON shape defined by a **Zod schema** (`z.toJSONSchema` → `responseJsonSchema`),
   then saved to MongoDB under the logged-in user.
2. **Tailored resume:** Gemini returns the resume as HTML; **Puppeteer** loads it in headless Chrome and prints an A4 PDF,
   which is sent back as a file download.
3. **Auth:** short-lived access token + rotating refresh token (stored server-side, checked on refresh),
   both in httpOnly cookies. The frontend silently refreshes on `401` and retries the request.

---

## Tech stack

**Backend:** Node.js · Express 5 · MongoDB Atlas + Mongoose · Google Gemini (`@google/genai`) · Zod v4 ·
Puppeteer · pdf-parse · Multer · JSON Web Tokens · bcrypt · cookie-parser · CORS · morgan

**Frontend:** React 19 · Vite 8 · Tailwind CSS v4 · React Router v7 · Axios · lucide-react (custom UI kit, no component library)

---

## Project structure

```
.
├── Backend/
│   ├── server.js                 # connects to MongoDB, then starts Express
│   └── src/
│       ├── app.js                # middleware, routes, error handler
│       ├── config/               # env validation, DB connection, cookie options, token helpers
│       ├── controllers/          # auth + interview report logic
│       ├── middlewares/          # JWT auth guard, PDF upload (Multer), central error handler
│       ├── models/               # User, InterviewReport (Mongoose)
│       ├── routes/               # /api/v1/auth, /api/v1/interview
│       ├── services/ai.service.js# Gemini calls, Zod schemas, Puppeteer PDF rendering
│       └── helpers/              # ApiError, ApiResponse, asyncHandler
└── Frontend/
    └── src/
        ├── api/                  # axios client (token refresh) + endpoint wrappers
        ├── context/              # AuthContext, ToastContext
        ├── components/           # ui/ kit, layout/, auth/ (flip card), reports/
        └── pages/                # Auth, Dashboard, NewReport, Report, NotFound
```

---

## API

Base URL: `/api/v1`. All interview routes require authentication.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Create an account (sets auth cookies) |
| `POST` | `/auth/login` | Log in (sets auth cookies) |
| `POST` | `/auth/logout` | Log out and invalidate the refresh token |
| `POST` | `/auth/refreshToken` | Get new tokens using the refresh-token cookie |
| `GET` | `/auth/me` | Current user |
| `POST` | `/interview` | Generate a report: `multipart/form-data` with `resume` (PDF ≤ 5 MB), `jobDescription`, optional `selfDescription` |
| `GET` | `/interview` | List your reports (summary fields) |
| `GET` | `/interview/report/:interviewId` | Full report |
| `GET` | `/interview/resume/pdf/:interviewId` | Download the tailored resume as a PDF |

Errors are returned as `{ success: false, statusCode, message }`.

---

## Getting started

**Requirements:** Node.js 20+, a MongoDB connection string (e.g. Atlas), and a Google Gemini API key.

```bash
# Backend
cd Backend
npm install
cp .env.example .env        # then fill in the values
npm run dev                 # http://localhost:3000

# Frontend (new terminal)
cd Frontend
npm install
npm run dev                 # http://localhost:5173
```

In development, Vite proxies `/api` to the backend on port 3000, so cookies work without CORS setup.

### Backend environment variables

| Variable | Example | Purpose |
|---|---|---|
| `PORT` | `3000` | Server port |
| `MONGO_URI` | `mongodb+srv://…` | MongoDB connection string |
| `ACCESS_TOKEN_SECRET` | random string | Signs access tokens |
| `ACCESS_TOKEN_EXPIRY` | `15m` | Access token lifetime |
| `REFRESH_TOKEN_SECRET` | random string | Signs refresh tokens |
| `REFRESH_TOKEN_EXPIRY` | `7d` | Refresh token lifetime |
| `CORS_ORIGIN` | `http://localhost:5173` | Frontend origin (must be exact, not `*`, for cookies) |
| `GOOGLE_GENAI_API_KEY` | `…` | Gemini API key |
| `NODE_ENV` | `development` | Optional; `production` enables secure cross-site cookies |

The frontend only needs `VITE_API_URL` when the backend is hosted on a different origin (see `Frontend/.env.example`).

---

## Notes

- Report generation takes ~10–30 s; the tailored resume PDF can take up to a minute (AI + headless Chrome).
- Resumes must be text-based PDFs; scanned images can't be parsed.
- AI output is guidance: review it before relying on it.

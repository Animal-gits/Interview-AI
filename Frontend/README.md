# PrepLens — Frontend

React + Vite frontend for the GenAI interview prep backend.

## Run it

```bash
# 1. start the backend (from /Backend), it listens on PORT from Backend/.env (3000)
npm run dev

# 2. start the frontend (from /Frontend)
npm install
npm run dev        # http://localhost:5173
```

In development Vite proxies `/api` to `http://localhost:3000`, so auth cookies stay same-origin.
To point the proxy at another port: `API_PROXY_TARGET=http://localhost:4000 npm run dev`.

## Production

Set `VITE_API_URL` (see `.env.example`) to the backend URL, and set the backend's
`CORS_ORIGIN` to the frontend's exact origin with `NODE_ENV=production` so cookies are sent cross-site.

## Structure

```
src/
  api/          axios client (auto token refresh) + auth / interview endpoints
  context/      AuthContext (session), ToastContext (notifications)
  hooks/        useFetch, usePrefersReducedMotion
  components/
    ui/         Button, Input, Textarea, Card, Badge, Tabs, Accordion, ScoreRing,
                Skeleton, Spinner, FileDropzone, EmptyState, Alert, Logo
    layout/     AppLayout, UserMenu, PageLoader, route guards
    auth/       AuthFlipCard (twisting login/register card), LoginForm, RegisterForm
    reports/    ReportCard, QuestionList, SkillGaps, PreparationPlan,
                GeneratingLoader, ReportSkeleton
  pages/        AuthPage, DashboardPage, NewReportPage, ReportPage, NotFoundPage
```

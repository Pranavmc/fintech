# Secure FinTech Expense & Risk Platform

# Secure FinTech Expense & Risk Platform
Production-grade MERN + FastAPI stack for encrypted expense handling, approvals, fraud/risk scoring, audit integrity, policies, and analytics with a glassy fintech UI.

## End-to-End Workflow
1. User logs in (Employee/Manager/Admin) → access/refresh tokens issued.
2. Employee submits encrypted expense + receipt; receipt hashed for duplicate detection.
3. Fraud service scores risk (amount anomaly, category rarity, time burst, description markers, frequency, peer deviation).
4. Policy engine builds approval steps (per-category limits, receipt rules, auto-approve thresholds).
5. SLA monitor auto-escalates to Admin after set hours; can auto-approve low-risk items after SLA.
6. Notifications/logs fire on create/update/approve/reject; Slack webhook supported.
7. SoD compliance blocks self-approval; audit logs hash-chained and verifiable.
8. Dashboard shows KPIs, trends, category distribution, forecasts; compliance and duplicates visible.
9. Optional blocking of duplicate receipts; category suggestions on submit.

## Roles & Modules (all linked in sidebar)
- Employee: Expenses (submit/edit/delete own), receipt upload, duplicate flag, category suggestion, Copilot chatbot, Profile/Avatar.
- Manager: All Employee + Approve/Reject, Dashboard analytics, Policy Simulator, Forecasts.
- Admin: All above + Policies CRUD, Compliance (SoD) card, Audit Explorer (immutable logs, export/verify), Receipt duplicate control, Forecasts, Config.

## Major Features
- **Expenses**: AES-256-GCM field encryption, JWT auth, CSRF-protected refresh, risk scoring, duplicate hash flagging, optional duplicate blocking (`RECEIPT_BLOCK_DUPLICATES`).
- **Policy Simulator**: Try amount/category to see approver path, auto-approve, receipt requirements.
- **Forecasts** (Admin/Manager): Next-month spend extrapolation by category.
- **Compliance** (Admin): SoD violations view; self-approval blocked in workflow.
- **Audit**: Hash-chained, append-only logs; `/api/audit/export` and `/api/audit/verify`.
- **Chat Copilot**: In-app helper for policies/risk/workflow.
- **Profile**: Update name/avatar; sign out.
- **SLA Escalation**: Manager/Admin timers, low-risk auto-approve after SLA.
- **Notifications**: Slack webhook + logging; email placeholders ready.

## Stack
- Frontend: React (Vite), Tailwind, Framer Motion, glassmorphic fintech theme with light/dark toggle.
- Backend: Node/Express, MongoDB (Mongoose), JWT access/refresh, RBAC, Helmet, rate limit, Joi validation, AES-256-GCM encryption.
- ML Service: FastAPI anomaly scoring (amount z-score, category rarity, time burst, description markers, frequency, peer deviation).
- DevOps: Docker Compose, GitHub Actions CI, AWS-ready (ECS/Fargate/S3/DocDB).

## Quick Start (Docker)
```bash
cp .env.example .env
cp server/.env.example server/.env
cp client/.env.example client/.env
cp ml-service/.env.example ml-service/.env
docker compose up --build
```
Services: client :4173, API :4000, ML :8000, Mongo :27017.

## Local Run (no Docker)
```powershell
# server
cd server && npm install && npm run seed && npm run dev
# client
cd client && npm install && npm run dev
# ml-service
cd ml-service && python -m venv .venv
.\.venv\Scripts\Activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Seeded Users
- Admin: admin@securefintech.com / Admin@12345
- Manager: manager@securefintech.com / Manager@12345
- Employee: employee@securefintech.com / Employee@12345

## Key API Routes
- Auth: `POST /api/auth/register|login|refresh|logout`
- Expenses: `GET/POST /api/expenses`, `PUT/DELETE /api/expenses/:id`, `POST /api/expenses/:id/approve|reject`
- Policies: `GET/POST /api/policies`, `POST /api/policies/simulate` (Admin)
- Users: `GET/PUT /api/users/me` (profile/avatar)
- Audit: `GET /api/audit`, `/api/audit/export`, `/api/audit/verify` (Admin)
- Forecast: `GET /api/forecast` (Admin/Manager)
- Compliance: `GET /api/compliance/sod` (Admin)
- Chat: `POST /api/chat`

## Security
- AES-256-GCM for sensitive fields; bcrypt for passwords.
- RBAC, CSRF on refresh, Helmet + rate limiting, Joi validation.
- Hash-chained audit log; verify/export endpoints.
- Receipt hashing + optional duplicate blocking.
- SoD enforcement on approvals.

## Config Highlights
- SLA/notifications: `SLA_ENABLED`, `SLA_*_HOURS`, `SLA_AUTO_APPROVE_*`, `SLACK_WEBHOOK_URL`.
- Budgets: `BUDGET_ADMIN|MANAGER|EMPLOYEE`.
- Receipt dedup: `RECEIPT_BLOCK_DUPLICATES`.
- S3 storage: `STORAGE_DRIVER=s3` + S3 creds; defaults to local uploads.

## Deployment
- Frontend via Nginx, API/ML via containers (ECS/Fargate/EKS/EC2).  
- S3-compatible object storage supported.  
- CI: `.github/workflows/ci.yml`; AWS notes: `ci-cd/aws-deployment.md`.

# REUNITE — Full-stack reunification platform

A responsive Next.js PWA + FastAPI service for coordinating missing/found-person cases at large public gatherings.

## Included
- Admin/helpdesk dashboard and mobile volunteer workspace in one responsive app
- Person registration with opaque QR wristband IDs
- Missing and found reports
- Multi-signal candidate ranking (name/alias, age band, clothing, location and time)
- Human review before any case is marked verified
- Case assignment/transfer and reunification recording
- Audit trail for important actions
- PWA manifest/service worker and offline report outbox (IndexedDB)
- Camera QR scanner (with manual ID fallback)
- SQLite local development database; PostgreSQL-compatible SQLAlchemy configuration
- Supabase/PostgreSQL migration reference in `database/`

## Requirements
- Node.js 20.9+ (recommended current LTS)
- Python 3.11+
- npm

## Run locally

### 1. Start API
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
API docs: http://localhost:8000/docs

Demo accounts:
- Admin: `admin@reunite.local` / `ReuniteDemo123!`
- Volunteer: `volunteer@reunite.local` / `ReuniteDemo123!`

### 2. Start web app
In another terminal:
```bash
cd frontend
npm install
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS/Linux
npm run dev
```
Open http://localhost:3000

Set `NEXT_PUBLIC_API_URL=http://localhost:8000` in `.env.local` if needed.

## Demo flow
1. Sign in as admin.
2. Register a child/vulnerable visitor. The system creates a random opaque QR token.
3. Open the volunteer workspace on a phone-sized screen or another browser.
4. Submit a missing-person or found-person report. Use the QR scanner or type a QR ID.
5. Review ranked candidates in Cases. A volunteer can flag a possible match; an authorized admin verifies it.
6. Record reunification only after verification and identity checks.
7. Inspect the audit log.

## Important safety and deployment notes
This is a functional hackathon MVP and local demonstration, not a certified emergency-response system. Before a real event:
- Replace demo login with Supabase Auth (or another production identity provider), enforce server-side role/organization/event scopes, MFA for privileged roles, rate limits and session revocation.
- Use managed PostgreSQL with backups, encryption at rest, TLS, retention/deletion policies and tested disaster recovery.
- Add formal safeguarding procedures, guardian/child identity verification, two-person approval where required, escalation contacts and trained human operators.
- Restrict PII access, log every access to sensitive records, and conduct a privacy/security review.
- Use HTTPS for camera access and PWA installation on deployed devices.
- Configure a private object store for consent documents if the event actually requires them. Do not upload identity documents in this demo.
- Offline records are queued on the device and sync when connectivity returns. A device may be lost; use device locks and avoid storing unnecessary sensitive details offline.

## Architecture
- `frontend/`: Next.js App Router PWA, responsive admin and volunteer UI.
- `backend/`: FastAPI REST API, auth, matching, QR token generation, audit events.
- `database/`: PostgreSQL/Supabase schema reference.
- `docs/`: workflows, data model and deployment notes.

## Branch ownership suggestion
- `frontend`: pages, components, PWA and scanner.
- `backend`: API, persistence and authentication.
- `core-logic`: matching rules, validation, contracts and tests.
Keep `backend/app/schemas.py` and `frontend/src/lib/types.ts` aligned when changing API contracts.

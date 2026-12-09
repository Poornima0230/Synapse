# Team split

Create three branches from the same baseline:
- `frontend`: Next.js pages, styling, PWA, scanner and offline queue.
- `backend`: FastAPI endpoints, persistence, auth and deployment.
- `core-logic`: matching algorithm, validation, tests, data contracts and workflow documentation.

Merge shared contract changes through review. Keep API payloads in sync with `frontend/src/lib/types.ts` and `backend/app/schemas.py`.

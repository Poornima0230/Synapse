# Data model

- `Person`: minimum necessary visitor/guardian details and an opaque QR token.
- `CaseReport`: missing/found report with observations, time and area.
- `MatchCandidate`: explainable score and signals for a missing/found pair.
- `CaseAssignment`: current responsibility and transfer history.
- `AuditEvent`: append-only event record for case lifecycle actions.
- `User`: demo account and role.

Roles in the MVP: `admin`, `supervisor`, `volunteer`. Production deployments must scope roles to an event and organization and enforce least privilege on every endpoint.

# REUNITE workflows

## Registration
A trained operator registers the minimum information required for safe identification. The API creates a random 128-bit opaque QR token. The QR contains only that token, never a name, phone number, address or other PII. Print it on a wristband and verify that it scans before issuing it.

## Missing / found reporting
A volunteer submits a structured report with event area, time, description, age estimate, clothing and optional QR token. A report can be queued offline. On reconnect, the client replays the outbox using a stable client-generated UUID; the API treats repeated submissions with the same UUID as idempotent.

## Matching
The API ranks possible missing/found pairs using explainable signals: age compatibility, clothing overlap, description/name tokens, location proximity by area label, and time proximity. The score is a triage aid only. It is not an identity decision and does not trigger contact or reunification automatically.

## Human verification
An authorized supervisor reviews candidate evidence, performs event-approved safeguarding checks, records a decision and reason, and only then marks a match verified. Volunteers can submit observations but cannot approve reunification.

## Transfer / responsibility
Case assignment records who currently owns follow-up. Transfers preserve the previous owner, new owner, timestamp and reason in the audit log.

## Reunification
Only a verified case can be closed as reunited. Staff follow the event's guardian verification protocol in person. The app records the operator, timestamp and notes; it does not replace that protocol.

## Offline
The PWA caches the application shell. New reports can be saved to IndexedDB and submitted later. Do not rely on offline mode for emergency dispatch or final verification.

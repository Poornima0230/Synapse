
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import desc
from datetime import datetime, timezone
import secrets
import json
import qrcode
import io
import base64

from .database import Base, engine, get_db
from .models import User, Person, CaseReport, Match, AuditEvent
from .schemas import LoginIn, PersonIn, ReportIn, ReviewIn, TransferIn, ReuniteIn
from .security import hash_password, issue_token, current_user, require_roles
from .matching import rank_pair


app = FastAPI(title="REUNITE API", version="1.0.0")


# CORS CONFIGURATION
# Allows the frontend running on your laptop and mobile network.

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://10.36.255.158:3000",
        "http://10.36.255.158:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)


# AUDIT LOGGING

def audit(db, user, action, entity_type, entity_id, details=""):
    db.add(
        AuditEvent(
            actor_id=user["id"],
            action=action,
            entity_type=entity_type,
            entity_id=str(entity_id),
            details=details
        )
    )
    db.commit()


# DEMO USERS

def seed():
    db = next(get_db())

    try:
        demo_users = [
            ("admin@reunite.local", "admin", "Helpdesk Admin"),
            ("volunteer@reunite.local", "volunteer", "Field Volunteer"),
            ("supervisor@reunite.local", "supervisor", "Case Supervisor"),
        ]

        for email, role, name in demo_users:
            existing = db.query(User).filter_by(email=email).first()

            if not existing:
                db.add(
                    User(
                        email=email,
                        role=role,
                        display_name=name,
                        password=hash_password("ReuniteDemo123!")
                    )
                )

        db.commit()

    finally:
        db.close()


seed()


# HEALTH CHECK

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "reunite-api"
    }


# AUTHENTICATION

@app.post("/auth/login")
def login(body: LoginIn, db: Session = Depends(get_db)):
    user = db.query(User).filter_by(
        email=body.email.lower()
    ).first()

    if not user or user.password != hash_password(body.password):
        raise HTTPException(401, "Invalid email or password")

    return {
        "access_token": issue_token(
            user.id,
            user.role,
            user.email
        ),
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "name": user.display_name
        }
    }


@app.get("/auth/me")
def me(user=Depends(current_user), db: Session = Depends(get_db)):
    u = db.get(User, user["id"])

    return {
        "id": u.id,
        "email": u.email,
        "role": u.role,
        "name": u.display_name
    }


# STAFF

@app.get("/users")
def users(
    user=Depends(require_roles("admin", "supervisor")),
    db: Session = Depends(get_db)
):
    return [
        {
            "id": u.id,
            "name": u.display_name,
            "role": u.role
        }
        for u in db.query(User).all()
    ]


# PERSON REGISTRATION AND QR GENERATION

@app.post("/people")
def create_person(
    body: PersonIn,
    user=Depends(require_roles("admin", "supervisor")),
    db: Session = Depends(get_db)
):
    token = secrets.token_urlsafe(24)

    p = Person(
        **body.model_dump(),
        qr_token=token
    )

    db.add(p)
    db.commit()
    db.refresh(p)

    audit(
        db,
        user,
        "PERSON_REGISTERED",
        "person",
        p.id,
        "Opaque QR issued"
    )

    qr = qrcode.make(token)
    buf = io.BytesIO()
    qr.save(buf, format="PNG")

    return {
        "id": p.id,
        "display_name": p.display_name,
        "age": p.age,
        "qr_token": token,
        "qr_data_url": "data:image/png;base64," +
        base64.b64encode(buf.getvalue()).decode()
    }


@app.get("/people")
def people(
    user=Depends(require_roles("admin", "supervisor")),
    db: Session = Depends(get_db)
):
    return [
        {
            "id": p.id,
            "display_name": p.display_name,
            "age": p.age,
            "qr_token": p.qr_token,
            "created_at": p.created_at.isoformat()
        }
        for p in db.query(Person)
        .order_by(desc(Person.id))
        .limit(100)
        .all()
    ]


@app.get("/people/qr/{token}")
def lookup_qr(
    token: str,
    user=Depends(current_user),
    db: Session = Depends(get_db)
):
    p = db.query(Person).filter_by(qr_token=token).first()

    if not p:
        raise HTTPException(404, "QR code not recognized")

    return {
        "id": p.id,
        "display_name": p.display_name,
        "age": p.age,
        "notes": p.notes
    }


# MISSING AND FOUND REPORTS

@app.post("/reports")
def create_report(
    body: ReportIn,
    user=Depends(current_user),
    db: Session = Depends(get_db)
):
    old = db.query(CaseReport).filter_by(
        client_ref=body.client_ref
    ).first()

    if old:
        return {
            "id": old.id,
            "status": old.status,
            "duplicate": True
        }

    if body.report_type not in ("missing", "found"):
        raise HTTPException(400, "Invalid report type")

    person_id = body.person_id

    if body.qr_token:
        person = db.query(Person).filter_by(
            qr_token=body.qr_token
        ).first()

        if person:
            person_id = person.id

    dt = (
        datetime.fromisoformat(body.reported_at.replace("Z", "+00:00"))
        if body.reported_at
        else datetime.now(timezone.utc)
    )

    r = CaseReport(
        client_ref=body.client_ref,
        report_type=body.report_type,
        person_id=person_id,
        subject_name=body.subject_name,
        age_estimate=body.age_estimate,
        description=body.description,
        clothing=body.clothing,
        area=body.area,
        reported_at=dt,
        reporter_id=user["id"]
    )

    db.add(r)
    db.commit()
    db.refresh(r)

    audit(
        db,
        user,
        "REPORT_CREATED",
        "case",
        r.id,
        body.report_type
    )

    generate_matches(db)

    return {
        "id": r.id,
        "status": r.status,
        "duplicate": False
    }


# AUTOMATIC CANDIDATE MATCH GENERATION

def generate_matches(db):
    missing = db.query(CaseReport).filter_by(
        report_type="missing"
    ).all()

    found = db.query(CaseReport).filter_by(
        report_type="found"
    ).all()

    for m in missing:
        for f in found:
            exists = db.query(Match).filter_by(
                missing_id=m.id,
                found_id=f.id
            ).first()

            if exists:
                continue

            score, signals = rank_pair(m, f)

            if score >= 18:
                db.add(
                    Match(
                        missing_id=m.id,
                        found_id=f.id,
                        score=score,
                        signals=json.dumps(signals)
                    )
                )

    db.commit()


# CASE LIST
# Includes assigned staff ID and staff name.

@app.get("/reports")
def reports(
    user=Depends(current_user),
    db: Session = Depends(get_db)
):
    rows = db.query(CaseReport).order_by(
        desc(CaseReport.id)
    ).limit(200).all()

    result = []

    for r in rows:
        person = db.get(Person, r.person_id) if r.person_id else None
        assigned_staff = db.get(User, r.assigned_to) if r.assigned_to else None

        result.append({
            "id": r.id,
            "type": r.report_type,
            "name": r.subject_name or (
                person.display_name if person else "Unidentified visitor"
            ),
            "age": r.age_estimate,
            "description": r.description,
            "clothing": r.clothing,
            "area": r.area,
            "status": r.status,
            "reporter_id": r.reporter_id,
            "assigned_to": r.assigned_to,
            "assigned_staff_name": assigned_staff.display_name if assigned_staff else None,
            "assigned_staff_role": assigned_staff.role if assigned_staff else None,
            "reported_at": r.reported_at.isoformat()
        })

    return result


# MATCH REVIEW

@app.get("/matches")
def matches(
    user=Depends(require_roles("admin", "supervisor")),
    db: Session = Depends(get_db)
):
    rows = db.query(Match).order_by(
        desc(Match.score)
    ).all()

    result = []

    for m in rows:
        a = db.get(CaseReport, m.missing_id)
        b = db.get(CaseReport, m.found_id)

        result.append({
            "id": m.id,
            "missing_id": m.missing_id,
            "found_id": m.found_id,
            "missing_name": a.subject_name,
            "found_name": b.subject_name,
            "score": m.score,
            "signals": json.loads(m.signals),
            "status": m.status,
            "review_note": m.review_note
        })

    return result


@app.post("/matches/{match_id}/review")
def review(
    match_id: int,
    body: ReviewIn,
    user=Depends(require_roles("admin", "supervisor")),
    db: Session = Depends(get_db)
):
    m = db.get(Match, match_id)

    if not m:
        raise HTTPException(404, "Match not found")

    if body.decision not in ("verified", "rejected", "needs_review"):
        raise HTTPException(400, "Invalid decision")

    m.status = body.decision
    m.reviewed_by = user["id"]
    m.review_note = body.note

    db.commit()

    audit(
        db,
        user,
        "MATCH_" + body.decision.upper(),
        "match",
        m.id,
        body.note
    )

    return {
        "ok": True,
        "status": m.status
    }


# CASE TRANSFER

@app.post("/cases/{case_id}/transfer")
def transfer(
    case_id: int,
    body: TransferIn,
    user=Depends(require_roles("admin", "supervisor")),
    db: Session=Depends(get_db)
):
    r = db.get(CaseReport, case_id)

    if not r:
        raise HTTPException(404, "Case not found")

    target = db.get(User, body.assigned_to)

    if not target:
        raise HTTPException(404, "Staff member not found")

    old = r.assigned_to
    r.assigned_to = body.assigned_to

    db.commit()

    audit(
        db,
        user,
        "CASE_TRANSFERRED",
        "case",
        case_id,
        f"from={old};to={body.assigned_to};reason={body.reason}"
    )

    return {
        "ok": True,
        "assigned_to": r.assigned_to,
        "assigned_staff_name": target.display_name,
        "assigned_staff_role": target.role
    }


# REUNIFICATION

@app.post("/cases/{case_id}/reunite")
def reunite(
    case_id: int,
    body: ReuniteIn,
    user=Depends(require_roles("admin", "supervisor")),
    db: Session=Depends(get_db)
):
    r = db.get(CaseReport, case_id)

    if not r:
        raise HTTPException(404, "Case not found")

    linked = db.query(Match).filter(
        ((Match.missing_id == case_id) | (Match.found_id == case_id)),
        Match.status == "verified"
    ).first()

    if not linked:
        raise HTTPException(
            409,
            "A supervisor-verified match is required before reunification"
        )

    r.status = "reunited"
    db.commit()

    audit(
        db,
        user,
        "REUNIFICATION_RECORDED",
        "case",
        case_id,
        body.verification_note
    )

    return {
        "ok": True,
        "status": "reunited"
    }


# AUDIT LOG

@app.get("/audit")
def audit_log(
    user=Depends(require_roles("admin", "supervisor")),
    db: Session=Depends(get_db)
):
    rows = db.query(AuditEvent).order_by(
        desc(AuditEvent.id)
    ).limit(300).all()

    return [
        {
            "id": e.id,
            "actor_id": e.actor_id,
            "action": e.action,
            "entity_type": e.entity_type,
            "entity_id": e.entity_id,
            "details": e.details,
            "created_at": e.created_at.isoformat()
        }
        for e in rows
    ]

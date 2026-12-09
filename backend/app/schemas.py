from pydantic import BaseModel, Field
from typing import Optional

class LoginIn(BaseModel):
    email: str
    password: str

class PersonIn(BaseModel):
    display_name: str = Field(min_length=1, max_length=120)
    age: int = Field(ge=0, le=120)
    guardian_name: str = ""
    guardian_phone: str = ""
    notes: str = ""

class ReportIn(BaseModel):
    client_ref: str
    report_type: str
    person_id: Optional[int] = None
    qr_token: Optional[str] = None
    subject_name: str = ""
    age_estimate: int = 0
    description: str = ""
    clothing: str = ""
    area: str = ""
    reported_at: Optional[str] = None

class ReviewIn(BaseModel):
    decision: str
    note: str = ""

class TransferIn(BaseModel):
    assigned_to: int
    reason: str = ""

class ReuniteIn(BaseModel):
    verification_note: str = Field(min_length=5)

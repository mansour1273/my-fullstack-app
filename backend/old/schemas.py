# schemas.py
from datetime import date
from typing import List, Optional
from pydantic import BaseModel, validator

from models import InsuranceBasicEnum, InsuranceComplementaryEnum

# ---------- Schema های پایه ----------
class BaseSchema(BaseModel):
    class Config:
        from_attributes = True
        use_enum_values = True

# ---------- Schema های بیمار ----------
class PatientBase(BaseSchema):
    name: str
    phone: Optional[str] = None
    national_id: Optional[str] = None
    doctor: Optional[str] = None
    affected_limb: Optional[str] = None
    insurance_basic: Optional[InsuranceBasicEnum] = None
    insurance_complementary: Optional[InsuranceComplementaryEnum] = None
    total_sessions: int = 0

    @validator('national_id')
    def validate_national_id(cls, v):
        if v and (len(v) != 10 or not v.isdigit()):
            raise ValueError('کد ملی باید ۱۰ رقم باشد')
        return v

    @validator('phone')
    def validate_phone(cls, v):
        if v and (len(v) < 10 or not v.replace('+', '').replace(' ', '').isdigit()):
            raise ValueError('شماره تلفن معتبر نیست')
        return v

class PatientCreate(PatientBase):
    pass

class PatientUpdate(PatientBase):
    name: Optional[str] = None
    total_sessions: Optional[int] = None

class PatientResponse(PatientBase):
    id: int
    completed_sessions: int
    remaining_sessions: int
    created_at: date
    updated_at: date

    class Config:
        from_attributes = True

# ---------- Schema های جلسه ----------
class SessionBase(BaseSchema):
    patient_id: int
    date: date
    description: Optional[str] = None

class SessionCreate(SessionBase):
    pass

class SessionResponse(SessionBase):
    id: int
    created_at: date

    class Config:
        from_attributes = True

# ---------- Schema های پاسخ API ----------
class PatientDetailResponse(PatientResponse):
    sessions: List[SessionResponse] = []

class SessionWithPatientResponse(SessionResponse):
    patient_name: str

class StatsResponse(BaseSchema):
    total_patients: int
    total_sessions: int
    active_patients: int
    completed_sessions_today: int
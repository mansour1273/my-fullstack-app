# schemas.py
from pydantic import BaseModel
from typing import Optional, List
from datetime import date, datetime
from enum import Enum

# --- Insurance Enums ---
class InsuranceBasicEnum(str, Enum):
    NONE = "none"
    BASIC = "basic"
    PREMIUM = "premium"

class InsuranceComplementaryEnum(str, Enum):
    NONE = "none"
    COMPLEMENTARY = "complementary"

# --- Patient Schemas ---
class PatientBase(BaseModel):
    name: str
    phone: Optional[str] = None
    insurance_basic: Optional[InsuranceBasicEnum] = None
    insurance_complementary: Optional[InsuranceComplementaryEnum] = None

class PatientCreate(PatientBase):
    pass

class PatientUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    birth_date: Optional[date] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    insurance_basic: Optional[InsuranceBasicEnum] = None
    insurance_complementary: Optional[InsuranceComplementaryEnum] = None

class PatientRead(PatientBase):
    id: int
    class Config:
        from_attributes = True

# --- Doctor Schemas ---
class DoctorBase(BaseModel):
    first_name: str
    last_name: str
    specialty: Optional[str] = None

class DoctorCreate(DoctorBase):
    pass

class DoctorUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    specialty: Optional[str] = None

class DoctorRead(DoctorBase):
    id: int
    class Config:
        from_attributes = True

# --- Treatment Schemas ---
class TreatmentBase(BaseModel):
    name: str
    description: Optional[str] = None

class TreatmentCreate(TreatmentBase):
    pass

class TreatmentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None

class TreatmentRead(TreatmentBase):
    id: int
    class Config:
        from_attributes = True

# --- PatientTreatment Schemas ---
class PatientTreatmentBase(BaseModel):
    patient_id: int
    treatment_id: int
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    notes: Optional[str] = None

class PatientTreatmentCreate(PatientTreatmentBase):
    pass

class PatientTreatmentUpdate(BaseModel):
    patient_id: Optional[int] = None
    treatment_id: Optional[int] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    notes: Optional[str] = None

class PatientTreatmentRead(PatientTreatmentBase):
    id: int
    class Config:
        from_attributes = True

# --- PatientSession Schemas ---
class PatientSessionBase(BaseModel):
    patient_id: int
    doctor_id: int
    session_date: datetime
    notes: Optional[str] = None

class PatientSessionCreate(PatientSessionBase):
    pass

class PatientSessionUpdate(BaseModel):
    patient_id: Optional[int] = None
    doctor_id: Optional[int] = None
    session_date: Optional[datetime] = None
    notes: Optional[str] = None

class PatientSessionRead(PatientSessionBase):
    id: int
    class Config:
        from_attributes = True

# --- Limb Schemas ---
class LimbBase(BaseModel):
    name: str
    side: Optional[str] = None  # left/right

class LimbCreate(LimbBase):
    pass

class LimbUpdate(BaseModel):
    name: Optional[str] = None
    side: Optional[str] = None

class LimbRead(LimbBase):
    id: int
    class Config:
        from_attributes = True

# --- PatientLimb Schemas ---
class PatientLimbBase(BaseModel):
    patient_id: int
    limb_id: int
    condition: Optional[str] = None

class PatientLimbCreate(PatientLimbBase):
    pass

class PatientLimbUpdate(BaseModel):
    patient_id: Optional[int] = None
    limb_id: Optional[int] = None
    condition: Optional[str] = None

class PatientLimbRead(PatientLimbBase):
    id: int
    class Config:
        from_attributes = True

# --- Visit Schemas ---
class VisitBase(BaseModel):
    patient_id: int
    doctor_id: int
    visit_date: datetime
    notes: Optional[str] = None

class VisitCreate(VisitBase):
    pass

class VisitUpdate(BaseModel):
    patient_id: Optional[int] = None
    doctor_id: Optional[int] = None
    visit_date: Optional[datetime] = None
    notes: Optional[str] = None

class VisitRead(VisitBase):
    id: int
    class Config:
        from_attributes = True

# --- Appointment Schemas ---
class AppointmentBase(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_date: datetime
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    patient_id: Optional[int] = None
    doctor_id: Optional[int] = None
    appointment_date: Optional[datetime] = None
    notes: Optional[str] = None

class AppointmentRead(AppointmentBase):
    id: int
    class Config:
        from_attributes = True

# --- Message Schemas ---
class MessageBase(BaseModel):
    sender_id: int
    receiver_id: int
    content: str
    sent_at: datetime

class MessageCreate(MessageBase):
    pass

class MessageUpdate(BaseModel):
    sender_id: Optional[int] = None
    receiver_id: Optional[int] = None
    content: Optional[str] = None
    sent_at: Optional[datetime] = None

class MessageRead(MessageBase):
    id: int
    class Config:
        from_attributes = True

# --- EditHistory Schemas ---
class EditHistoryBase(BaseModel):
    table_name: str
    record_id: int
    edited_by: str
    edit_date: datetime
    changes: str

class EditHistoryCreate(EditHistoryBase):
    pass

class EditHistoryUpdate(BaseModel):
    table_name: Optional[str] = None
    record_id: Optional[int] = None
    edited_by: Optional[str] = None
    edit_date: Optional[datetime] = None
    changes: Optional[str] = None

class EditHistoryRead(EditHistoryBase):
    id: int
    class Config:
        from_attributes = True
class DoctorCreate(BaseModel):
    name: str

class DoctorRead(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True
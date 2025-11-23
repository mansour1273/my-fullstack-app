from enum import Enum
from sqlalchemy import Column, Enum as SQLEnum, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from database import Base

# ---------- بیمه پایه ----------
class InsuranceBasicEnum(str, Enum):
    social_security = "social_security"
    health = "health"
    armed_forces = "armed_forces"
    none = "none"

# ---------- بیمه تکمیلی ----------
class InsuranceComplementaryEnum(str, Enum):
    kosar = "kosar"
    iran = "iran"
    alborz = "alborz"
    mihan = "mihan"
    moalem = "moalem"
    ma = "ma"
    razi = "razi"
    novin = "novin"
    asia = "asia"
    karafarin = "karafarin"
    dana = "dana"
    none = "none"  # اضافه کن اگه تو فرم داری

# ---------- بیمار ----------
class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    phone = Column(String(15), nullable=True)
    national_id = Column(String(10), nullable=True)
    doctor = Column(String(100), nullable=True)
    affected_limb = Column(String(100), nullable=True)
    insurance_basic = Column(SQLEnum(InsuranceBasicEnum), nullable=True)
    insurance_complementary = Column(SQLEnum(InsuranceComplementaryEnum), nullable=True)
    total_sessions = Column(Integer, default=0)

# ---------- جلسه ----------
class PatientSession(Base):
    __tablename__ = "sessions"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id", ondelete="CASCADE"))
    description = Column(Text, nullable=True)

    patient = relationship("Patient", back_populates="sessions")

# اضافه کن اگه نداری
Patient.sessions = relationship("PatientSession", back_populates="patient", cascade="all, delete-orphan")
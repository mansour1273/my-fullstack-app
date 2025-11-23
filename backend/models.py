from sqlalchemy import Column, Integer, String, ForeignKey, Text, Enum, DateTime
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
import enum

# --- Enum ها ---
class InsuranceBasicEnum(str, enum.Enum):
    social = "Social"
    private = "Private"

class InsuranceComplementaryEnum(str, enum.Enum):
    yes = "Yes"
    no = "No"

# --- جدول Patient ---
class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String)
    national_id = Column(String)
    doctor = Column(String)
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    doctor = relationship("Doctor")
    affected_limb = Column(String)
    insurance_basic = Column(Enum(InsuranceBasicEnum))
    insurance_complementary = Column(Enum(InsuranceComplementaryEnum))
    total_sessions = Column(Integer, default=0)

    sessions = relationship("PatientSession", back_populates="patient")
    limbs = relationship("PatientLimb", back_populates="patient")
    treatments = relationship("PatientTreatment", back_populates="patient")
    visits = relationship("Visit", back_populates="patient")
    appointments = relationship("Appointment", back_populates="patient")
    messages = relationship("Message", back_populates="patient")

# --- جدول PatientSession ---
class PatientSession(Base):
    __tablename__ = "sessions"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    description = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="sessions")
# --- جدول  doctors ---   
class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)

# --- جدول Limb ---
class Limb(Base):
    __tablename__ = "limbs"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)

# --- جدول PatientLimb ---
class PatientLimb(Base):
    __tablename__ = "patient_limbs"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    limb_id = Column(Integer, ForeignKey("limbs.id"))

    patient = relationship("Patient", back_populates="limbs")
    limb = relationship("Limb")

# --- جدول PatientTreatment ---
class PatientTreatment(Base):
    __tablename__ = "patient_treatments"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    treatment = Column(String, nullable=False)

    patient = relationship("Patient", back_populates="treatments")

# --- جدول Visit ---
class Visit(Base):
    __tablename__ = "visits"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    visit_date = Column(DateTime, default=datetime.utcnow)
    note = Column(Text)

    patient = relationship("Patient", back_populates="visits")

# --- جدول Appointment ---
class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    appointment_date = Column(DateTime, default=datetime.utcnow)
    note = Column(Text)

    patient = relationship("Patient", back_populates="appointments")

# --- جدول Message ---
class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="messages")

# --- جدول EditHistory ---
class EditHistory(Base):
    __tablename__ = "edit_history"
    id = Column(Integer, primary_key=True, index=True)
    table_name = Column(String)
    record_id = Column(Integer)
    edited_at = Column(DateTime, default=datetime.utcnow)
    changes = Column(Text)

# database.py
import logging
import os
from contextlib import contextmanager
from typing import Generatorfrom sqlalchemy import Column, Integer, String, ForeignKey, Text, Enum, DateTime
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


from sqlalchemy import create_engine, event
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session, declarative_base, sessionmaker

# ---------- تنظیمات دیتابیس ----------
DB_USER = os.getenv("DB_USER", "clinic_user")
DB_PASSWORD = os.getenv("DB_PASSWORD", "clinic_pass")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "clinic_db")

DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# ---------- Logging حرفه‌ای ----------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s - %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)
logger = logging.getLogger("database")

# ---------- Engine با Pool و Echo ----------
engine = create_engine(
    DATABASE_URL,
    echo=False,                # True برای debug کوئری‌ها
    pool_size=10,              # تعداد connection های همزمان
    max_overflow=20,           # تعداد connection اضافی موقت
    pool_pre_ping=True,        # ping قبل از استفاده از connection
    pool_recycle=1800,         # بازنشانی connection پس از 30 دقیقه
    pool_timeout=30,           # زمان انتظار برای connection
)

# ---------- Session حرفه‌ای ----------
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
    expire_on_commit=False,    # مانع expire شدن object ها بعد از commit
    class_=Session
)

# ---------- Base برای مدل‌ها ----------
Base = declarative_base()

# ---------- Dependency برای FastAPI ----------
def get_db() -> Generator[Session, None, None]:
    """
    مدیریت session برای FastAPI Dependency
    """
    db: Session = SessionLocal()
    try:
        yield db
        db.commit()
        logger.debug("Database transaction committed successfully")
    except SQLAlchemyError as e:
        logger.error(f"Database error: {e}")
        db.rollback()
        raise
    finally:
        db.close()
        logger.debug("Database session closed")

# ---------- Context manager برای استفاده خارج از FastAPI ----------
@contextmanager
def get_db_context() -> Generator[Session, None, None]:
    """
    مدیریت session برای استفاده خارج از FastAPI
    """
    db: Session = SessionLocal()
    try:
        yield db
        db.commit()
        logger.debug("Database transaction committed successfully")
    except SQLAlchemyError as e:
        logger.error(f"Database error: {e}")
        db.rollback()
        raise
    finally:
        db.close()
        logger.debug("Database session closed")

# ---------- Event listener حرفه‌ای ----------
@event.listens_for(engine, "connect")
def connect_listener(dbapi_connection, connection_record):
    logger.debug("New database connection established")

@event.listens_for(engine, "checkout")
def checkout_listener(dbapi_connection, connection_record, connection_proxy):
    logger.debug("Database connection checked out from pool")

@event.listens_for(engine, "checkin")
def checkin_listener(dbapi_connection, connection_record):
    logger.debug("Database connection returned to pool")

@event.listens_for(engine, "close")
def close_listener(dbapi_connection, connection_record):
    logger.debug("Database connection closed")

# ---------- ایجاد جداول اگر وجود نداشته باشند ----------
def init_db():
    """ایجاد جداول دیتابیس در صورت عدم وجود"""
    try:
        logger.info("Creating database tables if they do not exist...")
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables are ready")
    except SQLAlchemyError as e:
        logger.error(f"Error creating tables: {e}")
        raise

# ---------- اگر به صورت مستقیم اجرا شد ----------
if __name__ == "__main__":
    init_db()
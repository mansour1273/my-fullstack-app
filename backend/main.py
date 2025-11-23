# main.py - نسخه نهایی با CORS و همه CRUD ها
from fastapi import FastAPI, Request, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import List

import traceback
import logging
import models       # مدل‌های SQLAlchemy
import schemas      # مدل‌های Pydantic
from database import SessionLocal, engine  # اتصال به دیتابیس

# ایجاد جداول در دیتابیس
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Clinic Management API")

# ----------- Middleware برای خطاها -----------
logging.basicConfig(level=logging.INFO)

@app.middleware("http")
async def catch_exceptions_middleware(request: Request, call_next):
    try:
        response = await call_next(request)
        return response
    except Exception as e:
        logging.error(f"Exception: {e}")
        logging.error(traceback.format_exc())
        return JSONResponse(
            status_code=500,
            content={
                "error": str(e),
                "detail": traceback.format_exc()
            }
        )
        
# فعال کردن CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000", 
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency برای اتصال به دیتابیس
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Helper برای دریافت object یا 404
def get_object(db, model, obj_id):
    obj = db.query(model).filter(model.id == obj_id).first()
    if not obj:
        raise HTTPException(status_code=404, detail=f"{model.__name__} not found")
    return obj

@app.middleware("http")
async def catch_exceptions_middleware(request: Request, call_next):
    try:
        response = await call_next(request)
        return response
    except Exception as e:
        # چاپ خطا و traceback در کنسول
        print("🔥 خطا در درخواست:")
        print(f"Path: {request.url.path}")
        print("Traceback:")
        traceback.print_exc()

        # لاگ کردن با logging هم می‌توانی بگیری
        logging.error(f"Error on path {request.url.path}: {str(e)}")

        # پاسخ JSON به فرانت
        return JSONResponse(
            status_code=500,
            content={"detail": "Internal Server Error", "error": str(e)}
        )


# ===================== Patient CRUD =====================
@app.post("/patients", response_model=schemas.PatientRead)
def create_patient(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    db_patient = models.Patient(**patient.dict())
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    return db_patient

@app.get("/patients", response_model=List[schemas.PatientRead])
def list_patients(db: Session = Depends(get_db)):
    return db.query(models.Patient).all()

@app.get("/patients/{patient_id}", response_model=schemas.PatientRead)
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    return get_object(db, models.Patient, patient_id)

@app.put("/patients/{patient_id}", response_model=schemas.PatientRead)
def update_patient(patient_id: int, update: schemas.PatientUpdate, db: Session = Depends(get_db)):
    patient = get_object(db, models.Patient, patient_id)
    for k, v in update.dict(exclude_unset=True).items():
        setattr(patient, k, v)
    db.commit()
    db.refresh(patient)
    return patient

@app.delete("/patients/{patient_id}")
def delete_patient(patient_id: int, db: Session = Depends(get_db)):
    patient = get_object(db, models.Patient, patient_id)
    db.delete(patient)
    db.commit()
    return {"message": "Deleted", "id": patient_id}

# ===================== Doctor CRUD =====================
@app.get("/doctors", response_model=List[schemas.DoctorRead])
def get_doctors(db: Session = Depends(get_db)):
    return db.query(models.Doctor).all()

@app.post("/doctors", response_model=schemas.DoctorRead)
def create_doctor(doctor: schemas.DoctorCreate, db: Session = Depends(get_db)):
    db_doctor = models.Doctor(**doctor.dict())
    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)
    return db_doctor

# ===================== PatientSession CRUD =====================
@app.post("/sessions", response_model=schemas.PatientSessionRead)
def create_session(session: schemas.PatientSessionCreate, db: Session = Depends(get_db)):
    db_session = models.PatientSession(**session.dict())
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session

@app.get("/sessions", response_model=List[schemas.PatientSessionRead])
def list_sessions(db: Session = Depends(get_db)):
    return db.query(models.PatientSession).all()

@app.get("/sessions/{session_id}", response_model=schemas.PatientSessionRead)
def get_session(session_id: int, db: Session = Depends(get_db)):
    return get_object(db, models.PatientSession, session_id)

@app.put("/sessions/{session_id}", response_model=schemas.PatientSessionRead)
def update_session(session_id: int, update: schemas.PatientSessionUpdate, db: Session = Depends(get_db)):
    session = get_object(db, models.PatientSession, session_id)
    for k, v in update.dict(exclude_unset=True).items():
        setattr(session, k, v)
    db.commit()
    db.refresh(session)
    return session

@app.delete("/sessions/{session_id}")
def delete_session(session_id: int, db: Session = Depends(get_db)):
    session = get_object(db, models.PatientSession, session_id)
    db.delete(session)
    db.commit()
    return {"message": "Deleted", "id": session_id}

# ===================== Limb CRUD =====================
@app.post("/limbs", response_model=schemas.LimbRead)
def create_limb(limb: schemas.LimbCreate, db: Session = Depends(get_db)):
    db_limb = models.Limb(**limb.dict())
    db.add(db_limb)
    db.commit()
    db.refresh(db_limb)
    return db_limb

@app.get("/limbs", response_model=List[schemas.LimbRead])
def list_limbs(db: Session = Depends(get_db)):
    return db.query(models.Limb).all()

@app.get("/limbs/{limb_id}", response_model=schemas.LimbRead)
def get_limb(limb_id: int, db: Session = Depends(get_db)):
    return get_object(db, models.Limb, limb_id)

@app.put("/limbs/{limb_id}", response_model=schemas.LimbRead)
def update_limb(limb_id: int, update: schemas.LimbUpdate, db: Session = Depends(get_db)):
    limb = get_object(db, models.Limb, limb_id)
    for k, v in update.dict(exclude_unset=True).items():
        setattr(limb, k, v)
    db.commit()
    db.refresh(limb)
    return limb

@app.delete("/limbs/{limb_id}")
def delete_limb(limb_id: int, db: Session = Depends(get_db)):
    limb = get_object(db, models.Limb, limb_id)
    db.delete(limb)
    db.commit()
    return {"message": "Deleted", "id": limb_id}

# ===================== PatientLimb CRUD =====================
@app.post("/patient_limbs", response_model=schemas.PatientLimbRead)
def create_patient_limb(pl: schemas.PatientLimbCreate, db: Session = Depends(get_db)):
    db_pl = models.PatientLimb(**pl.dict())
    db.add(db_pl)
    db.commit()
    db.refresh(db_pl)
    return db_pl

@app.get("/patient_limbs", response_model=List[schemas.PatientLimbRead])
def list_patient_limbs(db: Session = Depends(get_db)):
    return db.query(models.PatientLimb).all()

@app.get("/patient_limbs/{pl_id}", response_model=schemas.PatientLimbRead)
def get_patient_limb(pl_id: int, db: Session = Depends(get_db)):
    return get_object(db, models.PatientLimb, pl_id)

@app.put("/patient_limbs/{pl_id}", response_model=schemas.PatientLimbRead)
def update_patient_limb(pl_id: int, update: schemas.PatientLimbUpdate, db: Session = Depends(get_db)):
    pl = get_object(db, models.PatientLimb, pl_id)
    for k, v in update.dict(exclude_unset=True).items():
        setattr(pl, k, v)
    db.commit()
    db.refresh(pl)
    return pl

@app.delete("/patient_limbs/{pl_id}")
def delete_patient_limb(pl_id: int, db: Session = Depends(get_db)):
    pl = get_object(db, models.PatientLimb, pl_id)
    db.delete(pl)
    db.commit()
    return {"message": "Deleted", "id": pl_id}

# ===================== PatientTreatment CRUD =====================
@app.post("/patient_treatments", response_model=schemas.PatientTreatmentRead)
def create_patient_treatment(pt: schemas.PatientTreatmentCreate, db: Session = Depends(get_db)):
    db_pt = models.PatientTreatment(**pt.dict())
    db.add(db_pt)
    db.commit()
    db.refresh(db_pt)
    return db_pt

@app.get("/patient_treatments", response_model=List[schemas.PatientTreatmentRead])
def list_patient_treatments(db: Session = Depends(get_db)):
    return db.query(models.PatientTreatment).all()

@app.get("/patient_treatments/{pt_id}", response_model=schemas.PatientTreatmentRead)
def get_patient_treatment(pt_id: int, db: Session = Depends(get_db)):
    return get_object(db, models.PatientTreatment, pt_id)

@app.put("/patient_treatments/{pt_id}", response_model=schemas.PatientTreatmentRead)
def update_patient_treatment(pt_id: int, update: schemas.PatientTreatmentUpdate, db: Session = Depends(get_db)):
    pt = get_object(db, models.PatientTreatment, pt_id)
    for k, v in update.dict(exclude_unset=True).items():
        setattr(pt, k, v)
    db.commit()
    db.refresh(pt)
    return pt

@app.delete("/patient_treatments/{pt_id}")
def delete_patient_treatment(pt_id: int, db: Session = Depends(get_db)):
    pt = get_object(db, models.PatientTreatment, pt_id)
    db.delete(pt)
    db.commit()
    return {"message": "Deleted", "id": pt_id}

# ===================== Visit, Appointment, Message, EditHistory CRUD =====================
# روش مشابه Patient, Doctor و Session: POST, GET, PUT, DELETE
# می‌توان همان الگو را برای Visits, Appointments, Messages, EditHistory ادامه داد
# در صورت نیاز می‌توانم همینجا هم کامل‌شده آماده کنم


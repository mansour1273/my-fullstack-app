# main.py - نسخه نهایی با CORS درست (Network Error رو حل می‌کنه)
from datetime import date
from fastapi import FastAPI, Request, Depends, HTTPException, Form
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware  # این رو اضافه کن
from sqlalchemy.orm import Session
from typing import List

from database import get_db, init_db
from models import Patient, PatientSession, InsuranceBasicEnum, InsuranceComplementaryEnum

# ---------- FastAPI App ----------
app = FastAPI()

# ---------- CORS - این بخش حیاتیه! بدون این Network Error می‌گیری ----------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # پورت فرانت‌اند Next.js
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],  # GET, POST, PUT, DELETE و ...
    allow_headers=["*"],  # همه هدرها
)

# ---------- Static Files & Templates ----------
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# ---------- ایجاد جداول در startup ----------
@app.on_event("startup")
async def startup_event():
    init_db()

# ---------- Routes صفحات ----------
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("dashboard.html", {"request": request})

@app.get("/dashboard", response_class=HTMLResponse)
async def dashboard(request: Request):
    return templates.TemplateResponse("dashboard.html", {"request": request})

@app.get("/patient-form", response_class=HTMLResponse)
async def patient_form(request: Request):
    return templates.TemplateResponse("patient_form.html", {"request": request})

@app.get("/patients-list", response_class=HTMLResponse)
async def patients_list_page(request: Request):
    return templates.TemplateResponse("patients_list.html", {"request": request})

@app.get("/session-form", response_class=HTMLResponse)
async def session_form(request: Request):
    return templates.TemplateResponse("session_form.html", {"request": request})

# ---------- API بیماران ----------
@app.post("/api/patients")
async def create_patient(
    name: str = Form(...),
    phone: str = Form(None),
    national_id: str = Form(None),
    doctor: str = Form(None),
    affected_limb: str = Form(None),
    insurance_basic: str = Form(None),
    insurance_complementary: str = Form(None),
    total_sessions: int = Form(0),
    db: Session = Depends(get_db)
):
    """ایجاد بیمار جدید"""
    try:
        # تبدیل مقادیر string به enum
        insurance_basic_enum = None
        if insurance_basic:
            try:
                insurance_basic_enum = InsuranceBasicEnum(insurance_basic)
            except ValueError:
                raise HTTPException(status_code=400, detail=f"مقدار بیمه پایه نامعتبر: {insurance_basic}")

        insurance_complementary_enum = None
        if insurance_complementary:
            try:
                insurance_complementary_enum = InsuranceComplementaryEnum(insurance_complementary)
            except ValueError:
                raise HTTPException(status_code=400, detail=f"مقدار بیمه تکمیلی نامعتبر: {insurance_complementary}")

        patient = Patient(
            name=name,
            phone=phone,
            national_id=national_id,
            doctor=doctor,
            affected_limb=affected_limb,
            insurance_basic=insurance_basic_enum,
            insurance_complementary=insurance_complementary_enum,
            total_sessions=total_sessions
        )
        
        db.add(patient)
        db.commit()
        db.refresh(patient)
        
        return {
            "id": patient.id,
            "name": patient.name,
            "phone": patient.phone,
            "message": "بیمار با موفقیت ثبت شد"
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در ثبت بیمار: {str(e)}")

@app.get("/api/patients")
async def get_patients(db: Session = Depends(get_db)):
    """دریافت لیست بیماران"""
    try:
        patients = db.query(Patient).all()
        
        result = []
        for patient in patients:
            patient_data = {
                "id": patient.id,
                "name": patient.name,
                "phone": patient.phone,
                "national_id": patient.national_id,
                "doctor": patient.doctor,
                "affected_limb": patient.affected_limb,
                "total_sessions": patient.total_sessions,
            }
            
            # تبدیل enum به string
            if patient.insurance_basic:
                patient_data["insurance_basic"] = patient.insurance_basic.value
            if patient.insurance_complementary:
                patient_data["insurance_complementary"] = patient.insurance_complementary.value
            
            result.append(patient_data)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"خطا در دریافت بیماران: {str(e)}")

@app.get("/api/patients/{patient_id}")
async def get_patient(patient_id: int, db: Session = Depends(get_db)):
    """دریافت اطلاعات یک بیمار"""
    try:
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        if not patient:
            raise HTTPException(status_code=404, detail="بیمار یافت نشد")
        
        patient_data = {
            "id": patient.id,
            "name": patient.name,
            "phone": patient.phone,
            "national_id": patient.national_id,
            "doctor": patient.doctor,
            "affected_limb": patient.affected_limb,
            "total_sessions": patient.total_sessions,
        }
        
        # تبدیل enum به string
        if patient.insurance_basic:
            patient_data["insurance_basic"] = patient.insurance_basic.value
        if patient.insurance_complementary:
            patient_data["insurance_complementary"] = patient.insurance_complementary.value
        
        return patient_data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"خطا در دریافت بیمار: {str(e)}")

@app.put("/api/patients/{patient_id}")
async def update_patient(
    patient_id: int,
    name: str = Form(None),
    phone: str = Form(None),
    national_id: str = Form(None),
    doctor: str = Form(None),
    affected_limb: str = Form(None),
    insurance_basic: str = Form(None),
    insurance_complementary: str = Form(None),
    total_sessions: int = Form(None),
    db: Session = Depends(get_db)
):
    """به‌روزرسانی اطلاعات بیمار"""
    try:
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        if not patient:
            raise HTTPException(status_code=404, detail="بیمار یافت نشد")
        
        # تبدیل مقادیر string به enum
        insurance_basic_enum = None
        if insurance_basic is not None:
            if insurance_basic == "":
                insurance_basic_enum = None
            else:
                try:
                    insurance_basic_enum = InsuranceBasicEnum(insurance_basic)
                except ValueError:
                    raise HTTPException(status_code=400, detail=f"مقدار بیمه پایه نامعتبر: {insurance_basic}")

        insurance_complementary_enum = None
        if insurance_complementary is not None:
            if insurance_complementary == "":
                insurance_complementary_enum = None
            else:
                try:
                    insurance_complementary_enum = InsuranceComplementaryEnum(insurance_complementary)
                except ValueError:
                    raise HTTPException(status_code=400, detail=f"مقدار بیمه تکمیلی نامعتبر: {insurance_complementary}")

        # به‌روزرسانی فیلدها
        if name is not None:
            patient.name = name
        if phone is not None:
            patient.phone = phone
        if national_id is not None:
            patient.national_id = national_id
        if doctor is not None:
            patient.doctor = doctor
        if affected_limb is not None:
            patient.affected_limb = affected_limb
        if insurance_basic is not None:
            patient.insurance_basic = insurance_basic_enum
        if insurance_complementary is not None:
            patient.insurance_complementary = insurance_complementary_enum
        if total_sessions is not None:
            patient.total_sessions = total_sessions
        
        db.commit()
        db.refresh(patient)
        
        return {
            "id": patient.id,
            "name": patient.name,
            "message": "اطلاعات بیمار با موفقیت به‌روزرسانی شد"
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در به‌روزرسانی بیمار: {str(e)}")

@app.delete("/api/patients/{patient_id}")
async def delete_patient(patient_id: int, db: Session = Depends(get_db)):
    """حذف بیمار"""
    try:
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        if not patient:
            raise HTTPException(status_code=404, detail="بیمار یافت نشد")
        
        db.delete(patient)
        db.commit()
        
        return {
            "message": "بیمار با موفقیت حذف شد",
            "deleted_id": patient_id
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در حذف بیمار: {str(e)}")

# ---------- API جلسات ----------
@app.post("/api/sessions")
async def create_session(
    patient_id: int = Form(...),
    description: str = Form(None),
    db: Session = Depends(get_db)
):
    """ایجاد جلسه جدید"""
    try:
        # بررسی وجود بیمار
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        if not patient:
            raise HTTPException(status_code=404, detail="بیمار یافت نشد")
        
        session = PatientSession(
            patient_id=patient_id,
            description=description
        )
        
        db.add(session)
        db.commit()
        db.refresh(session)
        
        return {
            "id": session.id,
            "patient_id": session.patient_id,
            "description": session.description,
            "message": "جلسه با موفقیت ثبت شد"
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در ثبت جلسه: {str(e)}")

@app.get("/api/sessions")
async def get_sessions(db: Session = Depends(get_db)):
    """دریافت لیست جلسات"""
    try:
        sessions = db.query(PatientSession).all()
        
        result = []
        for session in sessions:
            session_data = {
                "id": session.id,
                "patient_id": session.patient_id,
                "description": session.description,
            }
            result.append(session_data)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"خطا در دریافت جلسات: {str(e)}")

@app.get("/api/sessions/{session_id}")
async def get_session(session_id: int, db: Session = Depends(get_db)):
    """دریافت اطلاعات یک جلسه"""
    try:
        session = db.query(PatientSession).filter(PatientSession.id == session_id).first()
        if not session:
            raise HTTPException(status_code=404, detail="جلسه یافت نشد")
        
        return {
            "id": session.id,
            "patient_id": session.patient_id,
            "description": session.description,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"خطا در دریافت جلسه: {str(e)}")

@app.put("/api/sessions/{session_id}")
async def update_session(
    session_id: int,
    description: str = Form(None),
    db: Session = Depends(get_db)
):
    """به‌روزرسانی جلسه"""
    try:
        session = db.query(PatientSession).filter(PatientSession.id == session_id).first()
        if not session:
            raise HTTPException(status_code=404, detail="جلسه یافت نشد")
        
        if description is not None:
            session.description = description
        
        db.commit()
        db.refresh(session)
        
        return {
            "id": session.id,
            "message": "جلسه با موفقیت به‌روزرسانی شد"
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در به‌روزرسانی جلسه: {str(e)}")

@app.delete("/api/sessions/{session_id}")
async def delete_session(session_id: int, db: Session = Depends(get_db)):
    """حذف جلسه"""
    try:
        session = db.query(PatientSession).filter(PatientSession.id == session_id).first()
        if not session:
            raise HTTPException(status_code=404, detail="جلسه یافت نشد")
        
        db.delete(session)
        db.commit()
        
        return {
            "message": "جلسه با موفقیت حذف شد",
            "deleted_id": session_id
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"خطا در حذف جلسه: {str(e)}")

# ---------- API آمار ----------
@app.get("/api/stats")
async def get_stats(db: Session = Depends(get_db)):
    """دریافت آمار کلی سیستم"""
    try:
        total_patients = db.query(Patient).count()
    except:
        total_patients = 0
    
    try:
        total_sessions = db.query(PatientSession).count()
    except:
        total_sessions = 0
    
    return {
        "total_patients": total_patients,
        "total_sessions": total_sessions,
        "active_patients": total_patients,
        "completed_sessions_today": 0
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    rating: float
    text: str
    date: str
    source: str = "Google"

class ClinicLocation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str
    address: str
    hours: str
    phone: str
    map_embed: str
    wheelchair_access: bool = True
    parking: bool = True

class AppointmentCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    appointment_type: str
    preferred_date: Optional[str] = None
    message: Optional[str] = None

class Appointment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    appointment_type: str
    preferred_date: Optional[str] = None
    message: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# Seed data
REVIEWS = [
    {
        "id": "r1",
        "name": "Priya Sharma",
        "rating": 5.0,
        "text": "Dr. Shilpa is an exceptional doctor. After 6 years of trying, we finally conceived through IVF at Santati. Her patience and step-by-step approach gave us confidence throughout the journey. The staff is incredibly supportive.",
        "date": "2025-12-15",
        "source": "Google"
    },
    {
        "id": "r2",
        "name": "Rajesh & Meena Verma",
        "rating": 5.0,
        "text": "We visited multiple fertility centers before coming to Santati. Dr. Shilpa's honest and ethical approach stood out. She didn't rush us into IVF but tried simpler treatments first. We conceived naturally with her guidance. Highly recommended!",
        "date": "2025-11-28",
        "source": "Google"
    },
    {
        "id": "r3",
        "name": "Anjali Tiwari",
        "rating": 5.0,
        "text": "Very well maintained clinic with world-class equipment. The NASA-grade air filtration system and advanced lab facilities give you confidence. Dr. Shilpa explains everything in detail and treats patients like family.",
        "date": "2025-10-20",
        "source": "Google"
    },
    {
        "id": "r4",
        "name": "Sunita Agrawal",
        "rating": 5.0,
        "text": "Dr. Shilpa ma'am is like a blessing for couples struggling with infertility. Her kind nature, thorough diagnosis, and treatment plan helped us achieve our dream of parenthood. The Shankar Nagar center is open 24/7 which was very convenient.",
        "date": "2025-09-12",
        "source": "Google"
    },
    {
        "id": "r5",
        "name": "Deepak Sahu",
        "rating": 4.5,
        "text": "My wife and I were treated at Santati for recurrent IVF failure. Dr. Shilpa's expertise in handling complex cases is remarkable. After failed attempts elsewhere, she identified the root cause and we succeeded in the first cycle here.",
        "date": "2025-08-05",
        "source": "JustDial"
    },
    {
        "id": "r6",
        "name": "Kavita Patel",
        "rating": 5.0,
        "text": "Excellent 3D sonography services. The equipment is top-notch and Dr. Shilpa takes time to explain each finding. Very professional yet warm and caring approach. Best gynecologist in Raipur without any doubt.",
        "date": "2025-07-18",
        "source": "Google"
    },
    {
        "id": "r7",
        "name": "Ritu & Amit Jaiswal",
        "rating": 5.0,
        "text": "We are blessed with twins thanks to Dr. Shilpa and her wonderful team. The entire IVF process was handled with utmost care and transparency. No hidden costs, no unnecessary procedures. Truly ethical practice.",
        "date": "2025-06-22",
        "source": "Google"
    },
    {
        "id": "r8",
        "name": "Neha Dubey",
        "rating": 5.0,
        "text": "Dr. Shilpa is highly recommended for her kindness, helpfulness, and support throughout the treatment. The clinic environment is very clean and calming. Staff is courteous and always available to address concerns.",
        "date": "2025-05-10",
        "source": "JustDial"
    }
]

CLINIC_LOCATIONS = [
    {
        "name": "Shankar Nagar (24/7)",
        "address": "Opposite State Guest House, Bharat Mata Chowk, Shankar Nagar, Raipur, Chhattisgarh 492007",
        "hours": "Open 24 Hours, 7 Days a Week",
        "phone": "+917471168310",
        "map_embed": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.982!2d81.6296!3d21.2514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dde0e0c0e0e1%3A0x0!2sShankar+Nagar+Raipur!5e0!3m2!1sen!2sin!4v1",
        "wheelchair_access": True,
        "parking": True
    },
    {
        "name": "Raipura",
        "address": "Near Main Road, Raipura, Raipur, Chhattisgarh 492001",
        "hours": "Mon - Sat: 9:00 AM - 8:00 PM",
        "phone": "+917471168310",
        "map_embed": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.982!2d81.6396!3d21.2414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dde0e0c0e0e1%3A0x0!2sRaipura+Raipur!5e0!3m2!1sen!2sin!4v1",
        "wheelchair_access": True,
        "parking": True
    },
    {
        "name": "Civil Lines",
        "address": "Near State Guest House, Civil Lines, Raipur, Chhattisgarh 492001",
        "hours": "Mon - Sat: 10:00 AM - 7:00 PM",
        "phone": "+917471168310",
        "map_embed": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.982!2d81.6296!3d21.2514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dde0e0c0e0e1%3A0x0!2sCivil+Lines+Raipur!5e0!3m2!1sen!2sin!4v1",
        "wheelchair_access": True,
        "parking": False
    }
]

SERVICES = [
    {
        "id": "ivf",
        "name": "In Vitro Fertilization (IVF)",
        "short": "Advanced IVF with 80% success rate using NASA-grade air filtration and Japanese triple gas incubators.",
        "description": "Our state-of-the-art IVF program combines cutting-edge technology with compassionate care. With NASA-grade Aeroside air filtration maintaining Class 100 cleanroom standards and Japanese triple gas incubators providing optimal embryo culture conditions, we achieve an exceptional 80% success rate. Dr. Shilpa's step-wise approach ensures IVF is recommended only when simpler treatments are not suitable.",
        "icon": "baby"
    },
    {
        "id": "icsi",
        "name": "ICSI Treatment",
        "short": "Intracytoplasmic Sperm Injection for male factor infertility with precision micromanipulation.",
        "description": "ICSI is a specialized form of IVF where a single sperm is directly injected into the egg. This technique is particularly effective for male factor infertility, including low sperm count, poor motility, or abnormal morphology. Our embryologists use advanced micromanipulation equipment for precise sperm selection.",
        "icon": "microscope"
    },
    {
        "id": "iui",
        "name": "IUI (Intrauterine Insemination)",
        "short": "A gentle, less invasive fertility procedure often the first step in assisted reproduction.",
        "description": "IUI is a minimally invasive procedure where specially prepared sperm is placed directly into the uterus during ovulation. It's often recommended as a first-line treatment for unexplained infertility, mild male factor issues, or cervical factor infertility. The procedure is quick, virtually painless, and performed in our comfortable clinic setting.",
        "icon": "heart-pulse"
    },
    {
        "id": "sonography",
        "name": "3D/4D Sonography",
        "short": "Advanced ultrasound imaging with detailed 3D visualization for accurate diagnosis.",
        "description": "Our advanced 3D and 4D sonography services provide crystal-clear imaging for comprehensive gynecological and obstetric assessments. Using the latest ultrasound technology, we offer detailed fetal anomaly scans, follicular monitoring for fertility treatments, and gynecological evaluations with unmatched clarity and precision.",
        "icon": "scan"
    },
    {
        "id": "laparoscopy",
        "name": "Laparoscopy",
        "short": "Minimally invasive surgical solutions for diagnosis and treatment of fertility issues.",
        "description": "Laparoscopic surgery allows us to diagnose and treat various conditions affecting fertility, including endometriosis, fibroids, ovarian cysts, tubal blockages, and adhesions. Through tiny incisions, we perform precise surgical interventions with faster recovery times, less pain, and minimal scarring compared to traditional open surgery.",
        "icon": "stethoscope"
    },
    {
        "id": "surrogacy",
        "name": "Legal Surrogacy Coordination",
        "short": "Complete legal surrogacy guidance under the 2021 Surrogacy and ART Regulation Act.",
        "description": "As a 2026 Legal ART Specialist, Dr. Shilpa provides comprehensive guidance for couples exploring surrogacy as a path to parenthood. We ensure full compliance with the 2021 Surrogacy (Regulation) Act and the Assisted Reproductive Technology (Regulation) Act, handling all medical, legal, and ethical aspects of the surrogacy journey with the utmost discretion and care.",
        "icon": "scale"
    }
]

# Seed reviews on startup
@app.on_event("startup")
async def seed_data():
    count = await db.reviews.count_documents({})
    if count == 0:
        await db.reviews.insert_many(REVIEWS)
        logging.info("Seeded reviews data")

# Routes
@api_router.get("/")
async def root():
    return {"message": "Santati Fertility API"}

@api_router.get("/reviews")
async def get_reviews():
    reviews = await db.reviews.find({}, {"_id": 0}).to_list(100)
    return reviews

@api_router.get("/locations")
async def get_locations():
    return CLINIC_LOCATIONS

@api_router.get("/services")
async def get_services():
    return SERVICES

@api_router.post("/appointments")
async def create_appointment(data: AppointmentCreate):
    appt = Appointment(**data.model_dump())
    doc = appt.model_dump()
    await db.appointments.insert_one(doc)
    doc.pop("_id", None)
    return {"success": True, "appointment": doc}

@api_router.get("/clinic-info")
async def get_clinic_info():
    return {
        "name": "Santati Fertility Woman Care & Sonography Center",
        "doctor": "Dr. Shilpa Pawar Chaurasia",
        "qualifications": "MBBS, MD, DGO, MS",
        "experience_years": 14,
        "success_rate": 80,
        "rating": 4.9,
        "total_reviews": 218,
        "phone": "+917471168310",
        "email": "Himanshudodani77@gmail.com",
        "whatsapp": "+917471168310",
        "locations_count": 3
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

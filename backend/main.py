import os
import shutil
from typing import Optional, List, Dict
from fastapi import FastAPI, Form, Body, File, UploadFile
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from pydantic import BaseModel
from dotenv import load_dotenv


# # 1. Start the server engine
app = FastAPI()

# Load the environment variables right after starting the app
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))

# 2. Safety Bridge: Allow your React website to talk to Python safely
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Accepts connections from port 3000 or production domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. DATABASE CONNECTION (Pointed securely to your cluster layer)
MONGO_URI = os.getenv("MONGO_URI")
client = MongoClient(MONGO_URI)
db = client.portfolio_db

# --- DATABASE INTERFACE DATA SCHEMAS ---
class CertificateSchema(BaseModel):
    name: str
    issuer: str
    date: str
    download_url: Optional[str] = ""

class ProjectSchema(BaseModel):
    title: str
    description: str
    image_url: Optional[str] = ""
    live_link: Optional[str] = ""
    github_link: Optional[str] = ""

# --- CERTIFICATIONS API CHANNELS ---
@app.get("/api/certifications")
async def get_certifications():
    certs = []
    for cert in db.certifications.find():
        if cert.get("name") and cert.get("issuer"):
            certs.append({
                "name": cert.get("name"),
                "issuer": cert.get("issuer"),
                "date": cert.get("date"),
                "download_url": cert.get("download_url") if cert.get("download_url") else "https://w3.org"
            })
    return certs

@app.post("/api/certifications")
async def add_certification(cert_data: CertificateSchema):
    final_url = cert_data.download_url if cert_data.download_url else "https://w3.org"
    new_cert = {
        "name": cert_data.name, 
        "issuer": cert_data.issuer, 
        "date": cert_data.date,
        "download_url": final_url
    }
    db.certifications.insert_one(new_cert)
    return {"status": "Success", "message": "Certification added successfully!"}

# --- DYNAMIC PORTFOLIO WORK GRID ENDPOINTS ---
@app.get("/api/projects")
async def get_projects():
    projects = []
    for proj in db.projects.find():
        # Safeguard fallback links in case some properties are missing
        projects.append({
            "title": proj.get("title", "Untitled Project"),
            "description": proj.get("description", "No description provided."),
            "image_url": proj.get("image_url") if proj.get("image_url") else proj.get("image", "https://unsplash.com"),
            "live_link": proj.get("live_link", "#"),
            "github_link": proj.get("github_link", "#")
        })
    return projects

# --- NEW: ADDED THE MISSING POST PROJECTS OPTION BAR ---
@app.post("/api/projects")
async def add_project(proj_data: ProjectSchema):
    try:
        new_proj = {
            "title": proj_data.title if proj_data.title else "Untitled Project",
            "description": proj_data.description if proj_data.description else "",
            "image_url": proj_data.image_url if proj_data.image_url else "", 
            "live_link": proj_data.live_link if proj_data.live_link else "",
            "github_link": proj_data.github_link if proj_data.github_link else ""
        }
        db.projects.insert_one(new_proj)
        return {"status": "Success", "message": "Project saved to cleanly!"}
    except Exception as e:
        return {"status": "Error", "message": str(e)}
    
@app.post("/api/contact")
async def save_contact(name: str = Form(...), email: str = Form(...), subject: str = Form(...), message: str = Form(...)):
    msg = {"name": name, "email": email, "subject": subject, "message": message}
    db.contacts.insert_one(msg)
    return {"status": "Success", "message": "Message saved successfully!"}




from typing import List, Dict

# --- GLOBAL CONFIG DATA STRUCTURES ---
class ProfileData(BaseModel):
    name: str
    title: str
    about_text: str
    skills: List[str]
    experience: List[Dict[str, str]]
    contact: Dict[str, str]

# --- FETCH PROFILE DATA FOR HOMEPAGE ---
@app.get("/api/profile")
async def get_profile():
    profile = db.profile.find_one({}, {"_id": 0})
    if not profile:
        return {
            "name": "YegnaeswaraRao Petla",
            "title": "Full Stack AI Engineer",
            "about_text": "Transforming complex AI models into beautiful experiences.",
            "skills": ["React", "FastAPI", "MongoDB", "Python"],
            "experience": [{"role": "AI Developer", "company": "Self", "year": "2026"}],
            "contact": {"email": "example@gmail.com", "github": "https://github.com"}
        }
    return profile

# --- UPDATE PROFILE DATA FROM ADMIN ---
@app.post("/api/profile/update")
async def update_profile(data: ProfileData):
    db.profile.replace_one({}, data.dict(), upsert=True)
    return {"status": "Success", "message": "Global profile data updated successfully!"}


import os
import shutil
from fastapi import File, UploadFile
from fastapi.staticfiles import StaticFiles

# 1. Automatically create an 'uploads' directory folder on your laptop drive if it's missing
if not os.path.exists("uploads"):
    os.makedirs("uploads")

# 2. Allow your React frontend app to view and load images out of this folder
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# 3. The exact endpoint path React is looking for to send your device files
@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        # Clean the file name from spaces so the image URL doesn't break
        clean_filename = file.filename.replace(" ", "_")
        file_location = f"uploads/{clean_filename}"
        
        # Physically save the file down onto your laptop storage path space
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Return the live URL path straight back to your React app form
        return {"image_url": f"http://localhost:8000/uploads/{clean_filename}"}
    except Exception as e:
        return {"status": "Error", "message": str(e)}
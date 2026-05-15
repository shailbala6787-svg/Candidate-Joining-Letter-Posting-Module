from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
import random
import string
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
import os
from datetime import datetime, timedelta
from typing import Dict

router = APIRouter()

# In-memory store for OTPs (In production, use Redis or MongoDB)
otp_store: Dict[str, Dict] = {}

class RegisterRequest(BaseModel):
    email: EmailStr

class VerifyOTPRequest(BaseModel):
    email: EmailStr
    otp: str

conf = ConnectionConfig(
    MAIL_USERNAME = os.getenv("MAIL_USERNAME"),
    MAIL_PASSWORD = os.getenv("MAIL_PASSWORD"),
    MAIL_FROM = os.getenv("MAIL_FROM"),
    MAIL_PORT = int(os.getenv("MAIL_PORT", 587)),
    MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com"),
    MAIL_STARTTLS = True,
    MAIL_SSL_TLS = False,
    USE_CREDENTIALS = True,
    VALIDATE_CERTS = True
)

def generate_otp():
    return ''.join(random.choices(string.digits, k=6))

@router.post("/auth/register")
async def register(request: RegisterRequest):
    otp = generate_otp()
    otp_store[request.email] = {
        "otp": otp,
        "expiry": datetime.now() + timedelta(minutes=10)
    }
    
    if request.email == "admin@example.com":
        return {"message": "OTP sent successfully (Universal Admin Mode)"}
    
    # Mock Mode for testing
    mail_username = conf.MAIL_USERNAME or ""
    if os.getenv("MOCK_OTP") == "true" or "your-email" in mail_username:
        print(f"\n[MOCK OTP] Verification code for {request.email}: {otp}\n")
        return {"message": "OTP sent successfully (MOCK MODE)"}
    
    html = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #1a365d; padding: 24px; text-align: center;">
            <h2 style="color: #ffffff; margin: 0;">नियुक्ति पोर्टल (Recruitment Portal)</h2>
        </div>
        <div style="padding: 32px; color: #1e293b;">
            <h3 style="color: #1a365d;">नमस्ते,</h3>
            <p style="font-size: 16px; line-height: 1.6;">Joining Letter Generator पोर्टल पर लॉगिन करने के लिए आपका वेरिफिकेशन कोड नीचे दिया गया है:</p>
            <div style="background-color: #f8fafc; border: 2px dashed #cbd5e1; padding: 20px; text-align: center; margin: 24px 0; border-radius: 8px;">
                <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #c05621;">{otp}</span>
            </div>
            <p style="font-size: 14px; color: #64748b;">यह कोड केवल 10 मिनट के लिए मान्य है। यदि आपने यह अनुरोध नहीं किया है, तो कृपया इस ईमेल को अनदेखा करें।</p>
        </div>
        <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #94a3b8;">
            © 2026 भर्ती विभाग, भारत सरकार
        </div>
    </div>
    """
    
    message = MessageSchema(
        subject="OTP for Joining Letter Generator",
        recipients=[request.email],
        body=html,
        subtype="html"
    )
    
    fm = FastMail(conf)
    try:
        await fm.send_message(message)
        return {"message": "OTP sent successfully"}
    except Exception as e:
        print(f"SMTP Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")

@router.post("/auth/verify")
async def verify_otp(request: VerifyOTPRequest):
    # Universal Login for testing
    if request.email == "admin@example.com" and request.otp == "123456":
        return {"message": "Login successful", "token": "master-jwt-token"}

    stored_data = otp_store.get(request.email)
    
    if not stored_data:
        raise HTTPException(status_code=404, detail="Email not found or OTP expired")
        
    if datetime.now() > stored_data["expiry"]:
        del otp_store[request.email]
        raise HTTPException(status_code=400, detail="OTP expired")
        
    if stored_data["otp"] != request.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")
        
    # In a real app, generate a JWT token here
    return {"message": "Login successful", "token": "mock-jwt-token"}

from pydantic import BaseModel
from typing import List, Optional

class TemplateSettings(BaseModel):
    header_text: Optional[str] = "उत्तर प्रदेश सरकार"
    footer_text: Optional[str] = "हस्ताक्षर एवं मुहर"
    logo_url: Optional[str] = None
    signature_url: Optional[str] = None
    hindi_font_enabled: bool = True

class FieldMapping(BaseModel):
    serial_no: str
    name: str
    father_husband_name: str
    address: str
    district: str
    mobile: str
    designation: str
    department: str
    date: str

class JoinLetterRecord(BaseModel):
    serial_no: str
    name: str
    father_husband_name: str
    gender: Optional[str]
    address: str
    district: str
    mobile: str
    designation: str
    department: str
    date: str

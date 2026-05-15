from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from services.file_processor import FileProcessor
import shutil
import os
import uuid
import pandas as pd

router = APIRouter()
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")

if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    print(f"DEBUG: Upload request received for file: {file.filename}")
    file_id = str(uuid.uuid4())
    file_extension = file.filename.split(".")[-1].lower()
    file_path = os.path.join(UPLOAD_DIR, f"{file_id}.{file_extension}")
    
    print(f"DEBUG: Saving file to {file_path}")
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        print(f"DEBUG: File saved successfully")
    except Exception as e:
        print(f"DEBUG ERROR: Failed to save uploaded file: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    
    try:
        if file_extension in ["xlsx", "csv"]:
            print(f"DEBUG: Processing Excel/CSV file...")
            data = FileProcessor.process_excel(file_path)
            columns = FileProcessor.detect_columns(data)
            print(f"DEBUG: Processing complete. Found {len(data)} records.")
            return {
                "file_id": file_id,
                "columns": columns,
                "preview": data[:5],
                "total_records": len(data)
            }
        elif file_extension == "pdf":
            print(f"DEBUG: Processing PDF with OCR...")
            text = FileProcessor.process_pdf_ocr(file_path)
            print(f"DEBUG: OCR complete.")
            return {
                "file_id": file_id,
                "text_preview": text[:500],
                "type": "pdf_ocr"
            }
        else:
            print(f"DEBUG ERROR: Unsupported format: {file_extension}")
            raise HTTPException(status_code=400, detail="Unsupported file format")
    except Exception as e:
        print(f"DEBUG ERROR during processing: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sample")
async def download_sample():
    print("Sample download requested...")
    try:
        if not os.path.exists(UPLOAD_DIR):
            os.makedirs(UPLOAD_DIR)
            
        sample_path = os.path.join(UPLOAD_DIR, "sample_data.xlsx")
        print(f"DEBUG: sample_path = {sample_path}")
        
        # Create sample data
        data = {
            "Roll No": ["RL001", "RL002", "RL003"],
            "Name": ["John Doe", "Jane Smith", "Ram Kumar"],
            "Father Name": ["S. Doe", "M. Smith", "K. Kumar"],
            "Address": ["123 St, NY", "456 Ln, CA", "789 Rd, Delhi"],
            "District": ["New York", "California", "Delhi"],
            "Date": ["15/05/2026", "16/05/2026", "17/05/2026"]
        }
        df = pd.DataFrame(data)
        df.to_excel(sample_path, index=False, engine='openpyxl')
        
        abs_sample_path = os.path.abspath(sample_path)
        print(f"DEBUG: abs_sample_path = {abs_sample_path}")
        print(f"DEBUG: File exists? {os.path.exists(abs_sample_path)}")
        return FileResponse(
            path=abs_sample_path, 
            filename="sample_template.xlsx",
            content_disposition_type="attachment"
        )
    except Exception as e:
        print(f"Error generating sample: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from services.generator import Generator
from services.file_processor import FileProcessor
from services.db_service import LocalDB
import os
import zipfile
import uuid

router = APIRouter()
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENERATED_DIR = os.path.join(BASE_DIR, "generated_files")
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
print(f"CRITICAL DEBUG: GENERATED_DIR is set to: {os.path.abspath(GENERATED_DIR)}")

if not os.path.exists(GENERATED_DIR):
    os.makedirs(GENERATED_DIR)

class GenerationRequest(BaseModel):
    file_id: str
    mapping: dict
    format: str # 'pdf' or 'docx' or 'zip'

@router.post("/generate")
async def generate_letters(request: GenerationRequest):
    try:
        print(f"DEBUG: Generation request for file_id: {request.file_id}")
        # Find the original file
        files = os.listdir(UPLOAD_DIR)
        target_file = None
        for f in files:
            if f.startswith(request.file_id):
                target_file = os.path.join(UPLOAD_DIR, f)
                break
                
        if not target_file:
            print(f"DEBUG ERROR: Target file not found for {request.file_id}")
            raise HTTPException(status_code=404, detail="Original file not found")
            
        # Process data
        print(f"DEBUG: Processing file: {target_file}")
        data_records = FileProcessor.process_excel(target_file)
        
        generator = Generator()
        batch_id = str(uuid.uuid4())
        batch_dir = os.path.join(GENERATED_DIR, batch_id)
        if not os.path.exists(batch_dir):
            os.makedirs(batch_dir)
        
        generated_files = []
        
        print(f"DEBUG: Starting generation for {len(data_records)} records")
        for i, record in enumerate(data_records):
            # Map record fields to template fields
            mapped_data = {template_field: str(record.get(user_col, '')) 
                           for template_field, user_col in request.mapping.items()}
            
            # Sanitize name for filename
            name = mapped_data.get('name', f'Candidate_{i}').replace(" ", "_").replace("/", "_").replace("\\", "_")
            serial = str(mapped_data.get('serial_no', i)).replace("/", "_")
            
            if request.format in ['pdf', 'zip']:
                filename = f"JoiningLetter_{name}_{serial}.pdf"
                path = os.path.join(batch_dir, filename)
                generator.generate_pdf(mapped_data, path)
                generated_files.append(path)
                
            if request.format == 'docx':
                filename = f"JoiningLetter_{name}_{serial}.docx"
                path = os.path.join(batch_dir, filename)
                generator.generate_docx(mapped_data, path)
                generated_files.append(path)

        # Save metadata to Local DB
        db = LocalDB()
        db.add_letter({
            "batch_id": batch_id,
            "total_records": len(data_records),
            "files": [os.path.basename(f) for f in generated_files],
            "timestamp": str(uuid.uuid4())
        })

        if request.format == 'zip' or request.format == 'excel':
            summary_data = []
            for record in data_records:
                mapped_data = {template_field: record.get(user_col, '') 
                               for template_field, user_col in request.mapping.items()}
                summary_data.append(mapped_data)
                
            import pandas as pd
            df = pd.DataFrame(summary_data)
            excel_name = f"Report_{batch_id}.xlsx"
            # Save in batch directory
            excel_path = os.path.join(batch_dir, excel_name)
            print(f"DEBUG: Saving Excel report to {excel_path}")
            df.to_excel(excel_path, index=False, engine='openpyxl')
            
            # Also copy to root of GENERATED_DIR for easier access
            root_excel_path = os.path.join(GENERATED_DIR, excel_name)
            import shutil
            shutil.copy2(excel_path, root_excel_path)
            print(f"DEBUG: Excel report also copied to {root_excel_path}")

            if request.format == 'excel':
                return {"download_url": f"/download/{excel_name}"}

            zip_name = f"JoiningLetters_{batch_id}.zip"
            zip_path = os.path.join(GENERATED_DIR, zip_name)
            print(f"DEBUG: Creating ZIP at {zip_path}")
            with zipfile.ZipFile(zip_path, 'w') as zipf:
                for file in generated_files:
                    zipf.write(file, os.path.basename(file))
                zipf.write(excel_path, os.path.basename(excel_path))
            print(f"DEBUG: ZIP created successfully")
                
            return {"download_url": f"/download/{zip_name}"}

        return {"batch_id": batch_id, "files": [os.path.basename(f) for f in generated_files]}
    except Exception as e:
        import traceback
        error_msg = f"Generation Error: {str(e)}\n{traceback.format_exc()}"
        print(f"CRITICAL DEBUG ERROR:\n{error_msg}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-single")
async def generate_single_letter(data: dict):
    generator = Generator()
    letter_id = str(uuid.uuid4())
    name = str(data.get('name', 'Candidate')).replace(" ", "_").replace("/", "_")
    serial = str(data.get('serial_no', '0')).replace("/", "_")
    filename = f"JoiningLetter_{name}_{serial}.pdf"
    path = os.path.join(GENERATED_DIR, filename)
    
    # Ensure directory exists
    if not os.path.exists(GENERATED_DIR):
        os.makedirs(GENERATED_DIR)
        
    generator.generate_pdf(data, path)
    
    # Save to Local DB
    db = LocalDB()
    db.add_letter({
        "batch_id": "single_" + letter_id,
        "total_records": 1,
        "files": [filename],
        "timestamp": str(uuid.uuid4())
    })
    
    return {"download_url": f"/download/{filename}"}

@router.get("/letters")
async def get_all_letters():
    db = LocalDB()
    return db.get_letters()

@router.get("/download/{filename}")
async def download_file(filename: str):
    # Check in generated_files directory and subdirectories
    file_path = None
    
    # Direct check
    temp_path = os.path.join(GENERATED_DIR, filename)
    if os.path.exists(temp_path):
        file_path = temp_path
    else:
        # Recursive check
        for root, dirs, files in os.walk(GENERATED_DIR):
            if filename in files:
                file_path = os.path.join(root, filename)
                break
                
    if file_path and os.path.exists(file_path):
        abs_path = os.path.abspath(file_path)
        return FileResponse(
            path=abs_path, 
            filename=filename,
            media_type="application/octet-stream",
            content_disposition_type="attachment"
        )
    raise HTTPException(status_code=404, detail=f"File {filename} not found")

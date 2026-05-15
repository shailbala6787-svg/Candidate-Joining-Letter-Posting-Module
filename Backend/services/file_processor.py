import pandas as pd
import pytesseract
from pdf2image import convert_from_path
import os
from typing import List, Dict

class FileProcessor:
    @staticmethod
    def process_excel(file_path: str) -> List[Dict]:
        if file_path.endswith('.csv'):
            df = pd.read_csv(file_path)
        else:
            df = pd.read_excel(file_path)
        
        # Replace NaN with empty strings
        df = df.fillna('')
        return df.to_dict('records')

    @staticmethod
    def process_pdf_ocr(file_path: str) -> str:
        # Check if tesseract is available
        import shutil
        if not shutil.which('tesseract'):
            raise Exception("Tesseract OCR is not installed or not in PATH. Please install it to process PDFs.")
            
        # Convert PDF to images
        images = convert_from_path(file_path)
        text = ""
        for image in images:
            text += pytesseract.image_to_string(image, lang='hin+eng')
        return text

    @staticmethod
    def detect_columns(data: List[Dict]) -> List[str]:
        if not data:
            return []
        return list(data[0].keys())

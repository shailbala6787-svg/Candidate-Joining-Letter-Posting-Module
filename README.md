# AI Joining Letter Generator

A high-performance, AI-powered system for generating government-standard joining letters in bulk.

## 🚀 Quick Start

To run the application, you need to start both the Backend and the Frontend servers.

### 1. Backend (Python FastAPI)
The backend handles file processing, AI mapping, and PDF/DOCX generation.

```powershell
# Navigate to Backend folder
cd Backend

# Install dependencies
pip install -r requirements.txt

# Start the server
python main.py
```
*The backend will run on **http://localhost:8000**.*

### 2. Frontend (Next.js)
The frontend provides a modern dashboard for managing the generation workflow.

```powershell
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
*The frontend will run on **http://localhost:3000**.*

---

## 🛠 Prerequisites
- **Python 3.8+**
- **Node.js 18+**
- **Tesseract OCR** (Optional: Only required for scanned PDF processing)
  - [Download Tesseract for Windows](https://github.com/UB-Mannheim/tesseract/wiki)

## 📁 Key Directories
- `Backend/uploads`: Uploaded Excel/PDF files are stored here temporarily.
- `Backend/generated_files`: Generated letters (PDF/DOCX) and ZIP files.
- `frontend/src/app`: Application pages and routing.

## 💡 AI Features
To enable advanced AI field mapping and Hindi data correction, add your OpenAI API Key to a `.env` file in the `Backend` directory:
```env
OPENAI_API_KEY=your_key_here
```

## 📜 Letter Template
The system uses the standard Hindi joining letter format:
- **Header**: Government branding and date.
- **Body**: Auto-populated fields for Name, Designation, Department, etc.
- **Footer**: Signature area and official stamp placeholder.

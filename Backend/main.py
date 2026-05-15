import os
from dotenv import load_dotenv

# Load .env from the same directory as main.py
base_dir = os.path.dirname(os.path.abspath(__file__))
dotenv_path = os.path.join(base_dir, ".env")
load_dotenv(dotenv_path, override=True)

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import RedirectResponse
import uvicorn
from routes.upload_route import router as upload_router
from routes.generation_route import router as generation_router
from routes.auth_route import router as auth_router
from init_app import initialize_static_files

# Initialize static assets
try:
    initialize_static_files()
except Exception as e:
    print(f"WARNING: Static file initialization failed: {str(e)}")

app = FastAPI(title="AI Joining Letter Generator API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(upload_router, prefix="/api")
app.include_router(generation_router, prefix="/api")
app.include_router(auth_router, prefix="/api")

# Serve Static Files
base_dir = os.path.dirname(os.path.abspath(__file__))
static_dir = os.path.join(base_dir, "static")
generated_dir = os.path.join(base_dir, "generated_files")
uploads_dir = os.path.join(base_dir, "uploads")

# Ensure directories exist
for d in [static_dir, generated_dir, uploads_dir]:
    if not os.path.exists(d):
        os.makedirs(d)
        print(f"Created directory: {d}")

app.mount("/static", StaticFiles(directory=static_dir), name="static")

print(f"Server starting. BASE_DIR: {base_dir}")
print(f"STATIC_DIR: {static_dir}")
print(f"GENERATED_DIR: {generated_dir}")

@app.get("/")
async def root():
    return RedirectResponse(url="/static/dashboard.html")

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)

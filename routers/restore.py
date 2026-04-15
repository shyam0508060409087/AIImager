from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import JSONResponse, FileResponse
import uuid
import shutil
import os

from services.pipeline import run_restoration_pipeline

router = APIRouter()
UPLOAD_DIR = "/tmp/restorai_uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    """Accepts an image, returns a file_id"""
    file_id = str(uuid.uuid4())
    ext = file.filename.split('.')[-1]
    input_path = os.path.join(UPLOAD_DIR, f"{file_id}_input.{ext}")
    
    with open(input_path, "wb") as f:
        shutil.copyfileobj(file.file, f)
        
    return JSONResponse({"file_id": file_id})

@router.post("/restore")
async def restore_image(file_id: str, background_tasks: BackgroundTasks):
    """
    Run the restoration pipeline. 
    Accepts a file_id. In a production app, this would happen in a Celery queue
    or BackgroundTask, but for the hackathon we will run it synchronously or lightly async.
    """
    # For now, placeholder for the full pipeline
    result = await run_restoration_pipeline(file_id)
    return JSONResponse(result)

@router.get("/result/{file_id}")
async def get_result(file_id: str):
    """Return full restoration result bundle"""
    final_path = os.path.join(UPLOAD_DIR, f"{file_id}_restored.png")
    if os.path.exists(final_path):
        return FileResponse(final_path)
    return {"error": "File not found"}

from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import io
from app.services.liveness import LivenessDetector

router = APIRouter(prefix="/liveness", tags=["Anti-Spoofing"])
liveness_detector = LivenessDetector()

@router.post("/check-blink")
async def check_blink_sequence(files: List[UploadFile] = File(...)):
    """
    Check for a blink in a sequence of images.
    Returns liveness status.
    """
    if len(files) < 3:
        raise HTTPException(status_code=400, detail="At least 3 sequential frames required for blink detection.")
    
    image_bytes_list = []
    for file in files:
        content = await file.read()
        image_bytes_list.append(content)
        
    is_live, confidence = liveness_detector.check_liveness(image_bytes_list)
    
    return {
        "is_live": is_live,
        "confidence": confidence,
        "status": "success" if is_live else "suspicious",
        "message": "User is live" if is_live else "Potential spoofing or no blink detected."
    }

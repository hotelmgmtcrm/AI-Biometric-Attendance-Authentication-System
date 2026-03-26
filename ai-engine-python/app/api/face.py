from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import face_recognition
import numpy as np
import io
import json

router = APIRouter(prefix="/face", tags=["Face Biometrics"])

@router.post("/enroll")
async def enroll_face(user_id: str = Form(...), file: UploadFile = File(...)):
    """
    Generate 128D embedding for a new user.
    """
    try:
        image_bytes = await file.read()
        image = face_recognition.load_image_file(io.BytesIO(image_bytes))
        
        # Get face encodings
        encodings = face_recognition.face_encodings(image)
        
        if not encodings:
            raise HTTPException(status_code=400, detail="No face detected in the image.")
        
        if len(encodings) > 1:
             raise HTTPException(status_code=400, detail="Multiple faces detected. Ensure only one face is visible.")
        
        # Convert first encoding to list for the JSON storage
        encoding_list = encodings[0].tolist()
        
        return {
            "user_id": user_id,
            "face_embedding": json.dumps(encoding_list),
            "status": "success",
            "message": "Face enrollment successful."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Enrollment Error: {str(e)}")

@router.post("/verify")
async def verify_face(face_embedding: str = Form(...), file: UploadFile = File(...)):
    """
    Compare current attempt with stored embedding.
    """
    try:
        # Load current frame
        image_bytes = await file.read()
        current_image = face_recognition.load_image_file(io.BytesIO(image_bytes))
        current_encodings = face_recognition.face_encodings(current_image)
        
        if not current_encodings:
            return {"match": False, "reason": "No face detected in the attempt."}
        
        # Load stored embedding
        stored_encoding = np.array(json.loads(face_embedding))
        
        # Compare
        results = face_recognition.compare_faces([stored_encoding], current_encodings[0], tolerance=0.5)
        distance = face_recognition.face_distance([stored_encoding], current_encodings[0])
        
        return {
            "match": bool(results[0]),
            "confidence_score": 1 - distance[0],
            "status": "success"
        }
    except Exception as e:
         raise HTTPException(status_code=500, detail=f"Verification Error: {str(e)}")

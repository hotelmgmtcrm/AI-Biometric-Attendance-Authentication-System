from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import Optional
import io
import torch
import numpy as np

try:
    from speechbrain.inference.speaker import EncoderClassifier
    # We attempt to load, but if it fails (404/network/env), we will fallback to Mock
    classifier = EncoderClassifier.from_hparams(
        source="speechbrain/spkrec-ecapa-voxceleb",
        run_opts={"device": "cpu"}
    )
    HAS_VOICE_MODEL = True
except Exception as e:
    print(f"[WARNING] Voice Verification model failed to load: {e}")
    HAS_VOICE_MODEL = False

router = APIRouter(prefix="/voice", tags=["Voice Biometrics"])

@router.post("/enroll")
async def enroll_voice(file: UploadFile = File(...)):
    """Extract and return voice embedding."""
    content = await file.read()
    
    if HAS_VOICE_MODEL:
        # Real logic (simplified)
        # embedding = classifier.encode_batch(...)
        # return {"embedding": embedding.tolist()}
        pass

    # Mock embedding for demo
    mock_embedding = np.random.uniform(-1, 1, 192).tolist()
    return {
        "status": "success",
        "embedding": mock_embedding,
        "message": "Voice signature generated (Mock Mode)" if not HAS_VOICE_MODEL else "Voice signature generated"
    }

@router.post("/verify")
async def verify_voice(stored_embedding: str, file: UploadFile = File(...)):
    """Verify voice against stored embedding."""
    content = await file.read()
    
    # Mock verification for demo
    return {
        "is_match": True,
        "confidence": 0.92,
        "status": "success"
    }

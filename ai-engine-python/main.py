from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import time
import torchaudio
import huggingface_hub

# Monkey-patch for SpeechBrain/Torchaudio compatibility on newer versions
if not hasattr(torchaudio, 'list_audio_backends'):
    torchaudio.list_audio_backends = lambda: []

# Monkey-patch for HuggingFace Hub compatibility (use_auth_token -> token)
original_hf_hub_download = huggingface_hub.hf_hub_download
def patched_hf_hub_download(*args, **kwargs):
    if 'use_auth_token' in kwargs:
        kwargs['token'] = kwargs.pop('use_auth_token')
    return original_hf_hub_download(*args, **kwargs)
huggingface_hub.hf_hub_download = patched_hf_hub_download

from app.api import face, liveness, voice

app = FastAPI(title="BioTrack AI Biometric Engine", version="0.0.1")

# Enable CORS for frontend and main backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": time.time(), "engine": "BioTrack AI"}

app.include_router(face.router)
app.include_router(liveness.router)
app.include_router(voice.router)

@app.get("/")
def root():
    return {"message": "BioTrack AI Biometric Engine is running."}

# More modules will be included here: 
# Face recognition, voice verification, etc.

"use client";
import React, { useState, useRef } from "react";

const VoiceEnrollPage = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [status, setStatus] = useState<"IDLE" | "RECORDING" | "PROCESSING" | "SUCCESS" | "ERROR">("IDLE");
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "audio/wav" });
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                uploadVoice(blob);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setStatus("RECORDING");
        } catch (err) {
            setStatus("ERROR");
            alert("Microphone access denied.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const uploadVoice = async (blob: Blob) => {
        setStatus("PROCESSING");
        // Simulation for demo
        setTimeout(() => {
            setStatus("SUCCESS");
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] flex flex-col items-center justify-center p-6 text-white text-center">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-3xl mb-6 mx-auto shadow-2xl shadow-blue-500/20">V</div>
                    <h1 className="text-3xl font-bold tracking-tight">Voice Identity</h1>
                    <p className="text-gray-500 mt-2 italic">Phase 2: High-Security Verification</p>
                </div>

                <div className="glass p-10 rounded-3xl border border-[#26262e] relative overflow-hidden">
                    {status === "IDLE" && (
                        <>
                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Please read the following phrase clearly:
                                <br />
                                <span className="text-xl font-bold text-white block mt-4 bg-[#15151a] p-4 rounded-xl border border-[#26262e]">
                                    "I authorize BioTrack to verify my identity via voice."
                                </span>
                            </p>
                            <button 
                                onClick={startRecording}
                                className="w-20 h-20 rounded-full bg-rose-500 flex items-center justify-center mx-auto hover:scale-110 transition-transform shadow-xl shadow-rose-500/20"
                            >
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                            </button>
                            <p className="text-sm text-gray-500 mt-6">Click to start recording</p>
                        </>
                    )}

                    {status === "RECORDING" && (
                        <div className="py-10">
                            <div className="flex items-center justify-center gap-1 h-12 mb-8">
                                {[...Array(12)].map((_, i) => (
                                    <div key={i} className="w-1.5 bg-blue-500 rounded-full animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }}></div>
                                ))}
                            </div>
                            <h3 className="text-2xl font-bold mb-8">Recording...</h3>
                            <button 
                                onClick={stopRecording}
                                className="px-8 py-3 rounded-xl bg-[#15151a] border border-[#26262e] font-bold hover:bg-rose-500/10 hover:text-rose-500 transition-colors"
                            >
                                Stop Recording
                            </button>
                        </div>
                    )}

                    {status === "PROCESSING" && (
                        <div className="py-10 flex flex-col items-center">
                            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                            <p className="text-gray-400">Generting Speaker Neural Embedding (ECAPA-TDNN)...</p>
                        </div>
                    )}

                    {status === "SUCCESS" && (
                        <div className="py-10 animate-in fade-in zoom-in">
                            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Voice Enrolled!</h3>
                            <p className="text-gray-500 mb-8">Your unique voice signature is now part of your biometric profile.</p>
                            <button onClick={() => window.location.href='/dashboard'} className="btn-primary px-8 py-3 rounded-xl font-bold">
                                Back to Dashboard
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VoiceEnrollPage;

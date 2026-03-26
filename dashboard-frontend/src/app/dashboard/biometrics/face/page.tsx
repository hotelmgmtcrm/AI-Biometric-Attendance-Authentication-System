"use client";
import React, { useRef, useState, useEffect } from "react";

const FaceEnrollmentPage = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [status, setStatus] = useState("INITIALIZING");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setStatus("SCANNING");
                }
            } catch (err) {
                console.error("Camera failed", err);
                setStatus("CAMERA_ERROR");
            }
        };

        const timer = setTimeout(startCamera, 1000);
        return () => clearTimeout(timer);
    }, []);

    const captureFace = () => {
        setStatus("ENROLLING");
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setStatus("COMPLETED");
            }
        }, 100);
    }

    return (
        <div className="space-y-10 animate-fade-in animate-slide-up">
            <div className="flex items-center justify-between">
                <div>
                   <h2 className="text-3xl font-black tracking-tight text-white mb-1">Face Profile Setup</h2>
                   <p className="text-white/40 text-sm">Follow instructions to create your permanent face identity profile.</p>
                </div>
                {status === "COMPLETED" && (
                     <div className="px-6 py-2 bg-emerald-500 text-white font-bold rounded-xl animate-bounce">
                        SECURED ✅
                     </div>
                )}
            </div>

            <div className="flex flex-col xl:flex-row gap-10">
                {/* Camera Viewer */}
                <div className="relative w-full xl:w-2/3 aspect-[4/3] rounded-[48px] overflow-hidden border border-white/10 bg-black/40 shadow-2xl">
                     <video 
                        ref={videoRef} 
                        autoPlay 
                        muted 
                        className={`w-full h-full object-cover grayscale transition-all duration-1000 ${status === 'SCANNING' ? 'grayscale-0 brightness-110 contrast-110' : ''}`}
                     />
                     
                     {/* HUD Overlay */}
                     <div className="absolute inset-0 border-[60px] border-black/40 flex items-center justify-center p-8">
                        <div className={`w-80 h-80 rounded-full border-2 border-dashed border-white/20 relative transition-transform duration-1000 ${status === 'SCANNING' ? 'scale-110' : ''}`}>
                             <div className={`absolute inset-0 border border-blue-500/50 rounded-full animate-ping opacity-0 ${status === 'SCANNING' ? 'opacity-100' : ''}`} />
                             
                             {/* Scan Line */}
                             {status === "ENROLLING" && (
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_20px_#3b82f6] animate-[scan_2s_infinite]" />
                             )}
                        </div>
                     </div>

                     {/* Status Bar */}
                     <div className="absolute bottom-10 inset-x-0 px-10">
                         <div className="glass rounded-2xl p-6 border border-white/5 flex items-center justify-between backdrop-blur-3xl bg-black/40">
                             <div className="flex items-center gap-4">
                                <span className={`w-3 h-3 rounded-full ${status === 'SCANNING' ? 'bg-blue-500 animate-pulse' : status === 'ENROLLING' ? 'bg-amber-500 animate-pulse' : status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-white/10'}`} />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black uppercase text-white/30 tracking-widest">Status</span>
                                    <span className="text-sm font-bold text-white font-mono">{status}</span>
                                </div>
                             </div>
                             
                             {status === "ENROLLING" && (
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-[10px] font-black text-blue-400">{progress}%</span>
                                    <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 transition-all duration-100" style={{ width: `${progress}%` }} />
                                    </div>
                                </div>
                             )}

                             {status === "SCANNING" && (
                                <button 
                                    onClick={captureFace}
                                    className="bg-white text-black text-sm font-black px-8 py-3 rounded-2xl hover:scale-105 transition-transform"
                                >
                                    START SCAN
                                </button>
                             )}
                         </div>
                     </div>
                </div>

                {/* Instructions */}
                <div className="flex-1 space-y-6">
                    <InstructionStep num={1} title="Face Forward" content="Keep your head centered in the circular frame. Ensure adequate lighting." />
                    <InstructionStep num={2} title="Remove Accessories" content="Glasses, hats, or masks can interfere with the iris scan accuracy." />
                    <InstructionStep num={3} title="Neutral Expression" content="Maintain a neutral face. Don't blink frequently during the enrollment." />
                    
                    <div className="pt-6 border-t border-white/5">
                        <div className="p-6 rounded-3xl bg-blue-600/5 border border-blue-600/20">
                            <h4 className="text-blue-400 font-bold text-sm mb-2 flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                Security Disclosure
                            </h4>
                            <p className="text-white/40 text-xs leading-relaxed">
                                Your biometric vectors are encrypted on-device. BioTrack never stores raw image data.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InstructionStep = ({ num, title, content }: any) => (
    <div className="flex gap-6 items-start group">
        <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white/50 group-hover:bg-blue-600 group-hover:text-white transition-all">
            {num}
        </div>
        <div>
            <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors uppercase text-sm tracking-widest">{title}</h4>
            <p className="text-white/40 text-sm">{content}</p>
        </div>
    </div>
);

export default FaceEnrollmentPage;

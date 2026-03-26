"use client";
import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, ShieldCheck, AlertCircle, Scan, UserCheck, ShieldAlert, X } from "lucide-react";

const CapturePage = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [status, setStatus] = useState<"IDLE" | "SCANNING" | "VERIFYING" | "SUCCESS" | "ERROR">("IDLE");
    const [message, setMessage] = useState("Position your face within the frame");
    const [result, setResult] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
                if (videoRef.current) videoRef.current.srcObject = stream;
            } catch (err) {
                setStatus("ERROR");
                setMessage("Camera access denied. Please verify permissions.");
            }
        };
        startCamera();
        return () => {
            if (videoRef.current?.srcObject) {
                (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
            }
        };
    }, []);

    const captureAndMark = async () => {
        if (!videoRef.current) return;
        setStatus("SCANNING");
        setMessage("Analyzing biometric markers...");

        const canvas = document.createElement("canvas");
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(videoRef.current, 0, 0);
        
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.95));
        if (!blob) return;

        setStatus("VERIFYING");
        setMessage("Verifying identity with cloud nodes...");

        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();
            formData.append("file", blob, "capture.jpg");
            formData.append("deviceId", "CLOUD-GATEWAY-1");
            
            const response = await fetch("http://localhost:8080/api/attendance/mark", {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
                body: formData
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Identity not recognized.");
            }

            const data = await response.json();
            setStatus("SUCCESS");
            setResult({ userName: data.user?.fullName || "Verified User", time: new Date().toLocaleTimeString(), confidence: data.confidenceScore });
            setMessage("Identity successfully verified.");

            setTimeout(() => {
                setStatus("IDLE");
                setMessage("Await next subject positioning");
                setResult(null);
            }, 5000);

        } catch (err: any) {
            setStatus("ERROR");
            setMessage(err.message);
            setTimeout(() => setStatus("IDLE"), 4000);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-8 text-gray-800 font-sans selection:bg-[#4285F4]/30 overflow-hidden">
            {/* Soft Background Decor */}
            <div className="fixed inset-0 pointer-events-none opacity-40">
                <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#4285F4]/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#34A853]/5 rounded-full blur-[140px]" />
            </div>

            <div className="w-full max-w-2xl text-center mb-12 relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-[#4285F4] text-white flex items-center justify-center rounded-2xl font-black text-2xl shadow-lg shadow-blue-500/20">B</div>
                    <div className="text-left">
                        <h1 className="text-3xl font-medium tracking-tight text-gray-900 leading-none">BioTrack Gateway</h1>
                        <p className="text-[#4285F4] text-[10px] font-bold uppercase tracking-[0.4em] mt-1 italic">Enterprise Identity Node • Live Surveillance</p>
                    </div>
                </div>
            </div>

            {/* Main Scanner Container */}
            <div className="relative w-full max-w-3xl aspect-video rounded-[56px] border-[16px] border-white overflow-hidden shadow-2xl bg-[#E8F0FE] group">
                <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className={`w-full h-full object-cover transition-all duration-1000 ${status === 'SUCCESS' ? 'scale-105 saturate-150' : 'saturate-100'}`}
                />
                
                {/* Clean Frame Overlays */}
                <div className="absolute inset-x-24 inset-y-16 border-2 border-dashed border-white/40 rounded-[64px] flex items-center justify-center pointer-events-none group-hover:border-white/60 transition-colors duration-500">
                    <div className={`w-36 h-36 rounded-full border-4 border-white animate-pulse ${status === 'SCANNING' || status === 'VERIFYING' ? 'scale-110' : 'scale-100'} transition-transform duration-700`} />
                </div>

                {/* Scan Progress Line */}
                {(status === "SCANNING" || status === "VERIFYING") && (
                    <div className="absolute top-0 inset-x-0 h-1 bg-[#4285F4] shadow-[0_0_20px_#4285F4] animate-[scan_3s_infinite]" />
                )}

                {/* Status Overlay - Success */}
                {status === "SUCCESS" && (
                    <div className="absolute inset-0 bg-white/95 backdrop-blur-3xl flex flex-col items-center justify-center text-center p-12 transition-all p-20 scale-100 flex-1">
                        <div className="w-28 h-28 rounded-[40px] bg-[#E6F4EA] text-[#137333] flex items-center justify-center mb-10 shadow-lg border border-[#34A853]/10 transform translate-y-0 animate-bounce-slow">
                            <UserCheck size={56} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-4xl font-medium tracking-tight mb-3 text-gray-900">Identity Confirmed</h2>
                        <p className="text-[#4285F4] font-bold text-2xl uppercase tracking-tighter mb-4 italic">{result?.userName}</p>
                        <div className="flex items-center gap-6 mt-8">
                             <div className="px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center gap-1 shadow-sm">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Confidence</span>
                                <span className="text-sm font-bold text-gray-700">{(result?.confidence * 100).toFixed(1)}%</span>
                             </div>
                             <div className="px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center gap-1 shadow-sm">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Session ID</span>
                                <span className="text-sm font-bold text-gray-700 tracking-tighter uppercase italic">#{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                             </div>
                        </div>
                    </div>
                )}

                {/* Error Overlay */}
                {status === "ERROR" && (
                    <div className="absolute inset-0 bg-white/95 backdrop-blur-3xl flex flex-col items-center justify-center text-center p-12 transition-all">
                        <div className="w-24 h-24 rounded-[40px] bg-[#FCE8E6] text-[#C5221F] flex items-center justify-center mb-8 shadow-sm border border-[#DB4437]/10">
                            <ShieldAlert size={48} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-3xl font-medium tracking-tight mb-4 text-gray-900 uppercase italic">Recognition Inhibited</h2>
                        <p className="text-gray-500 font-bold text-sm leading-relaxed max-w-md italic">{message}</p>
                    </div>
                )}

                {/* Control Context Bar */}
                <div className="absolute bottom-10 inset-x-10 p-6 bg-white/90 backdrop-blur-2xl border border-gray-100 rounded-[32px] flex items-center justify-between shadow-2xl transition-all hover:shadow-[#4285F4]/10">
                    <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${status === 'IDLE' ? 'bg-[#4285F4] animate-pulse' : status === 'ERROR' ? 'bg-[#DB4437] animate-ping' : 'bg-[#34A853] animate-pulse'}`} />
                        <div className="flex flex-col text-left">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Node Intelligence</span>
                            <span className={`text-sm font-semibold transition-all italic leading-tight ${status === 'ERROR' ? 'text-[#DB4437]' : status === 'SUCCESS' ? 'text-[#34A853]' : 'text-gray-900 font-black italic'}`}>{message}</span>
                        </div>
                    </div>
                    {status === "IDLE" && (
                        <button 
                            onClick={captureAndMark}
                            className="px-12 py-4 bg-[#4285F4] text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-[#1967D2] hover:scale-105 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                        >
                            Confirm Identity
                        </button>
                    )}
                </div>
            </div>

            <div className="mt-20 flex gap-24 opacity-60">
                 <StatusItem label="Camera Node" value="Live Feed Active" icon={<Camera size={16} />} />
                 <StatusItem label="Encryption" value="AES-256 Vector Rotation" icon={<ShieldCheck size={16} />} />
                 <StatusItem label="AI Engine" value="Face Recognition v4.2" icon={<Scan size={16} />} />
            </div>

            <style jsx global>{`
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 2s infinite ease-in-out;
                }
            `}</style>
        </div>
    );
};

const StatusItem = ({ icon, label, value }: any) => (
    <div className="flex flex-col items-center gap-2 group cursor-default">
        <div className="text-gray-400 group-hover:text-[#4285F4] transition-colors bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">{icon}</div>
        <div className="text-center">
            <div className="text-[10px] font-black uppercase tracking-widest text-[#4285F4]">{label}</div>
            <div className="text-[10px] font-medium text-gray-500 italic opacity-60">{value}</div>
        </div>
    </div>
);

export default CapturePage;

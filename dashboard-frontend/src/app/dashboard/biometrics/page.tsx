"use client";
import React from "react";
import Link from "next/link";
import { User, Mic, ShieldCheck, ChevronRight, Activity, Cpu, Fingerprint } from "lucide-react";

const BiometricsPage = () => {
    return (
        <div className="space-y-8 animate-fade-in font-sans pb-10">
            <div className="bg-white border border-gray-200 p-12 rounded-[48px] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#4285F4]/5 rounded-full blur-3xl -mr-40 -mt-40 transition-transform group-hover:scale-110" />
                <div className="space-y-1 relative z-10 text-left">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tighter uppercase italic">Biometric Enrollment Center</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight italic">Securely provision and manage workspace <span className="text-[#4285F4]">identity vectors</span>.</p>
                </div>
                
                <div className="flex items-center gap-4 relative z-10">
                    <div className="flex flex-col items-end px-6 border-r border-gray-100">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic leading-none">Cluster Health</span>
                        <span className="text-sm font-bold text-[#34A853] mt-1 italic">99.8% READY</span>
                    </div>
                    <div className="p-4 bg-[#E8F0FE] text-[#4285F4] rounded-3xl shadow-sm border border-[#D2E3FC]">
                        <Fingerprint size={28} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <EnrollmentCard 
                    title="Face Biometrics" 
                    description="High-precision facial recognition with liveness detection to prevent 2D/3D spoofing attempts."
                    status="OPERATIONAL"
                    href="/dashboard/biometrics/face"
                    icon={<User className="text-[#4285F4]" size={32} />}
                    accent="bg-blue-50"
                />
                <EnrollmentCard 
                    title="Voice Recognition" 
                    description="Neural voice verification using SpeechBrain to identify users via deep speech pattern analysis."
                    status="BETA"
                    href="/dashboard/biometrics/voice"
                    icon={<Mic className="text-[#34A853]" size={32} />}
                    accent="bg-green-50"
                />
            </div>
            
            <div className="bg-[#1A73E8] p-12 rounded-[48px] shadow-xl shadow-blue-500/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-white/5 skew-x-12 translate-x-20 transition-transform group-hover:translate-x-10 duration-1000" />
                <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                            <Activity className="text-white" size={20} />
                        </div>
                        <h4 className="text-xl font-bold text-white italic tracking-tight">AI Engine Integrity Protocol</h4>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-12">
                        <StatusItem label="Vector Accuracy" value="99.992%" />
                        <StatusItem label="Inference Latency" value="142ms / node" />
                        <StatusItem label="Liveness Model" value="Vision-M3 v4.2" />
                        <StatusItem label="Encryption" value="AES-256 Vector Rotation" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const EnrollmentCard = ({ title, description, status, href, icon, accent }: any) => (
    <Link href={href} className="group bg-white border border-gray-200 rounded-[48px] p-12 hover:shadow-xl hover:border-[#4285F4]/30 transition-all cursor-pointer relative overflow-hidden">
        <div className={`w-16 h-16 ${accent} rounded-3xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110 shadow-sm border border-transparent group-hover:border-gray-100`}>
            {icon}
        </div>
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-medium text-gray-900 tracking-tight italic group-hover:text-[#4285F4] transition-colors leading-tight">{title}</h3>
            <span className="text-[9px] font-black tracking-[0.2em] px-3 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-100 italic">{status}</span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed mb-10 italic">{description}</p>
        <div className="flex items-center gap-3 text-[#4285F4] font-black text-[10px] uppercase tracking-[0.3em] italic">
            Initialize Setup Node
            <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
        </div>
    </Link>
);

const StatusItem = ({ label, value }: any) => (
    <div className="flex flex-col gap-1">
        <span className="text-white/50 text-[10px] font-black uppercase tracking-widest italic">{label}</span>
        <span className="text-white font-bold tracking-tight text-sm italic">{value}</span>
    </div>
);

export default BiometricsPage;

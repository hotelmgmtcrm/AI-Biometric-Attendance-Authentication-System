"use client";
import React, { useState } from "react";
import { AlertTriangle, ShieldAlert, CheckCircle2, ChevronRight, Hash, Clock, MapPin, XCircle, Flag } from "lucide-react";

const SuspiciousReviewPage = () => {
    const [attempts, setAttempts] = useState([
        { id: 1, user: "Pritam Sharma", reason: "Liveness Failed", confidence: 0.98, liveness: 0.12, time: "10:45 AM", device: "TERM-01", status: "PENDING" },
        { id: 2, user: "Unknown Identity", reason: "Face Mismatch", confidence: 0.32, liveness: 0.95, time: "11:12 AM", device: "TERM-01", status: "PENDING" },
        { id: 3, user: "John Doe", reason: "Multiple Subjects", confidence: 0.88, liveness: 0.91, time: "11:45 AM", device: "TERM-02", status: "PENDING" },
        { id: 4, user: "Alice Smith", reason: "Screen Spoof detected", confidence: 0.99, liveness: 0.05, time: "12:01 PM", device: "TERM-01", status: "PENDING" },
    ]);

    const resolveAttempt = (id: number) => {
        setAttempts(attempts.filter(a => a.id !== id));
    };

    return (
        <div className="space-y-8 animate-fade-in font-sans pb-10">
            <div className="bg-white border border-gray-200 p-10 rounded-[40px] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#EA4335]/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110" />
                 <div className="space-y-1 relative z-10 text-left">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tight uppercase italic">Security Incident Review</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight italic">Audit flagged biometric sessions and <span className="text-[#EA4335]">anti-spoofing escalation</span> alerts.</p>
                 </div>
                 
                 <div className="flex items-center gap-4 relative z-10">
                    <button className="px-8 py-4 bg-white border border-gray-200 text-gray-600 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                        Clear All Nodes
                    </button>
                    <button className="px-8 py-4 bg-[#EA4335] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#C5221F] transition-all shadow-lg shadow-red-500/10 active:scale-95">
                        Escalate Cluster
                    </button>
                 </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {attempts.map((attempt) => (
                    <div key={attempt.id} className="bg-white border border-gray-200 rounded-[40px] p-8 hover:shadow-xl hover:border-[#EA4335]/30 transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-6 flex flex-col items-end opacity-20 group-hover:opacity-100 transition-opacity">
                             <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{attempt.time}</div>
                             <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase mt-1 italic">
                                <MapPin size={10} /> {attempt.device}
                             </div>
                        </div>

                        <div className="flex items-start gap-6 mb-8">
                            <div className="w-16 h-16 rounded-3xl bg-[#FCE8E6] flex items-center justify-center text-[#C5221F] shadow-sm group-hover:scale-110 transition-transform border border-[#EA4335]/10">
                                <ShieldAlert size={32} />
                            </div>
                            <div className="text-left py-1">
                                <h3 className="text-2xl font-medium text-gray-900 tracking-tight italic leading-none mb-2">{attempt.user}</h3>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FCE8E6] text-[#C5221F] rounded-full text-[10px] font-bold uppercase tracking-widest italic border border-[#EA4335]/10">
                                    <AlertTriangle size={12} />
                                    {attempt.reason}
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-10">
                             <div className="bg-gray-50 rounded-[28px] p-6 border border-gray-100 flex flex-col gap-1 shadow-sm">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Face Recognition Match</span>
                                <div className="flex items-baseline gap-2">
                                    <span className={`text-2xl font-black italic tracking-tighter ${attempt.confidence > 0.8 ? 'text-[#34A853]' : 'text-[#EA4335]'}`}>
                                        {(attempt.confidence * 100).toFixed(1)}%
                                    </span>
                                    <span className="text-[10px] text-gray-400 font-bold uppercase">Accuracy</span>
                                </div>
                             </div>
                             <div className="bg-gray-50 rounded-[28px] p-6 border border-gray-100 flex flex-col gap-1 shadow-sm">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Liveness Analysis</span>
                                <div className="flex items-baseline gap-2">
                                    <span className={`text-2xl font-black italic tracking-tighter ${attempt.liveness > 0.5 ? 'text-[#34A853]' : 'text-[#EA4335]'}`}>
                                        {(attempt.liveness * 100).toFixed(1)}%
                                    </span>
                                    <span className="text-[10px] text-gray-400 font-bold uppercase">Confidence</span>
                                </div>
                             </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-8 border-t border-gray-50 bg-gray-50/50 -mx-8 -mb-8 px-8 py-6 mt-auto">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic flex items-center gap-2">
                                <Hash size={12} /> ID: SRC-NODE-{attempt.id.toString().padStart(3, '0')}
                            </span>
                            <div className="flex items-center gap-3">
                                <button 
                                    onClick={() => resolveAttempt(attempt.id)}
                                    className="px-6 py-2.5 bg-white border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-all italic shadow-sm active:scale-95"
                                >
                                    Dismiss Node
                                </button>
                                <button className="px-6 py-2.5 bg-[#EA4335] text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-[#C5221F] transition-all shadow-lg shadow-red-500/10 italic flex items-center gap-2 active:scale-95">
                                    <Flag size={12} />
                                    Flag Subject
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {attempts.length === 0 && (
                <div className="bg-white border border-gray-200 rounded-[64px] p-32 text-center animate-fade-in shadow-sm flex flex-col items-center">
                    <div className="w-24 h-24 rounded-[40px] bg-[#E6F4EA] text-[#137333] flex items-center justify-center mb-10 shadow-lg border border-[#34A853]/10 scale-110">
                        <CheckCircle2 size={48} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-4xl font-medium text-gray-900 tracking-tighter mb-4 italic">Workspace Integrity Maintained</h3>
                    <p className="text-gray-500 text-lg font-medium italic max-w-lg leading-relaxed">No unreviewed biometric escalations found within the current security window. All nodes are reporting nominal status.</p>
                </div>
            )}
        </div>
    );
};

export default SuspiciousReviewPage;

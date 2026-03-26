"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, ShieldCheck, AlertCircle } from "lucide-react";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem("token", data.token);
                router.push("/dashboard");
            } else {
                setError("Invalid credentials or access denied. Please verify your workspace identity.");
            }
        } catch (err) {
            setError("Identity Service unreachable. Check your cloud node status.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-6 font-sans selection:bg-[#4285F4]/30 overflow-hidden relative">
            {/* Soft Decor */}
            <div className="fixed inset-0 pointer-events-none opacity-20">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#4285F4]/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#34A853]/5 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-[448px] relative z-10 flex flex-col items-center">
                {/* Branding */}
                <div className="mb-10 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-white border border-gray-100 rounded-[28px] flex items-center justify-center text-[#4285F4] shadow-xl shadow-blue-500/10">
                        <span className="text-4xl font-black tracking-tighter italic">B</span>
                    </div>
                    <div className="text-center">
                        <h2 className="text-[22px] font-medium text-gray-900 tracking-tight leading-7">BioTrack Cloud Identity</h2>
                        <p className="text-gray-500 text-sm mt-1 italic">Sign in to manage your <span className="text-[#4285F4] font-bold">Research Academy</span> workspace</p>
                    </div>
                </div>

                {/* Login Card */}
                <div className="w-full bg-white border border-gray-200 p-10 rounded-[48px] shadow-sm hover:shadow-xl transition-shadow duration-700">
                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="p-5 bg-[#FCE8E6] border border-[#DB4437]/10 rounded-[28px] flex items-center gap-4 text-[#C5221F] text-xs font-bold uppercase tracking-widest italic animate-shake">
                                <AlertCircle size={20} className="shrink-0" />
                                {error}
                            </div>
                        )}

                        <div className="space-y-6">
                             <div className="space-y-2 group">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-6 group-focus-within:text-[#4285F4] transition-colors italic">Cloud Identifier / Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-6 top-4.5 text-gray-300 group-focus-within:text-[#4285F4] transition-colors" size={20} />
                                    <input 
                                        type="text" 
                                        className="w-full bg-[#F1F3F4] border-transparent rounded-[28px] pl-16 pr-6 py-4.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 focus:bg-white focus:ring-1 focus:ring-[#4285F4]/30 outline-none transition-all shadow-sm italic"
                                        placeholder="username or work address"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>
                             </div>

                             <div className="space-y-2 group">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-6 group-focus-within:text-[#4285F4] transition-colors italic">Workplace Access Key</label>
                                <div className="relative">
                                    <Lock className="absolute left-6 top-4.5 text-gray-300 group-focus-within:text-[#4285F4] transition-colors" size={20} />
                                    <input 
                                        type="password" 
                                        className="w-full bg-[#F1F3F4] border-transparent rounded-[28px] pl-16 pr-6 py-4.5 text-sm font-semibold text-gray-800 placeholder:text-gray-400 focus:bg-white focus:ring-1 focus:ring-[#4285F4]/30 outline-none transition-all shadow-sm italic"
                                        placeholder="••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                             </div>
                        </div>

                        <div className="flex items-center justify-between px-4">
                             <label className="flex items-center gap-2 cursor-pointer group">
                                <div className="w-5 h-5 rounded-md border-2 border-gray-200 group-hover:border-[#4285F4] flex items-center justify-center transition-all bg-white">
                                    <div className="w-2.5 h-2.5 bg-[#4285F4] rounded-[2px] opacity-0 group-hover:opacity-40 transition-opacity" />
                                </div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic group-hover:text-gray-700">Trust this node</span>
                             </label>
                             <button type="button" className="text-[10px] font-bold text-[#4285F4] uppercase tracking-widest hover:underline italic">Identity Recovery</button>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-5 bg-[#4285F4] text-white text-xs font-black uppercase tracking-[0.2em] rounded-full hover:bg-[#1967D2] hover:scale-105 transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 relative overflow-hidden group/btn"
                        >
                            <span className="relative z-10">{loading ? "Synchronizing Identity..." : "Establish Workspace Session"}</span>
                            {!loading && <LogIn size={18} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />}
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                        </button>
                    </form>
                </div>

                {/* Footer Help */}
                <div className="mt-12 flex items-center gap-6 opacity-40 hover:opacity-100 transition-opacity duration-500 italic">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest tracking-[0.3em]">AES-256 Vector Encryption Active</p>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                </div>
            </div>

            <footer className="fixed bottom-10 inset-x-0 text-center opacity-20 flex flex-col items-center gap-3">
                 <p className="text-[10px] font-black tracking-[0.8em] text-gray-400 uppercase italic">BioTrack.ai Identity Loop</p>
            </footer>
        </div>
    );
}


"use client";
import React, { useState } from "react";
import { Server, ShieldCheck, Mail, Database, Globe, Trash2, Cloud, HardDrive, Key } from "lucide-react";

const SettingsPage = () => {
    return (
        <div className="space-y-8 animate-fade-in font-sans pb-10">
            <div className="bg-white border border-gray-200 p-12 rounded-[48px] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gray-50 rounded-full blur-3xl -mr-40 -mt-40 transition-transform group-hover:scale-110" />
                <div className="space-y-1 relative z-10 text-left">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tighter uppercase italic">Cloud Configurations</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight italic">Provision global identity settings and security node policies.</p>
                </div>
                
                <div className="flex items-center gap-4 relative z-10">
                    <button className="px-10 py-4 bg-[#4285F4] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#1967D2] transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                        Update Policy
                    </button>
                    <button className="px-10 py-4 bg-white border border-gray-200 text-gray-600 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-50 transition-all shadow-sm">
                        Restore Default
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Organization Setup */}
                <div className="bg-white border border-gray-200 p-10 rounded-[40px] shadow-sm space-y-8 flex flex-col items-center">
                    <div className="w-full flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 bg-[#E8F0FE] rounded-2xl flex items-center justify-center text-[#4285F4] shadow-sm group-hover:scale-110 transition-transform">
                            <Cloud size={24} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight italic">Workspace Metadata</h3>
                    </div>
                    
                    <div className="space-y-6 w-full px-2">
                        <Field label="Organization Alias" value="BioTrack Research Academy" />
                        <Field label="System Admin Email" value="admin@biotrack.ai" />
                        <Field label="API Endpoint" value="https://api.biotrackcloud.com/v1" />
                    </div>
                </div>

                {/* Security Policies */}
                <div className="bg-white border border-gray-200 p-10 rounded-[40px] shadow-sm space-y-8 flex flex-col items-center">
                    <div className="w-full flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 bg-[#FEF7E0] rounded-2xl flex items-center justify-center text-[#B06000] shadow-sm group-hover:scale-110 transition-transform">
                            <Key size={24} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight italic">Security Protocol Policies</h3>
                    </div>
                    
                    <div className="space-y-4 w-full px-2">
                        <ToggleItem checked title="Enforce Dual-Factor Biometrics" subt="Requires voice + face for restricted areas." />
                        <ToggleItem title="Automatic Liveness Heartbeat" subt="Blocks high-res static image spoof attempts." />
                        <ToggleItem checked title="Encrypted Vector Ledger" subt="AES-256 Vector rotation enabled every 24h." />
                    </div>
                </div>
            </div>
            
            <div className="pt-10">
                <div className="p-12 rounded-[48px] bg-[#FEF7F7] border border-[#FAD2CF] shadow-sm space-y-8 group transition-shadow hover:shadow-md">
                    <div className="flex items-center gap-6">
                        <div className="p-4 bg-[#DB4437] rounded-3xl text-white shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform">
                             <Trash2 size={24} />
                        </div>
                        <div className="text-left">
                             <h4 className="text-2xl font-black text-[#DB4437] uppercase italic tracking-tighter">Decommission Entity</h4>
                             <p className="text-gray-500 text-sm font-medium tracking-tight italic">Permanent Data Erasure Sequence</p>
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-2xl italic px-2">Warning: Decommissioning this workspace will permanently destroy all biometric vectors, history logs, and staff identities. Access keys will be revoked and data scrubbed from S3 buckets.</p>
                    <button className="px-10 py-5 bg-[#DB4437] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#C53929] transition-all shadow-lg shadow-red-500/20 active:scale-95">
                        Initiate Node Destruction
                    </button>
                </div>
            </div>
        </div>
    );
};

const Field = ({ label, value }: { label: string, value: string }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase ml-4">{label}</label>
        <input 
            type="text" 
            className="w-full bg-[#F1F3F4] border-transparent rounded-2xl px-6 py-4 text-sm font-semibold text-gray-800 italic focus:bg-white focus:ring-1 focus:ring-[#4285F4]/30 transition-all outline-none shadow-sm"
            defaultValue={value}
        />
    </div>
);

const ToggleItem = ({ checked = false, title, subt }: any) => (
    <div className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-[28px] hover:bg-gray-50 hover:border-gray-200 transition-all cursor-pointer shadow-sm">
        <div className="flex flex-col gap-1 text-left">
            <span className="text-gray-800 text-sm font-semibold tracking-tight uppercase italic">{title}</span>
            <span className="text-gray-500 text-[10px] font-medium tracking-wide uppercase">{subt}</span>
        </div>
        <div className={`w-14 h-7 rounded-full p-1 transition-all ${checked ? 'bg-[#4285F4] shadow-md shadow-blue-500/20' : 'bg-gray-200'}`}>
            <div className={`w-5 h-5 bg-white rounded-full transition-all ${checked ? 'ml-7 shadow-sm' : 'ml-0'}`} />
        </div>
    </div>
);

export default SettingsPage;

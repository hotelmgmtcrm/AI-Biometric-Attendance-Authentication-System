"use client";
import React from "react";
import Link from "next/link";
import { Shield, Zap, Target, Cpu, CheckCircle, Smartphone, Globe, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#4285F4]/30 overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-20 transition-opacity duration-1000">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#4285F4]/5 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#34A853]/5 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        {/* Google Style Navigation */}
        <nav className="flex items-center justify-between px-10 py-8 max-w-[1440px] mx-auto transition-all">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-10 h-10 bg-[#4285F4] text-white flex items-center justify-center rounded-xl font-black text-2xl shadow-lg transition-transform group-hover:scale-105">B</div>
            <div className="text-left">
                <span className="text-xl font-semibold tracking-tight text-gray-900 block leading-tight">BioTrack</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4285F4]">Enterprise Identity</span>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-gray-600 tracking-tight">
                <NavLink label="Solutions" />
                <NavLink label="Pricing" />
                <NavLink label="Security Audit" />
            </div>
            <div className="h-8 w-px bg-gray-200 mx-2" />
            <Link href="/login" className="px-8 py-3.5 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-full hover:bg-gray-50 hover:shadow-md transition-all active:scale-95">
              Workplace Sign In
            </Link>
            <Link href="/capture" className="px-8 py-3.5 bg-[#4285F4] text-white text-sm font-semibold rounded-full hover:bg-[#1967D2] transition-all shadow-lg shadow-blue-500/10 active:scale-95">
              Live Terminal ↗
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center pt-24 pb-32 px-10 max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#E8F0FE] border border-[#D2E3FC] text-[#1967D2] text-[10px] font-bold uppercase tracking-widest mb-10 animate-fade-in shadow-sm">
             <div className="w-2 h-2 rounded-full bg-[#4285F4] animate-ping" />
             AI-Powered Attendance Cloud
          </div>
          
          <h1 className="text-6xl md:text-8xl font-medium tracking-tight mb-8 leading-[1.05] text-gray-900">
            Biometric Management <br />
            <span className="text-[#4285F4] font-black italic">for Modern Teams.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-500 max-w-3xl mb-16 font-medium leading-relaxed italic px-4">
            Provision secure, frictionless attendance via face and voice recognition. BioTrack integrates state-of-the-art vision models for accurate, contactless workforce tracking.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-32">
            <Link href="/login" className="px-12 py-5 bg-[#4285F4] text-white font-bold text-sm rounded-2xl hover:bg-[#1967D2] hover:scale-105 transition-all shadow-xl shadow-blue-500/20 active:scale-95 group">
               Establish Workspace 
               <span className="ml-2 opacity-60 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
            <button className="px-12 py-5 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-2xl hover:bg-gray-50 transition-all shadow-md active:scale-95">
              Watch Deployment Demo
            </button>
          </div>

          {/* Social Proof / Trusted area */}
          <div className="w-full space-y-8 opacity-40 grayscale group hover:grayscale-0 transition-all duration-700 cursor-default px-12 pb-24 border-b border-gray-100">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.5em] italic">Securing over 5,000+ workspace nodes worldwide</p>
             <div className="flex flex-wrap items-center justify-center gap-16 md:gap-24 opacity-60">
                <TrustLogo src="/logos/google-cloud.svg" label="Cloud Infrastructure" />
                <TrustLogo src="/logos/med.svg" label="Vision AI" />
                <TrustLogo src="/logos/aws.svg" label="Secure Vector Storage" />
                <TrustLogo src="/logos/stripe.svg" label="Identity Service" />
             </div>
          </div>

          {/* Feature Highlight Grid */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 text-left">
             <M3Feature icon={<ShieldCheck />} title="Zero-Trust Vector Storage" desc="Identity data is stored as encrypted high-dimensional vectors, not raw image data." />
             <M3Feature icon={<Globe />} title="Global Node Synchronization" desc="100ms latency on identity verification across the cloud-edge compute cluster." />
             <M3Feature icon={<Smartphone />} title="Frictionless Enrollment" desc="Users can provision their biometric identity in under 20 seconds from any workstation." />
             <M3Feature icon={<CheckCircle />} title="Autonomous Integrity Loop" desc="AI models continuously verify data integrity to block SPOOFing and liveness hacks." />
          </div>

          {/* Call to action section mockup */}
          <div className="mt-40 w-full relative">
             <div className="bg-[#1A73E8] p-24 rounded-[64px] shadow-2xl overflow-hidden relative group cursor-default">
                  {/* Decor Inside */}
                  <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-white/5 skew-x-12 translate-x-20 transition-transform group-hover:translate-x-10 duration-1000" />
                  <div className="relative z-10 text-left max-w-2xl py-12">
                      <h4 className="text-5xl font-medium text-white tracking-tighter mb-8 leading-tight italic px-2">Ready to secure your workspace <span className="font-black">at scale?</span></h4>
                      <p className="text-white/70 text-lg font-medium mb-12 italic px-2">Join the future of contactless workforce management today. BioTrack Enterprise is free to start for teams under 50 members.</p>
                      <Link href="/login" className="px-12 py-5 bg-white text-[#1A73E8] font-black text-sm rounded-full hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20 italic">
                         Provision First Node Free
                      </Link>
                  </div>
             </div>
          </div>
        </main>

        <footer className="py-24 border-t border-gray-100 bg-[#F8F9FA] flex flex-col items-center gap-8">
          <div className="flex items-center gap-12 text-[10px] font-bold text-gray-400 uppercase tracking-widest italic opacity-60">
             <Link href="#" className="hover:text-[#4285F4]">Terms</Link>
             <Link href="#" className="hover:text-[#4285F4]">Privacy</Link>
             <Link href="#" className="hover:text-[#4285F4]">Infrastructure</Link>
             <Link href="#" className="hover:text-[#4285F4]">API Docs</Link>
          </div>
          <div className="flex items-center gap-4 text-gray-300">
             <div className="w-10 h-px bg-gray-200" />
             <span className="text-[9px] font-black tracking-[0.8em] text-gray-400 italic">BioTrack.ai • 2026</span>
             <div className="w-10 h-px bg-gray-200" />
          </div>
        </footer>
      </div>
    </div>
  );
}

const NavLink = ({ label }: { label: string }) => (
    <Link href="#" className="hover:text-[#4285F4] transition-colors">{label}</Link>
);

const M3Feature = ({ icon, title, desc }: any) => (
    <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:border-[#4285F4]/30 cursor-pointer group">
        <div className="w-12 h-12 bg-gray-50 text-gray-400 group-hover:text-[#4285F4] group-hover:bg-[#E8F0FE] transition-all rounded-2xl flex items-center justify-center mb-10 shadow-sm border border-gray-50">
            {React.cloneElement(icon, { size: 24, strokeWidth: 2 })}
        </div>
        <h5 className="font-semibold text-gray-900 mb-4 tracking-tight italic text-lg">{title}</h5>
        <p className="text-sm font-medium text-gray-500 leading-relaxed italic">{desc}</p>
    </div>
);

const TrustLogo = ({ label }: any) => (
    <div className="text-[12px] font-black italic tracking-widest uppercase hover:text-[#4285F4] transition-colors">{label}</div>
);

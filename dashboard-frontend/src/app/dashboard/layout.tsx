"use client";
import React from "react";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import { Search, Bell, Grid, Plus } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    React.useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        }
    }, [router]);

    return (
        <div className="flex min-h-screen bg-[#F8F9FA] text-gray-800 selection:bg-[#4285F4]/30 font-sans">
            {/* Sidebar Rail */}
            <div className="fixed inset-y-0 left-0 w-72 z-50">
                <Sidebar />
            </div>

            {/* Viewport */}
            <div className="flex-1 ml-72 relative flex flex-col min-h-screen">
                {/* Google Style Header */}
                <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 px-8 py-3 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-6 flex-1 max-w-2xl">
                         <div className="relative w-full group">
                            <Search className="absolute left-4 top-2.5 text-gray-400 group-focus-within:text-[#4285F4] transition-colors" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search Attendance, Users, or Analytics..." 
                                className="w-full bg-[#F1F3F4] border-none rounded-full pl-12 pr-4 py-2.5 text-sm focus:bg-white focus:ring-1 focus:ring-[#4285F4] outline-none transition-all placeholder:text-gray-500"
                            />
                         </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <IconButton icon={<Bell size={20} />} label="Notifications" />
                        <IconButton icon={<Grid size={20} />} label="Apps Launcher" />
                        <div className="h-8 w-px bg-gray-200 mx-2" />
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 border border-indigo-200 shadow-sm transition-transform hover:scale-105 cursor-pointer">
                            A
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-10 max-w-[1440px] mx-auto w-full">
                    {/* Welcome Context */}
                    <div className="mb-10 flex items-center justify-between">
                         <div>
                            <h1 className="text-2xl font-medium text-gray-900 tracking-tight">BioTrack Overview</h1>
                            <p className="text-gray-500 text-sm mt-1">Managing <span className="text-[#4285F4] font-medium">Biotrack Research Academy</span> Cloud Workspace</p>
                         </div>
                         <div className="flex items-center gap-4">
                            <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider uppercase">Node Status: Active</span>
                            <div className="h-4 w-px bg-gray-300 mx-2" />
                            <p className="text-sm font-medium text-gray-700">MARCH 25, 2026</p>
                         </div>
                    </div>

                    {/* Rendering Engine */}
                    <div className="flex-1">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

const IconButton = ({ icon, label }: any) => (
    <button title={label} className="p-2.5 rounded-full text-gray-600 hover:bg-gray-100 transition-colors relative group">
        {icon}
        {/* Simple Red Dot Notification */}
        {label === "Notifications" && <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#DB4437] rounded-full border-2 border-white" />}
    </button>
);

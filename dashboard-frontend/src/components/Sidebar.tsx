"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Users, 
  LayoutDashboard, 
  History, 
  ShieldAlert, 
  Fingerprint, 
  Settings, 
  LogOut,
  ChevronRight,
  Plus
} from "lucide-react";

const Sidebar = () => {
    const pathname = usePathname();
    
    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Attendance Log", path: "/dashboard/attendance", icon: History },
        { name: "Security Alerts", path: "/dashboard/suspicious", icon: ShieldAlert },
        { name: "User Management", path: "/dashboard/users", icon: Users },
        { name: "Biometric Portal", path: "/dashboard/biometrics", icon: Fingerprint },
        { name: "Settings", path: "/dashboard/settings", icon: Settings },
    ];

    return (
        <aside className="w-72 h-full flex flex-col bg-white border-r border-gray-200 font-sans shadow-sm">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="w-8 h-8 rounded-lg bg-[#4285F4] flex items-center justify-center font-bold text-lg text-white shadow-sm">B</div>
                    <span className="text-xl font-medium text-gray-800 tracking-tight">BioTrack</span>
                </div>

                <div className="mb-6 px-2">
                    <button className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-medium text-gray-700 hover:shadow-md transition-shadow transition-colors hover:bg-gray-50 group">
                        <Plus size={18} className="text-[#4285F4]" />
                        Create New
                    </button>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                href={item.path}
                                className={`flex items-center gap-4 px-4 py-2.5 rounded-xl transition-all ${
                                    isActive 
                                    ? "bg-[#E8F0FE] text-[#1967D2] font-medium" 
                                    : "text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                <span className="text-sm">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-gray-100">
                <div className="flex items-center gap-3 mb-6 px-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-medium text-gray-600 border border-gray-200">A</div>
                    <div>
                        <p className="text-xs font-semibold text-gray-800">Administrator</p>
                        <p className="text-[10px] text-gray-500">Google Workspace Admin</p>
                    </div>
                </div>
                <button 
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/login";
                    }}
                    className="flex items-center gap-4 text-gray-500 hover:text-red-500 transition-colors px-4 py-2 text-sm font-medium w-full rounded-xl hover:bg-red-50"
                >
                    <LogOut size={18} />
                    Sign Out
                </button>
                
                <div className="mt-6 px-2 text-[10px] text-gray-400 font-medium tracking-tight">
                    Powered by Google Cloud
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

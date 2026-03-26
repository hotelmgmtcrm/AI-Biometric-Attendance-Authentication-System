"use client";
import React, { useState, useEffect } from "react";
import { Shield, Zap, Target, AlertTriangle, ChevronRight, Activity, Clock, LogIn } from "lucide-react";

interface AttendanceRecord {
    id: number;
    user?: any;
    status: string;
    confidenceScore: number;
    checkInTime: string;
    deviceIdentifier: string;
}

const DashboardPage = () => {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLatest = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch("http://localhost:8080/api/attendance/latest", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setRecords(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLatest();
        const interval = setInterval(fetchLatest, 10000);
        return () => clearInterval(interval);
    }, []);

    const stats = {
        total: records.length * 12, // Simulating
        present: records.filter(r => r.status === 'PRESENT').length,
        mismatch: records.filter(r => r.status === 'MISMATCH').length,
    };

    return (
        <div className="space-y-8 animate-fade-in font-sans">
            {/* Core Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard icon={<Activity className="text-[#4285F4]" size={20} />} label="Operational Capacity" value="98%" trend="+2.4%" />
                <MetricCard icon={<Clock className="text-[#0F9D58]" size={20} />} label="Avg Processing Speed" value="1.2s" trend="-0.4s" />
                <MetricCard icon={<Target className="text-[#F4B400]" size={20} />} label="Recognition Rate" value="99.2%" trend="+0.1%" />
                <MetricCard icon={<LogIn className="text-[#DB4437]" size={20} />} label="Presence Count" value={stats.total} />
            </div>

            {/* Main Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-6">
                    <div className="bg-white border border-gray-200 rounded-[28px] overflow-hidden shadow-sm">
                        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white relative">
                            <h3 className="text-lg font-medium text-gray-900 tracking-tight">Real-time Recognition Stream</h3>
                            <button className="text-xs font-semibold text-[#4285F4] hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors">See all history</button>
                        </div>
                        <div className="p-4 space-y-1">
                            {loading ? (
                                <div className="h-64 flex items-center justify-center">
                                    <div className="w-8 h-8 rounded-full border-4 border-gray-100 border-t-[#4285F4] animate-spin" />
                                </div>
                            ) : records.length === 0 ? (
                                <div className="p-12 text-center text-gray-400">
                                    <p className="text-sm font-medium">Awaiting biometric data stream...</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50">
                                    {records.map((r) => (
                                        <ActivityRow key={r.id} record={r} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Security Note Card */}
                    <div className="bg-[#FEF7F7] border border-[#FAD2CF] p-8 rounded-[28px] relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <Shield className="text-[#DB4437] group-hover:scale-110 transition-transform" size={24} />
                            <h4 className="font-semibold text-gray-900">Health Alerts</h4>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                            Liveness verification failed on <span className="font-bold text-[#DB4437]">TERMINAL_03</span> at 14:32:01. Automatic spoofing prevention was activated.
                        </p>
                        <button className="w-full py-3 bg-[#DB4437] text-white rounded-2xl text-xs font-bold hover:bg-[#C53929] shadow-sm transition-colors uppercase tracking-widest">Mark as Resolved</button>
                    </div>

                    {/* Quick Insight Card */}
                    <div className="bg-[#E8F0FE] border border-[#D2E3FC] p-8 rounded-[28px] hover:shadow-md transition-shadow">
                        <h4 className="font-semibold text-gray-900 mb-2">Cloud Configuration</h4>
                        <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">Secure neural weights successfully deployed to edge nodes cluster.</p>
                        <div className="flex items-center gap-2 text-xs font-bold text-[#1967D2] cursor-pointer hover:underline uppercase tracking-widest">
                            Review Edge Nodes <ChevronRight size={14} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ icon, label, value, trend }: any) => (
    <div className="bg-white border border-gray-200 p-8 rounded-[28px] hover:shadow-lg hover:border-[#4285F4]/30 transition-all cursor-default relative overflow-hidden group">
        <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-gray-50 rounded-2xl group-hover:bg-[#E8F0FE] group-hover:scale-110 transition-all">{icon}</div>
        </div>
        <div className="space-y-1">
             <div className="text-3xl font-medium text-gray-900 tracking-tight">{value}</div>
             <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">{label}</p>
        </div>
        {trend && (
             <div className="mt-4 flex items-center gap-2">
                 <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trend.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {trend}
                 </span>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">vs prev period</span>
             </div>
        )}
    </div>
);

const ActivityRow = ({ record }: { record: AttendanceRecord }) => {
    const statusConfig: any = {
        PRESENT: { bg: 'bg-[#E6F4EA]', text: 'text-[#137333]', label: 'Verified' },
        LATE: { bg: 'bg-[#FEF7E0]', text: 'text-[#B06000]', label: 'Delayed' },
        MISMATCH: { bg: 'bg-[#FCE8E6]', text: 'text-[#C5221F]', label: 'Failed' },
    };
    const style = statusConfig[record.status] || statusConfig.PRESENT;

    return (
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer border border-transparent hover:border-gray-100">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center font-bold text-xs text-blue-500 shadow-sm transition-transform group-hover:scale-110">
                    {record.user?.fullName?.charAt(0) || 'U'}
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-[#4285F4] transition-colors tracking-tight italic">{record.user?.fullName || 'Anonymous Identity'}</p>
                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-0.5">
                        Checked-in at {record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'} • {record.deviceIdentifier}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-8">
                 <div className="hidden md:flex flex-col items-end opacity-40 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Match Score</span>
                    <span className="text-sm font-bold text-gray-700">{(record.confidenceScore * 100).toFixed(1)}%</span>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm ${style.bg} ${style.text}`}>
                    {style.label}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;

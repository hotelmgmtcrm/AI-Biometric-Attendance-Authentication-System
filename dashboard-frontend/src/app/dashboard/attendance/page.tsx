"use client";
import React, { useState, useEffect } from "react";
import { Search, Filter, Download, MoreVertical, RefreshCw, Calendar, MapPin, UserCheck, ShieldAlert, Cpu, ChevronRight, Clock } from "lucide-react";

interface AttendanceRecord {
    id: number;
    user: {
        fullName: string;
        username: string;
    };
    checkInTime: string;
    status: string;
    confidenceScore: number;
    deviceIdentifier: string;
}

const AttendancePage = () => {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchRecords = async () => {
        setLoading(true);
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

    useEffect(() => {
        fetchRecords();
        const interval = setInterval(fetchRecords, 10000);
        return () => clearInterval(interval);
    }, []);

    const filteredRecords = records.filter(r => 
        r.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.deviceIdentifier?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in font-sans">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#4285F4]/5 rounded-full blur-3xl -mr-32 -mt-32" />
                 <div className="space-y-1 relative z-10">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tight">Identity Registry</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight">Managing global presence logs across <span className="text-[#4285F4]">42 secure endpoints</span>.</p>
                 </div>
                 
                 <div className="flex items-center gap-4 relative z-10">
                    <button className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Download size={16} className="text-[#4285F4]" />
                        Export Workspace Report
                    </button>
                    <button 
                        onClick={fetchRecords}
                        className="p-4 bg-[#E8F0FE] text-[#1967D2] rounded-2xl hover:bg-[#D2E3FC] transition-colors shadow-sm"
                    >
                        <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                    </button>
                 </div>
            </div>

            {/* Table Area */}
            <div className="bg-white border border-gray-200 rounded-[40px] overflow-hidden shadow-sm">
                <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white">
                    <div className="relative group flex-1 max-w-xl">
                        <Search className="absolute left-6 top-4.5 text-gray-400 group-focus-within:text-[#4285F4] transition-colors" size={18} />
                        <input 
                            type="text" 
                            placeholder="Find records by name, device ID, or location..." 
                            className="w-full bg-[#F1F3F4] border-none rounded-full pl-16 pr-6 py-4 text-sm focus:bg-white focus:ring-1 focus:ring-[#4285F4]/30 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                         <button className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 transition-colors">
                            <Filter size={16} /> Filter Nodes
                         </button>
                         <button className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-200 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 transition-colors">
                            <Calendar size={16} /> Date Window
                         </button>
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[600px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] border-b border-gray-100 italic font-black">
                                <th className="px-10 py-6">Identity Subject</th>
                                <th className="px-10 py-6">Verification Node</th>
                                <th className="px-10 py-6">Session Timestamp</th>
                                <th className="px-10 py-6">Integrity Status</th>
                                <th className="px-10 py-6 text-right">Confidence Level</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading && records.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-10 py-32 text-center text-gray-400 font-medium">
                                        Synchronizing with identity gateway cluster...
                                    </td>
                                </tr>
                            ) : filteredRecords.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-10 py-32 text-center text-gray-400 font-medium">
                                        No recognition records found.
                                    </td>
                                </tr>
                            ) : (
                                filteredRecords.map((record) => (
                                    <tr key={record.id} className="group hover:bg-gray-50/80 transition-all cursor-default relative group/row">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center font-bold text-xs text-blue-500 shadow-sm transition-transform group-hover/row:scale-110">
                                                    {record.user?.fullName?.charAt(0) || '?'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900 group-hover/row:text-[#4285F4] transition-colors tracking-tight italic">{record.user?.fullName || 'Anonymous'}</p>
                                                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest opacity-60">@{record.user?.username || 'unknown'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2.5 bg-gray-50 rounded-xl text-gray-400 opacity-60">
                                                    <MapPin size={16} />
                                                </div>
                                                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-[0.1em]">{record.deviceIdentifier}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex flex-col gap-1">
                                                <p className="text-sm font-semibold text-gray-800 tabular-nums">
                                                    {record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'N/A'}
                                                </p>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest opacity-60">
                                                    {record.checkInTime ? new Date(record.checkInTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <StatusBadge status={record.status} />
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all group-hover/row:delay-100">
                                                 <div className="flex flex-col items-end gap-1 px-4 py-2 bg-gray-50 rounded-2xl border border-gray-100">
                                                     <span className="text-[8px] font-black text-gray-400 uppercase tracking-wider">AI MATCH</span>
                                                     <span className="text-sm font-bold text-gray-700 tabular-nums">{(record.confidenceScore * 100).toFixed(1)}%</span>
                                                 </div>
                                                 <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-100 hover:text-gray-800 transition-all shadow-sm">
                                                    <MoreVertical size={16} />
                                                 </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                
                <div className="p-8 border-t border-gray-50 flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] bg-gray-50/30">
                     <span>Displaying {filteredRecords.length} identity records</span>
                     <div className="flex items-center gap-6">
                         <span>Page 1 of 1</span>
                         <div className="flex items-center gap-2">
                            <button className="p-2.5 rounded-xl hover:bg-white hover:text-blue-500 hover:shadow-sm border border-transparent hover:border-gray-100 transition-all cursor-not-allowed opacity-50"><ChevronRight size={14} className="rotate-180" /></button>
                            <button className="p-2.5 rounded-xl hover:bg-white hover:text-blue-500 hover:shadow-sm border border-transparent hover:border-gray-100 transition-all"><ChevronRight size={14} /></button>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }: { status: string }) => {
    const config: any = {
        'PRESENT': { bg: 'bg-[#E6F4EA]', border: 'border-[#137333]/10', text: 'text-[#137333]', icon: <UserCheck size={12} />, label: 'AUTHORIZED' },
        'LATE': { bg: 'bg-[#FEF7E0]', border: 'border-[#B06000]/10', text: 'text-[#B06000]', icon: <Clock size={12} />, label: 'DELAYED' },
        'MISMATCH': { bg: 'bg-[#FCE8E6]', border: 'border-[#C5221F]/10', text: 'text-[#C5221F]', icon: <ShieldAlert size={12} />, label: 'MISMATCH' },
        'SUSPICIOUS': { bg: 'bg-[#FFF4E5]', border: 'border-[#E67C1C]/10', text: 'text-[#E67C1C]', icon: <Cpu size={12} />, label: 'SPOOF DETECTED' },
        'ABSENT': { bg: 'bg-gray-100', border: 'border-gray-200', text: 'text-gray-500', icon: <MoreVertical size={12} />, label: 'OFFLINE' },
    };

    const style = config[status] || config['ABSENT'];

    return (
        <span className={`px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest border flex items-center gap-2 w-fit shadow-sm ${style.bg} ${style.border} ${style.text}`}>
            {style.icon}
            {style.label}
        </span>
    );
}

export default AttendancePage;

"use client";
import React, { useState } from "react";
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell
} from "recharts";
import { TrendingUp, BarChart3, Activity, Download, RefreshCw, Calendar, Target, Clock, ShieldCheck, Mail } from "lucide-react";

const AnalyticsPage = () => {
    const [days, setDays] = useState(30);

    const trendData = [
        { date: "MAR 18", count: 85 },
        { date: "MAR 19", count: 88 },
        { date: "MAR 20", count: 92 },
        { date: "MAR 21", count: 75 },
        { date: "MAR 22", count: 60 },
        { date: "MAR 23", count: 95 },
        { date: "MAR 24", count: 98 },
        { date: "MAR 25", count: 110 },
    ];

    const hourlyHeatmap = [
        { hour: "08:00", value: 12 },
        { hour: "09:00", value: 45 },
        { hour: "10:00", value: 68 },
        { hour: "11:00", value: 25 },
        { hour: "12:00", value: 10 },
        { hour: "13:00", value: 5 },
        { hour: "14:00", value: 8 },
        { hour: "15:00", value: 15 },
        { hour: "16:00", value: 12 },
        { hour: "17:00", value: 20 },
    ];

    const statusData = [
        { name: "VERIFIED", value: 85, color: "#10b981" },
        { name: "SPOOF", value: 10, color: "#f59e0b" },
        { name: "FAILED", value: 5, color: "#ef4444" },
    ];

    return (
        <div className="space-y-8 animate-fade-in font-sans pb-10">
            {/* Action Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#4285F4]/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-110" />
                 <div className="space-y-1 relative z-10 text-left">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tighter uppercase italic">Neural Recognition Trends</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight italic">Deep forensics on workspace identity <span className="text-[#4285F4]">security nodes</span>.</p>
                 </div>
                 
                 <div className="flex items-center gap-4 relative z-10">
                    <select 
                        value={days}
                        onChange={(e) => setDays(Number(e.target.value))}
                        className="bg-white border border-gray-200 rounded-2xl px-6 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-50 hover:shadow-sm transition-all outline-none cursor-pointer italic"
                    >
                        <option value={7}>WINDOW: 07 DAYS</option>
                        <option value={30}>WINDOW: 30 DAYS</option>
                        <option value={90}>WINDOW: 90 DAYS</option>
                    </select>
                    <button className="flex items-center gap-3 px-8 py-4 bg-[#4285F4] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#1967D2] transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                        <Download size={16} />
                        Sync Data Store
                    </button>
                 </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Trend Chart */}
                <div className="xl:col-span-2 bg-white border border-gray-200 p-10 rounded-[40px] space-y-8 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#E8F0FE] text-[#4285F4] rounded-2xl shadow-sm"><TrendingUp size={24} strokeWidth={2.5} /></div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight italic">Workforce Presence Scaling</h3>
                    </div>
                    <div className="h-96 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4285F4" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f4" vertical={false} />
                                <XAxis dataKey="date" stroke="#9aa0a6" fontSize={10} fontWeight="700" tickLine={false} axisLine={false} />
                                <YAxis stroke="#9aa0a6" fontSize={10} fontWeight="700" tickLine={false} axisLine={false} />
                                <Tooltip 
                                    contentStyle={{ background: '#ffffff', border: '1px solid #e8eaed', borderRadius: '16px', fontSize: '10px', fontWeight: '900', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#4285F4' }}
                                />
                                <Area type="monotone" dataKey="count" stroke="#4285F4" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Doughnut */}
                <div className="bg-white border border-gray-200 p-10 rounded-[40px] space-y-8 flex flex-col items-center shadow-sm hover:shadow-lg transition-all">
                    <div className="w-full flex items-center gap-4">
                        <div className="p-3 bg-[#E6F4EA] text-[#137333] rounded-2xl shadow-sm"><Activity size={24} strokeWidth={2.5} /></div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight italic">Biometric Integrity</h3>
                    </div>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    innerRadius={70}
                                    outerRadius={90}
                                    paddingAngle={8}
                                    dataKey="value"
                                    cornerRadius={4}
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Score</span>
                            <span className="text-4xl font-black text-gray-900 italic tracking-tighter">99.8%</span>
                        </div>
                    </div>
                    <div className="w-full space-y-4 pt-4">
                        {statusData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-50">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full shadow-sm" style={{ background: item.color }}></div>
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.name}</span>
                                </div>
                                <span className="text-sm font-bold text-gray-700 tabular-nums">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Peak Performance Map */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 {/* Hourly Heatmap */}
                <div className="lg:col-span-2 bg-white border border-gray-200 p-12 rounded-[56px] space-y-8 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-[#FEF7E0] text-[#B06000] rounded-2xl shadow-sm"><BarChart3 size={24} strokeWidth={2.5} /></div>
                        <h3 className="text-xl font-medium text-gray-900 tracking-tight italic">Neural Gateway Throughput</h3>
                    </div>
                    <div className="grid grid-cols-5 md:grid-cols-10 gap-6 px-2">
                        {hourlyHeatmap.map((item) => {
                            const intensity = Math.min(item.value / 70, 1);
                            return (
                                <div key={item.hour} className="flex flex-col items-center gap-4 group">
                                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity italic">{item.hour}</div>
                                    <div 
                                        className="w-full aspect-square rounded-[24px] transition-all hover:scale-110 flex items-center justify-center border border-gray-100 shadow-sm relative group cursor-pointer"
                                        style={{ 
                                            background: `rgba(66, 133, 244, ${intensity * 0.15 + 0.05})`,
                                        }}
                                    >
                                        <div className="text-[11px] font-black text-[#1967D2] opacity-40 group-hover:opacity-100 transition-opacity tabular-nums">
                                            {item.value}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Micro Analytics Card */}
                <div className="bg-[#4285F4] p-12 rounded-[56px] shadow-xl shadow-blue-500/20 space-y-10 relative overflow-hidden group cursor-default">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform group-hover:scale-110" />
                     <div className="space-y-4 relative z-10 text-left">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                            <Target className="text-white" size={24} />
                        </div>
                        <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-tight">Identity Prediction Loop</h4>
                        <p className="text-white/60 text-sm font-medium italic leading-relaxed">System forecasts a <span className="text-white font-bold underline">12% growth</span> in workforce density across Global Node clusters this quarter.</p>
                     </div>
                     <button className="w-full py-5 bg-white text-[#4285F4] font-black text-[10px] uppercase tracking-[0.3em] rounded-full hover:scale-105 transition-all shadow-xl shadow-black/10 italic">
                        Deploy Scaling Engine
                     </button>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;

import React from "react";

const AttendanceFeed = ({ records }: { records: any[] }) => {
    return (
        <div className="bg-[#15151a] border border-[#26262e] rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6 border-b border-[#26262e] flex items-center justify-between">
                <h3 className="font-semibold text-lg">Real-time Attendance Feed</h3>
                <span className="text-xs px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full border border-blue-500/20">Active</span>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#0a0a0c] text-gray-500 text-xs uppercase tracking-wider">
                            <th className="px-6 py-4 font-semibold">User</th>
                            <th className="px-6 py-4 font-semibold">Time</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold">Device</th>
                            <th className="px-6 py-4 font-semibold text-right">Confidence</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#26262e]">
                        {records.map((record, idx) => (
                            <tr key={idx} className="hover:bg-[#26262e]/20 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-500 flex items-center justify-center font-bold text-xs">
                                            {record.userName[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{record.userName}</p>
                                            <p className="text-xs text-gray-500">@{record.username}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm text-gray-300">{new Date(record.time).toLocaleTimeString()}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={record.status} />
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm text-gray-500">{record.deviceId}</p>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <div className="w-16 h-1.5 rounded-full bg-[#0a0a0c] overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${record.confidence > 0.9 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                                                style={{ width: `${record.confidence * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-xs font-mono text-gray-400">{(record.confidence * 100).toFixed(1)}%</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }: { status: string }) => {
    const map: any = {
        PRESENT: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
        LATE: "bg-amber-500/10 text-amber-500 border-amber-500/20",
        MISMATCH: "bg-rose-500/10 text-rose-500 border-rose-500/20",
        SUSPICIOUS: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${map[status] || map.PRESENT}`}>
            {status}
        </span>
    );
};

export default AttendanceFeed;

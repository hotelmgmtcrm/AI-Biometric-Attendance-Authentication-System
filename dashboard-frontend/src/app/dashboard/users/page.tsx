"use client";
import React, { useState, useEffect } from "react";
import { UserPlus, Search, Edit3, Trash2, Mail, Shield, UserX, CheckCircle, RefreshCw } from "lucide-react";

interface UserRecord {
    id: number;
    fullName: string;
    username: string;
    email: string;
    role: string;
}

const UsersPage = () => {
    const [users, setUsers] = useState<UserRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [enrollLoading, setEnrollLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        username: "",
        email: "",
        role: "USER"
    });

    const fetchUsers = async () => {
        setLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://localhost:8080/api/public/users", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setUsers(Array.isArray(data) ? data : []);
            } else {
                const errData = await res.json().catch(() => ({}));
                setError(errData.error || "Workspace identity synchronization failed.");
            }
        } catch (err) {
            setError("Cloud Nodes unreachable. Check your connectivity.");
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (e: React.FormEvent) => {
        e.preventDefault();
        setEnrollLoading(true);
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://localhost:8080/api/users", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setIsModalOpen(false);
                setFormData({ fullName: "", username: "", email: "", role: "USER" });
                fetchUsers();
            } else {
                const err = await res.json();
                alert(err.error || "Enrollment failed.");
            }
        } catch (err) {
            alert("Network error during enrollment.");
        } finally {
            setEnrollLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(u => 
        u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase()) ||
        u.username?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in font-sans">
            {/* Header section with Enroll button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#4285F4]/5 rounded-full blur-3xl -mr-32 -mt-32" />
                 <div className="space-y-1 relative z-10">
                    <h2 className="text-3xl font-medium text-gray-900 tracking-tight">Staff Management</h2>
                    <p className="text-gray-500 text-sm font-medium tracking-tight italic">Provision and manage secure access for <span className="text-[#4285F4]">Cloud Workspace</span> identities.</p>
                 </div>
                 
                 <div className="flex items-center gap-4 relative z-10">
                    <div className="relative group">
                        <Search className="absolute left-6 top-4.5 text-gray-400 group-focus-within:text-[#4285F4] transition-colors" size={18} />
                        <input 
                            type="text" 
                            placeholder="Find staff members..." 
                            className="bg-[#F1F3F4] border-none rounded-full pl-16 pr-6 py-4 text-sm font-medium w-80 focus:bg-white focus:ring-1 focus:ring-[#4285F4]/30 transition-all outline-none shadow-sm"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button 
                        onClick={fetchUsers}
                        className="p-4 bg-gray-50 text-gray-400 rounded-full hover:bg-[#E8F0FE] hover:text-[#4285F4] transition-all shadow-sm"
                    >
                        <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
                    </button>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-[#4285F4] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#1967D2] transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                    >
                        <UserPlus size={18} />
                        Enroll Identity
                    </button>
                 </div>
            </div>

            {/* Error handling component */}
            {error && (
                <div className="p-6 bg-red-50 border border-red-100 rounded-3xl text-red-600 text-sm font-medium flex items-center justify-between">
                    <span>{error}</span>
                    <button onClick={fetchUsers} className="text-xs font-bold underline uppercase tracking-widest">Retry Sync</button>
                </div>
            )}

            {/* Main table component */}
            <div className="bg-white border border-gray-200 rounded-[40px] overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] border-b border-gray-100 italic font-black">
                            <th className="px-10 py-6">Staff Profile</th>
                            <th className="px-10 py-6">Privilege Level</th>
                            <th className="px-10 py-6">Identity Metrics</th>
                            <th className="px-10 py-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading && users.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-10 py-32 text-center text-gray-400 font-medium">
                                    Synchronizing workspace directory...
                                </td>
                            </tr>
                        ) : filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-10 py-32 text-center text-gray-400 font-medium">
                                    No identity records found in this cluster.
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="group hover:bg-gray-50 transition-all cursor-default">
                                    <td className="px-10 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 bg-white border border-gray-200 rounded-2xl flex items-center justify-center font-bold text-xl text-blue-500 shadow-sm transition-transform group-hover:scale-105">
                                                {user.fullName?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 group-hover:text-[#4285F4] transition-colors tracking-tight italic text-lg">{user.fullName || 'Anonymous User'}</div>
                                                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                                                    <Mail size={12} className="opacity-40" />
                                                    {user.email || user.username || 'No Identity Pointer'}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6">
                                        <span className={`text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-full bg-gray-100 border border-gray-100 text-gray-600 uppercase italic shadow-sm`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-10 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-1.5 rounded-full bg-[#E6F4EA] text-[#137333]`}>
                                                <CheckCircle size={14} />
                                            </div>
                                            <span className={`text-[10px] font-bold uppercase tracking-widest text-[#137333]`}>
                                                ENROLLED
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all delay-100">
                                            <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#4285F4] hover:shadow-sm transition-all shadow-sm">
                                                <Edit3 size={16} />
                                            </button>
                                            <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#DB4437] hover:shadow-sm transition-all shadow-sm">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Enrollment Modal - Google Material Inspired */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-fade-in">
                    <div className="bg-white w-full max-w-lg rounded-[48px] shadow-2xl border border-gray-100 overflow-hidden animate-slide-up">
                        <div className="p-10 space-y-8">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-medium text-gray-900 tracking-tight">Enroll New Identity</h3>
                                <p className="text-gray-500 text-sm italic">Provision a new cryptographic worker identity for the current node.</p>
                            </div>

                            <form onSubmit={handleEnroll} className="space-y-6">
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4 italic">Full Legal Name</label>
                                        <input 
                                            required
                                            type="text" 
                                            className="w-full bg-[#F1F3F4] border-none rounded-3xl px-6 py-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-[#4285F4]/20 transition-all outline-none"
                                            placeholder="e.g. Alexander Pierce"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4 italic">Cloud ID</label>
                                            <input 
                                                required
                                                type="text" 
                                                className="w-full bg-[#F1F3F4] border-none rounded-3xl px-6 py-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-[#4285F4]/20 transition-all outline-none"
                                                placeholder="alexp01"
                                                value={formData.username}
                                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4 italic">Security Role</label>
                                            <select 
                                                className="w-full bg-[#F1F3F4] border-none rounded-3xl px-6 py-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-[#4285F4]/20 transition-all outline-none appearance-none"
                                                value={formData.role}
                                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                                            >
                                                <option value="USER">Standard User</option>
                                                <option value="ORG_ADMIN">Node Manager</option>
                                                <option value="SUPER_ADMIN">Cloud Architect</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4 italic">Workspace Email</label>
                                        <input 
                                            required
                                            type="email" 
                                            className="w-full bg-[#F1F3F4] border-none rounded-3xl px-6 py-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-[#4285F4]/20 transition-all outline-none"
                                            placeholder="alex@workspace.ai"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4">
                                    <button 
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-8 py-4 bg-gray-50 text-gray-600 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-gray-100 transition-all italic"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        disabled={enrollLoading}
                                        className="flex-1 px-8 py-4 bg-[#4285F4] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#1967D2] transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {enrollLoading ? (
                                            <RefreshCw size={16} className="animate-spin" />
                                        ) : (
                                            <CheckCircle size={16} />
                                        )}
                                        Commit Access
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            
            <div className="p-10 text-center opacity-40">
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] italic">BioTrack Identity Service • Managed Workspace</span>
            </div>
        </div>
    );
};

export default UsersPage;

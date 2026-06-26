'use client';

import { useState, useEffect } from 'react';
import { Plus, ShirtIcon, IndianRupee, Package, X, Pencil, Trash2, Check, BarChart3, UserCheck, UserX, CalendarDays } from 'lucide-react';

type InstiProfile = {
    uniqueId: string;
    instiName: string;
    instiType: string;
    headName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    trainerId?: string;
    trainerName?: string;
    createdAt: string;
    isProfileComplete: boolean;
};

type UniformOrder = {
    id: string;
    studentName: string;
    className: string;
    quantity: number;
    uniformType: string;
    size: string;
    amount: number;
    status: string;
    createdAt: string;
};

type AmountEntry = {
    id: string;
    type: string;
    amount: number;
    description: string;
    collectedFrom: string;
    createdAt: string;
};

export default function InstiDashboard() {
    const [profile, setProfile] = useState<InstiProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    const [uniformOrders, setUniformOrders] = useState<UniformOrder[]>([]);
    const [showUniformModal, setShowUniformModal] = useState(false);
    const [uniformForm, setUniformForm] = useState({ studentName: '', className: '', quantity: '1', uniformType: '', size: '', amount: '' });
    const [uniformLoading, setUniformLoading] = useState(false);
    const [editingUniformId, setEditingUniformId] = useState<string | null>(null);
    const [editUniformData, setEditUniformData] = useState<any>();

    const [collections, setCollections] = useState<AmountEntry[]>([]);
    const [showCollectionModal, setShowCollectionModal] = useState(false);
    const [collectionForm, setCollectionForm] = useState({ type: '', amount: '', description: '', collectedFrom: '' });
    const [collectionLoading, setCollectionLoading] = useState(false);
    const [editingCollectionId, setEditingCollectionId] = useState<string | null>(null);
    const [editCollectionData, setEditCollectionData] = useState<any>();

    const [attendanceSummary, setAttendanceSummary] = useState<any>(null);
    const [attendanceLoading, setAttendanceLoading] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/insti/me');
                if (res.ok) { setProfile(await res.json()); }
            } catch (error) { console.error('Failed to fetch institutional profile', error); }
            finally { setLoading(false); }
        };
        fetchProfile();
    }, []);

    const fetchUniforms = async () => {
        try {
            const res = await fetch('/api/insti/uniforms');
            if (res.ok) setUniformOrders(await res.json());
        } catch (e) { console.error(e); }
    };

    const fetchCollections = async () => {
        try {
            const res = await fetch('/api/insti/collections');
            if (res.ok) setCollections(await res.json());
        } catch (e) { console.error(e); }
    };

    useEffect(() => {
        if (profile) {
            fetchUniforms();
            fetchCollections();
            
            setAttendanceLoading(true);
            fetch('/api/insti/attendance')
                .then(res => res.ok ? res.json() : null)
                .then(data => { if (data) setAttendanceSummary(data); })
                .catch(console.error)
                .finally(() => setAttendanceLoading(false));
        }
    }, [profile]);

    const handleUniformSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setUniformLoading(true);
        try {
            const res = await fetch('/api/insti/uniforms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(uniformForm) });
            if (res.ok) { setShowUniformModal(false); setUniformForm({ studentName: '', className: '', quantity: '1', uniformType: '', size: '', amount: '' }); fetchUniforms(); }
        } catch (e) { console.error(e); }
        setUniformLoading(false);
    };

    const startEditUniform = (order: UniformOrder) => {
        setEditingUniformId(order.id);
        setEditUniformData({ studentName: order.studentName, className: order.className, quantity: order.quantity, uniformType: order.uniformType, size: order.size || '', amount: order.amount, status: order.status });
    };

    const saveEditUniform = async (id: string) => {
        try {
            const res = await fetch(`/api/insti/uniforms/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...editUniformData, quantity: Number(editUniformData.quantity), amount: Number(editUniformData.amount) }) });
            if (res.ok) { setEditingUniformId(null); fetchUniforms(); }
        } catch (e) { console.error(e); }
    };

    const deleteUniform = async (id: string) => {
        if (!confirm('Delete this uniform order?')) return;
        try {
            const res = await fetch(`/api/insti/uniforms/${id}`, { method: 'DELETE' });
            if (res.ok) fetchUniforms();
        } catch (e) { console.error(e); }
    };

    const handleCollectionSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setCollectionLoading(true);
        try {
            const res = await fetch('/api/insti/collections', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(collectionForm) });
            if (res.ok) { setShowCollectionModal(false); setCollectionForm({ type: '', amount: '', description: '', collectedFrom: '' }); fetchCollections(); }
        } catch (e) { console.error(e); }
        setCollectionLoading(false);
    };

    const startEditCollection = (entry: AmountEntry) => {
        setEditingCollectionId(entry.id);
        setEditCollectionData({ type: entry.type, amount: entry.amount, description: entry.description || '', collectedFrom: entry.collectedFrom || '' });
    };

    const saveEditCollection = async (id: string) => {
        try {
            const res = await fetch(`/api/insti/collections/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...editCollectionData, amount: Number(editCollectionData.amount) }) });
            if (res.ok) { setEditingCollectionId(null); fetchCollections(); }
        } catch (e) { console.error(e); }
    };

    const deleteCollection = async (id: string) => {
        if (!confirm('Delete this collection entry?')) return;
        try {
            const res = await fetch(`/api/insti/collections/${id}`, { method: 'DELETE' });
            if (res.ok) fetchCollections();
        } catch (e) { console.error(e); }
    };

    if (loading) return <div className="text-gray-400 font-medium">Loading overview...</div>;
    if (!profile) return null;

    const formatDate = (date: Date) => date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
    const formatTime = (date: Date) => date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
    const totalUniformAmount = uniformOrders.reduce((s, o) => s + o.amount, 0);
    const totalCollectedAmount = collections.reduce((s, c) => s + c.amount, 0);

    const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all";

    return (
        <div className="space-y-6 relative">
            
            <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold text-gray-900 leading-tight">{profile.instiName}</h1>
                    <p className="text-sm text-gray-500">Welcome to the HSGA Institutional Management Portal.</p>
                </div>
                <div className="md:text-right space-y-2">
                    <div className="flex flex-col md:items-end">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{formatDate(currentTime)}</p>
                        <p className="text-xl font-bold text-gray-900">{formatTime(currentTime)}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-orange-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Verification Status</p>
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${profile.status === 'APPROVED' ? 'bg-green-500' : profile.status === 'PENDING' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                        <span className="font-bold text-gray-900 text-sm tracking-tight">{profile.status}</span>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-orange-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Institutional ID</p>
                    <p className="font-mono font-bold text-orange-600 text-sm">{profile.uniqueId}</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-orange-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Assigned Trainer</p>
                    <p className="font-bold text-gray-900 text-sm truncate">{profile.trainerName || profile.trainerId || 'Not Assigned'}</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-orange-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">District</p>
                    <p className="font-bold text-gray-900 text-sm">{profile.district}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-xl border border-indigo-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center"><ShirtIcon className="w-4 h-4 text-indigo-600" /></div>
                        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Total Uniform Orders</p>
                    </div>
                    <p className="text-2xl font-black text-indigo-900">{uniformOrders.length}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-5 rounded-xl border border-emerald-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-emerald-600" /></div>
                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Uniform Amount</p>
                    </div>
                    <p className="text-2xl font-black text-emerald-900">₹{totalUniformAmount.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-xl border border-amber-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-amber-600" /></div>
                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Total Collected</p>
                    </div>
                    <p className="text-2xl font-black text-amber-900">₹{totalCollectedAmount.toLocaleString()}</p>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#000080]" /> Student Attendance
                </h2>

                {attendanceLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="w-6 h-6 border-3 border-orange-500 border-t-transparent animate-spin rounded-full"></div>
                    </div>
                ) : attendanceSummary ? (
                    <div className="space-y-4">
                        
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100 shadow-sm">
                                <div className="flex items-center gap-2 mb-2">
                                    <BarChart3 className="w-4 h-4 text-[#000080]" />
                                    <span className="text-[9px] font-black text-[#000080] uppercase tracking-widest">Overall %</span>
                                </div>
                                <p className="text-3xl font-black text-[#000080]">{attendanceSummary.summary.percentage}%</p>
                            </div>
                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100 shadow-sm">
                                <div className="flex items-center gap-2 mb-2">
                                    <UserCheck className="w-4 h-4 text-green-600" />
                                    <span className="text-[9px] font-black text-green-600 uppercase tracking-widest">Present</span>
                                </div>
                                <p className="text-3xl font-black text-green-700">{attendanceSummary.summary.present}</p>
                            </div>
                            <div className="bg-gradient-to-br from-red-50 to-rose-50 p-5 rounded-xl border border-red-100 shadow-sm">
                                <div className="flex items-center gap-2 mb-2">
                                    <UserX className="w-4 h-4 text-red-500" />
                                    <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Absent</span>
                                </div>
                                <p className="text-3xl font-black text-red-600">{attendanceSummary.summary.absent}</p>
                            </div>
                            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-5 rounded-xl border border-yellow-100 shadow-sm">
                                <div className="flex items-center gap-2 mb-2">
                                    <CalendarDays className="w-4 h-4 text-yellow-600" />
                                    <span className="text-[9px] font-black text-yellow-600 uppercase tracking-widest">On Leave</span>
                                </div>
                                <p className="text-3xl font-black text-yellow-700">{attendanceSummary.summary.leave}</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-50 to-slate-50 p-5 rounded-xl border border-gray-200 shadow-sm">
                                <div className="flex items-center gap-2 mb-2">
                                    <CalendarDays className="w-4 h-4 text-gray-500" />
                                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Total Records</span>
                                </div>
                                <p className="text-3xl font-black text-gray-700">{attendanceSummary.summary.total}</p>
                            </div>
                        </div>

                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Overall Attendance Rate</span>
                                <span className="text-lg font-black text-[#000080]">{attendanceSummary.summary.percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-4">
                                <div
                                    className={`h-4 rounded-full transition-all duration-500 ${attendanceSummary.summary.percentage >= 75 ? 'bg-green-500' : attendanceSummary.summary.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                    style={{ width: `${attendanceSummary.summary.percentage}%` }}
                                ></div>
                            </div>
                        </div>

                        {Object.keys(attendanceSummary.byDate).length > 0 && (
                            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50 border-b border-gray-100">
                                            <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-green-500 uppercase tracking-widest text-center">Present</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-red-500 uppercase tracking-widest text-center">Absent</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-yellow-500 uppercase tracking-widest text-center">Leave</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-[#000080] uppercase tracking-widest text-center">Attendance %</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {Object.entries(attendanceSummary.byDate)
                                            .sort(([a], [b]) => b.localeCompare(a))
                                            .map(([date, data]: [string, any]) => (
                                                <tr key={date} className="hover:bg-gray-50/30 transition-colors">
                                                    <td className="px-4 py-3 text-xs font-bold text-gray-900">{date}</td>
                                                    <td className="px-4 py-3 text-xs font-black text-green-600 text-center">{data.present}</td>
                                                    <td className="px-4 py-3 text-xs font-black text-red-500 text-center">{data.absent}</td>
                                                    <td className="px-4 py-3 text-xs font-black text-yellow-600 text-center">{data.leave}</td>
                                                    <td className="px-4 py-3 text-center">
                                                        <span className={`px-3 py-1 rounded-md text-[10px] font-black ${data.percentage >= 75 ? 'bg-green-100 text-green-700' : data.percentage >= 50 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                                            {data.percentage}%
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="bg-white border border-gray-100 rounded-xl p-8 text-center shadow-sm">
                        <BarChart3 className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">No attendance data recorded yet</p>
                        <p className="text-gray-300 text-[10px] mt-1">Attendance will appear here once marked by your assigned trainer</p>
                    </div>
                )}
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Uniform Orders</h2>
                    <button onClick={() => setShowUniformModal(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg bg-[#000080] text-white hover:bg-orange-600 shadow-blue-100">
                        <Plus className="w-4 h-4" /> Add Order
                    </button>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse border border-gray-200">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-200">
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Student Name</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Class</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Uniform Type</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Size</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Qty</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Amount (₹)</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Status</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Date</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {uniformOrders.map((o) => (
                                    <tr key={o.id} className="hover:bg-orange-50/20 transition-all">
                                        {editingUniformId === o.id ? (
                                            <>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editUniformData.studentName} onChange={(e) => setEditUniformData({ ...editUniformData, studentName: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editUniformData.className} onChange={(e) => setEditUniformData({ ...editUniformData, className: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editUniformData.uniformType} onChange={(e) => setEditUniformData({ ...editUniformData, uniformType: e.target.value })}>
                                                        <option value="Full Set">Full Set</option><option value="Shirt">Shirt</option><option value="Pants">Pants</option><option value="Belt">Belt</option><option value="Cap">Cap</option><option value="Scarf">Scarf</option><option value="Shoes">Shoes</option><option value="Other">Other</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editUniformData.size} onChange={(e) => setEditUniformData({ ...editUniformData, size: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input type="number" min="1" className={inputCls} value={editUniformData.quantity} onChange={(e) => setEditUniformData({ ...editUniformData, quantity: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input type="number" className={inputCls} value={editUniformData.amount} onChange={(e) => setEditUniformData({ ...editUniformData, amount: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editUniformData.status} onChange={(e) => setEditUniformData({ ...editUniformData, status: e.target.value })}>
                                                        <option value="ORDERED">ORDERED</option><option value="DELIVERED">DELIVERED</option>
                                                    </select>
                                                </td>
                                                <td className="px-4 py-3 text-xs font-bold text-gray-500 border border-gray-200">{new Date(o.createdAt).toLocaleDateString()}</td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <div className="flex items-center gap-1">
                                                        <button onClick={() => saveEditUniform(o.id)} className="p-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"><Check className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => setEditingUniformId(null)} className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"><X className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-900 border border-gray-200">{o.studentName}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{o.className}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{o.uniformType}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{o.size || '-'}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{o.quantity}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-emerald-700 border border-gray-200">₹{o.amount.toLocaleString()}</td>
                                                <td className="px-4 py-3.5 border border-gray-200">
                                                    <span className={`px-2 py-1 rounded-md text-[10px] font-black ${o.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span>
                                                </td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-500 border border-gray-200">{new Date(o.createdAt).toLocaleDateString()}</td>
                                                <td className="px-4 py-3.5 border border-gray-200">
                                                    <div className="flex items-center gap-1">
                                                        <button onClick={() => startEditUniform(o)} className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => deleteUniform(o.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                                {uniformOrders.length === 0 && (
                                    <tr><td colSpan={9} className="px-5 py-10 text-center">
                                        <div className="flex flex-col items-center"><Package className="w-10 h-10 text-gray-200 mb-2" /><p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No uniform orders yet</p></div>
                                    </td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Amount Collected</h2>
                    <button onClick={() => setShowCollectionModal(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg bg-[#000080] text-white hover:bg-orange-600 shadow-blue-100">
                        <Plus className="w-4 h-4" /> Add Entry
                    </button>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse border border-gray-200">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-200">
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Type</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Amount (₹)</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Description</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Collected From</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Date</th>
                                    <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-200">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {collections.map((c) => (
                                    <tr key={c.id} className="hover:bg-orange-50/20 transition-all">
                                        {editingCollectionId === c.id ? (
                                            <>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editCollectionData.type} onChange={(e) => setEditCollectionData({ ...editCollectionData, type: e.target.value })}>
                                                        <option value="Uniform Fee">Uniform Fee</option><option value="Registration Fee">Registration Fee</option><option value="Membership Fee">Membership Fee</option><option value="Event Fee">Event Fee</option><option value="Camp Fee">Camp Fee</option><option value="Badge Fee">Badge Fee</option><option value="Other">Other</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200"><input type="number" className={inputCls} value={editCollectionData.amount} onChange={(e) => setEditCollectionData({ ...editCollectionData, amount: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editCollectionData.description} onChange={(e) => setEditCollectionData({ ...editCollectionData, description: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editCollectionData.collectedFrom} onChange={(e) => setEditCollectionData({ ...editCollectionData, collectedFrom: e.target.value })} /></td>
                                                <td className="px-4 py-3 text-xs font-bold text-gray-500 border border-gray-200">{new Date(c.createdAt).toLocaleDateString()}</td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <div className="flex items-center gap-1">
                                                        <button onClick={() => saveEditCollection(c.id)} className="p-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"><Check className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => setEditingCollectionId(null)} className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"><X className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-900 border border-gray-200">{c.type}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-emerald-700 border border-gray-200">₹{c.amount.toLocaleString()}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{c.description || '-'}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-600 border border-gray-200">{c.collectedFrom || '-'}</td>
                                                <td className="px-4 py-3.5 text-xs font-bold text-gray-500 border border-gray-200">{new Date(c.createdAt).toLocaleDateString()}</td>
                                                <td className="px-4 py-3.5 border border-gray-200">
                                                    <div className="flex items-center gap-1">
                                                        <button onClick={() => startEditCollection(c)} className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => deleteCollection(c.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                                {collections.length === 0 && (
                                    <tr><td colSpan={6} className="px-5 py-10 text-center">
                                        <div className="flex flex-col items-center"><IndianRupee className="w-10 h-10 text-gray-200 mb-2" /><p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No collections yet</p></div>
                                    </td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {!profile.status && profile.status !== 'APPROVED' && (
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg h-fit text-blue-600 flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-[10px] font-bold text-blue-900 uppercase tracking-widest">Administrative Note</h3>
                        <p className="text-sm text-blue-800/80 leading-relaxed font-medium">Your institutional registration is under review.</p>
                    </div>
                </div>
            )}

            {showUniformModal && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-[#000080] p-6 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-black uppercase tracking-tight">Add Uniform Order</h3>
                                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest">Record a student uniform order</p>
                            </div>
                            <button onClick={() => setShowUniformModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleUniformSubmit} className="p-8 space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5 col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Student Name *</label>
                                    <input required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={uniformForm.studentName} onChange={(e) => setUniformForm({ ...uniformForm, studentName: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Class</label>
                                    <input className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={uniformForm.className} onChange={(e) => setUniformForm({ ...uniformForm, className: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Uniform Type *</label>
                                    <select required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={uniformForm.uniformType} onChange={(e) => setUniformForm({ ...uniformForm, uniformType: e.target.value })}>
                                        <option value="">Select Type</option><option value="Full Set">Full Set</option><option value="Shirt">Shirt</option><option value="Pants">Pants</option><option value="Belt">Belt</option><option value="Cap">Cap</option><option value="Scarf">Scarf</option><option value="Shoes">Shoes</option><option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Size</label>
                                    <input className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" placeholder="e.g. M, L, XL" value={uniformForm.size} onChange={(e) => setUniformForm({ ...uniformForm, size: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Quantity</label>
                                    <input type="number" min="1" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={uniformForm.quantity} onChange={(e) => setUniformForm({ ...uniformForm, quantity: e.target.value })} />
                                </div>
                                <div className="space-y-1.5 col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Amount (₹)</label>
                                    <input type="number" min="0" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={uniformForm.amount} onChange={(e) => setUniformForm({ ...uniformForm, amount: e.target.value })} />
                                </div>
                            </div>
                            <button type="submit" disabled={uniformLoading} className="w-full bg-gray-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl disabled:opacity-50">
                                {uniformLoading ? 'Saving...' : 'Add Uniform Order'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {showCollectionModal && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
                        <div className="bg-orange-600 p-6 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-black uppercase tracking-tight">Add Amount Entry</h3>
                                <p className="text-[10px] font-bold text-orange-100 uppercase tracking-widest">Record a fee collection</p>
                            </div>
                            <button onClick={() => setShowCollectionModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleCollectionSubmit} className="p-8 space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5 col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Fee Type *</label>
                                    <select required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={collectionForm.type} onChange={(e) => setCollectionForm({ ...collectionForm, type: e.target.value })}>
                                        <option value="">Select Type</option><option value="Uniform Fee">Uniform Fee</option><option value="Registration Fee">Registration Fee</option><option value="Membership Fee">Membership Fee</option><option value="Event Fee">Event Fee</option><option value="Camp Fee">Camp Fee</option><option value="Badge Fee">Badge Fee</option><option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Amount (₹) *</label>
                                    <input type="number" min="0" required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={collectionForm.amount} onChange={(e) => setCollectionForm({ ...collectionForm, amount: e.target.value })} />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Collected From</label>
                                    <input className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" placeholder="Student name or General" value={collectionForm.collectedFrom} onChange={(e) => setCollectionForm({ ...collectionForm, collectedFrom: e.target.value })} />
                                </div>
                                <div className="space-y-1.5 col-span-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Description</label>
                                    <textarea rows={2} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all" value={collectionForm.description} onChange={(e) => setCollectionForm({ ...collectionForm, description: e.target.value })} />
                                </div>
                            </div>
                            <button type="submit" disabled={collectionLoading} className="w-full bg-gray-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl disabled:opacity-50">
                                {collectionLoading ? 'Saving...' : 'Add Collection Entry'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

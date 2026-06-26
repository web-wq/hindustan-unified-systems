'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Search, Mail, Phone, Clock } from 'lucide-react';

type TrainerRegistration = {
    id: string;
    uniqueId: string;
    fullName: string;
    phoneNo: string;
    email: string;
    role: string;
    department: string;
    district: string;
    status: string;
    createdAt: string;
    isProfileComplete: boolean;
};

export default function DocApprovals() {
    const [registrations, setRegistrations] = useState<TrainerRegistration[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            const res = await fetch('/api/doc/trainers');
            if (res.ok) {
                const data = await res.json();
                setRegistrations(data);
            }
        } catch (error) {
            console.error('Failed to fetch', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, status: 'APPROVED' | 'DECLINED') => {
        if (!confirm(`Are you sure you want to ${status.toLowerCase()} this applicant?`)) return;

        setActionLoading(id);
        try {
            const res = await fetch('/api/doc/trainers', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status }),
            });
            if (res.ok) {
                setRegistrations(prev =>
                    prev.filter(r => r.id !== id)
                );
            }
        } catch (error) {
            console.error('Failed to update status', error);
        } finally {
            setActionLoading(null);
        }
    };

    const filteredRegs = registrations.filter(reg =>
        reg.status === 'PENDING' &&
        (reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            reg.uniqueId.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8 font-sans">
            {/* Simple Header */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-slate-900">Pending Approvals</h1>
                    <p className="text-sm text-slate-500 font-medium">Verify and process new trainer applications</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search applications..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD700] w-full md:w-64"
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                    <p className="text-sm font-bold text-slate-400">Loading applications...</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                <th className="px-6 py-4">Submission Date</th>
                                <th className="px-6 py-4">Applicant</th>
                                <th className="px-6 py-4">Role / Dept</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredRegs.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-20 text-center text-sm text-slate-400 font-medium italic">
                                        No pending approvals at the moment.
                                    </td>
                                </tr>
                            ) : (
                                filteredRegs.map((reg) => (
                                    <tr key={reg.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                                <Clock className="w-3 h-3 text-amber-500" />
                                                {new Date(reg.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-bold text-slate-900">{reg.fullName}</p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                                                    <Mail className="w-3 h-3" /> {reg.email}
                                                </div>
                                                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                                                    <Phone className="w-3 h-3" /> {reg.phoneNo}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-xs font-bold text-slate-800">{reg.role}</p>
                                            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">{reg.department}</p>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleStatusChange(reg.id, 'APPROVED')}
                                                    disabled={actionLoading === reg.id}
                                                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors disabled:opacity-50"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(reg.id, 'DECLINED')}
                                                    disabled={actionLoading === reg.id}
                                                    className="p-2 border border-rose-100 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Simple Information Footer */}
            <div className="p-6 bg-[#FFFBEB] rounded-2xl border border-amber-100">
                <h3 className="text-sm font-bold text-amber-900 mb-1">Important Note</h3>
                <p className="text-xs text-amber-800/70 font-medium leading-relaxed">
                    Once you approve an applicant, they will be moved to the Trainer Directory where you can view their complete personnel file and documents.
                </p>
            </div>
        </div>
    );
}

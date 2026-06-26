'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, CheckCircle2, XCircle, Clock, Trash2, Eye, ShieldCheck, Search, Building2, Landmark, GraduationCap, Briefcase, Award, Activity, Info, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type DocRegistration = {
    id: string;
    uniqueId: string;
    fullName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    createdAt: string;
};

export default function DocRegistrationAdmin() {
    const [registrations, setRegistrations] = useState<DocRegistration[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [selectedReg, setSelectedReg] = useState<DocRegistration | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            const res = await fetch('/api/forms/doc-registration');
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
        setActionLoading(id);
        try {
            const res = await fetch('/api/forms/doc-registration', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status }),
            });
            if (res.ok) {
                setRegistrations(prev =>
                    prev.map(r => r.id === id ? { ...r, status } : r)
                );
                if (selectedReg?.id === id) {
                    setSelectedReg(prev => prev ? { ...prev, status } : null);
                }
            }
        } catch (error) {
            console.error('Failed to update status', error);
        } finally {
            setActionLoading(null);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
            APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            DECLINED: 'bg-rose-50 text-rose-700 border-rose-200',
        };
        return (
            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-bold tracking-wider border  ${styles[status] || 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                {status}
            </span>
        );
    };

    const filteredRegs = registrations.filter(reg =>
        reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.uniqueId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-10 w-full px-2">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
                <div>
                    <h1 className="text-xl font-bold text-slate-900 tracking-tight">DOC <span className="text-indigo-600">Registry</span></h1>
                    <p className="text-[11px] font-bold text-slate-400  tracking-tight mt-1">District commissioner management</p>
                </div>
                <div className="relative w-full lg:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search DOCs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-50 border-none pl-10 pr-4 py-2.5 rounded-lg text-[12px] font-semibold text-slate-900 focus:ring-1 ring-indigo-500 transition-all placeholder:text-slate-400"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex items-center gap-4 text-slate-900 font-semibold p-20 bg-white rounded-lg border border-slate-100 shadow-sm justify-center">
                    <div className="w-6 h-6 border-3 border-indigo-600 border-t-transparent animate-spin rounded-lg"></div>
                    <span className="text-sm  tracking-tight">Loading DOCs...</span>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr className="text-[9px] font-bold text-slate-400  tracking-[0.2em]">
                                    <th className="px-6 py-4">Reference ID</th>
                                    <th className="px-6 py-4">DOC Information</th>
                                    <th className="px-6 py-4">District</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredRegs.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-10 py-32 text-center text-slate-400 font-semibold text-sm italic">
                                            No personnel records found in this category.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRegs.map((reg) => (
                                        <tr key={reg.id} className="hover:bg-slate-50/50 transition-all group">
                                            <td className="px-6 py-4">
                                                <span className="font-mono font-bold text-indigo-600 text-[10px] bg-indigo-50 px-2 py-0.5 rounded">
                                                    {reg.uniqueId}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-950 text-[12px] border-b-2 border-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                        {reg.fullName.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="text-[13px] font-bold text-slate-950 tracking-tight group-hover:text-indigo-600 transition-colors">{reg.fullName}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <p className="text-[9px] font-bold text-slate-400  tracking-tight">{reg.phoneNo}</p>
                                                            <span className="w-1 h-1 bg-slate-300 rounded-lg" />
                                                            <p className="text-[9px] font-bold text-indigo-500  tracking-tight">DOC</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1.5">
                                                    <MapPin className="w-3 h-3 text-slate-300" />
                                                    <span className="text-[12px] font-semibold text-slate-700">{reg.district}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{getStatusBadge(reg.status)}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => setSelectedReg(reg)}
                                                        className="px-4 py-1.5 bg-slate-950 text-white rounded-lg hover:bg-indigo-600 transition-all text-[10px] font-bold  tracking-tight shadow-sm"
                                                    >
                                                        Details
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <AnimatePresence>
                {selectedReg && (
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-lg[24px] shadow-2xl flex flex-col border border-slate-100"
                        >
                            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-lg z-10">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-indigo-50 rounded-lg">
                                        <Building2 className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-950 tracking-tight leading-none">DOC Profile</h2>
                                        <p className="text-[9px] font-bold text-slate-400  tracking-[0.2em] mt-1.5">{selectedReg.uniqueId} • HSGA Telangana</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedReg(null)}
                                    className="p-2 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-all"
                                >
                                    <XCircle className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-8">
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 bg-slate-950 rounded-lg[24px] text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-6 opacity-10 rotate-12">
                                        <ShieldCheck className="w-32 h-32" />
                                    </div>
                                    <div className="relative z-10 flex items-center gap-6">
                                        <div className="w-16 h-16 bg-white/10 rounded-lg[20px] backdrop-blur-xl flex items-center justify-center text-2xl font-bold border border-white/10">
                                            {selectedReg.fullName.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-[8px] font-bold tracking-[0.3em] text-indigo-300  mb-1">Registered Account</p>
                                            <h3 className="text-2xl font-bold tracking-tight">{selectedReg.fullName}</h3>
                                            <div className="mt-2.5 flex gap-2">
                                                <span className="text-[8px] font-bold bg-white/10 px-2 py-0.5 rounded-lg  tracking-tight border border-white/10">{selectedReg.status}</span>
                                                <span className="text-[8px] font-bold bg-indigo-500 px-2 py-0.5 rounded-lg  tracking-tight">ID: {selectedReg.uniqueId}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative z-10 flex gap-2">
                                        {selectedReg.status === 'PENDING' && (
                                            <>
                                                <button onClick={() => handleStatusChange(selectedReg.id, 'APPROVED')} className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-[10px] font-bold  tracking-tight transition-all">Approve</button>
                                                <button onClick={() => handleStatusChange(selectedReg.id, 'DECLINED')} className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 rounded-lg text-[10px] font-bold  tracking-tight transition-all">Decline</button>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-slate-50/50 p-8 rounded-lg[24px] border border-slate-100">
                                    <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                        <Info className="w-3.5 h-3.5 text-indigo-600" />
                                        Personal Details
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                                        <DetailItem label="Full Name" value={selectedReg.fullName} />
                                        <DetailItem label="Email ID" value={selectedReg.email} />
                                        <DetailItem label="Phone Line" value={selectedReg.phoneNo} />
                                        <DetailItem label="District" value={selectedReg.district} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function DetailItem({ label, value }: { label: string; value: any }) {
    return (
        <div className="transition-all group">
            <p className="text-[8px] font-bold text-slate-400  tracking-[0.2em] group-hover:text-indigo-600 transition-colors mb-1">{label}</p>
            <p className="text-[13px] font-bold text-slate-950 leading-tight tracking-tight">{value || '—'}</p>
        </div>
    );
}

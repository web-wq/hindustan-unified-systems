'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, CheckCircle2, XCircle, Clock, Trash2, Eye, ShieldCheck, Search, Building2, Landmark, GraduationCap, Briefcase, Award, Activity, Info, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
    firstName?: string;
    lastName?: string;
    fatherName?: string;
    motherName?: string;
    dob?: string;
    gender?: string;
    aadharNo?: string;
    panNo?: string;
    voterId?: string;
    bloodGroup?: string;
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    educationData?: any[];
    permanentAddress?: any;
    presentAddress?: any;
};

export default function TrainerRegistrationAdmin() {
    const [registrations, setRegistrations] = useState<TrainerRegistration[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [selectedReg, setSelectedReg] = useState<TrainerRegistration | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            const res = await fetch('/api/forms/trainer-registration');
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
            const res = await fetch('/api/forms/trainer-registration', {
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
                    <h1 className="text-xl font-bold text-slate-900 tracking-tight">Trainer <span className="text-indigo-600">Registry</span></h1>
                    <p className="text-[11px] font-bold text-slate-400  tracking-tight mt-1">Personnel management & verification</p>
                </div>
                <div className="relative w-full lg:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search trainers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-50 border-none pl-10 pr-4 py-2.5 rounded-lg text-[12px] font-semibold text-slate-900 focus:ring-1 ring-indigo-500 transition-all placeholder:text-slate-400"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex items-center gap-4 text-slate-900 font-semibold p-20 bg-white rounded-lg border border-slate-100 shadow-sm justify-center">
                    <div className="w-6 h-6 border-3 border-indigo-600 border-t-transparent animate-spin rounded-lg"></div>
                    <span className="text-sm  tracking-tight">Loading Trainers...</span>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-slate-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr className="text-[9px] font-bold text-slate-400  tracking-[0.2em]">
                                    <th className="px-6 py-4">Reference ID</th>
                                    <th className="px-6 py-4">Trainer Information</th>
                                    <th className="px-6 py-4">District</th>
                                    <th className="px-6 py-4">Profile State</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredRegs.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-10 py-32 text-center text-slate-400 font-semibold text-sm italic">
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
                                                            <p className="text-[9px] font-bold text-indigo-500  tracking-tight">{reg.role}</p>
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
                                            <td className="px-6 py-4">
                                                {reg.isProfileComplete ? (
                                                    <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg  tracking-wider border border-emerald-100">Complete</span>
                                                ) : (
                                                    <span className="text-[8px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-lg  tracking-wider border border-slate-100 font-mono italic">Basic</span>
                                                )}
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
                            className="bg-white w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-lg[24px] shadow-2xl flex flex-col border border-slate-100"
                        >
                            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-lg z-10">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-indigo-50 rounded-lg">
                                        <Building2 className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-950 tracking-tight leading-none">Personnel Profile</h2>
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

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2 space-y-8">

                                        <div className="bg-slate-50/50 p-8 rounded-lg[24px] border border-slate-100">
                                            <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                                <Info className="w-3.5 h-3.5 text-indigo-600" />
                                                Personal Details
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                <DetailItem label="Full Name" value={selectedReg.fullName} />
                                                <DetailItem label="Role" value={selectedReg.role} />
                                                <DetailItem label="Department" value={selectedReg.department} />
                                                <DetailItem label="Email ID" value={selectedReg.email} lowercase />
                                                <DetailItem label="Phone Line" value={selectedReg.phoneNo} />
                                                <DetailItem label="Aadhar No" value={selectedReg.aadharNo} />
                                                <DetailItem label="PAN Card" value={selectedReg.panNo} />
                                                <DetailItem label="Voter ID" value={selectedReg.voterId} />
                                                <DetailItem label="DOB" value={selectedReg.dob} />
                                                <DetailItem label="Gender" value={selectedReg.gender} />
                                                <DetailItem label="Blood Group" value={selectedReg.bloodGroup} />
                                            </div>
                                        </div>

                                        <div className="bg-white p-8 rounded-lg[24px] border border-slate-100 shadow-sm space-y-10">
                                            <div>
                                                <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                                    <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                                                    Education Details
                                                </h4>
                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-left border-collapse">
                                                        <thead>
                                                            <tr className="text-[8px] font-bold text-slate-400  tracking-tight border-b border-slate-50">
                                                                <th className="py-3">Degree</th>
                                                                <th className="py-3">Board</th>
                                                                <th className="py-3">Year</th>
                                                                <th className="py-3 text-right">Marks</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-50">
                                                            {selectedReg.educationData?.map((edu: any, i: number) => (
                                                                <tr key={i} className="text-[11px] font-bold text-slate-700">
                                                                    <td className="py-3 text-slate-950">{edu.degree}</td>
                                                                    <td className="py-3">{edu.board}</td>
                                                                    <td className="py-3 whitespace-nowrap">{edu.year}</td>
                                                                    <td className="py-3 text-right">{edu.percentage}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-slate-50">
                                                <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                                    <Landmark className="w-3.5 h-3.5 text-indigo-600" />
                                                    Bank Verification
                                                </h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                    <DetailItem label="Bank Name" value={selectedReg.bankName} />
                                                    <DetailItem label="Acc Number" value={selectedReg.accountNumber} />
                                                    <DetailItem label="IFSC Code" value={selectedReg.ifscCode} />
                                                </div>
                                            </div>
                                        </div>

                                        {(selectedReg as any).height && (
                                            <div className="bg-slate-50/50 p-8 rounded-lg[24px] border border-slate-100">
                                                <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                                    <Activity className="w-3.5 h-3.5 text-indigo-600" />
                                                    Fitness Information
                                                </h4>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                                    <DetailItem label="Height" value={`${(selectedReg as any).height} cm`} />
                                                    <DetailItem label="Weight" value={`${(selectedReg as any).weight} kg`} />
                                                    <DetailItem label="Chest" value={`${(selectedReg as any).chestNormal}/${(selectedReg as any).chestExpanded}`} />
                                                    <DetailItem label="Vision" value={`${(selectedReg as any).eyeSightLeft}/${(selectedReg as any).eyeSightRight}`} />
                                                </div>
                                            </div>
                                        )}

                                        {(selectedReg as any).documentChecklist && (
                                            <div className="bg-white p-8 rounded-lg[24px] border border-slate-100 shadow-sm">
                                                <h4 className="text-[11px] font-bold text-slate-900  tracking-[0.2em] mb-6 flex items-center gap-3">
                                                    <FileText className="w-3.5 h-3.5 text-indigo-600" />
                                                    Uploaded Documents
                                                </h4>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                                    {Object.entries((selectedReg as any).documentChecklist).map(([key, value]: [string, any]) => (
                                                        value && (
                                                            <div key={key} className="space-y-3">
                                                                <p className="text-[8px] font-bold text-slate-400  tracking-tight">{key}</p>
                                                                <div className="h-32 bg-slate-50 rounded-lg border border-slate-100 p-1 group relative overflow-hidden">
                                                                    <img src={value} className="w-full h-full object-contain rounded-lg" />
                                                                    <a href={value} target="_blank" rel="noopener noreferrer" className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-lg">
                                                                        <span className="text-[8px] font-bold text-white  tracking-tight px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/20">Expand</span>
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        )
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-8">
                                        <div className="bg-white p-8 rounded-lg[24px] border border-slate-100 shadow-sm text-center">
                                            <div className="w-24 h-24 bg-slate-50 rounded-lg[20px] mx-auto mb-4 flex items-center justify-center font-bold text-slate-200 text-3xl border-2 border-white shadow-inner overflow-hidden">
                                                {(selectedReg as any).documentChecklist?.photo ? (
                                                    <img src={(selectedReg as any).documentChecklist.photo} className="w-full h-full object-cover" />
                                                ) : (
                                                    selectedReg.fullName.charAt(0)
                                                )}
                                            </div>
                                            <h5 className="text-lg font-bold text-slate-950">{selectedReg.fullName}</h5>
                                            <p className="text-[9px] font-bold text-slate-400  tracking-tight mt-0.5">{regState(selectedReg)}</p>
                                        </div>
                                        <div className="p-6 bg-indigo-50/50 rounded-lg[20px] border border-indigo-100 space-y-3">
                                            <div className="flex items-center gap-2 text-indigo-600">
                                                <ShieldCheck className="w-4 h-4" />
                                                <span className="text-[9px] font-bold  tracking-tight">Security Signed</span>
                                            </div>
                                            <p className="text-[11px] text-indigo-900 font-bold leading-relaxed">
                                                {selectedReg.isProfileComplete ? "Complete profile submitted." : "Basic registration."}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end sticky bottom-0 z-10">
                                <button
                                    onClick={() => setSelectedReg(null)}
                                    className="px-8 py-2.5 bg-white border border-slate-200 text-slate-950 rounded-lg text-[10px] font-bold  tracking-[0.2em] transition-all hover:bg-slate-950 hover:text-white shadow-sm"
                                >
                                    Dismiss Profile
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function regState(reg: any) {
    if (reg.isProfileComplete) return 'VERIFIED';
    return reg.status;
}

function DetailItem({ label, value, lowercase = false }: { label: string; value: any; lowercase?: boolean }) {
    return (
        <div className="transition-all group">
            <p className="text-[8px] font-bold text-slate-400  tracking-[0.2em] group-hover:text-indigo-600 transition-colors mb-1">{label}</p>
            <p className={`text-[13px] font-bold text-slate-950 leading-tight tracking-tight ${lowercase ? 'lowercase' : ''}`}>{value || '—'}</p>
        </div>
    );
}

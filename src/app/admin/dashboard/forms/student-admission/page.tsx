'use client';

import { useState, useEffect } from 'react';
import { User, School, GraduationCap, Phone, MapPin, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Submission = {
    id: string;
    district: string;
    schoolName: string;
    studentName: string;
    className: string;
    phoneNo: string;
    studentSignature: string;
    principalSignature: string;
    seal: string;
    createdAt: string;
};

export default function StudentAdmissionAdmin() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedSub, setSelectedSub] = useState<Submission | null>(null);

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            const res = await fetch('/api/forms/student-admission');
            if (res.ok) {
                const data = await res.json();
                setSubmissions(data);
            }
        } catch (error) {
            console.error('Failed to fetch', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Student Admission <span className="text-[#003366]">Applications</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        View and manage student applications.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center gap-3 text-gray-400 font-bold p-12 bg-white rounded-lg border border-gray-100 shadow-sm animate-pulse">
                    <div className="w-5 h-5 border-2 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
                    <span className="text-xs tracking-wide">Loading applications...</span>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden transition-all">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white border-b border-gray-50">
                                <tr>
                                    <th className="px-6 py-5 text-[10px] font-semibold text-gray-400 tracking-wide">Date</th>
                                    <th className="px-6 py-5 text-[10px] font-semibold text-gray-400 tracking-wide">Student</th>
                                    <th className="px-6 py-5 text-[10px] font-semibold text-gray-400 tracking-wide hidden lg:table-cell">School</th>
                                    <th className="px-6 py-5 text-[10px] font-semibold text-gray-400 tracking-wide hidden md:table-cell text-center">Class</th>
                                    <th className="px-6 py-5 text-[10px] font-semibold text-gray-400 tracking-wide text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {submissions.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-16 text-center text-gray-300 font-medium text-xs italic">
                                            No applications found.
                                        </td>
                                    </tr>
                                ) : (
                                    submissions.map((sub) => (
                                        <tr key={sub.id} className="hover:bg-[#E8F1FF]/30 transition-colors group">
                                            <td className="px-6 py-5 text-gray-400 font-semibold text-[10px] tabular-nums">
                                                {new Date(sub.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center font-semibold text-[#003366] text-sm group-hover:bg-white group-hover:shadow-sm transition-all">
                                                        {sub.studentName.charAt(0)}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-gray-900 text-sm leading-none">{sub.studentName}</span>
                                                        <span className="text-[10px] font-semibold text-[#003366] tracking-tight mt-1">{sub.district}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 text-xs font-semibold hidden lg:table-cell tracking-tight">{sub.schoolName}</td>
                                            <td className="px-6 py-4 text-center hidden md:table-cell">
                                                <span className="px-2 py-0.5 bg-[#E8F1FF] text-[#003366] text-[10px] font-semibold rounded-lg border border-blue-100">
                                                    {sub.className}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setSelectedSub(sub)}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 hover:border-[#003366] text-[#003366] font-semibold text-[10px] tracking-wide rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95"
                                                >
                                                    View Details
                                                </button>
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
                {selectedSub && (
                    <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98, y: 10 }}
                            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-lg shadow-2xl relative border border-gray-100"
                        >
                            <div className="p-6 md:p-8 border-b border-gray-50 flex items-center justify-between sticky top-0 bg-white z-10">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-semibold text-gray-900 flex items-center gap-3">
                                        Application <span className="text-[#003366] bg-[#E8F1FF] px-3 py-1 rounded-lg text-sm font-semibold">#{selectedSub.id.slice(-4).toUpperCase()}</span>
                                    </h2>
                                    <p className="text-[10px] md:text-xs font-semibold text-gray-400 tracking-wide mt-1">Student enrollment details</p>
                                </div>
                                <button
                                    onClick={() => setSelectedSub(null)}
                                    className="p-2.5 bg-white text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-8">
                                        <div className="flex items-center gap-5">
                                            <div className="w-20 h-20 bg-[#003366] rounded-lg flex items-center justify-center text-white relative shadow-xl overflow-hidden group">
                                                <User className="w-10 h-10 opacity-20" />
                                                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{selectedSub.studentName.charAt(0)}</span>
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-semibold text-gray-900 tracking-tight leading-none group">
                                                    {selectedSub.studentName}
                                                </h3>
                                                <p className="text-[10px] font-semibold text-[#003366] mt-2 tracking-wide flex items-center gap-2">
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    Identity Verified
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid gap-3">
                                            <DetailItem icon={<School className="w-3.5 h-3.5" />} label="School Name" value={selectedSub.schoolName} />
                                            <DetailItem icon={<GraduationCap className="w-3.5 h-3.5" />} label="Class" value={selectedSub.className} />
                                            <DetailItem icon={<MapPin className="w-3.5 h-3.5" />} label="District" value={selectedSub.district} />
                                            <DetailItem icon={<Phone className="w-3.5 h-3.5" />} label="Phone Number" value={selectedSub.phoneNo} color="text-[#003366]" />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <h3 className="text-[10px] font-semibold text-gray-400 tracking-wide border-b border-gray-50 pb-3">Signatures</h3>
                                        <div className="grid gap-6">
                                            <SignatureView label="Student Signature" src={selectedSub.studentSignature} />
                                            <SignatureView label="Principal Signature" src={selectedSub.principalSignature} />
                                            <SignatureView label="Institutional Seal" src={selectedSub.seal} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 bg-white border-t border-gray-50 flex flex-col sm:flex-row gap-4 sticky bottom-0 z-10 transition-all">
                                <button className="flex-1 py-4 bg-[#003366] text-white font-semibold text-[11px] tracking-wide hover:bg-[#000060] transition-all rounded-lg shadow-lg shadow-blue-900/10">
                                    Approve
                                </button>
                                <button
                                    onClick={() => setSelectedSub(null)}
                                    className="px-8 py-4 bg-white border border-gray-100 text-gray-400 font-semibold text-[11px] tracking-wide hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function DetailItem({ icon, label, value, color = "text-gray-900" }: { icon: React.ReactNode; label: string; value: string; color?: string }) {
    return (
        <div className="flex gap-4 p-4 bg-white rounded-lg border border-gray-100 items-start">
            <div className="p-2.5 bg-white text-[#003366] rounded-lg shadow-sm border border-gray-100">{icon}</div>
            <div>
                <p className="text-[9px] font-semibold text-gray-400 tracking-wide mb-1">{label}</p>
                <p className={`text-[13px] font-semibold leading-tight ${color}`}>{value}</p>
            </div>
        </div>
    );
}

function SignatureView({ label, src }: { label: string; src: string }) {
    return (
        <div className="space-y-3">
            <p className="text-[9px] font-semibold text-gray-400 tracking-wide">{label}</p>
            <div className="bg-white border-2 border-dashed border-gray-100 p-4 h-32 rounded-lg flex items-center justify-center relative group transition-all hover:bg-white hover:border-[#003366]/20 hover:shadow-sm overflow-hidden">
                {src ? (
                    <img src={src} alt={label} className="max-h-full max-w-full object-contain mix-blend-multiply opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                ) : (
                    <span className="text-[10px] font-semibold text-gray-300 italic">Signature missing</span>
                )}
            </div>
        </div>
    );
}

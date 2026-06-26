'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, Calendar, CreditCard, CheckCircle2, XCircle, Clock, FileText, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type MembershipApplication = {
    id: string;
    candidateName: string;
    fatherName: string;
    motherName: string;
    qualification: string;
    occupation: string;
    phone: string;
    email: string;
    status: string;
    createdAt: string;
    availableDays: string;
    address: string;
    aadhar: string;
    dob: string;
    place: string;
    date: string;
};

export default function MembershipAdminPage() {
    const [applications, setApplications] = useState<MembershipApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState<MembershipApplication | null>(null);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await fetch('/api/admin/membership');
            if (res.ok) {
                const data = await res.json();
                setApplications(data);
            }
        } catch (error) {
            console.error('Failed to fetch', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        setActionLoading(id);
        try {
            const res = await fetch('/api/admin/membership', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status }),
            });
            if (res.ok) {
                setApplications(prev =>
                    prev.map(a => a.id === id ? { ...a, status } : a)
                );
                if (selectedApp?.id === id) {
                    setSelectedApp(prev => prev ? { ...prev, status } : null);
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
            PENDING: 'bg-[#E8F1FF] text-orange-700 border-orange-200',
            APPROVED: 'bg-green-50 text-green-700 border-green-200',
            REJECTED: 'bg-red-50 text-red-700 border-red-200',
        };
        return (
            <span className={`inline-flex items-center px-2 py-1 rounded-lg text-[8px] md:text-[9px] font-semibold tracking-wide border ${styles[status] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="space-y-6 md:space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-xl md:text-3xl font-semibold text-slate-900 tracking-tight">Membership <span className="text-[#003366]">Applications</span></h1>
                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 mt-2 tracking-wide leading-relaxed">View and manage membership applications</p>
                </div>
                <div className="bg-white px-5 py-3 border border-slate-200 text-[9px] md:text-[10px] font-semibold text-slate-400 tracking-wide shadow-sm">
                    Total: <span className="text-[#003366] ml-2">{applications.length}</span>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center gap-3 text-slate-400 font-bold p-10 bg-white border border-slate-200">
                    <div className="w-5 h-5 border-2 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
                    <span className="text-xs tracking-wide">Loading applications...</span>
                </div>
            ) : (
                <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#003366] text-white text-[9px] md:text-[10px] font-semibold tracking-wide">
                                <tr>
                                    <th className="px-5 md:px-8 py-5">Date</th>
                                    <th className="px-5 md:px-8 py-5">Name</th>
                                    <th className="px-5 md:px-8 py-5 hidden lg:table-cell">Status</th>
                                    <th className="px-5 md:px-8 py-5 hidden md:table-cell">Qualification</th>
                                    <th className="px-5 md:px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {applications.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-8 py-20 text-center text-slate-300 font-semibold text-[10px] tracking-wide bg-slate-50/20">
                                            No applications found.
                                        </td>
                                    </tr>
                                ) : (
                                    applications.map((app) => (
                                        <tr key={app.id} className="hover:bg-slate-50 transition-all group">
                                            <td className="px-5 md:px-8 py-5 text-[10px] font-bold text-slate-400">
                                                {new Date(app.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-5 md:px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-slate-100 flex items-center justify-center font-semibold text-[#003366] text-xs border border-slate-200 group-hover:border-orange-500 group-hover:bg-white transition-all">
                                                        {app.candidateName.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold text-slate-900 tracking-tight">{app.candidateName}</p>
                                                        <p className="text-[9px] font-semibold text-slate-400">{app.phone}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 md:px-8 py-5 hidden lg:table-cell">{getStatusBadge(app.status)}</td>
                                            <td className="px-5 md:px-8 py-5 hidden md:table-cell">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="w-3 h-3 text-[#003366]" />
                                                    <span className="text-[10px] font-semibold text-slate-600">{app.qualification}</span>
                                                </div>
                                            </td>
                                            <td className="px-5 md:px-8 py-5 text-right">
                                                <button
                                                    onClick={() => setSelectedApp(app)}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-[#003366] hover:text-white text-[#003366] text-[9px] font-semibold tracking-wide transition-all"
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
                {selectedApp && (
                    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-0 md:p-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full h-full md:h-auto md:max-w-4xl md:max-h-[95vh] overflow-hidden flex flex-col border-t-[10px] border-[#003366] shadow-2xl relative"
                        >
                            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-semibold text-[#003366] tracking-tight leading-none mb-1">Application Details</h2>
                                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wide">ID: {selectedApp.id.slice(0, 8)}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedApp(null)}
                                    className="p-2 bg-slate-100 text-slate-400 hover:bg-[#003366] hover:text-white transition-all"
                                >
                                    <XCircle className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                    <DetailItem icon={<User />} label="Name" value={selectedApp.candidateName} />
                                    <DetailItem icon={<Clock />} label="Status" value={getStatusBadge(selectedApp.status)} isNode />
                                    <DetailItem icon={<User />} label="Father's Name" value={selectedApp.fatherName} />
                                    <DetailItem icon={<User />} label="Mother's Name" value={selectedApp.motherName} />
                                    <DetailItem icon={<FileText />} label="Qualification" value={selectedApp.qualification} />
                                    <DetailItem icon={<CreditCard />} label="Occupation" value={selectedApp.occupation} />
                                    <DetailItem icon={<Mail />} label="Email Address" value={selectedApp.email} lowercase />
                                    <DetailItem icon={<Phone />} label="Phone Number" value={selectedApp.phone} />
                                    <DetailItem icon={<CreditCard />} label="Aadhar Number" value={selectedApp.aadhar} />
                                    <DetailItem icon={<Calendar />} label="Date of Birth" value={selectedApp.dob} />
                                    <DetailItem icon={<Clock />} label="Available Days" value={selectedApp.availableDays || 'Not Specified'} />
                                    <DetailItem icon={<MapPin />} label="Place" value={selectedApp.place} />
                                </div>

                                <div className="p-6 bg-slate-50 border border-slate-200">
                                    <p className="text-[10px] font-semibold text-slate-400 tracking-wide mb-3">Address</p>
                                    <p className="text-[13px] font-semibold text-slate-900 leading-relaxed">{selectedApp.address}</p>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 sticky bottom-0 z-10">
                                {selectedApp.status === 'PENDING' && (
                                    <>
                                        <button
                                            onClick={() => handleStatusChange(selectedApp.id, 'APPROVED')}
                                            disabled={actionLoading === selectedApp.id}
                                            className="flex-1 py-4 bg-green-600 text-white text-[11px] font-semibold tracking-wide hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(selectedApp.id, 'REJECTED')}
                                            disabled={actionLoading === selectedApp.id}
                                            className="flex-1 py-4 bg-red-600 text-white text-[11px] font-semibold tracking-wide hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                                        >
                                            Decline
                                        </button>
                                    </>
                                )}
                                <button
                                    onClick={() => setSelectedApp(null)}
                                    className="px-8 py-4 bg-white border border-slate-200 text-slate-400 hover:text-slate-900 text-[11px] font-semibold tracking-wide transition-all whitespace-nowrap"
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

function DetailItem({ icon, label, value, isNode = false, lowercase = false }: { icon: any; label: string; value: any; isNode?: boolean; lowercase?: boolean }) {
    return (
        <div className="space-y-2 p-4 bg-slate-50/50 border border-slate-100 flex flex-col">
            <div className="flex items-center gap-2 text-slate-400">
                {icon && <span className="w-3 h-3">{icon}</span>}
                <p className="text-[9px] font-semibold tracking-wide">{label}</p>
            </div>
            {isNode ? (
                <div className="mt-1">{value}</div>
            ) : (
                <p className={`text-[13px] font-semibold text-slate-900 leading-snug ${lowercase ? '' : ''}`}>{value}</p>
            )}
        </div>
    );
}

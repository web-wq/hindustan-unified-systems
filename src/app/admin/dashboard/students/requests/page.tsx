'use client';

import { useState, useEffect } from 'react';
import {
    Search,
    GraduationCap,
    CheckCircle2,
    XCircle,
    Clock,
    Building2,
    Calendar,
    Phone,
    MapPin,
    Eye,
    ShieldCheck
} from 'lucide-react';

type StudentRequest = {
    id: string;
    studentName: string;
    fatherName: string;
    className: string;
    schoolName: string;
    district: string;
    phoneNo: string;
    status: 'PENDING' | 'APPROVED' | 'DECLINED';
    createdAt: string;
    instiId: string;
};

export default function AdminStudentRequestsPage() {
    const [requests, setRequests] = useState<StudentRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    const fetchRequests = async () => {
        try {
            const res = await fetch('/api/admin/students/requests');
            if (res.ok) {
                const data = await res.json();
                setRequests(data);
            }
        } catch (error) {
            console.error('Failed to fetch requests', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleAction = async (id: string, status: 'APPROVED' | 'DECLINED') => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/students/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                setRequests(prev => prev.filter(r => r.id !== id));
            }
        } catch (error) {
            console.error('Failed to update request', error);
        } finally {
            setActionLoading(null);
        }
    };

    const filteredRequests = requests.filter(req =>
        req.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.district.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-8 h-8 border-4 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Approval <span className="text-[#003366]">Requests</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        Review and approve student registration requests from institutions.
                    </p>
                </div>
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by student, school..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-gray-100 pl-11 pr-4 py-3 text-xs font-semibold rounded-lg focus:outline-none focus:border-orange-500 shadow-sm transition-all"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap">Student Details</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap">Institution</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap">Submitted On</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap">Status</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredRequests.map((req) => (
                                <tr key={req.id} className="hover:bg-[#E8F1FF]/20 transition-all group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#E8F1FF] rounded-lg flex items-center justify-center border border-orange-100">
                                                <GraduationCap className="w-5 h-5 text-[#003366]" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{req.studentName}</p>
                                                <p className="text-[10px] text-gray-500 font-medium">{req.className} • {req.district}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-4 h-4 text-gray-400" />
                                            <span className="text-xs font-bold text-gray-700">{req.schoolName}</span>
                                        </div>
                                        <p className="text-[10px] text-gray-400 font-medium ml-6">ID: {req.instiId}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-400" />
                                            <span className="text-xs font-bold text-gray-600">
                                                {new Date(req.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-100">
                                            <Clock className="w-3 h-3" />
                                            <span className="text-[10px] font-bold  tracking-tight">Pending</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleAction(req.id, 'APPROVED')}
                                                disabled={!!actionLoading}
                                                className="p-2 bg-green-50 text-green-600 rounded-lg border border-green-100 hover:bg-green-600 hover:text-white transition-all disabled:opacity-50"
                                                title="Approve"
                                            >
                                                <CheckCircle2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleAction(req.id, 'DECLINED')}
                                                disabled={!!actionLoading}
                                                className="p-2 bg-red-50 text-red-600 rounded-lg border border-red-100 hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
                                                title="Decline"
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center opacity-40">
                                            <ShieldCheck className="w-12 h-12 text-gray-200 mb-3" />
                                            <p className="text-gray-400 font-bold  tracking-tight text-xs">No pending requests</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

'use client';

import { useState, useEffect } from 'react';
import {
    Save,
    Building2,
    User,
    Phone,
    Mail,
    FileText,
    Calendar,
    Users,
    School,
    MapPin,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

type ProfileData = {
    instiName: string;
    uniqueId: string;
    instiType: string;

    udise: string;
    management: string;
    district: string;
    mandal: string;
    address: string;

    chairmanName: string;
    chairmanMobile: string;
    headName: string;
    headPhone: string;
    altPhone: string;
    principalEmail: string;
    email: string;
    coordinatorName: string;
    coordinatorMobile: string;
    phoneNo: string; 

    staffCount: string;
    studentCount: string;
    totalClasses: string;
    enrollmentEstimate: string;
    feesCollected: string;

    mouStatus: string;
    mouStart: string;
    mouEnd: string;
    notes: string;
    remarks: string;

    isProfileComplete: boolean;
};

export default function InstiProfilePage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [formData, setFormData] = useState<ProfileData>({
        instiName: '',
        uniqueId: '',
        instiType: '',
        udise: '',
        management: '',
        district: '',
        mandal: '',
        address: '',
        chairmanName: '',
        chairmanMobile: '',
        headName: '',
        headPhone: '',
        altPhone: '',
        principalEmail: '',
        email: '',
        coordinatorName: '',
        coordinatorMobile: '',
        phoneNo: '',
        staffCount: '',
        studentCount: '',
        totalClasses: '',
        enrollmentEstimate: '',
        feesCollected: '',
        mouStatus: 'PENDING',
        mouStart: '',
        mouEnd: '',
        notes: '',
        remarks: '',
        isProfileComplete: false
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/insti/me');
            if (res.ok) {
                const data = await res.json();
                
                setFormData(prev => ({
                    ...prev,
                    ...data,
                    
                    udise: data.udise || '',
                    management: data.management || '',
                    mandal: data.mandal || '',
                    address: data.address || '',
                    chairmanName: data.chairmanName || '',
                    chairmanMobile: data.chairmanMobile || '',
                    headPhone: data.headPhone || '',
                    altPhone: data.altPhone || '',
                    principalEmail: data.principalEmail || '',
                    coordinatorName: data.coordinatorName || '',
                    coordinatorMobile: data.coordinatorMobile || '',
                    staffCount: data.staffCount || '',
                    studentCount: data.studentCount || '',
                    totalClasses: data.totalClasses || '',
                    enrollmentEstimate: data.enrollmentEstimate || '',
                    feesCollected: data.feesCollected || '',
                    mouStart: data.mouStart || '',
                    mouEnd: data.mouEnd || '',
                    notes: data.notes || '',
                    remarks: data.remarks || '',
                }));
            }
        } catch (error) {
            console.error('Failed to fetch profile', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        try {
            const res = await fetch('/api/insti/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                setMessage({ type: 'error', text: data.error || 'Failed to update profile' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An unexpected error occurred' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-8 h-8 border-4 border-[#000080] border-t-transparent animate-spin rounded-full"></div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Institution <span className="text-orange-600">Profile</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        Manage your institution's details and official information.
                    </p>
                </div>
                {!formData.isProfileComplete && (
                    <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-orange-100">
                        <AlertCircle className="w-4 h-4" />
                        Please complete your profile
                    </div>
                )}
            </div>

            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl flex items-center gap-3 text-sm font-bold shadow-sm ${message.type === 'success'
                            ? 'bg-green-50 text-green-700 border border-green-100'
                            : 'bg-red-50 text-red-700 border border-red-100'
                        }`}
                >
                    {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    {message.text}
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
                
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100 flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-[#000080]" />
                        </div>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Basic Information</h2>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Institution Name</label>
                            <input
                                type="text"
                                value={formData.instiName}
                                disabled
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Unique ID</label>
                            <input
                                type="text"
                                value={formData.uniqueId}
                                disabled
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">UDISE Code <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="udise"
                                value={formData.udise}
                                onChange={handleChange}
                                placeholder="Enter UDISE code"
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Management Type <span className="text-red-500">*</span></label>
                            <select
                                name="management"
                                value={formData.management}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all appearance-none cursor-pointer"
                            >
                                <option value="">Select Type</option>
                                <option value="Government">Government</option>
                                <option value="Private Aided">Private Aided</option>
                                <option value="Private Unaided">Private Unaided</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">District <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="district"
                                value={formData.district}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mandal <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="mandal"
                                value={formData.mandal}
                                onChange={handleChange}
                                placeholder="Enter Mandal"
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all"
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Full Address <span className="text-red-500">*</span></label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter complete address..."
                                rows={3}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all resize-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100 flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-orange-600" />
                        </div>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Key Personnel</h2>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Chairman Name <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="chairmanName"
                                value={formData.chairmanName}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Chairman Mobile <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="chairmanMobile"
                                value={formData.chairmanMobile}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="hidden lg:block"></div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Head/Principal Name <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="headName"
                                value={formData.headName}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Head Mobile <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="headPhone"
                                value={formData.headPhone}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Alternative Number</label>
                            <input
                                type="text"
                                name="altPhone"
                                value={formData.altPhone}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Coordinator Name</label>
                            <input
                                type="text"
                                name="coordinatorName"
                                value={formData.coordinatorName}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Coordinator Mobile</label>
                            <input
                                type="text"
                                name="coordinatorMobile"
                                value={formData.coordinatorMobile}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="hidden lg:block"></div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Institution Email <span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Principal/Head Email</label>
                            <input
                                type="email"
                                name="principalEmail"
                                value={formData.principalEmail}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Office Phone</label>
                            <input
                                type="text"
                                name="phoneNo"
                                value={formData.phoneNo}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100 flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                            <FileText className="w-4 h-4 text-purple-600" />
                        </div>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Statistics & Agreement</h2>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Staff Count</label>
                            <input
                                type="text"
                                name="staffCount"
                                value={formData.staffCount}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Student Count</label>
                            <input
                                type="text"
                                name="studentCount"
                                value={formData.studentCount}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Total Classes</label>
                            <input
                                type="text"
                                name="totalClasses"
                                value={formData.totalClasses}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Fees Collected</label>
                            <input
                                type="text"
                                name="feesCollected"
                                value={formData.feesCollected}
                                onChange={handleChange}
                                placeholder="Total amount"
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Enrollment Est.</label>
                            <input
                                type="text"
                                name="enrollmentEstimate"
                                value={formData.enrollmentEstimate}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">MOU Status</label>
                            <select
                                name="mouStatus"
                                value={formData.mouStatus}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                            >
                                <option value="PENDING">Pending</option>
                                <option value="SIGNED">Signed</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">MOU Start Date</label>
                            <input
                                type="date"
                                name="mouStart"
                                value={formData.mouStart}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">MOU End Date</label>
                            <input
                                type="date"
                                name="mouEnd"
                                value={formData.mouEnd}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all"
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Notes</label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows={2}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all resize-none"
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 space-y-2">
                            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Remarks</label>
                            <textarea
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                                rows={2}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all resize-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="bg-[#000080] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-[#000060] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/10"
                    >
                        {saving ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white animate-spin rounded-full"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="w-5 h-5" />
                                Save Profile
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

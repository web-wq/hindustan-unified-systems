'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, MapPin, Phone, GraduationCap, Briefcase, Calendar, CheckCircle2, ShieldAlert, Eye, Trophy } from 'lucide-react';

type VolunteerApplication = {
    id: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    email: string;
    phone: string;
    city: string;
    skills: string;
    status: string;
    photo?: string;
    createdAt: string;
    qualification: string;
    graduationYear: string;
    currentOccupation: string;
    availableDays: string;
};

export default function VolunteerAdminPage() {
    const [applications, setApplications] = useState<VolunteerApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState<VolunteerApplication | null>(null);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await fetch('/api/admin/volunteer');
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

    return (
        <div className="space-y-6 md:space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-xl md:text-2xl font-semibold text-slate-900 border-l-4 border-orange-500 pl-4 tracking-tight">
                    Volunteer <span className="text-[#003366]">Applications</span>
                </h1>
                <p className="text-[10px] md:text-xs font-semibold text-slate-500 ml-5 tracking-wide">View and manage volunteer applications</p>
            </div>

            {loading ? (
                <div className="flex items-center gap-3 text-slate-400 font-bold p-10 bg-white border border-slate-200">
                    <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent animate-spin rounded-lg"></div>
                    <span className="text-xs tracking-wide">Loading applications...</span>
                </div>
            ) : (
                <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#003366] text-white font-semibold text-[9px] md:text-[10px] tracking-wide">
                                <tr>
                                    <th className="px-4 md:px-6 py-5">Date</th>
                                    <th className="px-4 md:px-6 py-5">Name</th>
                                    <th className="px-4 md:px-6 py-5 hidden md:table-cell">Email</th>
                                    <th className="px-4 md:px-6 py-5">City</th>
                                    <th className="px-4 md:px-6 py-5 text-center">Status</th>
                                    <th className="px-4 md:px-6 py-5 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {applications.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-16 text-center text-slate-400 font-semibold text-xs tracking-wide bg-slate-50/30">
                                            No applications found.
                                        </td>
                                    </tr>
                                ) : (
                                    applications.map((app) => (
                                        <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="px-4 md:px-6 py-4 text-slate-500 font-semibold text-[10px]">
                                                {new Date(app.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 md:px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-slate-100 text-[#003366] flex items-center justify-center font-semibold text-xs">
                                                        {app.firstName.charAt(0)}
                                                    </div>
                                                    <span className="font-semibold text-slate-900 text-sm">{app.firstName} {app.lastName}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 md:px-6 py-4 text-slate-500 text-xs hidden md:table-cell">{app.email}</td>
                                            <td className="px-4 md:px-6 py-4 text-slate-600 text-xs font-medium">{app.city}</td>
                                            <td className="px-4 md:px-6 py-4 text-center">
                                                <span className={`inline-block px-2 md:px-3 py-1 text-[8px] md:text-[9px] font-semibold tracking-wide border ${app.status === 'PENDING' ? 'bg-[#E8F1FF] text-[#003366] border-orange-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                                                    {app.status}
                                                </span>
                                            </td>
                                            <td className="px-4 md:px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setSelectedApp(app)}
                                                    className="inline-flex items-center gap-2 px-3 md:px-4 py-2 bg-[#003366] text-white font-semibold text-[9px] tracking-wide hover:bg-[#003366] transition-all shadow-lg shadow-blue-900/10"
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
                    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-0 md:p-6 lg:p-10">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 50 }}
                            className="bg-white w-full h-full md:h-auto md:max-w-5xl md:max-h-[90vh] overflow-hidden flex flex-col border-t-[12px] border-orange-600 shadow-2xl relative"
                        >
                            
                            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                                <div>
                                    <h2 className="text-xl md:text-3xl font-semibold text-[#003366] tracking-tighter leading-none mb-1">
                                        Applicant <span className="text-[#003366]">Details</span>
                                    </h2>
                                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wide">
                                        Volunteer recruitment details
                                    </p>
                                </div>
                                <button
                                    onClick={() => setSelectedApp(null)}
                                    className="p-2 bg-slate-100 text-slate-500 hover:bg-red-600 hover:text-white transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 md:p-10">
                                <div className="flex flex-col lg:flex-row gap-10 md:gap-14">
                                    
                                    <div className="w-full lg:w-1/3 space-y-8">
                                        {selectedApp.photo ? (
                                            <div className="aspect-square bg-slate-100 border-2 border-slate-200 overflow-hidden shadow-2xl">
                                                <img src={selectedApp.photo} alt="Profile" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                                            </div>
                                        ) : (
                                            <div className="aspect-square bg-[#003366] flex flex-col items-center justify-center text-white p-6 border-b-[8px] border-orange-600 shadow-xl">
                                                <User className="w-20 h-20 mb-4 opacity-50" />
                                                <span className="text-4xl font-semibold tracking-tighter">
                                                    {selectedApp.firstName.charAt(0)}{selectedApp.lastName.charAt(0)}
                                                </span>
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 gap-4 font-semibold text-[10px] tracking-wide">
                                            <div className="bg-slate-50 p-4 border-l-4 border-[#003366]">
                                                <p className="text-slate-400 mb-1">Current Status</p>
                                                <p className="text-slate-900 text-lg">{selectedApp.status}</p>
                                            </div>
                                            <div className="bg-slate-50 p-4 border-l-4 border-orange-600">
                                                <p className="text-slate-400 mb-1">Applied on</p>
                                                <p className="text-slate-900 text-sm">{new Date(selectedApp.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 space-y-12">
                                        <div className="space-y-4">
                                            <h3 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-none group">
                                                {selectedApp.firstName} <span className="text-[#003366] group-hover:text-[#003366] transition-colors duration-500">{selectedApp.lastName}</span>
                                            </h3>
                                            <div className="flex flex-wrap gap-4 text-[10px] md:text-xs font-semibold tracking-wide text-slate-500">
                                                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 border border-slate-200">
                                                    <MapPin className="w-3.5 h-3.5 text-[#003366]" />
                                                    {selectedApp.city}, TG
                                                </div>
                                                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 border border-slate-200">
                                                    <Mail className="w-3.5 h-3.5 text-[#003366]" />
                                                    {selectedApp.email}
                                                </div>
                                                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 border border-slate-200">
                                                    <Phone className="w-3.5 h-3.5 text-green-600" />
                                                    {selectedApp.phone}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div className="space-y-3">
                                                <label className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                                    <GraduationCap className="w-4 h-4 text-[#003366]" />
                                                    Education
                                                </label>
                                                <div className="p-5 bg-white border-2 border-slate-100">
                                                    <p className="text-sm font-semibold text-slate-900">{selectedApp.qualification}</p>
                                                    <p className="text-xs font-semibold text-[#003366] mt-1">Class of {selectedApp.graduationYear}</p>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <label className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                                    <Briefcase className="w-4 h-4 text-[#003366]" />
                                                    Current Work
                                                </label>
                                                <div className="p-5 bg-white border-2 border-slate-100">
                                                    <p className="text-sm font-semibold text-slate-900">{selectedApp.currentOccupation}</p>
                                                    <p className="text-[10px] font-semibold text-slate-400 mt-1">Occupation</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                                <Trophy className="w-4 h-4 text-[#003366]" />
                                                Skills
                                            </label>
                                            <div className="p-6 bg-[#003366]/5 border-2 border-[#003366]/10 relative group">
                                                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                                                    <ShieldAlert className="w-12 h-12 text-[#003366]" />
                                                </div>
                                                <p className="text-sm font-medium text-slate-700 leading-relaxed italic">
                                                    "{selectedApp.skills}"
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                                <Calendar className="w-4 h-4 text-green-600" />
                                                Available Days
                                            </label>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedApp.availableDays.split(', ').map((day) => (
                                                    <span key={day} className="px-4 py-2 bg-slate-900 text-white font-semibold text-[10px] tracking-tight">
                                                        {day}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-4 sticky bottom-0 z-10">
                                <button className="flex-1 py-4 bg-green-600 text-white font-semibold text-[10px] tracking-wide hover:bg-green-700 transition-all flex items-center justify-center gap-2 opacity-40 cursor-not-allowed">
                                    Approve
                                </button>
                                <button className="flex-1 py-4 bg-red-600 text-white font-semibold text-[10px] tracking-wide hover:bg-red-700 transition-all flex items-center justify-center gap-2 opacity-40 cursor-not-allowed">
                                    Decline
                                </button>
                                <button
                                    onClick={() => setSelectedApp(null)}
                                    className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-900 font-semibold text-[10px] tracking-wide hover:bg-slate-50 transition-all"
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

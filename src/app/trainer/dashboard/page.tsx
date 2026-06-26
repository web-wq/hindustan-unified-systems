'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, Calendar, Shield, MapPin, Building2, User, ArrowRight, Info, AlertCircle } from 'lucide-react';

type TrainerProfile = {
    uniqueId: string;
    fullName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    createdAt: string;
    isProfileComplete: boolean;
    approvedAt?: string;
};

export default function TrainerDashboard() {
    const [profile, setProfile] = useState<TrainerProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    const [daysLeft, setDaysLeft] = useState<number | null>(null);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/trainer/me');
                if (res.ok) {
                    const data = await res.json();
                    setProfile(data);

                    if (data.status === 'APPROVED' && !data.isProfileComplete && data.approvedAt) {
                        const approvalDate = new Date(data.approvedAt);
                        const today = new Date();
                        const diffTime = Math.abs(today.getTime() - approvalDate.getTime());
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                        setDaysLeft(Math.max(0, 15 - diffDays));
                    }
                }
            } catch (error) {
                console.error('Failed to fetch profile', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div className="text-slate-600 font-semibold animate-pulse p-10">Loading overview...</div>;
    if (!profile) return null;

    const getGreeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 17) return "Good Afternoon";
        return "Good Evening";
    };

    return (
        <div className="space-y-10 w-full px-2">

            {daysLeft !== null && (
                <div className="bg-red-600 px-6 py-4 rounded-2xl text-white shadow-lg shadow-red-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in slide-in-from-top-2 duration-500">
                    <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-wide">
                            Complete profile in <span className="underline underline-offset-4">{daysLeft} days</span> or account will be disabled
                        </span>
                    </div>
                    <Link
                        href="/trainer/dashboard/profile"
                        className="bg-white text-red-600 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                    >
                        Complete Now
                    </Link>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
                        {getGreeting()}, <span className="text-[#7C3AED]">{profile.fullName.split(' ')[0]}</span>
                    </h1>
                    <p className="text-base text-slate-600 mt-2 font-medium">Welcome back to HSGA Telangana Trainer portal.</p>
                </div>
                <div className="flex items-center gap-4 text-slate-700 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-semibold tracking-wide">
                        {currentTime.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                    </span>
                    <div className="w-px h-4 bg-slate-100 mx-1" />
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-semibold tracking-wide">
                        {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-700 group-hover:bg-violet-50 group-hover:text-[#7C3AED] transition-colors">
                            <Shield className="w-5 h-5" />
                        </div>
                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full border shadow-sm ${profile.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            profile.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-red-50 text-red-700 border-red-100'
                            }`}>
                            {profile.status}
                        </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Account Status</p>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">{profile.status}</p>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-700 group-hover:bg-violet-50 group-hover:text-[#7C3AED] transition-colors">
                            <User className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Trainer ID</p>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">{profile.uniqueId}</p>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-700 group-hover:bg-violet-50 group-hover:text-[#7C3AED] transition-colors">
                            <MapPin className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Assigned District</p>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">{profile.district}</p>
                </div>
            </div>

            <div className={`p-8 rounded-3xl border flex gap-6 shadow-sm transition-all hover:shadow-md ${profile.status === 'APPROVED' ? 'bg-violet-50/50 border-violet-100' : 'bg-amber-50/50 border-amber-100'
                }`}>
                <div className={`p-3 rounded-2xl h-fit shadow-inner ${profile.status === 'APPROVED' ? 'bg-white text-[#7C3AED]' : 'bg-white text-amber-600'
                    }`}>
                    <Info className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                    <h3 className={`text-sm font-bold uppercase tracking-wider ${profile.status === 'APPROVED' ? 'text-violet-900' : 'text-amber-900'
                        }`}>Official Notification</h3>
                    <p className={`text-base leading-relaxed font-medium ${profile.status === 'APPROVED' ? 'text-violet-800' : 'text-amber-800'
                        }`}>
                        {profile.status === 'APPROVED'
                            ? profile.isProfileComplete
                                ? "Your account is active and verified."
                                : "Your profile is incomplete. Please upload your documents to avoid account suspension."
                            : "Your registration is under review. Please wait for approval."
                        }
                    </p>
                </div>
            </div>

            {profile.status === 'APPROVED' && <AssignedSchoolsSection />}
        </div>
    );
}

function AssignedSchoolsSection() {
    const [schools, setSchools] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/trainer/schools')
            .then(res => res.json())
            .then(data => {
                setSchools(Array.isArray(data) ? data : []);
                setLoading(false);
            });
    }, []);

    if (loading) return null;
    if (schools.length === 0) return null;

    return (
        <div className="space-y-8 pt-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                <h2 className="text-lg font-semibold text-slate-900 uppercase tracking-widest">Assigned Institutions</h2>
                <span className="text-xs font-bold text-slate-600 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100 shadow-sm">{schools.length} Total Schools</span>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {schools.map((school) => (
                    <div key={school.uniqueId} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:border-violet-100 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity">
                            <Building2 className="w-32 h-32" />
                        </div>
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div>
                                <h3 className="text-2xl font-semibold text-slate-900 group-hover:text-[#7C3AED] transition-colors tracking-tight">{school.instiName}</h3>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2 px-2 py-0.5 bg-slate-50 rounded inline-block">ID: {school.uniqueId}</p>
                            </div>
                            <span className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-slate-100 shadow-md group-hover:bg-[#7C3AED] transition-colors">
                                {school.instiType}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-8 mb-10 relative z-10 border-t border-slate-50 pt-8">
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Head of Institution</p>
                                <p className="text-base font-semibold text-slate-800">{school.headName}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">District Location</p>
                                <p className="text-base font-semibold text-slate-800">{school.district}</p>
                            </div>
                        </div>
                        <Link
                            href={`/trainer/dashboard/schools/${school.uniqueId}`}
                            className="flex items-center justify-center gap-3 w-full bg-slate-50 text-slate-900 text-xs font-bold uppercase tracking-widest py-5 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-sm group-hover:bg-[#7C3AED] group-hover:text-white group-hover:shadow-lg relative z-10"
                        >
                            View Student Registry
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

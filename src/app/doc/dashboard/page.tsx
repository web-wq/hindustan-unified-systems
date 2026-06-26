'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { User, CheckCircle2, Clock, Info, ShieldCheck, Activity } from 'lucide-react';

export default function DocDashboard() {
    const [doc, setDoc] = useState<any>(null);
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch Profile
                const profileRes = await fetch('/api/doc/profile');
                if (profileRes.ok) {
                    const profileData = await profileRes.json();
                    setDoc(profileData);

                    // Fetch Recent Activities (Based on trainers in current district)
                    const trainersRes = await fetch('/api/doc/trainers');
                    if (trainersRes.ok) {
                        const trainers = await trainersRes.json();

                        // Transform trainers into activity items
                        const trainerActivities = trainers.slice(0, 5).map((t: any) => ({
                            id: t.id,
                            type: t.status === 'PENDING' ? 'REGISTRATION' : 'STATUS_CHANGE',
                            title: t.status === 'PENDING' ? 'New Application Received' : `Trainer ${t.status.charAt(0) + t.status.slice(1).toLowerCase()}`,
                            description: `${t.fullName} (${t.uniqueId})`,
                            time: t.status === 'PENDING' ? 'Just now' : 'Processed'
                        }));

                        setActivities(trainerActivities);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    if (!doc || loading) return <div className="text-sm font-medium text-slate-400 p-10 animate-pulse font-sans text-center">Establishing secure connection...</div>;

    return (
        <div className="max-w-7xl space-y-8 py-4 font-sans text-slate-900 mx-auto px-4 md:px-0">
            {/* Top Section: Profile and Quick Contacts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-7 bg-white border border-slate-100 p-8 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-8 min-h-[220px]">
                    <div className="space-y-6 flex-grow">
                        <div className="space-y-1 text-center md:text-left">
                            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                                Welcome, {doc.fullName}
                            </h1>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                District Organizing Commissioner
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                            <div className="bg-slate-900 px-4 py-1.5 rounded-lg">
                                <p className="text-[11px] font-bold text-white tracking-wide uppercase">TELANGANA STATE</p>
                            </div>

                            <div className="bg-[#FFD700] px-4 py-1.5 rounded-lg">
                                <p className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">{doc.district} DISTRICT</p>
                            </div>

                            <div className="bg-slate-50 px-4 py-1.5 rounded-lg border border-slate-100">
                                <p className="text-[11px] font-bold text-slate-500 tracking-tighter">#{doc.uniqueId}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-32 h-32 md:w-36 md:h-36 flex items-center justify-center p-0">
                        <img
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="HSGA Official Logo"
                            className="w-full h-full object-contain pointer-events-none"
                        />
                    </div>
                </div>

                {/* Support Card */}
                <div className="lg:col-span-5 bg-[#FFD700] p-8 rounded-2xl shadow-sm flex flex-col justify-between min-h-[220px]">
                    <div className="space-y-2 mb-4">
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Help & Support</h2>
                        <p className="text-[11px] text-slate-800 font-semibold leading-relaxed">
                            Need technical assistance or administrative guidance? Our dedicated support channels are active for all District Commissioners.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <div className="text-center">
                                <p className="text-[9px] font-bold text-slate-900/40 uppercase">Hours</p>
                                <p className="text-[10px] font-bold text-slate-900">09:00 - 18:00</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[9px] font-bold text-slate-900/40 uppercase">Response</p>
                                <p className="text-[10px] font-bold text-slate-900">&lt; 30 Mins</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button className="py-3 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-850 transition-all active:scale-95 leading-none">
                            Admin Link
                        </button>
                        <button className="py-3 bg-white text-slate-900 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:shadow-md transition-all active:scale-95 leading-none border border-black/5">
                            System Report
                        </button>
                    </div>
                </div>
            </div>

            {/* Middle Section: Navigation and Recents */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Navigation Grid - 8 columns */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link href="/doc/dashboard/trainers" className="group">
                        <div className="bg-white border-2 border-[#FFD700] rounded-3xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-100/50 flex flex-col h-full relative overflow-hidden min-h-[420px]">
                            {/* Graphic Container for Trainer Directory */}
                            <div className="h-44 w-full bg-white flex items-center justify-center p-8 transition-colors">
                                <img
                                    src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1771681351/undraw_athletes-training_koqa_caxxuf.svg"
                                    alt="SVG_Graphic"
                                    className="w-full h-full object-contain transition-all scale-100 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-slate-900 mb-3 transition-colors">Trainer Directory</h3>
                                <p className="text-sm text-slate-500 leading-relaxed font-medium flex-grow">
                                    View and manage all trainer profiles and documentation within your jurisdiction. Access verified personnel records.
                                </p>
                                <div className="pt-8 flex items-center gap-2">
                                    <span className="text-xs font-bold text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-900 pb-1">Access Records →</span>
                                </div>
                            </div>
                        </div>
                    </Link>

                    <Link href="/doc/dashboard/approvals" className="group">
                        <div className="bg-white border-2 border-[#FFD700] rounded-3xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-100/50 flex flex-col h-full relative overflow-hidden min-h-[420px]">
                            {/* Graphic Container for Approvals */}
                            <div className="h-44 w-full bg-white flex items-center justify-center p-8 transition-colors">
                                <img
                                    src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1771681349/undraw_experience-design_d4md_oigvgq.svg"
                                    alt="SVG_Graphic"
                                    className="w-full h-full object-contain transition-all scale-100 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-slate-900 mb-3 transition-colors">Pending Approvals</h3>
                                <p className="text-sm text-slate-500 leading-relaxed font-medium flex-grow">
                                    Review and authorize new trainer applications. High-priority verification queue for district recruitment.
                                </p>
                                <div className="pt-8 flex items-center gap-2">
                                    <span className="text-xs font-bold text-slate-900 uppercase tracking-[0.2em] border-b-2 border-slate-900 pb-1">Open Queue →</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Recents Section - 4 columns */}
                <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Recents_</h3>
                        <div className="h-[1px] flex-grow mx-4 bg-slate-100" />
                    </div>

                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm min-h-[420px]">
                        <div className="space-y-6">
                            {activities.length > 0 ? activities.map((activity) => (
                                <div key={activity.id} className="group cursor-default">
                                    <div className="flex-grow space-y-0.5 border-b border-slate-50 pb-4 last:border-0">
                                        <p className="text-[11px] font-black text-slate-950 uppercase tracking-tight">{activity.title}</p>
                                        <p className="text-[11px] text-slate-500 font-medium leading-tight">{activity.description}</p>
                                        <div className="flex items-center gap-1.5 pt-1 text-[9px] font-bold text-slate-300 uppercase">
                                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                                            {activity.time}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="py-20 text-center">
                                    <p className="text-[11px] font-bold text-slate-300 uppercase tracking-widest leading-loose">No recently processed<br />activity available</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Subtle Footer */}
            <div className="pt-20 pb-10 border-t border-slate-50 text-center">
                <p className="text-[9px] text-slate-300 font-bold uppercase tracking-[0.4em]">
                    HSGA HYDERABAD COMMAND // SECURE_PORTAL_V2 // 2026
                </p>
            </div>
        </div>
    );
}

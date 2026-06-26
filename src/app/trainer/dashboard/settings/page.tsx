'use client';

import { useState, useEffect } from 'react';
import { User, Shield, Info } from 'lucide-react';

type TrainerProfile = {
    uniqueId: string;
    fullName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    createdAt: string;
};

export default function TrainerSettings() {
    const [profile, setProfile] = useState<TrainerProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/trainer/me');
                if (res.ok) {
                    const data = await res.json();
                    setProfile(data);
                }
            } catch (error) {
                console.error('Failed to fetch profile', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div className="text-slate-400 font-medium animate-pulse p-4">Loading settings...</div>;
    if (!profile) return null;

    const details = [
        { label: 'Full Name', value: profile.fullName, icon: User },
        { label: 'Trainer ID', value: profile.uniqueId, isMono: true, icon: Shield },
        { label: 'Phone', value: profile.phoneNo },
        { label: 'Email', value: profile.email },
        { label: 'District', value: profile.district },
        { label: 'Registered On', value: new Date(profile.createdAt).toLocaleDateString() },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Account Settings</h1>
                        <p className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-widest">Official registration details</p>
                    </div>
                </div>

                <div className="p-2">
                    <div className="divide-y divide-slate-50 bg-slate-50/30 rounded-2xl overflow-hidden">
                        {details.map((item) => (
                            <div key={item.label} className="grid grid-cols-1 sm:grid-cols-3 px-8 py-6 items-center hover:bg-white transition-colors">
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{item.label}</span>
                                <span className={`sm:col-span-2 text-sm text-slate-700 font-medium ${item.isMono && 'font-mono text-[#7C3AED]'}`}>
                                    {item.value}
                                </span>
                            </div>
                        ))}
                        <div className="grid grid-cols-1 sm:grid-cols-3 px-8 py-6 items-center hover:bg-white transition-colors">
                            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Account Status</span>
                            <div className="sm:col-span-2 flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${profile.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                    profile.status === 'PENDING' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                        'bg-red-50 text-red-600 border-red-100'
                                    }`}>
                                    {profile.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex gap-4">
                <div className="p-2 bg-white rounded-xl shadow-sm h-fit">
                    <Info className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    Note: Your registration details are verified against government records and are currently read-only.
                    To update your official information or district allocation, please approach the HSGA head office with the necessary supporting documents.
                </p>
            </div>
        </div>
    );
}

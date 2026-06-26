'use client';

import React, { useState, useEffect } from 'react';
import {
    Database,
    AlertCircle,
    RefreshCw,
    Phone
} from 'lucide-react';

export default function DatabaseMonitor() {
    const [health, setHealth] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchHealth = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/db-health');
            const data = await res.json();
            setHealth(data);
        } catch (e) {
            setHealth({ status: 'UNHEALTHY', error: 'Database Offline' });
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchHealth();
        const interval = setInterval(fetchHealth, 60000);
        return () => clearInterval(interval);
    }, []);

    const maintenancePlan = Array.from({ length: 12 }, (_, i) => {
        const date = new Date(2026, 1 + i, 20); // Starting from Feb 20 (index 1 is Feb in my logic? No, 0=Jan, 1=Feb)
        // User said: submitted on 20 feb, next march 20.
        // So index 1 is Feb 20 (submitted). Index 2 is March 20.
        return {
            month: date.toLocaleString('default', { month: 'long' }),
            year: date.getFullYear(),
            date: '20th',
            status: i === 0 ? 'COMPLETED' : 'SCHEDULED'
        };
    });

    return (
        <div className="space-y-5 pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-lg border border-slate-100 shadow-sm">
                <div>
                    <div className="flex items-center gap-2">
                        <Database className="w-5 h-5 text-indigo-600" />
                        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Database Monitor</h1>
                    </div>
                    <p className="text-[9px] font-bold text-slate-400  tracking-tight mt-1">Real-time system health & maintenance</p>
                </div>
                <button
                    onClick={fetchHealth}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-[9px] font-bold  tracking-tight hover:bg-indigo-600 transition-all active:scale-95"
                >
                    <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} /> Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className={`lg:col-span-2 p-6 rounded-lg border transition-all ${health?.status === 'HEALTHY' ? 'bg-emerald-50/20 border-emerald-100' : 'bg-rose-50/30 border-rose-100'
                    }`}>
                    <div className="flex items-start justify-between mb-6">
                        <div className="space-y-1">
                            <h2 className="text-[9px] font-bold text-slate-400  tracking-tight">Status</h2>
                            <p className={`text-2xl font-bold tracking-tighter ${health?.status === 'HEALTHY' ? 'text-emerald-600' : 'text-rose-600'
                                }`}>
                                {loading ? 'CHECKING...' : health?.status || 'UNKNOWN'}
                            </p>
                        </div>
                        {health?.latency && (
                            <div className="text-right">
                                <p className="text-[9px] font-bold text-slate-400  tracking-tight">Latency</p>
                                <p className="text-lg font-bold text-slate-900">{health.latency}</p>
                            </div>
                        )}
                    </div>

                    {health?.status !== 'HEALTHY' && !loading && (
                        <div className="bg-white p-4 border border-rose-200 shadow-sm space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-rose-600">
                                <AlertCircle className="w-4 h-4" />
                                <p className="text-[10px] font-bold  tracking-tight">System Issue Detected</p>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-relaxed font-medium">The database connection is unstable. Contact technical support.</p>
                            <a
                                href="https://www.redlix.co.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 text-white text-[9px] font-bold  tracking-tight hover:bg-slate-900 transition-all"
                            >
                                <Phone className="w-3 h-3" /> Contact Support
                            </a>
                        </div>
                    )}

                    <div className="grid grid-cols-3 gap-6 mt-6 border-t border-slate-100 pt-6">
                        <div>
                            <p className="text-[9px] font-bold text-slate-400  tracking-tight">Engine</p>
                            <p className="text-xs font-bold text-slate-900 mt-0.5">{health?.engine || 'PostgreSQL'}</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-bold text-slate-400  tracking-tight">Environment</p>
                            <p className="text-xs font-bold text-indigo-600 mt-0.5  tracking-tight">Production</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-bold text-slate-400  tracking-tight">Uptime</p>
                            <p className="text-xs font-bold text-emerald-600 mt-0.5">99.9%</p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg text-white">
                    <div className="space-y-5">
                        <h2 className="text-[9px] font-bold  tracking-tight text-slate-400">Maintenance Plan</h2>
                        <div className="space-y-3">
                            <div className="p-3 bg-white/5 border border-white/10">
                                <p className="text-[8px] font-bold text-indigo-400  tracking-[0.2em] mb-1">Last Run</p>
                                <p className="text-xs font-bold text-slate-100">Feb 20, 2026</p>
                            </div>
                            <div className="p-3 bg-indigo-600/20 border border-indigo-500/30">
                                <p className="text-[8px] font-bold text-indigo-300  tracking-[0.2em] mb-1">Next Run</p>
                                <p className="text-xs font-bold text-white">Mar 20, 2026</p>
                            </div>
                        </div>
                        <p className="text-[9px] text-slate-500 leading-relaxed font-medium italic pt-2">Automated indexing performed every 30 days.</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-50">
                    <h2 className="text-[10px] font-bold text-slate-900  tracking-tight">1-Year Roadmap</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-5 py-3 text-[9px] font-bold text-slate-800  tracking-tight">Period</th>
                                <th className="px-5 py-3 text-[9px] font-bold text-slate-800  tracking-tight">Scheduled</th>
                                <th className="px-5 py-3 text-[9px] font-bold text-slate-800  tracking-tight">Action</th>
                                <th className="px-5 py-3 text-[9px] font-bold text-slate-800  tracking-tight text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {maintenancePlan.map((plan, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-5 py-3 text-xs font-bold text-slate-900">{plan.month}</td>
                                    <td className="px-5 py-3 text-[10px] text-slate-800 font-semibold">{plan.date}</td>
                                    <td className="px-5 py-3 text-[8px] font-bold text-slate-600  tracking-tight">Maintenance</td>
                                    <td className="px-5 py-3 text-right">
                                        <span className={`text-[8px] font-bold tracking-tight ${plan.status === 'COMPLETED' ? 'text-emerald-600' : 'text-slate-600'
                                            }`}>
                                            {plan.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

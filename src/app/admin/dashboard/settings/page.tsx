'use client';

import React, { useState } from 'react';
import { Shield, Bell, User, Database, Globe, Lock, Mail, Terminal, HardDrive, RefreshCw, MessageSquare, Loader2, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
    const [isClearing, setIsClearing] = useState(false);

    const handleClearData = async () => {
        const confirmed = window.confirm(
            "CRITICAL ACTION REQUIRED: This will permanently 'wash out' all system data including students, institutions, trainers, and submissions. This action cannot be undone.\n\nAre you absolutely sure you want to proceed?"
        );

        if (!confirmed) return;

        setIsClearing(true);
        try {
            const res = await fetch('/api/admin/system/clear-data', { method: 'POST' });
            const data = await res.json();

            if (data.success) {
                alert("SUCCESS: All system data has been washed out.");
                window.location.reload();
            } else {
                alert("ERROR: " + (data.error || "Failed to clear data."));
            }
        } catch (error) {
            console.error(error);
            alert("SYSTEM ERROR: Failed to communicate with the database.");
        } finally {
            setIsClearing(false);
        }
    };

    return (
        <div className="space-y-8 md:space-y-12 pb-20">
            <div>
                <h1 className="text-xl md:text-3xl font-bold text-slate-900 tracking-tight ">System <span className="text-[#003366]">Settings</span></h1>
                <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 tracking-tight  leading-relaxed">Management & Infrastructure Control</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col group">
                    <div className="p-5 md:p-6 bg-[#003366] text-white flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Shield className="w-5 h-5 text-white" />
                            <h2 className="text-[11px] font-bold tracking-tight ">Security</h2>
                        </div>
                        <Lock className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="p-6 md:p-8 space-y-8 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold text-slate-900 tracking-tight ">Two-Factor Authentication</p>
                                <p className="text-[10px] text-slate-500 font-bold mt-1  tracking-tighter">Enhance account access security</p>
                            </div>
                            <div className="w-12 h-6 bg-slate-100 border border-slate-200 cursor-not-allowed flex items-center px-1">
                                <div className="w-4 h-4 bg-slate-300"></div>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-50 pt-8">
                            <div>
                                <p className="text-xs font-bold text-slate-900 tracking-tight ">Password Expiry Policy</p>
                                <p className="text-[10px] text-[#003366] font-bold mt-1 italic tracking-tight ">Cycle: 90 Days (Active)</p>
                            </div>
                            <button className="px-4 py-2 bg-slate-100 text-[#003366] text-[10px] font-bold tracking-tight  hover:bg-[#003366] hover:text-white transition-all rounded-lg">Update</button>
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col group">
                    <div className="p-5 md:p-6 bg-[#003366] text-white flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Bell className="w-5 h-5 text-white" />
                            <h2 className="text-[11px] font-bold tracking-tight ">Notifications</h2>
                        </div>
                        <Mail className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="p-6 md:p-8 space-y-8 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold text-slate-900 tracking-tight ">Email Alerts</p>
                                <p className="text-[10px] text-slate-500 font-bold mt-1  tracking-tighter">Get summaries of new messages</p>
                            </div>
                            <div className="w-12 h-6 bg-[#003366] flex items-center justify-end px-1 cursor-pointer">
                                <div className="w-4 h-4 bg-white"></div>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-50 pt-8">
                            <div>
                                <p className="text-xs font-bold text-slate-900 tracking-tight ">System Error Alerts</p>
                                <p className="text-[10px] text-slate-500 font-bold mt-1  tracking-tighter">Get notified if something breaks</p>
                            </div>
                            <div className="w-12 h-6 bg-[#003366] flex items-center justify-end px-1 cursor-pointer">
                                <div className="w-4 h-4 bg-white"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col group">
                    <div className="p-5 md:p-6 bg-[#003366] text-white flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Globe className="w-5 h-5 text-white" />
                            <h2 className="text-[11px] font-bold tracking-tight ">Regions</h2>
                        </div>
                        <Terminal className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="p-6 md:p-8 space-y-8 flex-1">
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 tracking-tight ">Operational Sector</p>
                                <p className="text-sm font-bold text-slate-900 ">Telangana State</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 tracking-tight ">District Coverage</p>
                                <p className="text-sm font-bold text-[#003366] ">33 Zones Active</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col group">
                    <div className="p-5 md:p-6 bg-[#003366] text-white flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <RefreshCw className="w-5 h-5 text-white" />
                            <h2 className="text-[11px] font-bold tracking-tight ">Maintenance</h2>
                        </div>
                        <HardDrive className="w-4 h-4 text-white/50" />
                    </div>
                    <div className="p-6 md:p-8 space-y-6 flex-1 flex flex-col justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-900 tracking-tight ">System Status & Logs</p>
                            <p className="text-[10px] text-slate-500 font-bold mt-1  tracking-tighter">Monitor system performance and updates.</p>
                        </div>
                        <a
                            href="https://www.redlix.co.in/maintenance"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full text-center px-4 py-3 bg-[#003366] text-white text-[10px] font-bold tracking-tight  hover:bg-[#004080] transition-all rounded-lg shadow-md"
                        >
                            Open Maintenance
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-8 md:mt-12 bg-rose-50 border-2 border-rose-200 p-6 md:p-10 relative overflow-hidden rounded-lg">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <Database className="w-32 h-32 text-rose-600" />
                </div>
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="space-y-4 max-w-2xl">
                        <div className="flex items-center gap-3 text-rose-600">
                            <AlertTriangle className="w-6 h-6" />
                            <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tighter ">Danger Zone: System Washout</h2>
                        </div>
                        <p className="text-[11px] md:text-xs font-bold text-slate-500 tracking-tight  leading-relaxed">
                            Initialize a complete data wipe. This will permanently delete all records from the database including students, institutions, and trainers.
                        </p>
                    </div>
                    <button
                        onClick={handleClearData}
                        disabled={isClearing}
                        className="flex items-center justify-center gap-3 px-10 py-5 bg-rose-600 text-white text-[11px] font-bold tracking-tight  hover:bg-slate-900 transition-all shadow-xl active:scale-[0.98] whitespace-nowrap disabled:opacity-50 rounded-lg"
                    >
                        {isClearing ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Processing Washout...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="w-4 h-4" />
                                Washout All System Data
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

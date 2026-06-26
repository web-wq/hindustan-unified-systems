'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Search, Calendar, MessageSquare, Phone, User, Inbox, ArrowRight, ShieldCheck } from 'lucide-react';

interface Submission {
    id: string;
    name: string;
    email: string;
    message: string;
    phone?: string;
    subject?: string;
    createdAt: string;
}

export default function ContactSubmissionsPage() {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            const res = await fetch('/api/contact');
            if (res.ok) {
                const data = await res.json();
                setSubmissions(data);
            }
        } catch (error) {
            console.error("Failed to fetch contact submissions");
        } finally {
            setLoading(false);
        }
    };

    const filteredSubmissions = submissions.filter(sub =>
        sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (sub.subject && sub.subject.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8 md:space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-xl md:text-3xl font-semibold text-slate-900 tracking-tight">Portal Messages</h1>
                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 mt-2 tracking-wide leading-relaxed">View and manage messages from the website</p>
                </div>

                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#003366] transition-colors w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by name or subject..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 pr-6 py-4 border border-slate-200 focus:bg-white bg-slate-50 focus:border-[#003366] outline-none text-[10px] font-semibold tracking-wide w-full transition-all"
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-40">
                    <p className="text-[10px] font-semibold text-slate-300 tracking-wide animate-pulse">Loading messages...</p>
                </div>
            ) : filteredSubmissions.length === 0 ? (
                <div className="text-center py-40 bg-white border border-slate-200 shadow-inner">
                    <Inbox className="w-16 h-16 mx-auto mb-6 text-slate-100" />
                    <p className="text-slate-400 text-[10px] font-semibold tracking-wide">No messages found.</p>
                </div>
            ) : (
                <div className="space-y-6 md:space-y-8">
                    {filteredSubmissions.map((sub, index) => (
                        <motion.div
                            key={sub.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white border-2 border-slate-100 hover:border-[#003366] shadow-sm hover:shadow-xl group transition-all duration-300 overflow-hidden"
                        >
                            <div className="flex flex-col lg:flex-row">
                                
                                <div className="p-6 md:p-8 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-100 w-full lg:w-80 shrink-0 flex flex-col justify-between">
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-semibold text-xl italic border-b-4 border-orange-500 group-hover:bg-[#003366] transition-colors shadow-lg">
                                                {sub.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-slate-900 tracking-tight">{sub.name}</h3>
                                                <p className="text-[9px] font-semibold text-slate-400 tracking-wide mt-1">Sender</p>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="flex items-center gap-3 text-[10px] font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                                                <Mail className="w-3.5 h-3.5 text-[#003366]" /> {sub.email}
                                            </p>
                                            {sub.phone && (
                                                <p className="flex items-center gap-3 text-[10px] font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                                                    <Phone className="w-3.5 h-3.5 text-[#003366]" /> {sub.phone}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-3 h-3 text-slate-300" />
                                            <span className="text-[10px] font-semibold text-slate-300">{new Date(sub.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <ShieldCheck className="w-4 h-4 text-green-500/20 group-hover:text-green-500 transition-colors" />
                                    </div>
                                </div>

                                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-2">
                                                <ArrowRight className="w-4 h-4 text-[#003366]" />
                                                <h4 className="text-sm font-semibold text-slate-900 tracking-wide italic line-clamp-1">
                                                    Subject: {sub.subject || 'General Inquiry'}
                                                </h4>
                                            </div>
                                            <span className="shrink-0 text-[8px] font-semibold text-white bg-slate-900 px-2 py-0.5 tracking-wide">
                                                New
                                            </span>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-slate-100 group-hover:bg-[#E8F1FF]0 transition-colors"></div>
                                            <div className="bg-slate-50/50 p-6 border border-slate-100 group-hover:bg-white transition-all">
                                                <p className="text-xs md:text-sm font-semibold text-slate-600 leading-relaxed tracking-tight">
                                                    {sub.message}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-8 flex justify-end">
                                        <button className="flex items-center gap-3 px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 text-[10px] font-semibold tracking-wide hover:bg-slate-900 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none translate-y-[-2px] active:translate-y-0">
                                            Reply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}

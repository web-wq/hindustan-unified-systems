'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Plus, Trash2, Users, Calendar, MapPin, X, Loader2, ArrowRight, UserPlus, FileText, Globe } from 'lucide-react';

interface Job {
    id: string;
    title: string;
    role: string;
    type: string;
    location: string;
    description: string;
    deadline: string;
    active: boolean;
    createdAt: string;
}

export default function JobsManagementPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        role: '',
        type: 'Full-time',
        location: '',
        description: '',
        deadline: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await fetch('/api/careers/jobs');
            if (res.ok) {
                const data = await res.json();
                setJobs(data);
            }
        } catch (error) {
            console.error("Failed to fetch jobs");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Confirm removal of this strategic posting?")) return;
        try {
            const res = await fetch(`/api/careers/jobs?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                setJobs(jobs.filter(job => job.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete job");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch('/api/careers/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newJob = await res.json();
                setJobs([newJob.job, ...jobs]);
                setIsModalOpen(false);
                setFormData({ title: '', role: '', type: 'Full-time', location: '', description: '', deadline: '' });
            }
        } catch (error) {
            console.error("Failed to create job");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-8 md:space-y-12 pb-20">
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8">
                <div>
                    <h1 className="text-xl md:text-3xl font-semibold text-slate-900 tracking-tight">Job <span className="text-[#003366]">Openings</span></h1>
                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 mt-2 tracking-wide leading-relaxed">Manage job postings and view applications</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/admin/dashboard/careers/applications"
                        className="flex items-center justify-center gap-3 px-6 py-4 bg-white text-slate-900 border-2 border-slate-900 text-[10px] font-semibold tracking-wide hover:bg-slate-50 transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-none translate-y-[-2px] active:translate-y-0"
                    >
                        See Applications
                    </Link>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center justify-center gap-3 px-8 py-4 bg-[#003366] text-white text-[10px] font-semibold tracking-wide hover:bg-slate-900 transition-all shadow-[4px_4px_0_0_rgba(255,165,0,0.4)] hover:shadow-none translate-y-[-2px] active:translate-y-0"
                    >
                        Add New Job
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-40">
                    <p className="text-[10px] font-semibold text-slate-300 tracking-wide animate-pulse">Loading jobs...</p>
                </div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-40 bg-white border border-slate-200">
                    <Briefcase className="w-16 h-16 mx-auto mb-6 text-slate-100" />
                    <p className="text-slate-400 text-[10px] font-semibold tracking-wide">No active jobs found.</p>
                </div>
            ) : (
                <div className="space-y-4 md:space-y-6">
                    {jobs.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white border-2 border-slate-100 hover:border-[#003366] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                                <Globe className="w-24 h-24 text-[#003366]" />
                            </div>

                            <div className="space-y-4 relative z-10">
                                <div className="flex flex-wrap items-center gap-4">
                                    <h3 className="text-lg font-semibold text-slate-900 tracking-tight group-hover:text-[#003366] transition-colors">{job.title}</h3>
                                    <span className={`text-[8px] font-semibold px-2 py-0.5 tracking-wide border-2 ${job.active ? 'bg-green-50 text-green-700 border-green-500/20' : 'bg-slate-50 text-slate-500 border-slate-500/20'}`}>
                                        {job.active ? 'Active' : 'Closed'}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-3">
                                    <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                        <Briefcase className="w-3.5 h-3.5 text-[#003366]" /> {job.role}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 tracking-wide">
                                        <MapPin className="w-3.5 h-3.5 text-[#003366]" /> {job.location || 'Remote HQ'}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-300 italic">
                                        <Calendar className="w-3.5 h-3.5" /> Deadline: {job.deadline || 'Open'}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 relative z-10 shrink-0">
                                <button
                                    onClick={() => handleDelete(job.id)}
                                    className="px-4 py-2 text-slate-400 hover:text-red-600 text-[10px] font-semibold transition-all"
                                >
                                    Delete
                                </button>
                                <div className="h-10 w-px bg-slate-100 hidden md:block" />
                                <Link
                                    href="/admin/dashboard/careers/applications"
                                    className="px-4 py-2 text-[#003366] hover:text-[#003366] text-[10px] font-semibold transition-all"
                                >
                                    View Applications
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-6 overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full h-full md:h-auto md:max-w-3xl overflow-hidden relative z-[201] border-t-[12px] border-[#003366] shadow-2xl flex flex-col"
                        >
                            <div className="px-8 py-10 bg-slate-50 border-b border-slate-100 relative group/header overflow-hidden shrink-0">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover/header:rotate-12 transition-transform duration-700">
                                    <UserPlus className="w-32 h-32 text-[#003366]" />
                                </div>
                                <div className="relative z-10">
                                    <h2 className="text-2xl font-semibold text-slate-900 tracking-tighter italic">Add New <span className="text-[#003366]">Job</span></h2>
                                    <p className="text-[10px] font-semibold text-slate-500 tracking-wide mt-2">Enter job details below</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors p-2"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 md:p-12 space-y-10 custom-scrollbar">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Job Title
                                        </label>
                                        <input required type="text" name="title" value={formData.title} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all" placeholder="e.g. Chief Technologist" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Department
                                        </label>
                                        <input required type="text" name="role" value={formData.role} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all" placeholder="e.g. Core Operations" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Employment Type
                                        </label>
                                        <select name="type" value={formData.type} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all cursor-pointer">
                                            <option>Full-time</option>
                                            <option>Part-time</option>
                                            <option>Contract</option>
                                            <option>Internship</option>
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Job Location
                                        </label>
                                        <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all" placeholder="e.g. Remote / HQ / Bengaluru" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Deadline
                                    </label>
                                    <input type="date" name="deadline" value={formData.deadline} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all" />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-semibold text-slate-900 tracking-wide flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-[#E8F1FF]0" /> Job Description
                                    </label>
                                    <textarea required name="description" rows={6} value={formData.description} onChange={handleInputChange} className="w-full px-6 py-6 bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-sm font-semibold text-slate-600 leading-relaxed tracking-tight transition-all" placeholder="Enter job description..."></textarea>
                                </div>

                                <div className="pt-10 flex flex-col md:flex-row justify-end gap-6 shrink-0">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-10 py-4 text-slate-400 hover:text-slate-900 text-[10px] font-semibold tracking-wide transition-all order-2 md:order-1">Cancel</button>
                                    <button type="submit" disabled={submitting} className="px-12 py-4 bg-[#003366] text-white text-[10px] font-semibold tracking-wide hover:bg-slate-900 transition-all shadow-[6px_6px_0_0_rgba(255,165,0,0.4)] hover:shadow-none translate-y-[-2px] active:translate-y-0 flex items-center justify-center gap-4 order-1 md:order-2">
                                        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Save Job</>}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

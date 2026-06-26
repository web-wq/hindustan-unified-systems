'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Plus, Trash2, Download, Search, X, Loader2, Upload, Database, Shield, LayoutGrid, List, Eye } from 'lucide-react';

interface Doc {
    id: string;
    title: string;
    description: string;
    fileUrl: string;
    category: string;
    createdAt: string;
}

export default function DocumentsManagementPage() {
    const [docs, setDocs] = useState<Doc[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        fileUrl: '',
        category: 'General'
    });

    useEffect(() => {
        fetchDocs();
    }, []);

    const fetchDocs = async () => {
        try {
            const res = await fetch('/api/documents');
            if (res.ok) {
                const data = await res.json();
                setDocs(data);
            }
        } catch (error) {
            console.error("Failed to fetch documents");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("CONFIRM REMOVAL: THIS ARTIFACT WILL BE PERMANENTLY DELETED FROM THE REGISTRY.")) return;
        try {
            const res = await fetch(`/api/documents?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                setDocs(docs.filter(d => d.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete document");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch('/api/documents', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                const newDoc = await res.json();
                setDocs([newDoc.doc, ...docs]);
                setIsModalOpen(false);
                setFormData({ title: '', description: '', fileUrl: '', category: 'General' });
            }
        } catch (error) {
            console.error("Failed to create document");
        } finally {
            setSubmitting(false);
        }
    };

    const filteredDocs = docs.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (doc.category && doc.category.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8 md:space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-xl md:text-3xl font-semibold text-slate-900 tracking-tight">File <span className="text-[#003366]">List</span></h1>
                    <p className="text-[10px] md:text-xs font-semibold text-slate-500 mt-2 tracking-wide leading-relaxed">View and manage documents and files</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white hover:bg-[#003366] transition-all text-[11px] font-semibold tracking-wide shadow-xl active:scale-95 whitespace-nowrap border-b-4 border-orange-600"
                    >
                        Add New File
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-white p-4 border border-slate-200 shadow-sm">
                <div className="relative w-full lg:max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by name or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 pr-6 py-3 border border-slate-100 bg-slate-50 focus:bg-white focus:border-[#003366] outline-none text-[10px] font-semibold tracking-wide w-full transition-all"
                    />
                </div>

                <div className="flex items-center gap-4 w-full lg:w-auto justify-between sm:justify-end">
                    <div className="flex items-center bg-slate-100 p-1 border border-slate-200">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 transition-all ${viewMode === 'grid' ? 'bg-white text-[#003366] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 transition-all ${viewMode === 'list' ? 'bg-white text-[#003366] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="px-5 py-2 bg-slate-50 border border-slate-100 text-[9px] font-semibold text-slate-400 tracking-wide">
                        Total: <span className="text-[#003366]">{docs.length}</span>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-32 gap-3 text-slate-400">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span className="text-xs font-semibold tracking-wide">Loading documents...</span>
                </div>
            ) : filteredDocs.length === 0 ? (
                <div className="text-center py-40 bg-white border border-slate-200 shadow-inner">
                    <Database className="w-16 h-16 mx-auto mb-6 text-slate-100" />
                    <p className="text-slate-400 text-[10px] font-semibold tracking-wide">No records matching current filter.</p>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10">
                    {filteredDocs.map((doc) => (
                        <motion.div
                            key={doc.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border-2 border-slate-100 hover:border-orange-500/20 shadow-sm hover:shadow-2xl group transition-all duration-500 flex flex-col relative overflow-hidden"
                        >
                            <div className="p-6 md:p-8 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="p-4 bg-slate-900 text-white border-b-4 border-orange-500 group-hover:bg-[#003366] transition-colors shadow-lg">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <button
                                        onClick={() => handleDelete(doc.id)}
                                        className="px-3 py-1.5 text-slate-300 hover:text-red-600 hover:bg-red-50 text-[10px] font-semibold transition-all"
                                    >
                                        Delete
                                    </button>
                                </div>

                                <div className="mb-8 space-y-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[8px] font-semibold text-white bg-[#003366] px-2 py-0.5 tracking-wide">
                                            {doc.category || 'General'}
                                        </span>
                                        <span className="text-[8px] font-semibold text-slate-400 tracking-wide">
                                            {new Date(doc.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900 tracking-tight leading-none group-hover:text-[#003366] transition-colors line-clamp-2">{doc.title}</h3>
                                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed line-clamp-3">{doc.description}</p>
                                </div>

                                <a
                                    href={doc.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-auto w-full py-4 bg-slate-50 hover:bg-slate-900 text-slate-400 hover:text-white text-[10px] font-semibold tracking-wide flex items-center justify-center gap-3 transition-all border border-slate-100 hover:border-slate-900"
                                >
                                    View File
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="bg-white border border-slate-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-900 text-white text-[9px] font-semibold tracking-wide">
                            <tr>
                                <th className="px-8 py-5">File Name</th>
                                <th className="px-8 py-5 hidden md:table-cell">Date</th>
                                <th className="px-8 py-5 hidden lg:table-cell">Category</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredDocs.map((doc) => (
                                <tr key={doc.id} className="hover:bg-slate-50 transition-all group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-slate-100 text-slate-400 group-hover:text-[#003366] group-hover:bg-white border border-transparent group-hover:border-slate-200 transition-all">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div className="max-w-xs md:max-w-md">
                                                <p className="text-xs font-semibold text-slate-900 tracking-tight line-clamp-1">{doc.title}</p>
                                                <p className="text-[9px] text-slate-400 font-medium truncate">{doc.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 hidden md:table-cell">
                                        <span className="text-[10px] font-semibold text-slate-500">{new Date(doc.createdAt).toLocaleDateString()}</span>
                                    </td>
                                    <td className="px-8 py-5 hidden lg:table-cell">
                                        <span className="text-[9px] font-semibold text-[#003366] bg-[#E8F1FF] px-3 py-1 border border-orange-100 tracking-wide">{doc.category || 'General'}</span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex justify-end gap-3 text-slate-400">
                                            <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 hover:text-[#003366] text-[10px] font-semibold transition-colors">View</a>
                                            <button onClick={() => handleDelete(doc.id)} className="px-3 py-1.5 hover:text-red-600 text-[10px] font-semibold transition-colors">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6">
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
                            className="bg-white w-full h-full md:h-auto md:max-w-xl overflow-hidden relative z-[101] border-t-[10px] border-[#003366] shadow-2xl flex flex-col"
                        >
                            <div className="p-6 md:p-10 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight">Add <span className="text-[#003366]">File</span></h2>
                                    <p className="text-[9px] font-semibold text-slate-400 tracking-wide mt-1">Upload a new document to the system</p>
                                </div>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-100 text-slate-400 hover:bg-red-600 hover:text-white transition-all">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-6 flex-1 overflow-y-auto">
                                <div className="space-y-2">
                                    <label className="block text-[10px] font-semibold text-slate-400 tracking-wide ml-1">Document Name</label>
                                    <input required type="text" name="title" value={formData.title} onChange={handleInputChange}
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-semibold tracking-wide transition-all"
                                        placeholder="e.g. Monthly Report 2026" />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-semibold text-slate-400 tracking-wide ml-1">Category</label>
                                        <select name="category" value={formData.category} onChange={handleInputChange}
                                            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-[10px] font-semibold tracking-wide transition-all cursor-pointer">
                                            <option>General</option>
                                            <option>Forms</option>
                                            <option>Legal</option>
                                            <option>Reports</option>
                                            <option>Manuals</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-semibold text-slate-400 tracking-wide ml-1">Security</label>
                                        <div className="flex items-center gap-3 px-5 py-4 bg-slate-50 border border-slate-100">
                                            <Shield className="w-4 h-4 text-[#003366]" />
                                            <span className="text-[10px] font-semibold text-slate-400">Standard Encryption</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-[10px] font-semibold text-slate-400 tracking-wide ml-1">File Link (URL)</label>
                                    <div className="relative">
                                        <Upload className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#003366]" />
                                        <input required type="url" name="fileUrl" value={formData.fileUrl} onChange={handleInputChange}
                                            className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-[10px] font-semibold transition-all"
                                            placeholder="https://your-file-link.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-[10px] font-semibold text-slate-400 tracking-wide ml-1">Operational Summary</label>
                                    <textarea name="description" rows={3} value={formData.description} onChange={handleInputChange}
                                        className="w-full p-5 bg-slate-50 border border-slate-100 focus:bg-white focus:border-[#003366] outline-none text-xs font-medium tracking-wide leading-relaxed resize-none transition-all"
                                        placeholder="Brief metadata pertaining to artifact content..."></textarea>
                                </div>

                                <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-4 sticky bottom-0 bg-white">
                                    <button type="button" onClick={() => setIsModalOpen(false)}
                                        className="px-8 py-4 text-slate-400 hover:text-slate-900 text-[10px] font-semibold tracking-wide transition-all">
                                        Cancel
                                    </button>
                                    <button type="submit" disabled={submitting}
                                        className="px-10 py-4 bg-slate-900 text-white hover:bg-[#003366] transition-all text-[11px] font-semibold tracking-wide flex items-center justify-center gap-3 shadow-xl active:scale-95 border-b-4 border-orange-600">
                                        {submitting ? <Loader2 className="w-4 h-4 animate-spin text-[#003366]" /> : <>Save File</>}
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

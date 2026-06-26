'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageSquare, Bell, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AlertsPage() {
    const [recipient, setRecipient] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleSendAlert = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            const res = await fetch('/api/admin/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ recipient, subject, message }),
            });

            if (res.ok) {
                setStatus({ type: 'success', message: 'Alert sent successfully!' });
                setRecipient('');
                setSubject('');
                setMessage('');
            } else {
                const data = await res.json();
                setStatus({ type: 'error', message: data.error || 'Failed to send alert.' });
            }
        } catch (error) {
            setStatus({ type: 'error', message: 'An unexpected error occurred.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Bell className="text-[#003366]" />
                    System Alerts & Notifications
                </h1>
                <p className="text-slate-500">Send official communications and alerts to registered users.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white border border-slate-100 shadow-sm p-8"
                    >
                        <form onSubmit={handleSendAlert} className="space-y-6">
                            {/* Recipient */}
                            <div className="space-y-2">
                                <label className="text-[12px] font-bold text-slate-500  tracking-wider flex items-center gap-2">
                                    <Mail size={14} className="text-[#003366]" />
                                    Recipient Email
                                </label>
                                <input
                                    type="email"
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    placeholder="user@example.com"
                                    required
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-violet-600 focus:bg-white outline-none transition-all rounded-lg text-sm"
                                />
                            </div>

                            {/* Subject */}
                            <div className="space-y-2">
                                <label className="text-[12px] font-bold text-slate-500  tracking-wider flex items-center gap-2">
                                    <MessageSquare size={14} className="text-[#003366]" />
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="Enter alert subject"
                                    required
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-violet-600 focus:bg-white outline-none transition-all rounded-lg text-sm"
                                />
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label className="text-[12px] font-bold text-slate-500  tracking-wider flex items-center gap-2">
                                    <FileText size={14} className="text-[#003366]" />
                                    Message Content
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Type your official message here..."
                                    required
                                    rows={8}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-violet-600 focus:bg-white outline-none transition-all rounded-lg text-sm resize-none"
                                />
                            </div>

                            {/* Status Display */}
                            {status && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`p-4 flex items-center gap-3 border ${
                                        status.type === 'success' 
                                            ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                                            : 'bg-rose-50 border-rose-100 text-rose-700'
                                    }`}
                                >
                                    {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                                    <span className="text-sm font-semibold">{status.message}</span>
                                </motion.div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-[#003366] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#002244] transition-all disabled:opacity-50 active:scale-[0.99] rounded-lg"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Dispatch Official Alert
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Guidelines Column */}
                <div className="space-y-6">
                    <div className="bg-slate-900 p-6 text-white border border-slate-800">
                        <h3 className="text-xs font-bold  tracking-[0.2em] mb-4 text-violet-400">Dispatch Rules</h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3 text-xs leading-relaxed opacity-80">
                                <div className="w-1.5 h-1.5 bg-violet-500 shrink-0 mt-1" />
                                All communications are logged for compliance and security.
                            </li>
                            <li className="flex gap-3 text-xs leading-relaxed opacity-80">
                                <div className="w-1.5 h-1.5 bg-violet-500 shrink-0 mt-1" />
                                Emails are sent via official HSGA Telangana SMTP servers.
                            </li>
                            <li className="flex gap-3 text-xs leading-relaxed opacity-80">
                                <div className="w-1.5 h-1.5 bg-violet-500 shrink-0 mt-1" />
                                Ensure the recipient's email address is accurate before dispatch.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white p-6 border border-slate-100 shadow-sm">
                        <h3 className="text-[10px] font-bold  tracking-[0.2em] mb-4 text-slate-400">Template Preview</h3>
                        <div className="border border-slate-100 p-4 space-y-2">
                            <div className="w-full h-1 bg-[#003366]" />
                            <div className="h-4 bg-slate-50 w-2/3" />
                            <div className="h-20 bg-slate-50 w-full" />
                            <div className="h-8 bg-slate-50 w-1/3" />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-4 text-center">Messages use the official sharp-edged HSGA template.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { FileText } from 'lucide-react';

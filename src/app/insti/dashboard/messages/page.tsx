'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Bell, Clock, AlertTriangle, Zap, Info, CheckCircle2,
    ArrowLeft, Mail, MailOpen
} from 'lucide-react';

type AlertItem = {
    id: string;
    title: string;
    message: string;
    target: string;
    priority: string;
    createdAt: string;
    isRead: boolean;
};

export default function InstiMessages() {
    const [alerts, setAlerts] = useState<AlertItem[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchAlerts = async () => {
        try {
            const res = await fetch('/api/insti/alerts');
            if (res.ok) {
                const data = await res.json();
                setAlerts(data.alerts || []);
                setUnreadCount(data.unreadCount || 0);
            }
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    useEffect(() => { fetchAlerts(); }, []);

    const markAsRead = async (alertId: string) => {
        try {
            await fetch('/api/insti/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alertId }),
            });
            setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, isRead: true } : a));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (e) { console.error(e); }
    };

    const markAllRead = async () => {
        const unread = alerts.filter(a => !a.isRead);
        await Promise.all(unread.map(a =>
            fetch('/api/insti/alerts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alertId: a.id }),
            })
        ));
        setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
        setUnreadCount(0);
    };

    const getPriorityStyle = (p: string) => {
        switch (p) {
            case 'URGENT': return { color: 'bg-red-100 text-red-700 border-red-200', icon: <AlertTriangle className="w-3.5 h-3.5" />, bar: 'bg-red-500' };
            case 'HIGH': return { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: <Zap className="w-3.5 h-3.5" />, bar: 'bg-orange-500' };
            case 'NORMAL': return { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: <Info className="w-3.5 h-3.5" />, bar: 'bg-blue-500' };
            default: return { color: 'bg-gray-100 text-gray-600 border-gray-200', icon: <Clock className="w-3.5 h-3.5" />, bar: 'bg-gray-400' };
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center py-32">
            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent animate-spin rounded-full"></div>
        </div>
    );

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2 uppercase italic">
                        Alerts
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse"></span>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                            {unreadCount > 0 ? `${unreadCount} unread system notices` : 'System Clear'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllRead}
                            className="px-5 py-2.5 bg-slate-50 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                        >
                            Mark All Read
                        </button>
                    )}
                    <Link
                        href="/insti/dashboard"
                        className="px-8 py-2.5 bg-[#000080] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg active:scale-95 border-b-4 border-blue-900"
                    >
                        Back
                    </Link>
                </div>
            </div>

            <div className="space-y-4">
                {alerts.map(alert => {
                    const style = getPriorityStyle(alert.priority);
                    return (
                        <div
                            key={alert.id}
                            className={`group relative bg-white border rounded-3xl p-6 shadow-sm transition-all hover:shadow-md ${!alert.isRead ? 'border-emerald-100' : 'border-slate-100 opacity-80'
                                }`}
                        >
                            <div className="flex items-start gap-5">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all ${!alert.isRead ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-400 border border-slate-100'
                                    }`}>
                                    {!alert.isRead ? <Mail className="w-6 h-6" /> : <MailOpen className="w-5 h-5" />}
                                </div>

                                <div className="flex-1 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <h3 className={`text-sm md:text-base font-black tracking-tight ${!alert.isRead ? 'text-black' : 'text-slate-600'}`}>
                                                {alert.title}
                                            </h3>
                                            {!alert.isRead && <span className="px-2 py-0.5 bg-orange-600 text-white text-[8px] font-black uppercase rounded tracking-widest">Update</span>}
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tabular-nums">
                                            {new Date(alert.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </span>
                                    </div>

                                    <p className={`text-xs md:text-sm leading-relaxed font-semibold ${!alert.isRead ? 'text-slate-900' : 'text-slate-500'}`}>
                                        {alert.message}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${style.bar}`}></span>
                                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{alert.priority} Priority</span>
                                            </div>
                                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Institutional Alert</span>
                                        </div>
                                        {!alert.isRead && (
                                            <button
                                                onClick={() => markAsRead(alert.id)}
                                                className="text-[10px] font-black text-orange-600 hover:text-white hover:bg-orange-600 border border-orange-100 px-4 py-1.5 rounded-xl transition-all uppercase tracking-widest shadow-sm"
                                            >
                                                Mark as Read
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {alerts.length === 0 && (
                    <div className="py-32 text-center border-2 border-dashed border-slate-100 rounded-3xl">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                            <Mail className="w-6 h-6 text-slate-200" />
                        </div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No Notifications</p>
                    </div>
                )}
            </div>
        </div>
    );
}

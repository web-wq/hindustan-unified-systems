'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
    Bell, X, AlertTriangle, Zap, Info, Clock,
    ChevronRight, CheckCircle2
} from 'lucide-react';

type AlertItem = {
    id: string;
    title: string;
    message: string;
    priority: string;
    createdAt: string;
    isRead: boolean;
};

type Props = {
    apiUrl: string;         
    messagesUrl: string;    
    accentColor?: string;   
};

export default function AlertPopup({ apiUrl, messagesUrl, accentColor = '#000080' }: Props) {
    const [alerts, setAlerts] = useState<AlertItem[]>([]);
    const [showPopup, setShowPopup] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const [dismissed, setDismissed] = useState(false);

    const fetchAlerts = useCallback(async () => {
        try {
            const res = await fetch(apiUrl);
            if (res.ok) {
                const data = await res.json();
                const unread = (data.alerts || []).filter((a: AlertItem) => !a.isRead);
                setAlerts(unread);
                setUnreadCount(unread.length);
                
                const popupKey = `alert_popup_dismissed_${apiUrl}`;
                if (unread.length > 0 && !sessionStorage.getItem(popupKey)) {
                    setShowPopup(true);
                }
            }
        } catch (e) { console.error(e); }
    }, [apiUrl]);

    useEffect(() => { fetchAlerts(); }, [fetchAlerts]);

    const handleDismiss = () => {
        setShowPopup(false);
        setDismissed(true);
        sessionStorage.setItem(`alert_popup_dismissed_${apiUrl}`, 'true');
    };

    const markAsRead = async (alertId: string) => {
        try {
            await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ alertId }),
            });
            setAlerts(prev => prev.filter(a => a.id !== alertId));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (e) { console.error(e); }
    };

    const getPriorityStyle = (p: string) => {
        switch (p) {
            case 'URGENT': return { bg: 'bg-red-50 border-red-200', text: 'text-red-700', icon: <AlertTriangle className="w-4 h-4 text-red-500" /> };
            case 'HIGH': return { bg: 'bg-orange-50 border-orange-200', text: 'text-orange-700', icon: <Zap className="w-4 h-4 text-orange-500" /> };
            case 'NORMAL': return { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700', icon: <Info className="w-4 h-4 text-blue-500" /> };
            default: return { bg: 'bg-gray-50 border-gray-200', text: 'text-gray-600', icon: <Clock className="w-4 h-4 text-gray-400" /> };
        }
    };

    if (!showPopup || alerts.length === 0) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={handleDismiss}>
            
            <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm"></div>

            <div
                className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                
                <div className="p-6 text-white flex justify-between items-center" style={{ backgroundColor: accentColor }}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <Bell className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-black uppercase tracking-tight">New Alerts</h3>
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
                                {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                            </p>
                        </div>
                    </div>
                    <button onClick={handleDismiss} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                    {alerts.slice(0, 5).map(alert => {
                        const style = getPriorityStyle(alert.priority);
                        return (
                            <div key={alert.id} className={`p-4 rounded-2xl border ${style.bg} transition-all`}>
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-start gap-3 flex-1">
                                        <div className="mt-0.5 flex-shrink-0">{style.icon}</div>
                                        <div className="space-y-1">
                                            <h4 className={`text-xs font-black uppercase tracking-tight ${style.text}`}>
                                                {alert.title}
                                            </h4>
                                            <p className="text-[11px] text-gray-600 font-medium leading-relaxed line-clamp-2">{alert.message}</p>
                                            <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">
                                                {new Date(alert.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => markAsRead(alert.id)}
                                        className="p-1.5 text-gray-300 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all flex-shrink-0"
                                        title="Dismiss"
                                    >
                                        <CheckCircle2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                    {alerts.length > 5 && (
                        <p className="text-center text-[10px] font-bold text-gray-400 py-2">
                            +{alerts.length - 5} more notifications
                        </p>
                    )}
                </div>

                <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                    <button onClick={handleDismiss} className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors">
                        Dismiss
                    </button>
                    <Link
                        href={messagesUrl}
                        onClick={handleDismiss}
                        className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors hover:opacity-80"
                        style={{ color: accentColor }}
                    >
                        View All Messages <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

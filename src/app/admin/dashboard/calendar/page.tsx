'use client';

import { useState, useEffect } from 'react';
import {
    Calendar as CalendarIcon,
    Trash2,
    PlusCircle,
    FileText,
    AlertTriangle,
    CalendarDays,
    CheckCircle2,
    ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Event = {
    id: string;
    title: string;
    date: string;
    description: string;
};

export default function CalendarManager() {
    const [events, setEvents] = useState<Event[]>([]);
    const [formData, setFormData] = useState({ title: '', date: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await fetch('/api/events');
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to fetch events');
            }

            if (Array.isArray(data)) {
                setEvents(data);
                setError('');
            } else {
                setEvents([]);
                console.error('API returned non-array data:', data);
            }
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError('Could not load events. Database might be syncing.');
            setEvents([]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const res = await fetch('/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setFormData({ title: '', date: '', description: '' });
                setSuccess('Event successfully added to the calendar.');
                fetchEvents();
                setTimeout(() => setSuccess(''), 3000);
            } else {
                const data = await res.json();
                throw new Error(data.error || 'Failed to record event');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;

        const res = await fetch(`/api/events?id=${id}`, {
            method: 'DELETE',
        });

        if (res.ok) {
            fetchEvents();
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Calendar <span className="text-[#003366]">Management</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        Schedule and manage upcoming events for the association.
                    </p>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100 text-xs font-bold flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4" />
                    {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 text-green-700 p-4 rounded-lg border border-green-100 text-xs font-bold flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4" />
                    {success}
                </div>
            )}

            <div className="grid lg:grid-cols-5 gap-8 items-start">
                
                <div className="lg:col-span-2">
                    <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-3">
                            <PlusCircle className="w-5 h-5 text-[#003366]" />
                            Create New Event
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-semibold text-gray-400 tracking-wide px-1">Event Title</label>
                                <div className="relative">
                                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-lg outline-none focus:bg-white text-gray-900 focus:border-blue-500 transition-all placeholder:text-gray-300 text-xs font-semibold tracking-tight"
                                        placeholder="Event name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-semibold text-gray-400 tracking-wide px-1">Scheduled Date</label>
                                <div className="relative">
                                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-lg outline-none focus:bg-white text-gray-900 focus:border-blue-500 transition-all text-xs font-semibold"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-semibold text-gray-400 tracking-wide px-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full p-4 bg-white border border-gray-100 rounded-lg outline-none focus:bg-white text-gray-900 focus:border-blue-500 transition-all h-28 resize-none text-xs font-semibold placeholder:text-gray-300"
                                    placeholder="Add any additional details about this event..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-[#003366] text-white rounded-lg hover:bg-[#000060] disabled:opacity-50 text-[11px] font-semibold tracking-wide transition-all shadow-md active:scale-[0.98]"
                            >
                                {loading ? 'Saving...' : 'Add Event'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-white">
                            <div className="flex items-center gap-3">
                                <CalendarIcon className="w-4 h-4 text-[#003366]" />
                                <h2 className="text-[10px] font-semibold text-gray-400 tracking-wide">Upcoming Events ({events.length})</h2>
                            </div>
                        </div>
                        <div className="divide-y divide-gray-50 px-2">
                            {events.length === 0 ? (
                                <div className="p-20 text-center">
                                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-50 mb-4">
                                        <CalendarIcon className="w-6 h-6 text-gray-200" />
                                    </div>
                                    <p className="text-xs font-medium text-gray-400 italic">No events scheduled yet. Start by adding one today.</p>
                                </div>
                            ) : (
                                events.map((event) => (
                                    <div key={event.id} className="p-6 flex items-start justify-between hover:bg-[#E8F1FF]/30 transition-all group rounded-lg mx-1 my-1">
                                        <div className="space-y-3 flex-1">
                                            <div className="flex items-center gap-3">
                                                <span className="text-[9px] font-semibold text-[#003366] bg-[#E8F1FF] px-2.5 py-1 rounded-lg border border-orange-100 tracking-wide">
                                                    {new Date(event.date).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 group-hover:text-[#003366] transition-colors text-lg">{event.title}</h3>
                                                {event.description && (
                                                    <p className="text-xs text-gray-500 mt-2 font-medium leading-relaxed max-w-xl italic border-l-2 border-gray-100 pl-4">{event.description}</p>
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDelete(event.id)}
                                            className="px-3 py-1.5 text-[10px] font-semibold text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

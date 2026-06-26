'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart,
    Search,
    Calendar,
    CreditCard,
    User,
    Mail,
    Phone,
    MapPin,
    IndianRupee,
    LayoutGrid,
    List,
    FileText,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

interface Donation {
    id: string;
    name: string;
    email: string;
    amount: string;
    pan?: string;
    address?: string;
    phone?: string;
    createdAt: string;
}

export default function DonationSubmissionsPage() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');

    useEffect(() => {
        fetchDonations();
    }, []);

    const fetchDonations = async () => {
        try {
            const res = await fetch('/api/donation');
            if (res.ok) {
                const data = await res.json();
                setDonations(data);
            }
        } catch (error) {
            console.error("Failed to fetch donations");
        } finally {
            setLoading(false);
        }
    };

    const filteredDonations = donations.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (d.pan && d.pan.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Donation <span className="text-[#003366]">List</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        View and manage donations received.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative flex-1 sm:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Filter by donor, email or PAN..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border border-gray-100 rounded-lg pl-11 pr-4 py-3 text-xs font-semibold focus:outline-none focus:border-blue-500 shadow-sm transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                <div className="flex items-center bg-gray-50 p-1 rounded-lg">
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white text-[#003366] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        title="Table View"
                    >
                        <List className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-[#003366] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        title="Grid View"
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </button>
                </div>
                <div className="text-[10px] font-semibold text-gray-400 tracking-wide px-4">
                    Total: <span className="text-gray-900">{filteredDonations.length}</span>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20 animate-pulse">
                    <p className="text-xs font-semibold text-gray-300 tracking-wide">Loading donations...</p>
                </div>
            ) : filteredDonations.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg border border-gray-100 shadow-sm transition-all">
                    <Heart className="w-12 h-12 mx-auto mb-4 text-gray-100" />
                    <p className="text-gray-300 text-xs font-medium italic">No contribution records found matching your search.</p>
                </div>
            ) : viewMode === 'table' ? (
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden transition-all">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white border-b border-gray-50">
                                <tr className="text-[10px] font-semibold text-gray-400 tracking-wide">
                                    <th className="px-6 py-5">Donor</th>
                                    <th className="px-6 py-5">Amount</th>
                                    <th className="px-6 py-5 hidden md:table-cell">Contact</th>
                                    <th className="px-6 py-5 hidden lg:table-cell">PAN & Address</th>
                                    <th className="px-6 py-5 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredDonations.map((donation) => (
                                    <tr key={donation.id} className="hover:bg-[#E8F1FF]/30 transition-all group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center font-semibold text-gray-400 group-hover:text-[#003366] group-hover:shadow-sm transition-all">
                                                    {donation.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="text-sm font-semibold text-gray-900 tracking-tight">{donation.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-1.5 font-semibold text-[#003366]">
                                                <IndianRupee className="w-3.5 h-3.5 text-[#003366]" />
                                                <span className="text-lg tracking-tight">{donation.amount}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 hidden md:table-cell">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-2">
                                                    <Mail className="w-3 h-3 text-gray-300" /> {donation.email}
                                                </span>
                                                {donation.phone && (
                                                    <span className="text-[11px] font-semibold text-gray-400 flex items-center gap-2">
                                                        <Phone className="w-3 h-3 text-gray-300" /> {donation.phone}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 hidden lg:table-cell">
                                            <div className="space-y-1.5">
                                                {donation.pan && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[9px] font-semibold text-gray-400 bg-white px-2 py-0.5 rounded border border-gray-100">PAN: {donation.pan}</span>
                                                    </div>
                                                )}
                                                {donation.address && (
                                                    <div className="flex items-center gap-2 max-w-[200px]">
                                                        <MapPin className="w-3 h-3 text-gray-200" />
                                                        <span className="text-[10px] text-gray-400 truncate font-medium">{donation.address}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <span className="text-[11px] font-semibold text-gray-300 group-hover:text-gray-900 transition-colors tabular-nums">
                                                {new Date(donation.createdAt).toLocaleDateString()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDonations.map((donation) => (
                        <div key={donation.id} className="bg-white rounded-lg border border-gray-100 p-6 space-y-6 transition-all hover:shadow-md group relative overflow-hidden shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white border border-gray-100 rounded-lg flex items-center justify-center font-semibold text-xl text-gray-400 group-hover:text-[#003366] group-hover:bg-white transition-all">
                                    {donation.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 tracking-tight">{donation.name}</h3>
                                    <p className="text-[10px] font-semibold text-[#003366] tracking-wide mt-1">Donor</p>
                                </div>
                            </div>

                            <div className="py-4 border-y border-gray-50 flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-semibold text-gray-300 tracking-wide">Amount</p>
                                    <div className="flex items-center gap-1 font-semibold text-gray-900">
                                        <IndianRupee className="w-4 h-4 text-[#003366]" />
                                        <span className="text-2xl tracking-tight">{donation.amount}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-semibold text-gray-300 tracking-wide">Date</p>
                                    <p className="text-xs font-semibold text-gray-900 mt-1">{new Date(donation.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="flex items-center gap-3 text-xs font-medium text-gray-500">
                                    <Mail className="w-3.5 h-3.5 text-gray-300" /> {donation.email}
                                </p>
                                {donation.phone && (
                                    <p className="flex items-center gap-3 text-xs font-medium text-gray-500">
                                        <Phone className="w-3.5 h-3.5 text-gray-300" /> {donation.phone}
                                    </p>
                                )}
                                {donation.pan && (
                                    <div className="pt-2">
                                        <span className="text-[9px] font-semibold text-[#003366] bg-[#E8F1FF] px-2 py-1 rounded border border-blue-100 tracking-wide">PAN: {donation.pan}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

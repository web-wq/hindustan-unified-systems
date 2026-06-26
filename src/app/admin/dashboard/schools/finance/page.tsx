'use client';

import { useState, useEffect } from 'react';
import { Search, ShirtIcon, IndianRupee, Package, Building2, Filter, ChevronDown, MapPin, Phone, Mail, User, Hash } from 'lucide-react';

type Institution = {
    id: string;
    uniqueId: string;
    instiName: string;
    instiType: string;
    headName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    trainerId?: string;
    address?: string;
    mandal?: string;
    udise?: string;
    management?: string;
    studentCount?: string;
    staffCount?: string;
    totalClasses?: string;
    coordinatorName?: string;
    coordinatorMobile?: string;
    mouStatus?: string;
};

type UniformOrder = {
    id: string;
    studentName: string;
    className: string;
    quantity: number;
    uniformType: string;
    size: string;
    amount: number;
    status: string;
    createdAt: string;
};

type AmountEntry = {
    id: string;
    type: string;
    amount: number;
    description: string;
    collectedFrom: string;
    createdAt: string;
};

export default function AdminSchoolFinancePage() {
    const [institutions, setInstitutions] = useState<Institution[]>([]);
    const [selectedSchool, setSelectedSchool] = useState<string>('');
    const [selectedInstitution, setSelectedInstitution] = useState<Institution | null>(null);
    const [uniforms, setUniforms] = useState<UniformOrder[]>([]);
    const [collections, setCollections] = useState<AmountEntry[]>([]);
    const [summary, setSummary] = useState({ totalUniformOrders: 0, totalUniformAmount: 0, totalCollected: 0 });
    const [loading, setLoading] = useState(true);
    const [dataLoading, setDataLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [districtFilter, setDistrictFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        const fetchInstitutions = async () => {
            try {
                const res = await fetch('/api/admin/insti');
                if (res.ok) {
                    const data = await res.json();
                    setInstitutions(Array.isArray(data) ? data : []);
                }
            } catch (e) { console.error(e); }
            setLoading(false);
        };
        fetchInstitutions();
    }, []);

    const handleSelectSchool = async (inst: Institution) => {
        setSelectedSchool(inst.uniqueId);
        setSelectedInstitution(inst);
        setShowDropdown(false);
        setDataLoading(true);
        try {
            const res = await fetch(`/api/admin/schools/${inst.uniqueId}/finance`);
            if (res.ok) {
                const data = await res.json();
                setUniforms(data.uniforms || []);
                setCollections(data.collections || []);
                setSummary(data.summary || { totalUniformOrders: 0, totalUniformAmount: 0, totalCollected: 0 });
            }
        } catch (e) { console.error(e); }
        setDataLoading(false);
    };

    const districts = [...new Set(institutions.map(i => i.district))].sort();

    const filteredInstitutions = institutions.filter(i => {
        const matchesSearch = searchQuery === '' ||
            i.instiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            i.uniqueId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (i.headName && i.headName.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesDistrict = districtFilter === '' || i.district === districtFilter;
        const matchesStatus = statusFilter === '' || i.status === statusFilter;
        return matchesSearch && matchesDistrict && matchesStatus;
    });

    if (loading) return (
        <div className="flex items-center justify-center h-96">
            <div className="w-8 h-8 border-4 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
        </div>
    );

    return (
        <div className="space-y-8">
            
            <div>
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                    School <span className="text-[#003366]">Finance</span>
                </h1>
                <p className="text-sm text-gray-500 mt-1 font-medium">Select a registered institution to view uniform orders and amount collections.</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-9 h-9 rounded-lg bg-[#003366] flex items-center justify-center">
                            <Filter className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-900  tracking-tight">Filters</span>
                    </div>

                    <div className="w-full md:w-48">
                        <select
                            value={districtFilter}
                            onChange={(e) => setDistrictFilter(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5 text-xs font-bold text-gray-700 focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Districts</option>
                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>

                    <div className="w-full md:w-48">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5 text-xs font-bold text-gray-700 focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Status</option>
                            <option value="APPROVED">Approved</option>
                            <option value="PENDING">Pending</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <div className="relative w-full md:flex-1">
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-left transition-all ${selectedSchool ? 'border-orange-400 bg-[#E8F1FF]' : 'border-gray-100 bg-gray-50 hover:border-orange-200'}`}
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                <span className="text-xs font-bold text-gray-700 truncate">
                                    {selectedInstitution ? selectedInstitution.instiName : 'Select Registered Institution...'}
                                </span>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                        </button>

                        {showDropdown && (
                            <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-white rounded-lg border border-gray-100 shadow-2xl overflow-hidden max-h-[400px] flex flex-col">
                                
                                <div className="p-3 border-b border-gray-100 sticky top-0 bg-white z-10">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search by name, ID, or head..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-100 pl-9 pr-4 py-2.5 text-xs font-semibold rounded-lg focus:outline-none focus:border-orange-500 transition-all"
                                            autoFocus
                                        />
                                    </div>
                                </div>
                                
                                <div className="px-4 py-2 bg-gray-50/50 border-b border-gray-50">
                                    <span className="text-[10px] font-bold text-gray-400  tracking-tight">{filteredInstitutions.length} institution{filteredInstitutions.length !== 1 ? 's' : ''} found</span>
                                </div>
                                
                                <div className="overflow-y-auto max-h-[300px]">
                                    {filteredInstitutions.map((inst) => (
                                        <button
                                            key={inst.uniqueId}
                                            onClick={() => handleSelectSchool(inst)}
                                            className={`w-full flex items-center gap-3 p-4 text-left transition-all border-b border-gray-50 last:border-0 ${selectedSchool === inst.uniqueId ? 'bg-[#E8F1FF]' : 'hover:bg-gray-50'}`}
                                        >
                                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${selectedSchool === inst.uniqueId ? 'bg-[#003366] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                                <Building2 className="w-4 h-4" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-bold text-gray-900 truncate">{inst.instiName}</p>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span className="text-[10px] font-bold text-gray-400 font-mono">{inst.uniqueId}</span>
                                                    <span className="text-[10px] text-gray-300">·</span>
                                                    <span className="text-[10px] font-bold text-gray-400">{inst.district}</span>
                                                    <span className="text-[10px] text-gray-300">·</span>
                                                    <span className={`text-[10px] font-bold ${inst.status === 'APPROVED' ? 'text-green-600' : inst.status === 'PENDING' ? 'text-yellow-600' : 'text-red-600'}`}>{inst.status}</span>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                    {filteredInstitutions.length === 0 && (
                                        <p className="text-gray-400 text-xs font-bold text-center py-8">No institutions match your filters</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {(districtFilter || statusFilter || searchQuery) && (
                        <button
                            onClick={() => { setDistrictFilter(''); setStatusFilter(''); setSearchQuery(''); }}
                            className="text-[10px] font-bold text-[#003366]  tracking-tight hover:text-orange-700 transition-colors flex-shrink-0"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            </div>

            {showDropdown && <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>}

            {selectedSchool && selectedInstitution && (
                <div className="space-y-6">
                    
                    <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                        <div className="bg-gradient-to-r from-[#003366] to-[#000060] p-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-white/10 rounded-lg flex items-center justify-center">
                                    <Building2 className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">{selectedInstitution.instiName}</h2>
                                    <p className="text-[10px] font-bold text-blue-200  tracking-tight">{selectedInstitution.instiType} · {selectedInstitution.uniqueId}</p>
                                </div>
                                <div className="ml-auto">
                                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold ${selectedInstitution.status === 'APPROVED' ? 'bg-green-500 text-white' : selectedInstitution.status === 'PENDING' ? 'bg-yellow-400 text-yellow-900' : 'bg-red-500 text-white'}`}>{selectedInstitution.status}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                            <div className="flex items-center gap-2.5">
                                <User className="w-4 h-4 text-gray-400" />
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400  tracking-tight">Head</p>
                                    <p className="text-xs font-bold text-gray-900">{selectedInstitution.headName || '-'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400  tracking-tight">Phone</p>
                                    <p className="text-xs font-bold text-gray-900">{selectedInstitution.phoneNo || '-'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400  tracking-tight">Email</p>
                                    <p className="text-xs font-bold text-gray-900 truncate max-w-[150px]">{selectedInstitution.email || '-'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400  tracking-tight">District</p>
                                    <p className="text-xs font-bold text-gray-900">{selectedInstitution.district}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Hash className="w-4 h-4 text-gray-400" />
                                <div>
                                    <p className="text-[9px] font-bold text-gray-400  tracking-tight">UDISE</p>
                                    <p className="text-xs font-bold text-gray-900 font-mono">{selectedInstitution.udise || '-'}</p>
                                </div>
                            </div>
                            {selectedInstitution.address && (
                                <div className="flex items-start gap-2.5 col-span-2">
                                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                    <div>
                                        <p className="text-[9px] font-bold text-gray-400  tracking-tight">Address</p>
                                        <p className="text-xs font-bold text-gray-900">{selectedInstitution.address}</p>
                                    </div>
                                </div>
                            )}
                            {selectedInstitution.coordinatorName && (
                                <div className="flex items-center gap-2.5">
                                    <User className="w-4 h-4 text-gray-400" />
                                    <div>
                                        <p className="text-[9px] font-bold text-gray-400  tracking-tight">Coordinator</p>
                                        <p className="text-xs font-bold text-gray-900">{selectedInstitution.coordinatorName}</p>
                                    </div>
                                </div>
                            )}
                            {selectedInstitution.studentCount && (
                                <div className="flex items-center gap-2.5">
                                    <User className="w-4 h-4 text-gray-400" />
                                    <div>
                                        <p className="text-[9px] font-bold text-gray-400  tracking-tight">Students</p>
                                        <p className="text-xs font-bold text-gray-900">{selectedInstitution.studentCount}</p>
                                    </div>
                                </div>
                            )}
                            {selectedInstitution.mouStatus && (
                                <div className="flex items-center gap-2.5">
                                    <Hash className="w-4 h-4 text-gray-400" />
                                    <div>
                                        <p className="text-[9px] font-bold text-gray-400  tracking-tight">MOU Status</p>
                                        <p className="text-xs font-bold text-gray-900">{selectedInstitution.mouStatus}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {dataLoading ? (
                        <div className="flex items-center justify-center h-40">
                            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent animate-spin rounded-lg"></div>
                        </div>
                    ) : (
                        <>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-lg border border-indigo-100 shadow-sm">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center"><ShirtIcon className="w-4 h-4 text-indigo-600" /></div>
                                        <p className="text-[10px] font-bold text-indigo-500  tracking-tight">Uniform Orders</p>
                                    </div>
                                    <p className="text-2xl font-bold text-indigo-900">{summary.totalUniformOrders}</p>
                                </div>
                                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-5 rounded-lg border border-emerald-100 shadow-sm">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-emerald-600" /></div>
                                        <p className="text-[10px] font-bold text-emerald-500  tracking-tight">Uniform Amount</p>
                                    </div>
                                    <p className="text-2xl font-bold text-emerald-900">₹{summary.totalUniformAmount.toLocaleString()}</p>
                                </div>
                                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-lg border border-amber-100 shadow-sm">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-amber-600" /></div>
                                        <p className="text-[10px] font-bold text-amber-500  tracking-tight">Total Collected</p>
                                    </div>
                                    <p className="text-2xl font-bold text-amber-900">₹{summary.totalCollected.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-sm font-bold text-gray-900  tracking-tight">Uniform Orders</h3>
                                <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse border border-gray-200">
                                            <thead>
                                                <tr className="bg-gray-50/50 border-b border-gray-200">
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Student</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Class</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Type</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Size</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Qty</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Amount</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Status</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {uniforms.map((o) => (
                                                    <tr key={o.id} className="hover:bg-[#E8F1FF]/20 transition-all">
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-900 border border-gray-200">{o.studentName}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{o.className}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{o.uniformType}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{o.size || '-'}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{o.quantity}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-emerald-700 border border-gray-200">₹{o.amount.toLocaleString()}</td>
                                                        <td className="px-5 py-4 border border-gray-200">
                                                            <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${o.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span>
                                                        </td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-500 border border-gray-200">{new Date(o.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                                {uniforms.length === 0 && (
                                                    <tr><td colSpan={8} className="px-5 py-10 text-center">
                                                        <div className="flex flex-col items-center"><Package className="w-10 h-10 text-gray-200 mb-2" /><p className="text-gray-400 font-bold  tracking-tight text-xs">No uniform orders</p></div>
                                                    </td></tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-sm font-bold text-gray-900  tracking-tight">Amount Collected</h3>
                                <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse border border-gray-200">
                                            <thead>
                                                <tr className="bg-gray-50/50 border-b border-gray-200">
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Type</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Amount</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Description</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Collected From</th>
                                                    <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400  tracking-tight border border-gray-200">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {collections.map((c) => (
                                                    <tr key={c.id} className="hover:bg-[#E8F1FF]/20 transition-all">
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-900 border border-gray-200">{c.type}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-emerald-700 border border-gray-200">₹{c.amount.toLocaleString()}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{c.description || '-'}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200">{c.collectedFrom || '-'}</td>
                                                        <td className="px-5 py-4 text-xs font-bold text-gray-500 border border-gray-200">{new Date(c.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                                {collections.length === 0 && (
                                                    <tr><td colSpan={5} className="px-5 py-10 text-center">
                                                        <div className="flex flex-col items-center"><IndianRupee className="w-10 h-10 text-gray-200 mb-2" /><p className="text-gray-400 font-bold  tracking-tight text-xs">No collections</p></div>
                                                    </td></tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}

            {!selectedSchool && (
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-16 flex flex-col items-center justify-center">
                    <Building2 className="w-16 h-16 text-gray-200 mb-4" />
                    <h3 className="text-sm font-bold text-gray-400  tracking-tight mb-1">No Institution Selected</h3>
                    <p className="text-xs text-gray-400 font-medium">Use the filters above and select a registered institution to view their details.</p>
                </div>
            )}
        </div>
    );
}

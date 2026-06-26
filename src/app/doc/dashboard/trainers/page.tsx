'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, XCircle, Search, Building2, ShieldCheck, Landmark, GraduationCap, Briefcase, Award, Activity, Info, FileText, Star, Scale, AlertCircle, Eye, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type TrainerRegistration = {
    id: string;
    uniqueId: string;
    fullName: string;
    phoneNo: string;
    email: string;
    role: string;
    department: string;
    district: string;
    status: string;
    createdAt: string;
    isProfileComplete: boolean;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    fatherName?: string;
    motherName?: string;
    spouseName?: string;
    dob?: string;
    age?: string;
    gender?: string;
    nationality?: string;
    religion?: string;
    caste?: string;
    category?: string;
    maritalStatus?: string;
    bloodGroup?: string;
    aadharNo?: string;
    panNo?: string;
    voterId?: string;
    isPhysicallyChallenged?: boolean;
    disabilityType?: string;
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
    bankAccountName?: string;
    branchName?: string;
    accountType?: string;
    upiId?: string;
    height?: string;
    weight?: string;
    chestNormal?: string;
    chestExpanded?: string;
    eyeSightLeft?: string;
    eyeSightRight?: string;
    allergies?: string;
    medicalConditions?: string;
    regularMedication?: string;
    majorSurgery?: string;
    isPhysicallyFit?: boolean;
    educationData?: any[];
    experienceData?: any[];
    scoutExperience?: any;
    scoutTrainingCamps?: any[];
    permanentAddress?: any;
    presentAddress?: any;
    documentChecklist?: any;
    alternatePhone?: string;
    whatsAppNo?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyRelationship?: string;
    specialSkills?: any[];
    languagesKnown?: any[];
    reference1?: any;
    reference2?: any;
    legalBackground?: any;
};

export default function DocTrainers() {
    const [registrations, setRegistrations] = useState<TrainerRegistration[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedReg, setSelectedReg] = useState<TrainerRegistration | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            const res = await fetch('/api/doc/trainers');
            if (res.ok) {
                const data = await res.json();
                setRegistrations(data);
            }
        } catch (error) {
            console.error('Failed to fetch', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            PENDING: 'bg-amber-100 text-amber-800',
            APPROVED: 'bg-emerald-100 text-emerald-800',
            DECLINED: 'bg-rose-100 text-rose-800',
        };
        return (
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${styles[status] || 'bg-slate-100 text-slate-800'}`}>
                {status}
            </span>
        );
    };

    const formatAddress = (addr: any) => {
        if (!addr) return '—';
        return `${addr.doorNo || ''} ${addr.street || ''}, ${addr.village || ''}, ${addr.mandal || ''}, ${addr.district || ''}, ${addr.state || ''} - ${addr.pincode || ''}`.trim().replace(/^,|,$/g, '');
    };

    const filteredRegs = registrations.filter(reg =>
        reg.status !== 'PENDING' &&
        (reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            reg.uniqueId.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8 font-sans">
            {/* Simple Header */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-slate-900">Trainer Directory</h1>
                    <p className="text-sm text-slate-500 font-medium">View all processed trainers in your district</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by name or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD700] w-full md:w-64 shadow-sm"
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <p className="text-sm font-bold text-slate-300 animate-pulse">Establishing connection...</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[800px]">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                    <th className="px-6 py-4">Employee ID</th>
                                    <th className="px-6 py-4">Trainer Name</th>
                                    <th className="px-6 py-4">Designation</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredRegs.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center text-sm text-slate-400 font-medium italic">
                                            No matching records found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRegs.map((reg) => (
                                        <tr key={reg.id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-6 py-4 text-xs font-bold text-indigo-600 tracking-tight">#{reg.uniqueId}</td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-bold text-slate-900">{reg.fullName}</p>
                                                <p className="text-[11px] text-slate-400 font-medium">{reg.phoneNo}</p>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-600">{reg.role}</td>
                                            <td className="px-6 py-4">{getStatusBadge(reg.status)}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setSelectedReg(reg)}
                                                    className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-[#FFD700] hover:text-slate-900 transition-all shadow-sm"
                                                >
                                                    Full Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Comprehensive Details Modal */}
            <AnimatePresence>
                {selectedReg && (
                    <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="bg-white w-full max-w-7xl max-h-[95vh] overflow-hidden rounded-[32px] shadow-2xl flex flex-col border border-slate-100"
                        >
                            {/* Modal Header */}
                            <div className="p-6 md:p-8 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <User className="w-6 h-6 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">Personnel Dossier</h2>
                                        <p className="text-xs text-slate-500 font-medium">Detailed information for Account #{selectedReg.uniqueId}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedReg(null)}
                                    className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-rose-600 transition-all"
                                >
                                    <XCircle className="w-7 h-7" />
                                </button>
                            </div>

                            {/* Modal Body */}
                            <div className="flex-1 overflow-y-auto p-10 bg-slate-50/30 space-y-10">

                                {/* Top Summary Card */}
                                <div className="bg-white p-8 rounded-[28px] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                                    <div className="w-32 h-32 bg-slate-100 rounded-[40px] border-4 border-white shadow-md overflow-hidden flex-shrink-0">
                                        {selectedReg.documentChecklist?.photo ? (
                                            <img src={selectedReg.documentChecklist.photo} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-slate-300">
                                                {selectedReg.fullName.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-grow text-center md:text-left space-y-2">
                                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{selectedReg.fullName}</h3>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                                            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg uppercase tracking-wider">{selectedReg.role}</span>
                                            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg uppercase tracking-wider">{selectedReg.department}</span>
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-lg uppercase tracking-wider">{selectedReg.status}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center p-4 bg-indigo-900 rounded-3xl text-white shadow-xl shadow-indigo-100">
                                        <ShieldCheck className="w-8 h-8 mb-2 text-indigo-300" />
                                        <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Verification Status</p>
                                        <p className="text-sm font-black">Authorized</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                                    {/* Personal Identity */}
                                    <div className="bg-white p-7 rounded-[28px] border border-slate-100 shadow-sm space-y-5">
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Info className="w-4 h-4 text-indigo-600" /> Identity Info
                                        </h4>
                                        <div className="space-y-4">
                                            <DetailItem label="First Name" value={selectedReg.firstName} />
                                            <DetailItem label="Middle Name" value={selectedReg.middleName} />
                                            <DetailItem label="Last Name" value={selectedReg.lastName} />
                                            <DetailItem label="Spouse Name" value={selectedReg.spouseName} />
                                            <DetailItem label="Father's Name" value={selectedReg.fatherName} />
                                            <DetailItem label="Mother's Name" value={selectedReg.motherName} />
                                            <DetailItem label="DOB" value={selectedReg.dob} />
                                            <DetailItem label="Age" value={selectedReg.age} />
                                            <DetailItem label="Gender" value={selectedReg.gender} />
                                            <DetailItem label="Nationality" value={selectedReg.nationality} />
                                        </div>
                                    </div>

                                    {/* Demographics & Health */}
                                    <div className="bg-white p-7 rounded-[28px] border border-slate-100 shadow-sm space-y-5">
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Activity className="w-4 h-4 text-indigo-600" /> Stats & Health
                                        </h4>
                                        <div className="space-y-4">
                                            <DetailItem label="Religion" value={selectedReg.religion} />
                                            <DetailItem label="Caste" value={selectedReg.caste} />
                                            <DetailItem label="Category" value={selectedReg.category} />
                                            <DetailItem label="Marital Status" value={selectedReg.maritalStatus} />
                                            <DetailItem label="Blood Group" value={selectedReg.bloodGroup} />
                                            <div className="grid grid-cols-2 gap-4 pt-2">
                                                <DetailItem label="Height" value={selectedReg.height ? `${selectedReg.height} cm` : '—'} />
                                                <DetailItem label="Weight" value={selectedReg.weight ? `${selectedReg.weight} kg` : '—'} />
                                            </div>
                                            <DetailItem label="Chest (N/E)" value={`${selectedReg.chestNormal || '—'} / ${selectedReg.chestExpanded || '—'}`} />
                                            <DetailItem label="Eye Sight (L/R)" value={`${selectedReg.eyeSightLeft || '—'} / ${selectedReg.eyeSightRight || '—'}`} />
                                            <DetailItem label="Medical Conditions" value={selectedReg.medicalConditions} />
                                            <DetailItem label="Allergies" value={selectedReg.allergies} />
                                        </div>
                                    </div>

                                    {/* Contact & Professional */}
                                    <div className="bg-white p-7 rounded-[28px] border border-slate-100 shadow-sm space-y-5">
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-indigo-600" /> Contact Info
                                        </h4>
                                        <div className="space-y-4">
                                            <DetailItem label="WhatsApp Number" value={selectedReg.whatsAppNo} />
                                            <DetailItem label="Secondary Phone" value={selectedReg.alternatePhone} />
                                            <DetailItem label="Permanent Address" value={formatAddress(selectedReg.permanentAddress)} />
                                            <DetailItem label="Present Address" value={formatAddress(selectedReg.presentAddress)} />
                                            <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 mt-4">
                                                <p className="text-[8px] font-bold text-rose-400 uppercase tracking-widest mb-2">Emergency Contact</p>
                                                <p className="text-sm font-bold text-rose-900">{selectedReg.emergencyContactName} ({selectedReg.emergencyRelationship})</p>
                                                <p className="text-xs font-bold text-rose-600 mt-1">{selectedReg.emergencyContactPhone}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Verification & Finance */}
                                    <div className="bg-white p-7 rounded-[28px] border border-slate-100 shadow-sm space-y-5">
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                            <ShieldCheck className="w-4 h-4 text-indigo-600" /> Verification
                                        </h4>
                                        <div className="space-y-4">
                                            <DetailItem label="Aadhar ID" value={selectedReg.aadharNo} />
                                            <DetailItem label="PAN Number" value={selectedReg.panNo} />
                                            <DetailItem label="Voter ID Card" value={selectedReg.voterId} />
                                            <div className="pt-4 space-y-4">
                                                <h5 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Bank Information</h5>
                                                <DetailItem label="Account Holder" value={selectedReg.bankAccountName} />
                                                <DetailItem label="Bank & Branch" value={`${selectedReg.bankName} (${selectedReg.branchName})`} />
                                                <DetailItem label="Account Number" value={selectedReg.accountNumber} />
                                                <DetailItem label="IFSC Code" value={selectedReg.ifscCode} />
                                                <DetailItem label="UPI Identity" value={selectedReg.upiId} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Experience & Skill Rows */}
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                    {/* Education & Work Grid */}
                                    <div className="space-y-8">
                                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-6">
                                                <GraduationCap className="w-5 h-5 text-indigo-600" /> Academic Qualifications
                                            </h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {selectedReg.educationData && selectedReg.educationData.length > 0 ? (
                                                    selectedReg.educationData.map((edu: any, i: number) => (
                                                        <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                                            <p className="text-sm font-bold text-slate-900">{edu.degree}</p>
                                                            <p className="text-xs text-slate-500 font-medium">{edu.board} • {edu.year}</p>
                                                            <div className="mt-2 text-[10px] font-bold text-indigo-600">{edu.percentage}% Marks / {edu.division} Division</div>
                                                        </div>
                                                    ))
                                                ) : <p className="text-sm italic text-slate-300">No data available</p>}
                                            </div>
                                        </div>

                                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-6">
                                                <Briefcase className="w-5 h-5 text-indigo-600" /> Work Experience
                                            </h4>
                                            <div className="space-y-4">
                                                {selectedReg.experienceData && selectedReg.experienceData.length > 0 ? (
                                                    selectedReg.experienceData.map((exp: any, i: number) => (
                                                        <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <p className="text-sm font-bold text-slate-900">{exp.designation}</p>
                                                                <span className="text-[9px] font-bold px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-400">{exp.from} to {exp.to}</span>
                                                            </div>
                                                            <p className="text-xs text-slate-600 font-semibold">{exp.org}</p>
                                                            <p className="text-[11px] text-slate-400 mt-2 italic">Nature of duties: {exp.nature}</p>
                                                        </div>
                                                    ))
                                                ) : <p className="text-sm italic text-slate-300">No data available</p>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Scouting & Special Skills */}
                                    <div className="space-y-8">
                                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-6">
                                                <Award className="w-5 h-5 text-indigo-600" /> Scouting Portfolio
                                            </h4>
                                            {selectedReg.scoutExperience?.wasScout ? (
                                                <div className="space-y-6">
                                                    <div className="grid grid-cols-2 gap-6 bg-indigo-50/30 p-6 rounded-[24px] border border-indigo-50">
                                                        <DetailItem label="Section" value={selectedReg.scoutExperience.section} />
                                                        <DetailItem label="Award Level" value={selectedReg.scoutExperience.award} />
                                                        <DetailItem label="Organization" value={selectedReg.scoutExperience.orgName} />
                                                        <DetailItem label="Duration" value={selectedReg.scoutExperience.duration} />
                                                    </div>
                                                    {selectedReg.scoutTrainingCamps && selectedReg.scoutTrainingCamps.length > 0 && (
                                                        <div className="space-y-4">
                                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Training Camps Attended</p>
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                {selectedReg.scoutTrainingCamps.map((camp: any, i: number) => (
                                                                    <div key={i} className="p-3 bg-white border border-slate-100 rounded-xl">
                                                                        <p className="text-xs font-bold text-slate-900">{camp.campName}</p>
                                                                        <p className="text-[10px] text-slate-500">{camp.venue} ({camp.duration})</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ) : <p className="text-sm italic text-slate-300">No scouting record found.</p>}
                                        </div>

                                        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-6">
                                                <Star className="w-5 h-5 text-indigo-600" /> Skills & Fluency
                                            </h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                                <div>
                                                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-4">Special Skills</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedReg.specialSkills?.map((s: any, i: number) => (
                                                            <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-bold text-slate-700">{s.skill} • {s.level}</span>
                                                        )) || '—'}
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-4">Languages</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedReg.languagesKnown?.map((l: any, i: number) => (
                                                            <span key={i} className="px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl text-[11px] font-bold text-indigo-700">{l.language}</span>
                                                        )) || '—'}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Full Width Legal & Docs */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                                        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3 mb-8">
                                            <FileText className="w-5 h-5 text-indigo-600" /> Document Repository
                                        </h4>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                            {selectedReg.documentChecklist && Object.entries(selectedReg.documentChecklist).map(([key, value]: [string, any]) => (
                                                value && key !== 'photo' && (
                                                    <a key={key} href={value} target="_blank" rel="noopener noreferrer" className="block group">
                                                        <div className="aspect-square bg-slate-50 rounded-2xl border border-dotted border-slate-200 flex flex-col items-center justify-center p-4 transition-all group-hover:bg-white group-hover:border-solid group-hover:border-indigo-400 group-hover:shadow-lg group-hover:shadow-indigo-50">
                                                            <FileText className="w-6 h-6 text-slate-300 group-hover:text-indigo-500 mb-2" />
                                                            <p className="text-[9px] font-bold text-slate-400 group-hover:text-slate-900 uppercase text-center truncate w-full">{key}</p>
                                                        </div>
                                                    </a>
                                                )
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12">
                                            <Scale className="w-48 h-48" />
                                        </div>
                                        <div className="relative z-10 space-y-8">
                                            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-3">
                                                Legal Integrity Status
                                            </h4>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                                                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Criminally Convicted?</p>
                                                    <p className="text-sm font-bold">{selectedReg.legalBackground?.convicted ? 'YES' : 'NO'}</p>
                                                </div>
                                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                                                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Cases Pending?</p>
                                                    <p className="text-sm font-bold">{selectedReg.legalBackground?.pending ? 'YES' : 'NO'}</p>
                                                </div>
                                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                                                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Ever Dismissed?</p>
                                                    <p className="text-sm font-bold">{selectedReg.legalBackground?.dismissed ? 'YES' : 'NO'}</p>
                                                </div>
                                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                                                    <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Debarred?</p>
                                                    <p className="text-sm font-bold">{selectedReg.legalBackground?.debarred ? 'YES' : 'NO'}</p>
                                                </div>
                                            </div>
                                            <div className="p-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 flex items-center gap-4">
                                                <ShieldCheck className="w-8 h-8" />
                                                <div>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest">Self Declaration Verified</p>
                                                    <p className="text-[11px] font-medium opacity-70 italic leading-relaxed">Accepted terms and conditions under digital attestation.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div className="p-8 bg-white border-t border-slate-100 flex justify-end sticky bottom-0 z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
                                <button
                                    onClick={() => setSelectedReg(null)}
                                    className="px-12 py-3.5 bg-[#FFD700] text-slate-900 rounded-2xl text-sm font-bold transition-all hover:bg-slate-900 hover:text-white shadow-xl shadow-amber-900/10"
                                >
                                    Finish Review
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

function DetailItem({ label, value }: { label: string; value: any }) {
    if (value === undefined || value === null || value === '' || value === false) value = '—';
    if (value === true) value = 'YES';
    return (
        <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{label}</p>
            <p className="text-sm font-semibold text-slate-800 leading-tight">{value}</p>
        </div>
    );
}

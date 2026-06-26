'use client';

import { useState, useEffect } from 'react';
import {
    User, Phone, Mail, MapPin, Search, Plus, Trash2,
    Save, CheckCircle2, AlertCircle, Upload,
    Landmark, GraduationCap, Briefcase, Award,
    Activity, FileText, ChevronRight, Info,
    Camera, Clock, Shield, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrainerProfilePage() {
    const [activeTab, setActiveTab] = useState('personal');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [trainer, setTrainer] = useState<any>(null);

    const [formData, setFormData] = useState<any>({
        firstName: '', middleName: '', lastName: '',
        fatherName: '', motherName: '', spouseName: '',
        dob: '', age: '', gender: 'Male', nationality: 'Indian',
        religion: '', caste: '', category: '', maritalStatus: 'Single',
        bloodGroup: '', aadharNo: '', panNo: '', voterId: '',
        isPhysicallyChallenged: false, disabilityType: '',

        whatsAppNo: '', alternatePhone: '',
        permanentAddress: { doorNo: '', street: '', village: '', mandal: '', district: '', state: 'Telangana', pincode: '' },
        presentAddress: { doorNo: '', street: '', village: '', mandal: '', district: '', state: 'Telangana', pincode: '', isSameAsPermanent: false },
        emergencyContactName: '', emergencyContactPhone: '', emergencyRelationship: '',

        educationData: [{ degree: 'SSC', board: '', year: '', percentage: '', division: '', subjects: '' }],
        experienceData: [],
        scoutExperience: { wasScout: false, orgName: '', section: '', award: '', duration: '' },
        specialSkills: [],
        languagesKnown: [{ language: 'English', read: true, write: true, speak: true }],

        height: '', weight: '', chestNormal: '', chestExpanded: '',
        eyeSightLeft: '', eyeSightRight: '', medicalConditions: '',
        regularMedication: '', allergies: '', majorSurgery: '',
        isPhysicallyFit: false,

        bankAccountName: '', bankName: '', branchName: '',
        accountNumber: '', ifscCode: '', accountType: 'Savings', upiId: '',

        documentChecklist: { photo: '', aadhar: '', ssc: '', inter: '', degree: '' }
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/trainer/profile');
            if (res.ok) {
                const data = await res.json();
                setTrainer(data);

                if (data.firstName) {
                    setFormData({ ...formData, ...data });
                } else {

                    setFormData((prev: any) => ({
                        ...prev,
                        fullName: data.fullName,
                        email: data.email,
                        phoneNo: data.phoneNo,
                        district: data.district
                    }));
                }
            }
        } catch (error) {
            console.error('Fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: any) => {
        const { name, value, type, checked } = e.target;
        if (name.includes('.')) {
            const [obj, field] = name.split('.');
            setFormData({
                ...formData,
                [obj]: { ...formData[obj], [field]: type === 'checkbox' ? checked : value }
            });
        } else {
            setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('File size too large. Max 2MB.');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                if (field.startsWith('documentChecklist.')) {
                    const docKey = field.split('.')[1];
                    setFormData({
                        ...formData,
                        documentChecklist: { ...formData.documentChecklist, [docKey]: reader.result }
                    });
                } else {
                    setFormData({ ...formData, [field]: reader.result });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const addListItem = (key: string, emptyItem: any) => {
        setFormData({ ...formData, [key]: [...formData[key], emptyItem] });
    };

    const removeListItem = (key: string, index: number) => {
        setFormData({ ...formData, [key]: formData[key].filter((_: any, i: number) => i !== index) });
    };

    const updateListItem = (key: string, index: number, field: string, value: any) => {
        const newList = [...formData[key]];
        newList[index] = { ...newList[index], [field]: value };
        setFormData({ ...formData, [key]: newList });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const res = await fetch('/api/trainer/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile updated successfully! It is now pending admin review.' });
                window.scrollTo(0, 0);
            } else {
                setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Network error. Please check your connection.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-20 text-center font-bold text-slate-400 animate-pulse">Loading Profile...</div>;

    const tabs = [
        { id: 'personal', name: 'Personal', icon: User },
        { id: 'contact', name: 'Contact', icon: Phone },
        { id: 'education', name: 'Education', icon: GraduationCap },
        { id: 'scout', name: 'Scout/Guide', icon: Award },
        { id: 'fitness', name: 'Fitness', icon: Activity },
        { id: 'bank', name: 'Bank & Legal', icon: Landmark },
        { id: 'documents', name: 'Documents', icon: FileText },
    ];

    return (
        <div className="w-full space-y-10 pb-20">

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
                    <User className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My <span className="text-[#7C3AED]">Profile</span></h1>
                    <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wide">Update your information to keep your account active</p>
                </div>
                {trainer?.isProfileComplete ? (
                    <div className="relative z-10 flex items-center gap-3 bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">Profile Verified</span>
                    </div>
                ) : (
                    <div className="relative z-10 flex items-center gap-3 bg-amber-50 px-6 py-3 rounded-2xl border border-amber-100">
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                        <span className="text-xs font-black text-amber-700 uppercase tracking-widest italic">Verification Required</span>
                    </div>
                )}
            </div>

            {!trainer?.isProfileComplete && trainer?.approvedAt && (
                <div className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-start gap-4 shadow-sm animate-pulse">
                    <div className="p-3 bg-white rounded-2xl shadow-sm">
                        <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                        <h3 className="text-xs font-bold text-red-900 uppercase tracking-widest">Action Required</h3>
                        <p className="text-xs text-red-700 font-medium mt-1 leading-relaxed">
                            Your account was approved on <strong>{new Date(trainer.approvedAt).toLocaleDateString()}</strong>.
                            You must complete your profile within <strong>15 days</strong> or your account will be <strong className="uppercase">disabled</strong>.
                        </p>
                    </div>
                </div>
            )}

            {message.text && (
                <div className={`p-6 rounded-3xl border flex items-center gap-4 animate-in slide-in-from-top-4 duration-300 ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'
                    }`}>
                    {message.type === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                    <span className="text-sm font-bold uppercase tracking-wide">{message.text}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm space-y-2 sticky top-28">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-[0.1em] transition-all ${activeTab === tab.id
                                        ? 'bg-[#2D1B69] text-white shadow-xl shadow-indigo-100 translate-x-1'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <form onSubmit={handleSubmit} className="space-y-12">

                        {activeTab === 'personal' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <User className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Personal Information</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Basic identity and personal details</p>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row gap-10">
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="w-40 h-40 bg-slate-50 rounded-[40px] border-4 border-white shadow-inner overflow-hidden relative group cursor-pointer">
                                            {formData.documentChecklist.photo ? (
                                                <img src={formData.documentChecklist.photo} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                                                    <Camera className="w-10 h-10 mb-2" />
                                                    <span className="text-[10px] font-black uppercase">No Photo</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Upload className="w-8 h-8 text-white" />
                                            </div>
                                            <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'documentChecklist.photo')} className="absolute inset-0 opacity-0 cursor-pointer" />
                                        </div>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Passport Image (Max 2MB)</p>
                                    </div>

                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                                        <InputField label="Middle Name" name="middleName" value={formData.middleName} onChange={handleInputChange} />
                                        <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                                        <InputField label="Aadhar Number" name="aadharNo" value={formData.aadharNo} onChange={handleInputChange} maxLength={12} required />
                                        <InputField label="PAN Card No" name="panNo" value={formData.panNo} onChange={handleInputChange} maxLength={10} />
                                        <InputField label="Voter ID No" name="voterId" value={formData.voterId} onChange={handleInputChange} />
                                        <InputField label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleInputChange} required />
                                        <InputField label="Religion" name="religion" value={formData.religion} onChange={handleInputChange} />
                                        <InputField label="Caste" name="caste" value={formData.caste} onChange={handleInputChange} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-6 -mx-2 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                                    <SelectField label="Gender" name="gender" value={formData.gender} options={['Male', 'Female', 'Other']} onChange={handleInputChange} />
                                    <SelectField label="Marital Status" name="maritalStatus" value={formData.maritalStatus} options={['Single', 'Married', 'Divorced', 'Widowed']} onChange={handleInputChange} />
                                    <InputField label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} />
                                    <InputField label="Age" name="age" type="number" value={formData.age} onChange={handleInputChange} />
                                </div>
                            </section>
                        )}

                        {activeTab === 'contact' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-slate-900 flex items-center justify-center rounded-xl text-white shadow-md">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Contact Information</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Address and phone numbers</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-6">
                                        <h4 className="text-[10px] font-black text-[#7C3AED] uppercase tracking-[0.2em] flex items-center gap-2">
                                            <MapPin className="w-3.5 h-3.5" /> Permanent Residence
                                        </h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputField label="Door/Flat No" name="permanentAddress.doorNo" value={formData.permanentAddress.doorNo} onChange={handleInputChange} />
                                            <InputField label="Village/Area" name="permanentAddress.village" value={formData.permanentAddress.village} onChange={handleInputChange} />
                                            <div className="col-span-2">
                                                <InputField label="Street Address" name="permanentAddress.street" value={formData.permanentAddress.street} onChange={handleInputChange} />
                                            </div>
                                            <InputField label="District" name="permanentAddress.district" value={formData.permanentAddress.district} onChange={handleInputChange} />
                                            <InputField label="Pincode" name="permanentAddress.pincode" value={formData.permanentAddress.pincode} onChange={handleInputChange} maxLength={6} />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-[10px] font-black text-[#7C3AED] uppercase tracking-[0.2em] flex items-center gap-2">
                                                <MapPin className="w-3.5 h-3.5" /> Present Residence
                                            </h4>
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <input type="checkbox" name="presentAddress.isSameAsPermanent" checked={formData.presentAddress.isSameAsPermanent} onChange={handleInputChange} className="w-4 h-4 rounded border-slate-300" />
                                                <span className="text-[9px] font-black text-slate-400 uppercase group-hover:text-slate-900">Same as permanent</span>
                                            </label>
                                        </div>
                                        {!formData.presentAddress.isSameAsPermanent && (
                                            <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
                                                <InputField label="Door/Flat No" name="presentAddress.doorNo" value={formData.presentAddress.doorNo} onChange={handleInputChange} />
                                                <InputField label="Village/Area" name="presentAddress.village" value={formData.presentAddress.village} onChange={handleInputChange} />
                                                <div className="col-span-2">
                                                    <InputField label="Street Address" name="presentAddress.street" value={formData.presentAddress.street} onChange={handleInputChange} />
                                                </div>
                                                <InputField label="District" name="presentAddress.district" value={formData.presentAddress.district} onChange={handleInputChange} />
                                                <InputField label="Pincode" name="presentAddress.pincode" value={formData.presentAddress.pincode} onChange={handleInputChange} maxLength={6} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="pt-10 border-t border-slate-50 space-y-8">
                                    <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Contact Channels</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <InputField label="WhatsApp Line" name="whatsAppNo" value={formData.whatsAppNo} onChange={handleInputChange} />
                                        <InputField label="Alternate Mobile" name="alternatePhone" value={formData.alternatePhone} onChange={handleInputChange} />
                                        <InputField label="Emergency Relationship" name="emergencyRelationship" value={formData.emergencyRelationship} onChange={handleInputChange} />
                                        <InputField label="Emergency Contact Name" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleInputChange} />
                                        <InputField label="Emergency Mobile" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleInputChange} />
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'education' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Education Details</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Your qualifications from school to degree</p>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="overflow-x-auto -mx-2">
                                        <table className="w-full text-left border-collapse min-w-[800px]">
                                            <thead className="bg-slate-50/50">
                                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                                                    <th className="px-6 py-4">Degree/Level</th>
                                                    <th className="px-6 py-4">Board/University</th>
                                                    <th className="px-6 py-4">Year</th>
                                                    <th className="px-6 py-4">% Marks</th>
                                                    <th className="px-6 py-4">Division</th>
                                                    <th className="px-6 py-4 text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                {formData.educationData.map((edu: any, idx: number) => (
                                                    <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <input value={edu.degree} onChange={(e) => updateListItem('educationData', idx, 'degree', e.target.value)} className="w-full bg-transparent border-none text-[13px] font-bold text-slate-900 focus:ring-0" placeholder="e.g. SSC" />
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <input value={edu.board} onChange={(e) => updateListItem('educationData', idx, 'board', e.target.value)} className="w-full bg-transparent border-none text-[13px] font-semibold text-slate-700 focus:ring-0" placeholder="e.g. BSE" />
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <input value={edu.year} onChange={(e) => updateListItem('educationData', idx, 'year', e.target.value)} className="w-full bg-transparent border-none text-[13px] font-semibold text-slate-700 focus:ring-0" placeholder="YYYY" maxLength={4} />
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <input value={edu.percentage} onChange={(e) => updateListItem('educationData', idx, 'percentage', e.target.value)} className="w-full bg-transparent border-none text-[13px] font-semibold text-slate-700 focus:ring-0" placeholder="00.00%" />
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <input value={edu.division} onChange={(e) => updateListItem('educationData', idx, 'division', e.target.value)} className="w-full bg-transparent border-none text-[13px] font-semibold text-slate-700 focus:ring-0" placeholder="1st / 2nd" />
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button type="button" onClick={() => removeListItem('educationData', idx)} className="p-2 text-slate-300 hover:text-rose-600 transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => addListItem('educationData', { degree: '', board: '', year: '', percentage: '', division: '', subjects: '' })}
                                        className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center gap-3 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all font-bold text-[11px] uppercase tracking-widest"
                                    >
                                        <Plus className="w-4 h-4" /> Add Row
                                    </button>
                                </div>

                                <div className="pt-10 border-t border-slate-50 space-y-10">
                                    <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                                        <Briefcase className="w-3.5 h-3.5" /> Professional Experience
                                    </h4>
                                    <div className="space-y-6">
                                        {formData.experienceData.map((exp: any, idx: number) => (
                                            <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 relative group animate-in slide-in-from-left-2 transition-all">
                                                <button type="button" onClick={() => removeListItem('experienceData', idx)} className="absolute -top-3 -right-3 p-2 bg-white border border-slate-100 text-rose-600 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                                                <InputField label="Organization" name={`exp_${idx}_org`} value={exp.org} onChange={(e: any) => updateListItem('experienceData', idx, 'org', e.target.value)} />
                                                <InputField label="Designation" name={`exp_${idx}_pos`} value={exp.designation} onChange={(e: any) => updateListItem('experienceData', idx, 'designation', e.target.value)} />
                                                <InputField label="Nature of Duties" name={`exp_${idx}_nat`} value={exp.nature} onChange={(e: any) => updateListItem('experienceData', idx, 'nature', e.target.value)} />
                                                <InputField label="From Date" name={`exp_${idx}_from`} type="date" value={exp.from} onChange={(e: any) => updateListItem('experienceData', idx, 'from', e.target.value)} />
                                                <InputField label="To Date" name={`exp_${idx}_to`} type="date" value={exp.to} onChange={(e: any) => updateListItem('experienceData', idx, 'to', e.target.value)} />
                                                <InputField label="Total Exp" name={`exp_${idx}_total`} value={exp.experience} onChange={(e: any) => updateListItem('experienceData', idx, 'experience', e.target.value)} />
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => addListItem('experienceData', { org: '', designation: '', from: '', to: '', experience: '', nature: '' })}
                                            className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center gap-3 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all font-bold text-[11px] uppercase tracking-widest"
                                        >
                                            <Plus className="w-4 h-4" /> Add Experience Record
                                        </button>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'scout' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <Award className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Scout & Guide Experience</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Information about your scout training and camps</p>
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    <div className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100">
                                        <label className="flex items-center gap-4 cursor-pointer mb-8 border-b border-slate-100 pb-6 group">
                                            <input
                                                type="checkbox"
                                                name="scoutExperience.wasScout"
                                                checked={formData.scoutExperience.wasScout}
                                                onChange={(e) => setFormData({ ...formData, scoutExperience: { ...formData.scoutExperience, wasScout: e.target.checked } })}
                                                className="w-5 h-5 rounded border-slate-300 text-[#2D1B69] focus:ring-[#2D1B69]"
                                            />
                                            <span className="text-sm font-black text-slate-900 uppercase tracking-widest group-hover:underline decoration-[#7C3AED] decoration-2">I have been a Scout/Guide/Rover/Ranger previously</span>
                                        </label>

                                        {formData.scoutExperience.wasScout && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in slide-in-from-top-2 duration-300">
                                                <InputField label="Org Name" name="scoutExperience.orgName" value={formData.scoutExperience.orgName} onChange={handleInputChange} />
                                                <SelectField label="Section" name="scoutExperience.section" value={formData.scoutExperience.section} options={['Scout', 'Guide', 'Rover', 'Ranger']} onChange={handleInputChange} />
                                                <InputField label="Highest Award" name="scoutExperience.award" value={formData.scoutExperience.award} onChange={handleInputChange} />
                                                <InputField label="Duration" name="scoutExperience.duration" value={formData.scoutExperience.duration} onChange={handleInputChange} />
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-10 border-t border-slate-50 space-y-10">
                                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                                            <Landmark className="w-4 h-4 text-[#7C3AED]" /> Scout Training Camps Attended
                                        </h4>
                                        <div className="space-y-6">
                                            {formData.scoutTrainingCamps?.map((camp: any, idx: number) => (
                                                <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10 bg-white shadow-xl shadow-slate-200/50 rounded-3xl border border-slate-100 relative group transition-all hover:scale-[1.01]">
                                                    <button type="button" onClick={() => removeListItem('scoutTrainingCamps', idx)} className="absolute -top-3 -right-3 p-2 bg-white border border-slate-100 text-rose-600 rounded-full shadow-md"><Trash2 className="w-4 h-4" /></button>
                                                    <InputField label="Camp Name" value={camp.campName} onChange={(e: any) => updateListItem('scoutTrainingCamps', idx, 'campName', e.target.value)} />
                                                    <InputField label="Conducted By" value={camp.conductedBy} onChange={(e: any) => updateListItem('scoutTrainingCamps', idx, 'conductedBy', e.target.value)} />
                                                    <InputField label="Venue / Location" value={camp.venue} onChange={(e: any) => updateListItem('scoutTrainingCamps', idx, 'venue', e.target.value)} />
                                                    <InputField label="Duration" value={camp.duration} onChange={(e: any) => updateListItem('scoutTrainingCamps', idx, 'duration', e.target.value)} />
                                                    <InputField label="Certificate No" value={camp.certificateNo} onChange={(e: any) => updateListItem('scoutTrainingCamps', idx, 'certificateNo', e.target.value)} />
                                                </div>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => addListItem('scoutTrainingCamps', { campName: '', conductedBy: '', venue: '', duration: '', certificateNo: '' })}
                                                className="w-full py-5 border-4 border-dashed border-slate-50 rounded-3xl flex items-center justify-center gap-3 text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-all font-black text-[11px] uppercase tracking-widest"
                                            >
                                                <Plus className="w-5 h-5" /> Register Training Camp Record
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'fitness' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <Activity className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Health and Fitness</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Physical details and medical declaration</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    <InputField label="Height (cm)" name="height" value={formData.height} onChange={handleInputChange} />
                                    <InputField label="Weight (kg)" name="weight" value={formData.weight} onChange={handleInputChange} />
                                    <InputField label="Chest (Normal)" name="chestNormal" value={formData.chestNormal} onChange={handleInputChange} />
                                    <InputField label="Chest (Expanded)" name="chestExpanded" value={formData.chestExpanded} onChange={handleInputChange} />
                                    <InputField label="Eye Sight (L)" name="eyeSightLeft" value={formData.eyeSightLeft} onChange={handleInputChange} />
                                    <InputField label="Eye Sight (R)" name="eyeSightRight" value={formData.eyeSightRight} onChange={handleInputChange} />
                                    <InputField label="Allergies" name="allergies" value={formData.allergies} onChange={handleInputChange} />
                                    <InputField label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} />
                                </div>

                                <div className="space-y-8 pt-8 border-t border-slate-50">
                                    <InputField label="Medical Conditions (Chronic)" name="medicalConditions" value={formData.medicalConditions} onChange={handleInputChange} textarea />
                                    <InputField label="Major Surgeries (if any)" name="majorSurgery" value={formData.majorSurgery} onChange={handleInputChange} textarea />

                                    <div className="bg-[#2D1B69] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                                            <Shield className="w-20 h-20" />
                                        </div>
                                        <label className="flex items-center gap-6 cursor-pointer relative z-10">
                                            <input
                                                type="checkbox"
                                                name="isPhysicallyFit"
                                                checked={formData.isPhysicallyFit}
                                                onChange={handleInputChange}
                                                className="w-10 h-10 rounded-[12px] border-none text-violet-500 focus:ring-0"
                                            />
                                            <div>
                                                <p className="text-lg font-bold tracking-tight uppercase leading-none">Physical Fitness Declaration</p>
                                                <p className="text-[10px] font-black text-violet-300 uppercase tracking-widest mt-2 bg-violet-500/20 px-3 py-1 rounded-full w-fit">Authentic Self-Verification</p>
                                                <p className="text-sm text-slate-300 mt-4 leading-relaxed font-medium">I hereby declare that I am physically fit to participate in strenuous outdoor activities and have no undisclosed medical conditions.</p>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'bank' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <Landmark className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Bank Details</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Account information for salary payments</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <InputField label="Account Holder Name" name="bankAccountName" value={formData.bankAccountName} onChange={handleInputChange} />
                                    <InputField label="Bank Name" name="bankName" value={formData.bankName} onChange={handleInputChange} />
                                    <InputField label="Branch Location" name="branchName" value={formData.branchName} onChange={handleInputChange} />
                                    <InputField label="Account Number" name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} />
                                    <InputField label="IFSC Code" name="ifscCode" value={formData.ifscCode} onChange={handleInputChange} maxLength={11} />
                                    <SelectField label="Account Type" name="accountType" value={formData.accountType} options={['Savings', 'Current']} onChange={handleInputChange} />
                                    <InputField label="UPI ID / VPA" name="upiId" value={formData.upiId} onChange={handleInputChange} />
                                </div>

                                <div className="pt-10 border-t border-slate-50 space-y-6">
                                    <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                                        <ShieldCheck className="w-4 h-4 text-rose-600" /> Legal Background Declaration
                                    </h4>
                                    <div className="bg-rose-50/50 p-8 rounded-3xl border border-rose-100 space-y-4">
                                        <p className="text-[11px] font-bold text-rose-900 uppercase tracking-widest leading-relaxed italic">
                                            "I solemnly declare that I have never been convicted by any court of law, nor do I have any pending FIR or criminal investigations against me. I understand that any false declaration will lead to immediate dismissal."
                                        </p>
                                        <label className="flex items-center gap-3 cursor-pointer group">
                                            <input type="checkbox" required className="w-5 h-5 rounded border-rose-200 text-rose-600 focus:ring-rose-500" />
                                            <span className="text-xs font-black text-rose-700 uppercase tracking-widest group-hover:text-black">Accepted & Digitally Confirmed</span>
                                        </label>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'documents' && (
                            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-300">
                                <div className="flex items-center gap-5 border-b border-slate-50 pb-6">
                                    <div className="w-12 h-12 bg-[#2D1B69] flex items-center justify-center rounded-xl text-white shadow-md">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Documents Upload</h3>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Upload scanned copies of your certificates</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                    <FileCard label="Aadhar Card" field="aadhar" value={formData.documentChecklist.aadhar} onChange={handleFileChange} />
                                    <FileCard label="PAN Card" field="pan" value={formData.documentChecklist.pan} onChange={handleFileChange} />
                                    <FileCard label="SSC / 10th Certificate" field="ssc" value={formData.documentChecklist.ssc} onChange={handleFileChange} />
                                    <FileCard label="Inter / 12th Certificate" field="inter" value={formData.documentChecklist.inter} onChange={handleFileChange} />
                                    <FileCard label="Degree / Convocation" field="degree" value={formData.documentChecklist.degree} onChange={handleFileChange} />
                                    <FileCard label="Address Proof (if different)" field="address" value={formData.documentChecklist.address} onChange={handleFileChange} />
                                </div>

                                <div className="bg-[#2D1B69] p-8 rounded-[32px] text-white shadow-xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-45 transition-transform duration-700">
                                        <Award className="w-32 h-32" />
                                    </div>
                                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                        <div className="w-16 h-16 bg-white/20 rounded-[24px] flex items-center justify-center backdrop-blur-xl border border-white/20">
                                            <Info className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-lg font-bold tracking-tight mb-2">Check and Submit</h3>
                                            <p className="text-xs text-violet-300 leading-relaxed font-medium">
                                                Please make sure all information is correct. By clicking Save, you confirm that your details are true.
                                            </p>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="px-8 py-4 bg-white text-[#2D1B69] rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-slate-900 hover:text-white transition-all disabled:opacity-50 flex items-center gap-3"
                                        >
                                            {saving ? <div className="w-4 h-4 border-2 border-[#2D1B69] border-t-transparent animate-spin rounded-full"></div> : <Save className="w-4 h-4" />}
                                            {saving ? 'Saving...' : 'Save Profile'}
                                        </button>
                                    </div>
                                </div>
                            </section>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

function InputField({ label, name, value, onChange, type = 'text', required = false, maxLength, textarea = false }: any) {
    return (
        <div className="space-y-1.5 group">
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-[#7C3AED] transition-colors">
                {label} {required && <span className="text-rose-500">*</span>}
            </label>
            {textarea ? (
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    rows={4}
                    className="w-full bg-slate-50/50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-semibold text-slate-900 focus:bg-white focus:ring-4 ring-violet-500/5 focus:border-[#7C3AED] outline-none transition-all resize-none shadow-sm"
                    placeholder={`Enter ${label}`}
                />
            ) : (
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    required={required}
                    maxLength={maxLength}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-slate-900 focus:bg-white focus:ring-4 ring-violet-500/10 focus:border-[#7C3AED] outline-none transition-all shadow-sm"
                    placeholder={`—`}
                />
            )}
        </div>
    );
}

function SelectField({ label, name, value, options, onChange }: any) {
    return (
        <div className="space-y-1.5 group">
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-[#7C3AED] transition-colors">{label}</label>
            <select
                name={name}
                value={value}
                onChange={onChange}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-bold text-slate-900 focus:bg-white focus:ring-4 ring-violet-500/5 focus:border-[#7C3AED] outline-none transition-all appearance-none cursor-pointer shadow-sm"
            >
                {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
    );
}

function FileCard({ label, field, value, onChange }: any) {
    return (
        <div className="group bg-slate-50/50 p-6 rounded-3xl border border-slate-100 hover:bg-white hover:border-violet-100 transition-all relative overflow-hidden">
            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-[#7C3AED] transition-colors">{label}</span>
                    {value ? (
                        <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full border border-emerald-100">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span className="text-[9px] font-black uppercase tracking-widest">Ready</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1.5 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full border border-amber-100">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span className="text-[9px] font-black uppercase tracking-widest italic tracking-tight">Pending</span>
                        </div>
                    )}
                </div>

                <div className="h-40 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center relative bg-white/50 group-hover:border-violet-200 transition-colors">
                    {value ? (
                        <div className="relative w-full h-full p-2 group-hover:scale-[0.98] transition-all">
                            <img src={value} className="w-full h-full object-contain rounded-xl" />
                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity flex items-center justify-center">
                                <span className="text-[10px] font-black text-white uppercase tracking-widest border border-white/40 px-6 py-2 rounded-xl backdrop-blur-sm">View or Change</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-slate-300">
                            <Upload className="w-8 h-8 mb-3" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Upload scan</span>
                        </div>
                    )}
                    <input type="file" onChange={(e) => onChange(e, `documentChecklist.${field}`)} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                </div>
            </div>
        </div>
    );
}

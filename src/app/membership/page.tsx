'use client';

import { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';

export default function MembershipPage() {
    const [formData, setFormData] = useState({
        candidateName: '',
        fatherName: '',
        motherName: '',
        qualification: '',
        occupation: '',
        nationality: '',
        religion: '',
        dob: '',
        aadhar: '',
        address: '',
        pincode: '',
        phone: '',
        email: '',
        emergencyContactName: '',
        emergencyRelationship: '',
        declaration: false,
        place: '',
        date: new Date().toISOString().split('T')[0],
        availableDays: [] as string[],
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleDayToggle = (day: string) => {
        setFormData(prev => ({
            ...prev,
            availableDays: prev.availableDays.includes(day)
                ? prev.availableDays.filter(d => d !== day)
                : [...prev.availableDays, day]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!formData.declaration) {
            setError('Please accept the declaration');
            setLoading(false);
            return;
        }

        try {
            const payload = {
                ...formData,
                availableDays: formData.availableDays.join(', '),
            };

            const res = await fetch('/api/membership', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if (data.success) {
                setSuccess(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                setError(data.error || 'Submission failed');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-white flex flex-col font-sans">
                <Navbar />
                <div className="flex-grow flex items-center justify-center p-6 bg-slate-50">
                    <div className="bg-white p-12 rounded-none border border-[#000080] shadow-xl text-center max-w-md w-full">
                        <div className="w-20 h-20 bg-blue-50 text-[#000080] rounded-none border border-blue-100 flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-widest">Application Submitted!</h2>
                        <p className="text-slate-500 mb-8 font-medium leading-relaxed">Your membership application has been successfully submitted to the association.</p>
                        <button onClick={() => window.location.href = '/'} className="w-full py-4 bg-[#000080] text-white rounded-none hover:bg-orange-600 font-bold uppercase tracking-widest transition-all">Back to Home</button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Navbar />

            <section className="bg-[#000080] pt-12 pb-12 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{ backgroundImage: `radial-gradient(circle, #fff 0.8px, transparent 0.8px)`, backgroundSize: '24px 24px' }}
                />
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tight uppercase">
                            Membership <span className="text-orange-400">Application</span>
                        </h1>
                        <p className="text-blue-50/70 text-sm font-medium uppercase tracking-[0.2em]">Hindustan Scouts and Guides Association</p>
                    </motion.div>
                </div>
            </section>

            <main className="max-w-4xl mx-auto px-6 py-12 w-full">
                <div className="bg-white rounded-none shadow-2xl overflow-hidden border border-slate-100">

                    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 border border-red-200 text-xs font-bold uppercase tracking-widest">
                                {error}
                            </div>
                        )}

                        <div className="space-y-8">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">01. Personal Details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Name of Candidate" name="candidateName" placeholder="Full Legal Name" value={formData.candidateName} onChange={handleInputChange} required />
                                <InputField label="Father's Name" name="fatherName" placeholder="Full Name" value={formData.fatherName} onChange={handleInputChange} required />
                                <InputField label="Mother's Name" name="motherName" placeholder="Full Name" value={formData.motherName} onChange={handleInputChange} required />
                                <div className="grid grid-cols-2 gap-4">
                                    <InputField label="Education" name="qualification" placeholder="Qualification" value={formData.qualification} onChange={handleInputChange} required />
                                    <InputField label="Occupation" name="occupation" placeholder="Work/Student" value={formData.occupation} onChange={handleInputChange} required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <InputField label="Nationality" name="nationality" placeholder="Indian" value={formData.nationality} onChange={handleInputChange} required />
                                <InputField label="Religion" name="religion" placeholder="Religion" value={formData.religion} onChange={handleInputChange} required />
                                <InputField label="D.O.B" name="dob" type="date" value={formData.dob} onChange={handleInputChange} required />
                                <InputField label="Aadhar No." name="aadhar" placeholder="12 Digit No" value={formData.aadhar} onChange={handleInputChange} required maxLength={12} />
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">02. Contact Information</h2>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Residential Address <span className="text-orange-500">*</span></label>
                                    <textarea name="address" required value={formData.address} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-none focus:ring-2 focus:ring-[#000080] outline-none transition-all h-24 resize-none text-slate-900 font-medium" placeholder="Complete Address"></textarea>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <InputField label="Pin Code" name="pincode" placeholder="600xxx" value={formData.pincode} onChange={handleInputChange} required maxLength={6} />
                                    <InputField label="Phone No." name="phone" placeholder="10 Digit Mobile" value={formData.phone} onChange={handleInputChange} required maxLength={10} />
                                    <InputField label="Email Address" name="email" type="email" placeholder="name@example.com" value={formData.email} onChange={handleInputChange} required />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">03. Availability Info</h2>
                            <div className="space-y-4">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Select Available Days <span className="text-orange-500">*</span></label>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                                    {days.map(day => (
                                        <button
                                            key={day}
                                            type="button"
                                            onClick={() => handleDayToggle(day)}
                                            className={`py-3 px-2 text-[10px] font-bold uppercase tracking-widest border transition-all ${formData.availableDays.includes(day) ? 'bg-[#000080] text-white border-[#000080]' : 'bg-white text-slate-400 border-slate-200 hover:border-orange-500'}`}
                                        >
                                            {day.slice(0, 3)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">04. Emergency & Declaration</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 border border-slate-200">
                                <InputField label="Emergency Contact Name" name="emergencyContactName" placeholder="Contact Name" value={formData.emergencyContactName} onChange={handleInputChange} required />
                                <InputField label="Relationship" name="emergencyRelationship" placeholder="Relationship" value={formData.emergencyRelationship} onChange={handleInputChange} required />
                            </div>

                            <div className="bg-orange-50 p-8 border border-orange-200 relative overflow-hidden">
                                <div className="space-y-6 relative z-10">
                                    <p className="text-sm text-slate-800 italic leading-relaxed font-medium">
                                        "I, the undersigned, hereby declare that all the information provided above is true and correct to the best of my knowledge. I agree to abide by the rules, regulations, and code of conduct of the Hindustan Scouts and Guides Association (HSGA)."
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="checkbox"
                                            id="declaration"
                                            checked={formData.declaration}
                                            onChange={(e) => setFormData({ ...formData, declaration: e.target.checked })}
                                            className="w-5 h-5 text-orange-600 rounded-none border-slate-300 focus:ring-orange-500 cursor-pointer"
                                            required
                                        />
                                        <label htmlFor="declaration" className="text-sm font-bold text-slate-700 cursor-pointer uppercase tracking-widest">I Accept Terms</label>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Place" name="place" placeholder="Submission Place" value={formData.place} onChange={handleInputChange} required />
                                <InputField label="Date" name="date" type="date" value={formData.date} onChange={handleInputChange} required />
                            </div>
                        </div>

                        <div className="pt-10">
                            <button
                                type="submit"
                                disabled={loading || !formData.declaration}
                                className="w-full py-5 bg-[#000080] text-white font-black text-sm uppercase tracking-[0.4em] rounded-none shadow-xl hover:bg-orange-600 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Submit Application'}
                            </button>
                        </div>

                        <div className="text-center pt-6 border-t border-slate-100">
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed">
                                *** Kindly attach the relevant Educational Document copies, <br /> Signed Terms and conditions copy afterwards ***
                            </p>
                        </div>

                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function InputField({ label, name, placeholder, type = 'text', value, onChange, required, maxLength }: any) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1 group-focus-within:text-[#000080] transition-colors">
                {label} {required && <span className="text-orange-500">*</span>}
            </label>
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                maxLength={maxLength}
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-none text-slate-900 focus:bg-white focus:border-[#000080] focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-slate-300 font-medium"
            />
        </div>
    );
}

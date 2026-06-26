'use client';

import { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';

export default function VolunteerPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        dob: '',
        gender: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        phone: '',
        email: '',
        emergencyName: '',
        emergencyRelation: '',
        emergencyPhone: '',
        qualification: '',
        graduationYear: '',
        currentOccupation: '',
        employer: '',
        previousExperience: '',
        skills: '',
        interests: '',
        availableDays: [] as string[],
        preferredTime: [] as string[],
        declaration: false,
        photo: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const times = ['Morning', 'Afternoon', 'Evening'];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 1024 * 1024) {
                setError('Image size must be less than 1MB');
                e.target.value = '';
                return;
            }
            setError('');
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, photo: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleToggle = (name: 'availableDays' | 'preferredTime', value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: prev[name].includes(value)
                ? prev[name].filter(v => v !== value)
                : [...prev[name], value]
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
            const res = await fetch('/api/volunteer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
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
                        <p className="text-slate-500 mb-8 font-medium leading-relaxed">Your volunteer application has been successfully submitted. Our team will review it shortly.</p>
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
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tight uppercase">
                            Volunteer <span className="text-orange-400">Application</span>
                        </h1>
                        <p className="text-blue-50/70 text-sm font-medium uppercase tracking-[0.2em]">Join the Hindustan Scouts and Guides Association</p>
                    </motion.div>
                </div>
            </section>

            <main className="max-w-5xl mx-auto px-6 py-12 w-full">
                <div className="bg-white rounded-none shadow-2xl overflow-hidden border border-slate-100">
                    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 border border-red-200 text-xs font-bold uppercase tracking-widest">
                                {error}
                            </div>
                        )}

                        <div className="space-y-8">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">01. Personal Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                                <InputField label="Middle Name" name="middleName" value={formData.middleName} onChange={handleInputChange} />
                                <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <InputField label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleInputChange} required />
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Gender *</label>
                                    <select name="gender" value={formData.gender} onChange={handleInputChange} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-none text-slate-900 focus:bg-white focus:border-[#000080] outline-none transition-all font-medium">
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Profile Photo (Max 1MB)</label>
                                    <input type="file" accept="image/*" onChange={handleFileChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none text-xs text-slate-500" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">02. Address & Contact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Street Address" name="street" value={formData.street} onChange={handleInputChange} required />
                                <InputField label="City" name="city" value={formData.city} onChange={handleInputChange} required />
                                <InputField label="State" name="state" value={formData.state} onChange={handleInputChange} required />
                                <InputField label="Postal Code" name="postalCode" value={formData.postalCode} onChange={handleInputChange} required />
                                <InputField label="Phone Number" name="phone" value={formData.phone} onChange={handleInputChange} required />
                                <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">03. Emergency Contact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 p-6 border border-slate-200">
                                <InputField label="Contact Name" name="emergencyName" value={formData.emergencyName} onChange={handleInputChange} required />
                                <InputField label="Relationship" name="emergencyRelation" value={formData.emergencyRelation} onChange={handleInputChange} required />
                                <InputField label="Phone Number" name="emergencyPhone" value={formData.emergencyPhone} onChange={handleInputChange} required />
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">04. Education & Experience</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Highest Qualification" name="qualification" value={formData.qualification} onChange={handleInputChange} required />
                                <InputField label="Year of Graduation" name="graduationYear" value={formData.graduationYear} onChange={handleInputChange} required />
                                <InputField label="Current Occupation" name="currentOccupation" value={formData.currentOccupation} onChange={handleInputChange} required />
                                <InputField label="Employer / Organization" name="employer" value={formData.employer} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Previous Volunteer Experience</label>
                                <textarea name="previousExperience" value={formData.previousExperience} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-none h-24 resize-none outline-none focus:border-[#000080]" placeholder="Describe your past volunteer roles..."></textarea>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">05. Skills & Interests</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Relevant Skills *</label>
                                    <textarea name="skills" value={formData.skills} onChange={handleInputChange} required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-none h-24 resize-none outline-none focus:border-[#000080]"></textarea>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Hobbies & Interests *</label>
                                    <textarea name="interests" value={formData.interests} onChange={handleInputChange} required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-none h-24 resize-none outline-none focus:border-[#000080]"></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">06. Availability</h2>
                            <div className="space-y-4">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Preferred Days *</label>
                                <div className="flex flex-wrap gap-3">
                                    {days.map(day => (
                                        <button key={day} type="button" onClick={() => handleToggle('availableDays', day)} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all ${formData.availableDays.includes(day) ? 'bg-[#000080] text-white border-[#000080]' : 'bg-white text-slate-400 border-slate-200 hover:border-orange-500'}`}>{day}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Preferred Time *</label>
                                <div className="flex flex-wrap gap-3">
                                    {times.map(time => (
                                        <button key={time} type="button" onClick={() => handleToggle('preferredTime', time)} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all ${formData.preferredTime.includes(time) ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-slate-400 border-slate-200 hover:border-[#000080]'}`}>{time}</button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8 pt-4">
                            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4 uppercase tracking-[0.2em]">07. Declaration</h2>
                            <div className="bg-orange-50 p-8 border border-orange-200">
                                <p className="text-sm text-slate-800 italic leading-relaxed mb-6">
                                    "I, the undersigned, hereby declare that the information provided above is true and accurate to the best of my knowledge. I understand that any false information may result in the rejection of my application or termination of my volunteer service."
                                </p>
                                <div className="flex items-center gap-4">
                                    <input type="checkbox" id="declaration" checked={formData.declaration} onChange={(e) => setFormData(prev => ({ ...prev, declaration: e.target.checked }))} className="w-5 h-5 text-orange-600 rounded-none border-slate-300 focus:ring-orange-500 cursor-pointer" required />
                                    <label htmlFor="declaration" className="text-sm font-bold text-slate-700 cursor-pointer uppercase tracking-widest">I Accept Terms</label>
                                </div>
                            </div>
                        </div>

                        <div className="pt-10">
                            <button type="submit" disabled={loading || !formData.declaration} className="w-full py-5 bg-[#000080] text-white font-black text-sm uppercase tracking-[0.4em] rounded-none shadow-xl hover:bg-orange-600 transition-all disabled:opacity-50">
                                {loading ? 'Processing...' : 'Submit Application'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}

function InputField({ label, name, value, onChange, required, type = 'text' }: any) {
    return (
        <div className="space-y-2 group">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1 group-focus-within:text-[#000080] transition-colors">{label} {required && '*'}</label>
            <input type={type} name={name} value={value} onChange={onChange} required={required} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-none text-slate-900 focus:bg-white focus:border-[#000080] outline-none transition-all placeholder:text-slate-300 font-medium" />
        </div>
    );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Loader2, Eye, EyeOff } from 'lucide-react';

export default function InstiLoginPage() {
    const [uniqueId, setUniqueId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        
        setError('');
        setLoading(true);

        try {
            // Get reCAPTCHA Enterprise token
            const token = await new Promise<string>((resolve, reject) => {
                const grecaptcha = (window as any).grecaptcha;
                if (grecaptcha && grecaptcha.enterprise) {
                    grecaptcha.enterprise.ready(async () => {
                        try {
                            const t = await grecaptcha.enterprise.execute('6LeOrtUsAAAAAPjZrSCgfLNuT6fDUY255IrGeFMZ', { action: 'insti_login' });
                            resolve(t);
                        } catch (err) {
                            reject(err);
                        }
                    });
                } else {
                    reject(new Error('reCAPTCHA not loaded'));
                }
            });

            const res = await fetch('/api/insti/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ uniqueId, password, captchaToken: token }),
            });

            if (res.ok) {
                router.push('/insti/dashboard');
            } else {
                const data = await res.json();
                setError(data.error || 'Invalid Institutional ID or password.');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Security verification failed. Please refresh.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#FAFAFA] flex flex-col font-sans selection:bg-[#003366] selection:text-white">
            {/* Top Navigation Bar */}
            <div className="w-full px-6 py-4 flex items-center gap-3 border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <Link href="/" className="text-[12px] text-gray-500 font-medium hover:text-[#166534] transition-colors">Home</Link>
                <span className="text-gray-300 text-xs">/</span>
                <span className="text-[12px] text-gray-900 font-semibold">Institution Login</span>
            </div>

            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-4xl bg-white border border-gray-100 shadow-sm flex flex-col md:flex-row overflow-hidden rounded-none">
                    
                    {/* Left Panel: Branding & Illustration */}
                    <div className="w-full md:w-[40%] bg-[#F0FDF4] p-10 flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="mb-8">
                                <div className="relative w-16 h-16 mb-4">
                                    <Image
                                        src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                                        alt="HSGA Logo"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <span className="text-[14px] font-bold text-[#166534]">HSGA Telangana</span>
                            </div>
                            
                            <h2 className="text-xl font-bold text-[#166534] mt-8 leading-tight">
                                Institution Portal
                            </h2>
                            <p className="text-[#166534]/70 text-sm mt-3 leading-relaxed max-w-[240px]">
                                Log in to manage your school's scout units and students.
                            </p>
                        </div>

                        {/* Illustration */}
                        <div className="mt-8 relative h-64 w-full">
                            <Image
                                src="https://ik.imagekit.io/dypkhqxip/Education-rafiki.svg"
                                alt="Institution Illustration"
                                fill
                                className="object-contain object-bottom"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right Panel: Login Form */}
                    <div className="w-full md:w-[60%] p-10 lg:p-14 flex flex-col justify-center bg-white">
                        <div className="max-w-[360px] mx-auto w-full">
                            <div className="mb-8">
                                <h1 className="text-2xl font-bold text-gray-900 mb-1">School Sign In</h1>
                                <p className="text-gray-500 text-sm">Please enter your credentials below</p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-5">
                                {/* Institutional ID Field */}
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-semibold text-gray-600">Institutional ID</label>
                                    <input
                                        type="text"
                                        value={uniqueId}
                                        onChange={(e) => setUniqueId(e.target.value.toUpperCase())}
                                        className="w-full bg-[#F9FAFB] border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#166534] focus:bg-white transition-all rounded-none placeholder:text-gray-400"
                                        placeholder="TGxxxxxxxxxx"
                                        required
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="space-y-1.5">
                                    <div className="flex justify-between items-center">
                                        <label className="text-[12px] font-semibold text-gray-600">Password</label>
                                        <button type="button" className="text-[12px] text-[#166534] font-semibold hover:underline">
                                            Forgot password?
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-[#F9FAFB] border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#166534] focus:bg-white transition-all rounded-none placeholder:text-gray-400"
                                            placeholder="Enter your password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Keep me signed in */}
                                <div className="flex items-center gap-2 py-1">
                                    <input 
                                        type="checkbox" 
                                        id="keep-signed-in"
                                        className="w-4 h-4 border-gray-300 rounded-none text-[#166534] focus:ring-[#166534]"
                                    />
                                    <label htmlFor="keep-signed-in" className="text-[12px] text-gray-500 font-medium cursor-pointer">
                                        Keep me signed in
                                    </label>
                                </div>

                                {/* Error Display */}
                                {error && (
                                    <div className="text-[11px] text-red-600 font-bold bg-red-50 p-3 border border-red-100 rounded-none">
                                        {error}
                                    </div>
                                )}

                                {/* Sign In Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-[#166534] text-white text-[13px] font-bold hover:bg-[#14532D] transition-all flex items-center justify-center gap-2 rounded-none active:scale-[0.98] disabled:opacity-50"
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        "Sign In"
                                    )}
                                </button>
                            </form>

                            <div className="mt-8 text-center space-y-4">
                                <p className="text-[12px] text-gray-500">
                                    Unit not registered? <Link href="/forms/insti-registration" className="text-[#166534] font-bold hover:underline">Register Unit</Link>
                                </p>
                                <p className="text-[12px] text-gray-500">
                                    Need help? <button className="text-[#166534] font-bold hover:underline">Contact Support</button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full py-6 px-4 bg-gray-100 border-t border-gray-200 text-center space-y-1">
                <p className="text-[11px] text-black font-semibold">
                    © 2025-2026 Hindusthan Scouts and Guides Association Telangana. All Rights Reserved.
                </p>
                <p className="text-[11px] text-black/50 font-medium tracking-tight">
                    Unauthorized access is forbidden. hsgatelangana.com is a registered trademark.
                </p>
            </footer>
        </div>
    );
}
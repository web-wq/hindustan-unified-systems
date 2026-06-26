'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, User, Settings, LogOut, Menu, X, Bell, LifeBuoy, ChevronLeft, ChevronRight, Mail } from 'lucide-react';

import AlertPopup from '@/components/AlertPopup';

export default function TrainerLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const menuItems = [
        { name: 'Overview', href: '/trainer/dashboard', icon: LayoutDashboard },
        { name: 'My Profile', href: '/trainer/dashboard/profile', icon: User },
        { name: 'Messages', href: '/trainer/dashboard/messages', icon: Mail },
        { name: 'Settings', href: '/trainer/dashboard/settings', icon: Settings },
    ];

    const handleLogout = async () => {
        await fetch('/api/trainer/logout', { method: 'POST' });
        router.push('/trainer/login');
    };

    return (
        <div className="min-h-screen bg-[#fcfcfc] flex font-sans text-slate-900">

            <AlertPopup apiUrl="/api/trainer/alerts" messagesUrl="/trainer/dashboard/messages" accentColor="#7C3AED" />

            <aside className={`fixed inset-y-0 left-0 z-50 bg-[#2D1B69] border-r border-white/5 transition-all duration-300 flex flex-col translate-x-0 ${isSidebarOpen ? 'w-64' : 'w-20'} hidden md:flex shadow-2xl`}>
                <div className="p-6 h-20 flex items-center border-b border-white/5">
                    <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center bg-white/10 rounded-xl p-1.5 overflow-hidden">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="Logo"
                            fill
                            className="object-contain p-1.5"
                        />
                    </div>
                    {isSidebarOpen && (
                        <div className="ml-3 overflow-hidden whitespace-nowrap">
                            <h1 className="text-sm font-bold text-white tracking-tight">Trainer Portal</h1>
                            <p className="text-[10px] font-semibold text-white/50 tracking-wider leading-none mt-1">HSGA Telangana</p>
                        </div>
                    )}
                </div>
                <nav className="flex-grow p-4 space-y-1.5">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                    ? 'bg-white text-[#2D1B69] shadow-lg shadow-[#2D1B69]/20'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white group'
                                    }`}
                            >
                                <Icon className={`w-4 h-4 ${isActive ? 'text-[#2D1B69]' : 'text-white/50 group-hover:text-white'}`} />
                                {isSidebarOpen && <span className="text-xs font-bold tracking-wide">{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-white/5 bg-black/10">
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="w-full flex justify-center p-2.5 text-white/50 hover:text-white rounded-xl hover:bg-white/10 transition-all active:scale-95"
                    >
                        {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                </div>
            </aside>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)} />
            )}

            <aside className={`fixed inset-y-0 left-0 z-[70] bg-[#2D1B69] w-72 border-r border-white/5 transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl`}>
                <div className="p-8 h-24 flex items-center border-b border-white/5">
                    <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center bg-white/10 rounded-2xl p-2">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="Logo"
                            fill
                            className="object-contain p-2"
                        />
                    </div>
                    <div className="ml-4">
                        <span className="text-lg font-bold text-white tracking-tight block leading-none">Trainer Portal</span>
                        <span className="text-[10px] font-semibold text-white/40 tracking-[0.2em] uppercase mt-1 block">HSGA Telangana</span>
                    </div>
                </div>
                <nav className="p-6 space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 ${isActive
                                    ? 'bg-white text-[#2D1B69] shadow-xl shadow-black/20 transform scale-[1.02]'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-[#2D1B69]' : 'text-white/50'}`} />
                                <span className="text-sm font-bold tracking-wide">{item.name}</span>
                            </Link>
                        );
                    })}
                    <div className="pt-6 mt-6 border-t border-white/5">
                        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-4 py-4 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 rounded-2xl text-sm font-bold border border-red-500/20">
                            <LogOut className="w-5 h-5" />
                            Logout Session
                        </button>
                    </div>
                </nav>
            </aside>

            <div className={`flex-grow flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 md:px-10 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 text-slate-500 hover:text-slate-900 transition-colors">
                            <Menu className="w-5 h-5" />
                        </button>
                        <h2 className="text-[11px] font-semibold text-slate-600 uppercase tracking-[0.2em] leading-none">
                            {menuItems.find(i => i.href === pathname)?.name || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition-all text-[11px] font-bold shadow-sm shadow-red-100 active:scale-95"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            Logout
                        </button>
                    </div>
                </header>

                <main className="p-6 md:p-10 w-full flex-grow animate-in fade-in slide-in-from-bottom-2 duration-500">
                    {children}
                </main>
            </div>
        </div>
    );
}

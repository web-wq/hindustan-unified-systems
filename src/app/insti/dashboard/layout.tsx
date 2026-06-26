'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, GraduationCap, User, Mail } from 'lucide-react';
import AlertPopup from '@/components/AlertPopup';

export default function InstiLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const menuItems = [
        { name: 'Overview', href: '/insti/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { name: 'Students', href: '/insti/dashboard/students', icon: <GraduationCap className="w-5 h-5" /> },
        { name: 'Messages', href: '/insti/dashboard/messages', icon: <Mail className="w-5 h-5" /> },
        { name: 'Profile', href: '/insti/dashboard/profile', icon: <User className="w-5 h-5" /> },
    ];

    const handleLogout = async () => {
        await fetch('/api/insti/logout', { method: 'POST' });
        router.push('/insti/login');
    };

    return (
        <div className="min-h-screen bg-[#fcfcfc] flex">

            <AlertPopup apiUrl="/api/insti/alerts" messagesUrl="/insti/dashboard/messages" accentColor="#ea580c" />

            <aside className={`fixed inset-y-0 left-0 z-50 bg-orange-600 border-r border-orange-700 transition-all duration-300 flex flex-col translate-x-0 ${isSidebarOpen ? 'w-64' : 'w-20'} hidden md:flex`}>
                <div className="p-4 h-20 flex items-center border-b border-orange-500/30">
                    <div className="relative w-10 h-10 flex-shrink-0 bg-white rounded-lg p-1.5 shadow-sm">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="HSGA Official Logo"
                            fill
                            className="object-contain p-0.5"
                        />
                    </div>
                    {isSidebarOpen && (
                        <div className="ml-3 overflow-hidden whitespace-nowrap">
                            <h1 className="font-bold text-white text-sm tracking-tight leading-tight uppercase font-black">Institutional</h1>
                            <p className="text-[10px] font-bold text-orange-200 uppercase tracking-[0.2em] leading-none mt-0.5">HSGA Telangana</p>
                        </div>
                    )}
                </div>
                <nav className="flex-grow p-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${pathname === item.href
                                ? 'bg-white text-orange-600 shadow-md'
                                : 'text-orange-100 hover:bg-orange-500/50 hover:text-white'
                                }`}
                        >
                            <span className="flex-shrink-0">{item.icon}</span>
                            {isSidebarOpen && <span className="font-bold text-[10px] uppercase tracking-widest">{item.name}</span>}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t border-orange-500/30">
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="w-full flex justify-center p-2 text-orange-200 hover:text-white rounded-lg hover:bg-orange-500/50"
                    >
                        <svg className={`w-5 h-5 transition-transform ${!isSidebarOpen && 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
                    </button>
                </div>
            </aside>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)} />
            )}

            <aside className={`fixed inset-y-0 left-0 z-[70] bg-orange-600 w-64 border-r border-orange-700 transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 h-20 flex items-center border-b border-orange-500/30">
                    <div className="relative w-10 h-10 bg-white rounded-lg p-1.5 flex-shrink-0 shadow-sm">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="HSGA Logo"
                            fill
                            className="object-contain p-0.5"
                        />
                    </div>
                    <span className="ml-3 font-bold text-white tracking-tight">HSGA Institutional</span>
                </div>
                <nav className="p-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${pathname === item.href ? 'bg-white text-orange-600 shadow-md' : 'text-orange-100 hover:bg-orange-500/50 hover:text-white'
                                }`}
                        >
                            {item.icon}
                            <span className="font-bold text-xs uppercase tracking-widest">{item.name}</span>
                        </Link>
                    ))}
                    <div className="pt-4 mt-4 border-t border-orange-500/30">
                        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-3 bg-red-600 text-white rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-md active:scale-95">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                            Logout
                        </button>
                    </div>
                </nav>
            </aside>

            <div className={`flex-grow flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>
                <header className="h-16 bg-white border-b border-gray-100 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-2 text-gray-400 hover:text-orange-600 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                        <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] leading-none">
                            {menuItems.find(i => i.href === pathname)?.name || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <button onClick={handleLogout} className="hidden md:flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-md shadow-red-100 active:transform active:scale-95">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                            Logout
                        </button>
                    </div>
                </header>

                <main className="p-4 md:p-8 w-full flex-grow">
                    {children}
                </main>
            </div>
        </div>
    );
}

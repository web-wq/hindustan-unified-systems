'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LogOut, Menu } from 'lucide-react';

export default function DocLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', href: '/doc/dashboard' },
        { name: 'Trainers', href: '/doc/dashboard/trainers' },
        { name: 'Approvals', href: '/doc/dashboard/approvals' },
    ];

    const handleLogout = async () => {
        await fetch('/api/doc/logout', { method: 'POST' });
        router.push('/doc/login');
    };

    return (
        <div className="min-h-screen bg-white flex font-sans text-slate-900 selection:bg-amber-100">

            {/* Desktop Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 bg-[#FFD700] border-r border-amber-400/20 transition-all duration-300 flex flex-col translate-x-0 ${isSidebarOpen ? 'w-56' : 'w-0'} hidden md:flex overflow-hidden shadow-sm`}>
                <div className="p-6 h-20 flex items-center border-b border-amber-600/10">
                    <div className="relative w-8 h-8 flex-shrink-0 flex items-center justify-center">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    {isSidebarOpen && (
                        <div className="ml-3 overflow-hidden whitespace-nowrap">
                            <h1 className="text-sm font-bold text-slate-900">DOC Dashboard</h1>
                            <p className="text-[10px] font-medium text-amber-900/70">HSGA Telangana</p>
                        </div>
                    )}
                </div>

                <nav className="flex-grow p-4 space-y-1 mt-4">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`block px-4 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-slate-950 text-white shadow-md'
                                    : 'text-amber-950/80 hover:bg-white/40 hover:text-amber-950'
                                    }`}
                            >
                                <span className="text-sm font-semibold">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

            </aside>

            {/* Mobile Sidebar */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] bg-slate-900/20 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)} />
            )}
            <aside className={`fixed inset-y-0 left-0 z-[70] bg-[#FFD700] w-64 border-r border-amber-400/30 transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 h-20 flex items-center border-b border-amber-600/10">
                    <span className="text-sm font-bold text-slate-900">DOC Portal</span>
                </div>
                <nav className="p-4 space-y-1 mt-4">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-4 py-3 rounded-xl transition-all ${isActive
                                    ? 'bg-slate-950 text-white'
                                    : 'text-amber-950 hover:bg-white/40'
                                    }`}
                            >
                                <span className="text-sm font-semibold">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            <div className={`flex-grow flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-56' : 'md:ml-0'}`}>
                <header className="h-14 bg-white border-b border-slate-100 px-6 md:px-10 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button onClick={() => { if (window.innerWidth < 768) setMobileMenuOpen(!isMobileMenuOpen); else setSidebarOpen(!isSidebarOpen); }} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                            <Menu className="w-5 h-5" />
                        </button>
                        <h2 className="text-sm font-semibold text-slate-600">
                            {menuItems.find(i => i.href === pathname)?.name || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-xs font-semibold text-slate-400 hidden sm:block mr-2">
                            Administrator Access
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-rose-600 transition-all shadow-sm active:scale-95"
                        >
                            <span>Logout</span>
                            <LogOut className="w-3 h-3" />
                        </button>
                    </div>
                </header>

                <main className="relative flex-grow min-h-[calc(100vh-3.5rem)]">
                    {/* Universal HSGA Logo Background Watermark */}
                    <div className="absolute inset-0 z-0 opacity-[0.03] flex items-center justify-center p-10 md:p-40 pointer-events-none fixed">
                        <img
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="HSGA Watermark"
                            className="w-full max-w-2xl h-auto object-contain"
                        />
                    </div>

                    <div className="relative z-10 p-6 md:p-10 animate-in fade-in duration-700">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

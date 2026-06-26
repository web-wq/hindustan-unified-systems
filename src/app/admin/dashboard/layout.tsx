'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
    Menu,
    X,
    LayoutDashboard,
    Calendar,
    FileText,
    Building2,
    Globe,
    Settings,
    LogOut,
    ChevronDown,
    MessageSquare,
    HeartHandshake,
    Briefcase,
    FolderOpen,
    UserPlus,
    Users,
    GraduationCap,
    Clock,
    ShieldCheck,
    IndianRupee,
    Bell,
    ChevronLeft,
    ChevronRight,
    Database,
} from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const handleLogout = async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        router.push('/admin/login');
    };

    const navItems = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Calendar', href: '/admin/dashboard/calendar', icon: Calendar },
        {
            name: 'Forms',
            icon: FileText,
            children: [
                { name: 'Admission', href: '/admin/dashboard/forms/student-admission', icon: GraduationCap },
                { name: 'Trainers', href: '/admin/dashboard/forms/trainer-registration', icon: UserPlus },
                { name: 'DOCs', href: '/admin/dashboard/forms/doc-registration', icon: UserPlus },
                { name: 'Members', href: '/admin/dashboard/forms/membership', icon: Users },
                { name: 'Volunteers', href: '/admin/dashboard/forms/volunteer', icon: HeartHandshake }
            ]
        },
        { name: 'Schools', href: '/admin/dashboard/institutions', icon: Building2 },
        { name: 'School Finance', href: '/admin/dashboard/schools/finance', icon: IndianRupee },
        { name: 'Alerts', href: '/admin/dashboard/alerts', icon: Bell },
        {
            name: 'Students',
            icon: GraduationCap,
            children: [
                { name: 'All Students', href: '/admin/dashboard/students', icon: Users },
                { name: 'Approval Requests', href: '/admin/dashboard/students/requests', icon: ShieldCheck },
            ]
        },

        {
            name: 'Website',
            icon: Globe,
            children: [
                { name: 'Messages', href: '/admin/dashboard/contact', icon: MessageSquare },
                { name: 'Donations', href: '/admin/dashboard/donations', icon: HeartHandshake },
                { name: 'Jobs', href: '/admin/dashboard/careers', icon: Briefcase },
                { name: 'Files', href: '/admin/dashboard/documents', icon: FolderOpen },
            ]
        },
        { name: 'Settings', href: '/admin/dashboard/settings', icon: Settings },
    ];

    const toggleMenu = (name: string) => {
        if (isSidebarCollapsed) {
            setIsSidebarCollapsed(false);
        }
        setExpandedMenu(expandedMenu === name ? null : name);
    };

    const SidebarContent = ({ isCollapsed }: { isCollapsed?: boolean }) => (
        <div className="flex flex-col h-full bg-[#E8F1FF] transition-all duration-300">
            <div className={`p-6 h-16 flex items-center justify-between border-b border-blue-100 bg-[#E8F1FF] sticky top-0 z-10 ${isCollapsed ? 'px-3 justify-center' : ''}`}>
                <Link href="/" className="flex items-center gap-3 overflow-hidden">
                    <div className="relative w-7 h-7 flex-shrink-0">
                        <Image
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"
                            alt="Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="whitespace-nowrap"
                        >
                            <h1 className="text-[13px] font-bold text-[#003366] leading-none tracking-tight">Hindustan Scouts and Guides Association</h1>
                            <p className="text-[9px] font-semibold text-[#003366]/60 tracking-tight mt-1">State Headquarters, Telangana</p>
                        </motion.div>
                    )}
                </Link>
                {!isCollapsed && !isMobileMenuOpen && (
                    <button
                        onClick={() => setIsSidebarCollapsed(true)}
                        className="p-1 bg-[#003366]/5 hover:bg-[#003366]/10 text-[#003366]/70 hover:text-[#003366] rounded-md hidden lg:block transition-all active:scale-95"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                )}
                {isCollapsed && (
                    <button
                        onClick={() => setIsSidebarCollapsed(false)}
                        className="hidden lg:flex p-1.5 bg-[#003366] hover:bg-[#004080] text-white rounded-none absolute -right-3 top-5 shadow-xl z-50 transition-all active:scale-95 border border-[#003366]/20"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                )}
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto no-scrollbar overflow-x-hidden">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    if (item.children) {
                        const isExpanded = expandedMenu === item.name && !isCollapsed;
                        const isActive = item.children.some(child => pathname === child.href);

                        return (
                            <div key={item.name} className="space-y-1">
                                <button
                                    onClick={() => toggleMenu(item.name)}
                                    className={`w-full flex items-center px-4 py-2.5 text-[13px] font-medium transition-all rounded-none ${isCollapsed ? 'justify-center px-0' : 'justify-between'} ${isActive || isExpanded
                                        ? 'bg-[#003366]/10 text-[#003366]'
                                        : 'text-[#003366]/60 hover:bg-[#003366]/5 hover:text-[#003366]'
                                        }`}
                                    title={isCollapsed ? item.name : ''}
                                >
                                    <span className="flex items-center gap-3">
                                        <Icon className={`w-4 h-4 flex-shrink-0 ${isActive || isExpanded ? 'text-[#003366]' : 'text-[#003366]/40'}`} />
                                        {!isCollapsed && <span>{item.name}</span>}
                                    </span>
                                    {!isCollapsed && (
                                        <ChevronDown
                                            className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                                        />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {!isCollapsed && isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden ml-4 pl-4 border-l border-blue-100 space-y-1"
                                        >
                                            {item.children.map((child) => {
                                                const ChildIcon = child.icon;
                                                const isChildActive = pathname === child.href;
                                                return (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        className={`flex items-center gap-3 px-4 py-2 text-[12px] font-medium transition-all rounded-none ${isChildActive
                                                            ? 'text-[#003366] bg-[#003366]/10'
                                                            : 'text-[#003366]/50 hover:text-[#003366] hover:bg-[#003366]/5'
                                                            }`}
                                                    >
                                                        <ChildIcon className={`w-3.5 h-3.5 flex-shrink-0 ${isChildActive ? 'text-[#003366]' : 'text-[#003366]/30'}`} />
                                                        {child.name}
                                                    </Link>
                                                )
                                            })}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    }

                    const isActive = item.href ? pathname === item.href : false;
                    return (
                        <Link
                            key={item.name}
                            href={item.href || '#'}
                            className={`flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium transition-all rounded-lg ${isCollapsed ? 'justify-center px-0' : ''} ${isActive
                                ? 'bg-[#003366] text-white shadow-md'
                                : 'text-[#003366]/60 hover:bg-[#003366]/5 hover:text-[#003366]'
                                }`}
                            title={isCollapsed ? item.name : ''}
                        >
                            <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#003366]/40'}`} />
                            {!isCollapsed && <span>{item.name}</span>}
                        </Link>
                    );
                })}
            </nav>

            <div className={`p-4 border-t border-blue-100 space-y-2 ${isCollapsed ? 'p-2' : ''}`}>
                <Link
                    href="/admin/dashboard/database"
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-[10px] font-bold text-[#003366] bg-[#003366]/5 hover:bg-[#003366]/10 border border-[#003366]/10 transition-all rounded-none tracking-wider uppercase ${isCollapsed ? 'px-0 tracking-normal' : ''}`}
                    title={isCollapsed ? 'Database' : ''}
                >
                    <Database className="w-3.5 h-3.5 flex-shrink-0 text-[#003366]" />
                    {!isCollapsed && <span>DB Monitor</span>}
                </Link>
                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-[11px] font-bold text-white bg-rose-600 hover:bg-rose-700 transition-all rounded-lg tracking-wide active:scale-95 ${isCollapsed ? 'px-0 tracking-normal' : ''}`}
                    title={isCollapsed ? 'Logout' : ''}
                >
                    <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
                    {!isCollapsed && <span>Exit System</span>}
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-white font-sans overflow-hidden">

            <aside
                className={`hidden lg:flex flex-col bg-[#E8F1FF] border-r border-blue-100 relative shadow-sm transition-all duration-300 ease-in-out z-30 ${isSidebarCollapsed ? 'w-20' : 'w-72'
                    }`}
            >
                <SidebarContent isCollapsed={isSidebarCollapsed} />
            </aside>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-[#003366]/40 backdrop-blur-md z-40 lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 w-80 bg-[#E8F1FF] z-50 lg:hidden flex flex-col shadow-2xl"
                        >
                            <SidebarContent />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                <header className="h-14 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 border-b border-slate-100 z-20 shrink-0 sticky top-0">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-1.5 lg:hidden text-slate-900 hover:bg-slate-100 rounded-none transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="p-1 bg-blue-50 rounded-none">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#003366]" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                                Admin Control
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-none border border-slate-100">
                            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[9px] font-bold text-slate-500 tracking-wider uppercase">Online</span>
                        </div>
                        <div className="h-5 w-px bg-slate-100 hidden md:block"></div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-none bg-blue-50 flex items-center justify-center border border-blue-100">
                                <span className="text-[10px] font-black text-[#003366] uppercase">AD</span>
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-[11px] font-bold text-slate-900 leading-none">Administrator</p>
                                <p className="text-[9px] font-medium text-slate-400 mt-1 uppercase tracking-tighter">Superuser</p>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 md:p-8 no-scrollbar">
                    <div className="w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

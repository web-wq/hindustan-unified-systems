import { prisma } from '@/lib/prisma';
import {
    Users,
    Building2,
    UserPlus,
    GraduationCap,
    HeartHandshake,
    MessageSquare,
    Briefcase,
    CircleDollarSign,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const [
        contactCount,
        careerCount,
        donationCount,
        institutionCount,
        trainerCount,
        studentCount,
        membershipCount,
        volunteerCount,
        submissions
    ] = await Promise.all([
        prisma.contactSubmission.count(),
        prisma.jobApplication.count(),
        prisma.donationSubmission.count(),
        prisma.instiRegister.count(),
        prisma.trainerRegistration.count(),
        prisma.studentAdmission.count(),

        prisma.membershipApplication.count(),

        prisma.volunteerApplication.count(),
        prisma.contactSubmission.findMany({
            orderBy: { createdAt: 'desc' },
            take: 8
        })
    ]);

    const stats = [
        { label: 'Students', value: studentCount, icon: GraduationCap },
        { label: 'Institutions', value: institutionCount, icon: Building2 },
        { label: 'Trainers', value: trainerCount, icon: UserPlus },
        { label: 'Members', value: membershipCount, icon: Users },
        { label: 'Volunteers', value: volunteerCount, icon: HeartHandshake },
        { label: 'Donations', value: donationCount, icon: CircleDollarSign },
        { label: 'Inquiries', value: contactCount, icon: MessageSquare },
        { label: 'Careers', value: careerCount, icon: Briefcase },
    ];

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
                        {greeting}, <span className="text-[#003366]">Admin</span>
                    </h1>
                    <p className="text-[12px] text-gray-500 mt-0.5 font-medium">
                        System operations are normal. Latest statistics.
                    </p>
                </div>
                <div className="hidden md:block text-right">
                    <p className="text-[9px] font-semibold text-gray-400 tracking-wide leading-none">Last updated</p>
                    <p className="text-[11px] font-semibold text-gray-500 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="bg-white p-6 border border-gray-100 shadow-sm hover:border-[#003366]/20 transition-all group active:scale-[0.98]">
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-[#E8F1FF] text-[#003366] transition-all group-hover:scale-105">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="w-1.5 h-1.5 bg-blue-200" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-bold text-gray-400  tracking-tight">{stat.label}</h3>
                                <p className="text-2xl md:text-3xl font-bold text-[#003366] mt-1 tracking-tight">{stat.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-white">
                    <div>
                        <h2 className="text-[14px] font-bold text-gray-900 tracking-tight ">Recent Messages</h2>
                        <p className="text-[10px] text-gray-400 font-medium mt-1 tracking-wide">Website submissions</p>
                    </div>
                    <Link href="/admin/dashboard/contact" className="text-[11px] font-bold text-[#003366] hover:underline flex items-center gap-2 transition-colors tracking-wide">
                        View All <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-50 bg-gray-50/50">
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 tracking-tight ">Sender</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 tracking-tight ">Category</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 tracking-tight ">Message</th>
                                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 tracking-tight  text-right">Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {submissions.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-16 text-center text-gray-300 font-medium text-xs italic">
                                        No recent submissions to display.
                                    </td>
                                </tr>
                            ) : (
                                submissions.map((sub: any) => (
                                    <tr key={sub.id} className="hover:bg-[#E8F1FF]/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="text-[13px] font-bold text-gray-900">{sub.name}</span>
                                                <span className="text-[10px] text-[#003366]/60 font-medium">{sub.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="px-3 py-1 bg-[#E8F1FF] text-[#003366] text-[10px] font-bold tracking-tight ">Inquiry</span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-[12px] text-gray-500 max-w-xs truncate italic">{sub.message}</p>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex flex-col items-end">
                                                <span className="text-[11px] font-bold text-gray-900">{new Date(sub.createdAt).toLocaleDateString()}</span>
                                                <span className="text-[10px] text-gray-400 font-medium ">{new Date(sub.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

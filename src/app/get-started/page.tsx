'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Building2, UserPlus, HeartHandshake, Users, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBanner from '@/components/TopBanner';
import BottomBanner from '@/components/BottomBanner';

const portals = [
    {
        id: 'student',
        title: 'For Students',
        description: 'Join the scout movement, track your progress, and access learning resources.',
        icon: GraduationCap,
        color: 'bg-blue-50 text-blue-600',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop',
        links: [
            { label: 'Register New Student', href: '/forms/student-admission', primary: true }
        ]
    },
    {
        id: 'institution',
        title: 'For Institutions',
        description: 'Manage your school unit, students, and coordinate with the state headquarters.',
        icon: Building2,
        color: 'bg-orange-50 text-orange-600',
        image: 'https://images.unsplash.com/photo-1543505298-b8be9b52a21a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zdGl0dXRpb258ZW58MHx8MHx8fDA%3D',
        links: [
            { label: 'Institution Login', href: '/insti/login', primary: true },
            { label: 'Register Unit', href: '/forms/insti-registration', primary: false }
        ]
    },
    {
        id: 'trainer',
        title: 'For Trainers',
        description: 'Manage your profile, assigned schools, and training schedules efficiently.',
        icon: UserPlus,
        color: 'bg-purple-50 text-purple-600',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2000&auto=format&fit=crop',
        links: [
            { label: 'Trainer Login', href: '/trainer/login', primary: true },
            { label: 'Join as Trainer', href: '/forms/trainer-registration', primary: false }
        ]
    },
    {
        id: 'member',
        title: 'For Members',
        description: 'Become a part of the global scouting family and access member benefits.',
        icon: Users,
        color: 'bg-green-50 text-green-600',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2000&auto=format&fit=crop',
        links: [
            { label: 'Member Application', href: '/forms/membership', primary: true }
        ]
    },
    {
        id: 'volunteer',
        title: 'For Volunteers',
        description: 'Contribute your time and skills to help us build a better community.',
        icon: HeartHandshake,
        color: 'bg-rose-50 text-rose-600',
        image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2000&auto=format&fit=crop',
        links: [
            { label: 'Join as Volunteer', href: '/forms/volunteer', primary: true }
        ]
    },
    {
        id: 'admin',
        title: 'Administration',
        description: 'Restricted access for state headquarters staff and system administrators.',
        icon: ShieldCheck,
        color: 'bg-gray-100 text-gray-700',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop',
        links: [
            { label: 'Admin Login', href: '/admin/login', primary: true }
        ]
    }
];

export default function GetStarted() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
            <TopBanner />
            <Navbar />

            <main className="flex-1 flex flex-col items-center px-6 py-12 md:py-20">
                <div className="max-w-7xl w-full mx-auto space-y-16">

                    <div className="text-left space-y-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <span className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[11px] font-medium text-gray-500 tracking-wide">
                                Get Started
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-5xl text-gray-900 leading-tight font-light tracking-tight"
                        >
                            Welcome to the <br />
                            <span className="text-[#000080] font-normal">Digital Ecosystem</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed"
                        >
                            Select your role below to access the appropriate dashboard, register for programs, or manage your institutional profile.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {portals.map((portal, index) => {
                            const Icon = portal.icon;
                            return (
                                <motion.div
                                    key={portal.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="h-40 relative overflow-hidden">
                                        <Image
                                            src={portal.image}
                                            alt={portal.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <div className="absolute bottom-4 left-4">
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-md bg-white/90 shadow-sm text-gray-700`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-medium text-gray-900 mb-2">{portal.title}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed mb-6 h-10 line-clamp-2">
                                            {portal.description}
                                        </p>
                                        <div className="space-y-3">
                                            {portal.links.map((link) => (
                                                <Link
                                                    key={link.label}
                                                    href={link.href}
                                                    className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${link.primary
                                                        ? 'bg-[#000080] text-white hover:bg-orange-600 shadow-sm'
                                                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
                                                        }`}
                                                >
                                                    {link.label}
                                                    {link.primary && <ArrowRight className="w-4 h-4" />}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </main>

            <Footer />
            <BottomBanner />
        </div>
    );
}

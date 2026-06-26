'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Target, Globe, Heart, Users, Trophy } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBanner from '@/components/TopBanner';
import BottomBanner from '@/components/BottomBanner';

export default function LearnMorePage() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
            <TopBanner />
            <Navbar />

            <main className="flex-1 flex flex-col items-center px-6 py-12 md:py-20">
                <div className="max-w-3xl w-full mx-auto space-y-16 text-left">

                    <div className="space-y-6 text-left">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <span className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[11px] font-medium text-gray-500 tracking-wide">
                                System Overview
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-5xl text-gray-900 leading-tight font-light tracking-tight"
                        >
                            HUS System <br />
                            <span className="text-[#000080] font-normal">(Hindustan Unified System)</span>
                        </motion.h1>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">1. Introduction</h2>
                        <p className="text-gray-600 leading-relaxed">
                            The HUS System (Hindustan Unified System) is a centralized digital administrative platform developed for the Hindustan Scouts And Guides Association.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            This system was created to modernize and digitize the organization’s internal processes, replacing manual paperwork with a structured, efficient, and transparent digital workflow.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">2. Developed By</h2>
                        <p className="text-gray-600 leading-relaxed">
                            The HUS System was designed and developed by:
                        </p>
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900">Redlix – Design & Digital Studio</h3>
                            <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider font-medium">Available for New Projects</p>
                            <p className="text-gray-600 mt-4 leading-relaxed">
                                Helping brands build simple and functional digital products. We are Redlix, a design studio focused on clarity. We turn complex ideas into clean websites and applications that just work.
                            </p>
                            <a href="#" className="inline-block mt-4 text-[#000080] font-medium hover:underline">Start a Project with Redlix &rarr;</a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">3. Why the HUS System Was Built</h2>
                        <p className="text-gray-600 leading-relaxed">Before the HUS System, the association relied on:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                            <li>Manual paper-based application forms</li>
                            <li>Physical document submissions</li>
                            <li>Decentralized record management</li>
                            <li>Time-consuming administrative verification</li>
                            <li>Limited tracking of applications</li>
                        </ul>
                        <p className="text-gray-600 leading-relaxed mt-4">These challenges resulted in:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                            <li>Processing delays</li>
                            <li>Data inconsistency</li>
                            <li>Administrative overload</li>
                            <li>Limited transparency</li>
                            <li>Difficulty in scaling operations</li>
                        </ul>
                        <p className="text-gray-600 leading-relaxed mt-4 bg-[#000080]/5 p-4 rounded-lg">
                            The HUS System was built to eliminate these limitations and establish a centralized, efficient, and future-ready administrative ecosystem.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">4. Purpose of the HUS System</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Digitize membership and institutional applications",
                                "Centralize all administrative records",
                                "Improve approval workflow efficiency",
                                "Enhance transparency and accountability",
                                "Ensure structured and secure data handling",
                                "Strengthen organizational governance"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-600">
                                    <Target className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">5. System Overview</h2>
                        <p className="text-gray-600 leading-relaxed">The HUS System acts as a unified administrative platform that allows:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                            <li>Individuals to apply for membership digitally</li>
                            <li>Institutions to register and submit documentation</li>
                            <li>Administrators to review and manage applications</li>
                            <li>Secure storage and tracking of organizational records</li>
                        </ul>
                        <p className="text-gray-600 leading-relaxed font-medium">
                            The platform ensures that every submission is documented, traceable, and processed systematically.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">6. Functional Areas</h2>

                        <div className="grid grid-cols-1 gap-6">
                            <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-bold text-[#000080] mb-3">6.1 Membership Management</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Individuals can</p>
                                        <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                                            <li>Submit digital membership applications</li>
                                            <li>Provide required personal details</li>
                                            <li>Track submission status</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Administrators can</p>
                                        <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                                            <li>Review applications</li>
                                            <li>Approve or reject submissions</li>
                                            <li>Maintain organized member records</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-bold text-[#000080] mb-3">6.2 Institutional Registration</h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">Institutions affiliated with the association can apply digitally, submit required documentation, and receive structured approval.</p>
                                <p className="text-gray-600 text-sm font-medium">This ensures smooth coordination between institutions and the association.</p>
                            </div>

                            <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-bold text-[#000080] mb-3">6.3 Administrative Control Panel</h3>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Authorized personnel can</p>
                                <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                                    <li>Monitor all submissions</li>
                                    <li>Maintain centralized data</li>
                                    <li>Manage application workflows</li>
                                    <li>Ensure organized documentation</li>
                                    <li>Maintain accountability in decision-making</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">7. Key Benefits</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "Reduced paperwork",
                                "Faster processing",
                                "Organized digital records",
                                "Transparent workflows",
                                "Centralized administrative control",
                                "Professional digital transformation",
                                "Scalable operational structure"
                            ].map((benefit, i) => (
                                <div key={i} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100 hover:border-orange-200 transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span className="text-gray-700 font-medium text-sm">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">8. Organizational Impact</h2>
                        <p className="text-gray-600 leading-relaxed">
                            The implementation of the HUS System has significantly improved operational efficiency within the Hindustan Scouts & Guides Association. It has streamlined internal processes, reduced manual errors, improved response times, enhanced institutional coordination, and strengthened digital governance.
                        </p>
                        <p className="text-gray-600 font-medium italic border-l-2 border-gray-300 pl-4 py-1">
                            This system represents a foundational step toward long-term digital growth.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-medium text-gray-900 border-l-2 border-orange-500 pl-4">9. Vision for the Future</h2>
                        <p className="text-gray-600 leading-relaxed">The HUS System is designed to evolve with the organization. Future expansions may include:</p>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Automated notifications",
                                "Digital ID generation",
                                "Reporting and analytics",
                                "Multi-language accessibility",
                                "Extended institutional integration"
                            ].map((item, i) => (
                                <div key={i} className="bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm hover:border-orange-400 transition-colors">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6 bg-[#000080] text-white p-8 md:p-10 rounded-2xl shadow-xl shadow-blue-900/20"
                    >
                        <h2 className="text-2xl font-light tracking-tight border-l-4 border-orange-500 pl-4">10. Conclusion</h2>
                        <p className="text-gray-200 leading-relaxed text-lg">
                            The HUS System stands as a strategic digital transformation initiative for the Hindustan Scouts And Guides Association, Telangana.
                        </p>
                        <p className="text-gray-200 leading-relaxed">
                            Developed by <span className="font-bold text-white">Redlix</span>, the platform reflects a commitment to clarity, simplicity, and functional digital design — transforming complex administrative processes into a seamless journey.
                        </p>
                    </motion.div>

                </div>
            </main>

            <Footer />
            <BottomBanner />
        </div>
    );
}


'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBanner from '@/components/TopBanner';
import BottomBanner from '@/components/BottomBanner';

export default function CookiesPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
            <TopBanner />
            <Navbar />
            <main className="flex-1 px-6 py-12 md:py-20 max-w-4xl mx-auto w-full">
                <h1 className="text-4xl font-bold text-[#000080] mb-8">Cookie Policy</h1>

                <div className="space-y-8 text-gray-700 leading-relaxed">
                    <section>
                        <p className="mb-4">
                            Last Updated: February 28, 2026
                        </p>
                        <p>
                            This Cookie Policy explains how the Hindusthan Scouts and Guides Association (HSGA), Telangana State portal uses cookies and similar technologies to recognize you when you visit our website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. What are Cookies?</h2>
                        <p>
                            Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Why do we use Cookies?</h2>
                        <p className="mb-4">
                            We use first-party and third-party cookies for several reasons:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Essential Cookies:</strong> These cookies are strictly necessary to provide you with services available through our portal (such as login authentication and secure form submissions).</li>
                            <li><strong>Performance and Functionality:</strong> These cookies are used to enhance the performance and functionality of our portal but are non-essential to its use.</li>
                            <li><strong>Analytics and Customization:</strong> These cookies collect information that is used either in aggregate form to help us understand how our portal is being used or to help us customize our portal for you.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Types of Cookies We Use</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 border border-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cookie Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Session Cookies</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">Enable session state management for logins.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Security Cookies</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">Protect user data from unauthorized access.</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Preferences</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">Remember choices you have made such as language or region.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. How can I control Cookies?</h2>
                        <p>
                            You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.
                        </p>
                    </section>

                    <section className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Updates to this Policy</h2>
                        <p>
                            We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal, or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
            <BottomBanner />
        </div>
    );
}

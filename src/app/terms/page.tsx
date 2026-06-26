'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBanner from '@/components/TopBanner';
import BottomBanner from '@/components/BottomBanner';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col"> 
            <Navbar />
            <main className="flex-1 px-6 py-12 md:py-20 max-w-4xl mx-auto w-full">
                <h1 className="text-4xl font-bold text-[#000080] mb-8">Terms of Service</h1>

                <div className="space-y-8 text-gray-700 leading-relaxed">
                    <section>
                        <p className="mb-4 font-semibold text-gray-900">
                            By accessing this portal, you agree to be bound by these Terms of Service.
                        </p>
                        <p>
                            These terms govern your use of the Hindusthan Scouts and Guides Association (HSGA), Telangana State digital platform. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. Use License</h2>
                        <p className="mb-4">
                            Permission is granted to use this portal for official scouting purposes only, which include:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Student and trainer registration.</li>
                            <li>Institutional membership applications.</li>
                            <li>Downloading official documents and circulars.</li>
                        </ul>
                        <p className="mt-4">
                            You may not: modify the materials, use them for commercial purposes, attempt to decompile or reverse engineer any software, or transfer the materials to another person or "mirror" the materials on any other server.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Accuracy of Data</h2>
                        <p>
                            Users are responsible for ensuring that all information provided during registration or admission is accurate and truthful. Providing false information may lead to the cancellation of membership and further action as per the association's bylaws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Intellectual Property</h2>
                        <p>
                            The logos, content, software, and design of this portal are the intellectual property of HSGA Telangana and its technical partners. Unauthorized use of the association's logo or name is strictly prohibited and protected under the Emblems and Names (Prevention of Improper Use) Act, 1950.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. Limitation of Liability</h2>
                        <p>
                            In no event shall HSGA Telangana or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the portal.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Revisions and Errata</h2>
                        <p>
                            The materials appearing on the portal could include technical, typographical, or photographic errors. HSGA Telangana does not warrant that any of the materials on its website are accurate, complete, or current.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">6. External Links</h2>
                        <p>
                            HSGA Telangana has not reviewed all of the sites linked to its Internet website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by HSGA Telangana.
                        </p>
                    </section>

                    <section className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">7. Governing Law</h2>
                        <p>
                            Any claim relating to the HSGA Telangana portal shall be governed by the laws of India and the State of Telangana, without regard to its conflict of law provisions. Jurisdiction for all legal matters shall be exclusive to the courts located in Hyderabad, Telangana.
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
            <BottomBanner />
        </div>
    );
}

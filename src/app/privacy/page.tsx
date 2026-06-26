'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TopBanner from '@/components/TopBanner';
import BottomBanner from '@/components/BottomBanner';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
            <Navbar />
            <main className="flex-1 px-6 py-12 md:py-20 max-w-4xl mx-auto w-full">
                <h1 className="text-4xl font-bold text-[#000080] mb-8">Privacy Policy</h1>

                <div className="space-y-8 text-gray-700 leading-relaxed">
                    <section>
                        <p className="mb-4">
                            Last Updated: February 28, 2026
                        </p>
                        <p>
                            The Hindusthan Scouts and Guides Association (HSGA), Telangana State ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information in compliance with the **Digital Personal Data Protection Act (DPDPA), 2023** and other applicable Indian laws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Personal Identification:</strong> Name, date of birth, gender, and photograph (for IDs and registration).</li>
                            <li><strong>Contact Details:</strong> Email address, phone number, and residential address.</li>
                            <li><strong>Educational Information:</strong> Institution name, grade/class, and school/college ID for student admissions.</li>
                            <li><strong>Trainer/Volunteer Data:</strong> Professional certifications, experience, and background checks.</li>
                            <li><strong>Usage Data:</strong> IP address, browser type, and interaction with our digital portal.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Purpose of Collection</h2>
                        <p className="mb-4">We collect your data solely for "Lawful Purposes" related to scouting activities, including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Processing student admissions and institutional registrations.</li>
                            <li>Issuing official ID cards and certifications.</li>
                            <li>Managing trainer profiles and regional activities.</li>
                            <li>Communicating updates, events, and circulars.</li>
                            <li>Complying with statutory requirements of the association.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Consent</h2>
                        <p>
                            By using our portal or submitting forms, you provide informed and unconditional consent for the processing of your data for the purposes mentioned above. You have the right to withdraw your consent at any time by contacting our Grievance Officer, though this may affect your ability to participate in certain programs.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                        <p>
                            We implement robust technical and organizational measures to prevent unauthorized access, alteration, or data breaches. Your data is stored on secure servers and is only accessible by authorized personnel of HSGA Telangana.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Data Sharing & Third Parties</h2>
                        <p>
                            We do not sell your personal data. We may share information with government authorities if required by law or with our technical partners (e.g., Redlix Systems) solely for maintaining the digital infrastructure under strict confidentiality agreements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">6. Your Rights (DPDPA 2023)</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Right to Access:</strong> Request a summary of the data we hold about you.</li>
                            <li><strong>Right to Correction:</strong> Update inaccurate or incomplete information.</li>
                            <li><strong>Right to Erasure:</strong> Request deletion of data once it is no longer necessary for its original purpose.</li>
                            <li><strong>Grievance Redressal:</strong> File a complaint regarding data processing.</li>
                        </ul>
                    </section>

                    <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">7. Grievance Redressal Officer</h2>
                        <p className="mb-2">In accordance with the Information Technology Act 2000 and DPDPA 2023, the details of the Grievance Officer are:</p>
                        <p className="font-medium text-[#000080]">State Headquarters, HSGA Telangana</p>
                        <p>Email: support@hsgatelangana.org</p>
                        <p>Address: Hyderabad, Telangana State, India</p>
                    </section>
                </div>
            </main>
            <Footer />
            <BottomBanner />
        </div>
    );
}

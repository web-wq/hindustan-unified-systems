'use client';

import React from 'react';
import Link from 'next/link';

const SubNavbar = () => {
    return (
        <div className="w-full bg-gray-900 border-b border-gray-700 py-2 md:py-3 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Mobile: 2x2 Grid | Desktop: Single Row Flex */}
                <div className="grid grid-cols-2 gap-2 md:flex md:flex-row md:justify-end md:gap-4 lg:gap-6 items-center">

                    <Link
                        href="/admin/login"
                        className="relative inline-flex items-center justify-center px-3 md:px-5 py-2 text-[11px] md:text-sm font-semibold tracking-wide text-white bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-blue-500/50 transition-all duration-300"
                    >
                        <span className="relative z-10">Admin Login</span>
                        <span className="absolute inset-0 w-full h-full bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </Link>

                    <Link
                        href="/doc/login"
                        className="relative inline-flex items-center justify-center px-3 md:px-5 py-2 text-[11px] md:text-sm font-semibold tracking-wide text-white bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-yellow-500/50 transition-all duration-300"
                    >
                        <span className="relative z-10">Doc Login</span>
                        <span className="absolute inset-0 w-full h-full bg-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </Link>

                    <Link
                        href="/trainer/login"
                        className="relative inline-flex items-center justify-center px-3 md:px-5 py-2 text-[11px] md:text-sm font-semibold tracking-wide text-white bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-orange-500/50 transition-all duration-300"
                    >
                        <span className="relative z-10">Trainer Login</span>
                        <span className="absolute inset-0 w-full h-full bg-orange-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </Link>

                    <Link
                        href="/insti/login"
                        className="relative inline-flex items-center justify-center px-3 md:px-5 py-2 text-[11px] md:text-sm font-semibold tracking-wide text-white bg-white/5 border border-white/10 rounded-lg overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
                    >
                        <span className="relative z-10">Institution Login</span>
                        <span className="absolute inset-0 w-full h-full bg-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default SubNavbar;

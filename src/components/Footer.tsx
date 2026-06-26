'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-100 py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <p className="text-[12px] font-medium text-gray-400 tracking-wide">
                        © {new Date().getFullYear()} <span className="text-[#000080] font-bold">HUS HSGA</span> - Hindusthan Scouts and Guides Association, Telangana State.
                    </p>
                </div>

                <div className="flex items-center gap-8">
                    <Link href="/privacy" className="text-[12px] font-semibold text-gray-500 hover:text-orange-600 transition-colors tracking-wide">
                        Privacy
                    </Link>
                    <Link href="/terms" className="text-[12px] font-semibold text-gray-500 hover:text-orange-600 transition-colors tracking-wide">
                        Terms
                    </Link>
                    <Link href="/cookies" className="text-[12px] font-semibold text-gray-500 hover:text-orange-600 transition-colors tracking-wide">
                        Cookies
                    </Link>
                </div>
            </div>
        </footer>
    );
}

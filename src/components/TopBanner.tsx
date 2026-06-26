'use client';

import React from 'react';
import { Shield } from 'lucide-react';

export default function TopBanner() {
    return (
        <div className="w-full bg-[#000080] text-white py-2 px-6 relative">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-orange-400" />
                    <span className="text-[11px] font-medium tracking-wide uppercase">
                        Official Government Portal
                    </span>
                </div>
                <div className="h-3 w-px bg-white/20 hidden sm:block" />
                <span className="text-[11px] font-normal text-white/80 hidden sm:block">
                    Secured information system
                </span>
            </div>
        </div>
    );
}
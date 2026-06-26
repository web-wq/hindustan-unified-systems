'use client';

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    return (
        <main className="flex flex-col justify-center px-6 py-2 bg-white flex-1">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center">
                <div className="space-y-4 order-2 lg:order-1 lg:pr-12 text-left">

                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block px-3 py-1 bg-gray-50 rounded-full text-[11px] font-medium text-gray-700 tracking-wide uppercase">
                            Official Digital Platform
                        </span>
                    </motion.div>

                    <div className="space-y-3">
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.1] tracking-tight font-normal"
                        >
                            Empowering Youth, <br />
                            <span className="text-gray-800">Building Leaders.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base text-gray-600 max-w-lg leading-relaxed font-normal"
                        >
                            The unified system for the <span className="text-gray-800">Hindusthan Scouts and Guides Association</span>, Telangana State. Providing a seamless digital experience for students, trainers, and institutions.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-start gap-3"
                    >
                        <Link
                            href="/get-started"
                            className="group bg-[#000080] text-white px-6 py-3 text-sm font-medium transition-all hover:bg-[#000066] rounded-md flex items-center justify-center gap-2 shadow-md"
                        >
                            Get started today <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/learn-more"
                            className="bg-white border border-gray-300 text-gray-700 px-6 py-3 text-sm font-medium transition-all hover:bg-gray-50 rounded-md shadow-sm"
                        >
                            Learn More
                        </Link>
                    </motion.div>
                </div>

                {/* Right Side: Illustration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 lg:order-2 relative flex justify-center lg:justify-end"
                >
                    <div className="relative z-10 w-full max-w-xl lg:max-w-none aspect-[16/10] overflow-hidden">
                        <img
                            src="https://res.cloudinary.com/dsqqrpzfl/image/upload/v1772216155/International_Youth_Day-bro_t4sp3g.svg"
                            alt="Illustration"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </motion.div>

            </div>
        </main>
    );
};

export default Hero;
'use client';

import Navbar from "@/components/Navbar";
import SubNavbar from "@/components/SubNavbar";
import Footer from "@/components/Footer";
import BottomBanner from "@/components/BottomBanner";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="h-screen bg-white text-gray-800 flex flex-col font-sans text-slate-900 overflow-hidden">
      <Navbar />
      <SubNavbar />

      <Hero />

      <Footer />
      <BottomBanner />
    </div>
  );
}

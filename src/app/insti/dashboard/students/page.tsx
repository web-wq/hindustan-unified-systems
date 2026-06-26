'use client';

import { useState, useEffect } from 'react';
import {
    Search,
    GraduationCap,
    School,
    MapPin,
    Calendar,
    Phone,
} from 'lucide-react';

type Student = {
    id: string;
    studentUniqueId?: string;
    studentName: string;
    fatherName: string;
    motherName?: string;
    className: string;
    gender?: string;
    scoutGuide?: string;
    dob: string;
    aadharNo: string;
    phoneNo: string;
    parentEmail?: string;
    address: string;
    bloodGroup?: string;
    schoolName: string;
    schoolAddress?: string;
    district: string;
    createdAt: string;
};

export default function InstiStudentsPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [instiProfile, setInstiProfile] = useState<any>(null);

    useEffect(() => {
        const fetchProfileAndStudents = async () => {
            try {
                
                const profileRes = await fetch('/api/insti/me');
                if (!profileRes.ok) throw new Error('Failed to fetch profile');
                const profile = await profileRes.json();
                setInstiProfile(profile);

                if (profile.uniqueId) {
                    const studentsRes = await fetch(`/api/trainer/schools/${profile.uniqueId}/students`);
                    if (studentsRes.ok) {
                        const studentsData = await studentsRes.json();
                        setStudents(Array.isArray(studentsData) ? studentsData : []);
                    }
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfileAndStudents();
    }, []);

    const filteredStudents = students.filter(student =>
        student.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.fatherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.className.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-8 h-8 border-4 border-[#000080] border-t-transparent animate-spin rounded-full"></div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        My <span className="text-orange-600">Students</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        Manage and view all students registered under {instiProfile?.instiName || 'your institution'}.
                    </p>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search student..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-gray-100 pl-11 pr-4 py-3 text-xs font-semibold rounded-xl focus:outline-none focus:border-orange-500 shadow-sm transition-all"
                        />
                    </div>
                    <a
                        href="/forms/student-admission"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg bg-[#000080] text-white hover:bg-orange-600 shadow-blue-100 whitespace-nowrap"
                    >
                        <GraduationCap className="w-4 h-4" />
                        Request Registration
                    </a>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[2200px] border border-gray-200">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-200">
                                <th className="px-5 py-4 text-[10px] font-black text-orange-600 uppercase tracking-widest whitespace-nowrap border border-gray-200 bg-orange-50/30">Student ID</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">School/College Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Student Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Class / Grade</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Gender</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Scout / Guide</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">D.O.B</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Aadhar No</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Father Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Mother Name</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Phone No</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Parent Email</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Address</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">Blood Group</th>
                                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap border border-gray-200">District</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-orange-50/20 transition-all group">
                                    <td className="px-5 py-5 text-xs font-black text-orange-600 font-mono tracking-wide border border-gray-200 bg-orange-50/10">{student.studentUniqueId || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-500 border border-gray-200 bg-gray-50/5 whitespace-nowrap">{student.schoolName || instiProfile?.instiName || '-'}</td>
                                    <td className="px-6 py-5 border border-gray-200 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center border border-orange-100 shadow-sm flex-shrink-0">
                                                <GraduationCap className="w-4 h-4 text-orange-600" />
                                            </div>
                                            <span className="font-bold text-gray-900 text-xs">{student.studentName}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.className}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.gender || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.scoutGuide || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.dob}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 font-mono tracking-wide border border-gray-200 whitespace-nowrap">{student.aadharNo}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.fatherName}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.motherName || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.phoneNo}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.parentEmail || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 min-w-[300px] border border-gray-200 leading-relaxed" title={student.address}>{student.address}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.bloodGroup || '-'}</td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.district}</td>
                                </tr>
                            ))}
                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan={15} className="px-6 py-12 text-center border-b border-gray-100">
                                        <div className="flex flex-col items-center justify-center">
                                            <School className="w-12 h-12 text-gray-200 mb-3" />
                                            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">No students found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

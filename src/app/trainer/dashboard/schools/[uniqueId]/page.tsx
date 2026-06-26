'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
    CheckCircle2, XCircle, Clock, CalendarDays, Users,
    ArrowLeft, Save, BarChart3, UserCheck, UserX
} from 'lucide-react';

type Student = {
    id: string;
    studentName: string;
    fatherName: string;
    className: string;
    phoneNo: string;
    studentUniqueId?: string;
    createdAt: string;
};

type AttendanceRecord = {
    studentId: string;
    status: string;
    date: string;
};

export default function TrainerSchoolStudents() {
    const { uniqueId } = useParams();
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [trainerId, setTrainerId] = useState('');

    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState<Record<string, string>>({});
    const [existingRecords, setExistingRecords] = useState<AttendanceRecord[]>([]);
    const [saving, setSaving] = useState(false);
    const [saveMsg, setSaveMsg] = useState('');

    const [allRecords, setAllRecords] = useState<AttendanceRecord[]>([]);

    useEffect(() => {
        fetch('/api/trainer/me')
            .then(res => res.json())
            .then(data => { if (data.uniqueId) setTrainerId(data.uniqueId); })
            .catch(() => { });
    }, []);

    useEffect(() => {
        fetch(`/api/trainer/schools/${uniqueId}/students`)
            .then(res => res.json())
            .then(data => {
                setStudents(Array.isArray(data) ? data : []);
                setLoading(false);
            });
    }, [uniqueId]);

    useEffect(() => {
        if (!uniqueId || !selectedDate) return;
        fetch(`/api/trainer/schools/${uniqueId}/attendance?date=${selectedDate}`)
            .then(res => res.json())
            .then(data => {
                const records = Array.isArray(data) ? data : [];
                setExistingRecords(records);

                const map: Record<string, string> = {};
                records.forEach((r: AttendanceRecord) => { map[r.studentId] = r.status; });
                setAttendance(map);
            });
    }, [uniqueId, selectedDate]);

    useEffect(() => {
        if (!uniqueId) return;
        fetch(`/api/trainer/schools/${uniqueId}/attendance`)
            .then(res => res.json())
            .then(data => setAllRecords(Array.isArray(data) ? data : []));
    }, [uniqueId, saveMsg]);

    const markAll = (status: string) => {
        const map: Record<string, string> = {};
        students.forEach(s => { map[s.id] = status; });
        setAttendance(map);
    };

    const toggleStatus = (studentId: string) => {
        const current = attendance[studentId] || 'PRESENT';
        const next = current === 'PRESENT' ? 'ABSENT' : current === 'ABSENT' ? 'LEAVE' : 'PRESENT';
        setAttendance({ ...attendance, [studentId]: next });
    };

    const saveAttendance = async () => {
        setSaving(true);
        setSaveMsg('');
        try {
            const records = students.map(s => ({
                studentId: s.id,
                status: attendance[s.id] || 'PRESENT',
            }));
            const res = await fetch(`/api/trainer/schools/${uniqueId}/attendance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ trainerId, date: selectedDate, records }),
            });
            if (res.ok) {
                const data = await res.json();
                setSaveMsg(`Attendance saved for ${data.saved} students!`);
                setTimeout(() => setSaveMsg(''), 3000);
            } else {
                setSaveMsg('Failed to save attendance.');
            }
        } catch (e) { setSaveMsg('Error saving attendance.'); }
        setSaving(false);
    };

    const totalRecords = allRecords.length;
    const presentCount = allRecords.filter(r => r.status === 'PRESENT').length;
    const absentCount = allRecords.filter(r => r.status === 'ABSENT').length;
    const leaveCount = allRecords.filter(r => r.status === 'LEAVE').length;
    const overallPct = totalRecords > 0 ? Math.round((presentCount / totalRecords) * 100) : 0;

    const todayRecords = existingRecords;
    const todayPresent = todayRecords.filter(r => r.status === 'PRESENT').length;
    const todayTotal = todayRecords.length;
    const todayPct = todayTotal > 0 ? Math.round((todayPresent / todayTotal) * 100) : 0;

    if (loading) return <div className="p-8 text-gray-400 font-bold uppercase tracking-widest text-[10px]">Loading student list...</div>;

    return (
        <div className="space-y-8">

            <div className="flex items-center gap-4">
                <Link href="/trainer/dashboard" className="p-2 text-gray-400 hover:text-[#7C3AED] transition-all">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Student Attendance</h1>
                    <p className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-[0.2em]">{uniqueId}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-[#2D1B69]" />
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total Students</span>
                    </div>
                    <p className="text-3xl font-black text-gray-900">{students.length}</p>
                </div>
                <div className="bg-white border border-green-100 rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <UserCheck className="w-4 h-4 text-green-600" />
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Overall Attendance</span>
                    </div>
                    <p className="text-3xl font-black text-green-600">{overallPct}%</p>
                    <p className="text-[9px] font-bold text-gray-400 mt-1">{presentCount}/{totalRecords} present</p>
                </div>
                <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <CalendarDays className="w-4 h-4 text-[#7C3AED]" />
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Today ({selectedDate})</span>
                    </div>
                    <p className="text-3xl font-black text-[#7C3AED]">{todayPct}%</p>
                    <p className="text-[9px] font-bold text-gray-400 mt-1">{todayPresent}/{todayTotal > 0 ? todayTotal : students.length}</p>
                </div>
                <div className="bg-white border border-red-100 rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <UserX className="w-4 h-4 text-red-500" />
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total Absent</span>
                    </div>
                    <p className="text-3xl font-black text-red-500">{absentCount}</p>
                    <p className="text-[9px] font-bold text-gray-400 mt-1">{leaveCount} on leave</p>
                </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="space-y-1.5 flex-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Select Date</label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full md:w-auto bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#7C3AED]"
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button onClick={() => markAll('PRESENT')} className="px-4 py-2.5 bg-green-50 text-green-700 border border-green-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-green-100 transition-all flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mark All Present
                    </button>
                    <button onClick={() => markAll('ABSENT')} className="px-4 py-2.5 bg-red-50 text-red-600 border border-red-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" /> Mark All Absent
                    </button>
                    <button
                        onClick={saveAttendance}
                        disabled={saving || students.length === 0}
                        className="px-6 py-2.5 bg-[#2D1B69] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#7C3AED] transition-all shadow-lg disabled:opacity-50 flex items-center gap-1.5"
                    >
                        <Save className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Attendance'}
                    </button>
                </div>
                {saveMsg && (
                    <span className={`text-[10px] font-black uppercase tracking-widest ${saveMsg.includes('saved') ? 'text-green-600' : 'text-red-500'}`}>{saveMsg}</span>
                )}
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest w-8">#</th>
                                <th className="p-5 text-[10px] font-black text-[#7C3AED] uppercase tracking-widest">Student ID</th>
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Name</th>
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Father&apos;s Name</th>
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Class</th>
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Contact</th>
                                <th className="p-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Attendance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {students.map((student, idx) => {
                                const status = attendance[student.id] || 'PRESENT';
                                return (
                                    <tr key={student.id} className="hover:bg-gray-50/30 transition-colors">
                                        <td className="p-5 text-[10px] font-bold text-gray-300">{idx + 1}</td>
                                        <td className="p-5 text-xs font-black text-[#7C3AED] font-mono tracking-wide">{student.studentUniqueId || '-'}</td>
                                        <td className="p-5 text-sm font-bold text-gray-900">{student.studentName}</td>
                                        <td className="p-5 text-sm text-gray-600 font-medium">{student.fatherName}</td>
                                        <td className="p-5 text-sm text-gray-600 font-medium">{student.className}</td>
                                        <td className="p-5 text-sm text-gray-600 font-medium">{student.phoneNo}</td>
                                        <td className="p-5 text-center">
                                            <button
                                                onClick={() => toggleStatus(student.id)}
                                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all min-w-[100px] justify-center ${status === 'PRESENT'
                                                    ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                                    : status === 'ABSENT'
                                                        ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                                                        : 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100'
                                                    }`}
                                            >
                                                {status === 'PRESENT' && <CheckCircle2 className="w-3.5 h-3.5" />}
                                                {status === 'ABSENT' && <XCircle className="w-3.5 h-3.5" />}
                                                {status === 'LEAVE' && <Clock className="w-3.5 h-3.5" />}
                                                {status}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {students.length === 0 && (
                        <div className="p-20 text-center">
                            <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">No students found for this institution</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

'use client';

import { useState, useEffect } from 'react';
import {
    Building2,
    CheckCircle2,
    XCircle,
    RefreshCcw,
    UserPlus,
    MapPin,
    Search,
    ChevronRight,
    Eye,
    X,
    Plus,
    Pencil,
    Trash2,
    Check,
    GraduationCap,
    Users,
    BarChart3,
    CalendarDays,
    UserCheck,
    UserX
} from 'lucide-react';

type Institution = {
    id: string;
    uniqueId: string;
    instiName: string;
    instiType: string;
    headName: string;
    phoneNo: string;
    email: string;
    district: string;
    status: string;
    trainerId?: string;
    udise?: string;
    management?: string;
    mandal?: string;
    address?: string;
    chairmanName?: string;
    chairmanMobile?: string;
    headPhone?: string;
    altPhone?: string;
    principalEmail?: string;
    coordinatorName?: string;
    coordinatorMobile?: string;
    mouStatus?: string;
    mouStart?: string;
    mouEnd?: string;
    enrollmentEstimate?: string;
    notes?: string;
    staffCount?: string;
    studentCount?: string;
    totalClasses?: string;
    feesCollected?: string;
    remarks?: string;
    isProfileComplete: boolean;
};

type Trainer = {
    uniqueId: string;
    fullName: string;
    district: string;
};

type Student = {
    id: string;
    studentName: string;
    fatherName: string;
    motherName?: string;
    dob: string;
    className: string;
    gender?: string;
    bloodGroup?: string;
    scoutGuide?: string;
    aadharNo: string;
    address: string;
    phoneNo: string;
    parentEmail?: string;
    district: string;
    schoolName: string;
    status: string;
    createdAt: string;
};

export default function AdminInstitutions() {
    const [institutions, setInstitutions] = useState<Institution[]>([]);
    const [trainers, setTrainers] = useState<Trainer[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedInsti, setSelectedInsti] = useState<Institution | null>(null);

    const [students, setStudents] = useState<Student[]>([]);
    const [studentsLoading, setStudentsLoading] = useState(false);
    const [showAddStudentModal, setShowAddStudentModal] = useState(false);
    const [studentForm, setStudentForm] = useState({
        studentName: '', fatherName: '', motherName: '', dob: '', className: '',
        gender: '', bloodGroup: '', scoutGuide: '', aadharNo: '', address: '',
        phoneNo: '', parentEmail: '', district: '', schoolName: ''
    });
    const [addingStudent, setAddingStudent] = useState(false);
    const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
    const [editStudentData, setEditStudentData] = useState<any>();

    const [attendanceSummary, setAttendanceSummary] = useState<any>(null);
    const [attendanceLoading, setAttendanceLoading] = useState(false);

    const fetchAttendance = async (uniqueId: string) => {
        setAttendanceLoading(true);
        try {
            const res = await fetch(`/api/admin/schools/${uniqueId}/attendance`);
            if (res.ok) setAttendanceSummary(await res.json());
        } catch (e) { console.error(e); }
        setAttendanceLoading(false);
    };

    const fetchData = async () => {
        try {
            const [instiRes, trainerRes] = await Promise.all([
                fetch('/api/admin/insti'),
                fetch('/api/admin/trainers/approved')
            ]);
            const instiData = await instiRes.json();
            const trainerData = await trainerRes.json();
            setInstitutions(instiData);
            setTrainers(trainerData);
        } catch (err) {
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const fetchStudents = async (uniqueId: string) => {
        setStudentsLoading(true);
        try {
            const res = await fetch(`/api/admin/schools/${uniqueId}/students`);
            if (res.ok) setStudents(await res.json());
        } catch (e) { console.error(e); }
        setStudentsLoading(false);
    };

    const updateStatus = async (id: string, status: string) => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/insti/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
            if (res.ok) fetchData();
        } finally { setActionLoading(null); }
    };

    const assignTrainer = async (id: string, trainerId: string) => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/admin/insti/${id}/assign-trainer`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trainerId }) });
            if (res.ok) fetchData();
        } finally { setActionLoading(null); }
    };

    const handleViewDetails = (insti: Institution) => {
        setSelectedInsti(insti);
        setStudents([]);
        setEditingStudentId(null);
        setAttendanceSummary(null);
        fetchStudents(insti.uniqueId);
        fetchAttendance(insti.uniqueId);
        
        setStudentForm(prev => ({ ...prev, district: insti.district, schoolName: insti.instiName }));
    };

    const handleAddStudent = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedInsti) return;
        setAddingStudent(true);
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti.uniqueId}/students`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentForm)
            });
            if (res.ok) {
                setShowAddStudentModal(false);
                setStudentForm({ studentName: '', fatherName: '', motherName: '', dob: '', className: '', gender: '', bloodGroup: '', scoutGuide: '', aadharNo: '', address: '', phoneNo: '', parentEmail: '', district: selectedInsti.district, schoolName: selectedInsti.instiName });
                fetchStudents(selectedInsti.uniqueId);
            }
        } catch (e) { console.error(e); }
        setAddingStudent(false);
    };

    const startEditStudent = (s: Student) => {
        setEditingStudentId(s.id);
        setEditStudentData({
            studentName: s.studentName, fatherName: s.fatherName, motherName: s.motherName || '',
            dob: s.dob, className: s.className, gender: s.gender || '', bloodGroup: s.bloodGroup || '',
            scoutGuide: s.scoutGuide || '', aadharNo: s.aadharNo, address: s.address,
            phoneNo: s.phoneNo, parentEmail: s.parentEmail || '', status: s.status
        });
    };

    const saveEditStudent = async (id: string) => {
        if (!selectedInsti) return;
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti.uniqueId}/students/${id}`, {
                method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editStudentData)
            });
            if (res.ok) { setEditingStudentId(null); fetchStudents(selectedInsti.uniqueId); }
        } catch (e) { console.error(e); }
    };

    const deleteStudent = async (id: string) => {
        if (!selectedInsti || !confirm('Delete this student?')) return;
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti.uniqueId}/students/${id}`, { method: 'DELETE' });
            if (res.ok) fetchStudents(selectedInsti.uniqueId);
        } catch (e) { console.error(e); }
    };

    const filteredInstitutions = institutions.filter(insti =>
        insti.instiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        insti.uniqueId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const inputCls = "w-full bg-[#FAFAFA] border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:border-[#003366] transition-all";

    if (loading) return (
        <div className="flex items-center gap-3 text-[#003366] p-12 bg-white rounded-lg border border-gray-100 shadow-sm transition-all animate-pulse">
            <div className="w-5 h-5 border-2 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
            <span className="text-xs font-bold tracking-wide">LOADING INSTITUTIONAL DATA...</span>
        </div>
    );

    return (
        <div className="space-y-8 relative">
            
            {selectedInsti && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-[#003366]/20 backdrop-blur-sm" onClick={() => setSelectedInsti(null)} />
                    <div className="relative w-full max-w-4xl bg-white h-full shadow-2xl overflow-y-auto">
                        
                        <div className="sticky top-0 z-10 bg-[#003366] p-6 flex items-start justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-tight ">{selectedInsti.instiName}</h2>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold  tracking-wider rounded-lg">{selectedInsti.uniqueId}</span>
                                    <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold  tracking-wider rounded-lg">{selectedInsti.instiType}</span>
                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${selectedInsti.status === 'APPROVED' ? 'bg-emerald-500 text-white' : selectedInsti.status === 'PENDING' ? 'bg-amber-400 text-amber-950' : 'bg-rose-500 text-white'}`}>{selectedInsti.status}</span>
                                </div>
                            </div>
                            <button onClick={() => setSelectedInsti(null)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <X className="w-6 h-6 text-white" />
                            </button>
                        </div>

                        <div className="p-8 space-y-8">
                            
                            <section>
                                <h3 className="text-xs font-bold text-[#003366]/40  tracking-tight mb-4 flex items-center gap-2">
                                    <Building2 className="w-4 h-4" /> Basic Information
                                </h3>
                                <div className="grid grid-cols-2 gap-4 bg-[#E8F1FF] p-6 rounded-lg border border-blue-100">
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">UDISE Code</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.udise || 'N/A'}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Management</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.management || 'N/A'}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">District</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.district}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Mandal</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.mandal || 'N/A'}</p></div>
                                    <div className="col-span-2 space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Address</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.address || 'N/A'}</p></div>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xs font-bold text-[#003366]/40  tracking-tight mb-4 flex items-center gap-2">
                                    <UserPlus className="w-4 h-4" /> Key Personnel
                                </h3>
                                <div className="grid grid-cols-1 gap-4 bg-[#E8F1FF] p-6 rounded-lg border border-blue-100">
                                    <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#003366]/10">
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Chairman</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.chairmanName || 'N/A'}</p><p className="text-xs font-bold text-[#003366]/70">{selectedInsti.chairmanMobile}</p></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#003366]/10">
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Principal / Head</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.headName}</p><p className="text-xs font-bold text-[#003366]/70">{selectedInsti.headPhone}</p></div>
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Email</p><p className="text-sm font-bold text-[#003366] break-all">{selectedInsti.email}</p><p className="text-xs font-bold text-[#003366]/70 break-all">{selectedInsti.principalEmail}</p></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Coordinator</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.coordinatorName || 'N/A'}</p><p className="text-xs font-bold text-[#003366]/70">{selectedInsti.coordinatorMobile}</p></div>
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Office Phone</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.phoneNo}</p><p className="text-xs font-bold text-[#003366]/70">{selectedInsti.altPhone}</p></div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xs font-bold text-[#003366]/40  tracking-tight mb-4 flex items-center gap-2">
                                    <RefreshCcw className="w-4 h-4" /> Statistics & MOU
                                </h3>
                                <div className="grid grid-cols-2 gap-4 bg-[#E8F1FF] p-6 rounded-lg border border-blue-100">
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Staff Count</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.staffCount || '0'}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Student Count</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.studentCount || '0'}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Total Classes</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.totalClasses || '0'}</p></div>
                                    <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Fees Collected</p><p className="text-sm font-bold text-[#003366]">{selectedInsti.feesCollected || '0'}</p></div>
                                    <div className="col-span-2 pt-4 border-t border-[#003366]/10 grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <p className="text-[10px]  font-bold text-[#003366]/50">MOU Status</p>
                                            <span className={`inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-bold  tracking-wider ${selectedInsti.mouStatus === 'SIGNED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{selectedInsti.mouStatus || 'PENDING'}</span>
                                        </div>
                                        <div className="space-y-1"><p className="text-[10px]  font-bold text-[#003366]/50">Duration</p><p className="text-xs font-bold text-[#003366]/70">{selectedInsti.mouStart || 'N/A'} - {selectedInsti.mouEnd || 'N/A'}</p></div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xs font-bold text-[#003366]/40  tracking-tight flex items-center gap-2">
                                        <GraduationCap className="w-4 h-4" /> Students ({students.length})
                                    </h3>
                                    <button
                                        onClick={() => { setShowAddStudentModal(true); setStudentForm(prev => ({ ...prev, district: selectedInsti.district, schoolName: selectedInsti.instiName })); }}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold  tracking-tight transition-all bg-[#003366] text-white hover:bg-[#004080] shadow-md"
                                    >
                                        <Plus className="w-3.5 h-3.5" /> Add Student
                                    </button>
                                </div>

                                {studentsLoading ? (
                                    <div className="flex items-center justify-center py-12">
                                        <div className="w-6 h-6 border-3 border-[#003366] border-t-transparent animate-spin rounded-lg"></div>
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-[#FAFAFA] border-b border-gray-100">
                                                        <th className="px-3 py-3 text-[9px] font-bold text-[#003366]/40  tracking-tight">Student Name</th>
                                                        <th className="px-3 py-3 text-[9px] font-bold text-[#003366]/40  tracking-tight">Father Name</th>
                                                        <th className="px-3 py-3 text-[9px] font-bold text-[#003366]/40  tracking-tight">Class</th>
                                                        <th className="px-3 py-3 text-[9px] font-bold text-[#003366]/40  tracking-tight">Status</th>
                                                        <th className="px-3 py-3 text-[9px] font-bold text-[#003366]/40  tracking-tight text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {students.map((s) => (
                                                        <tr key={s.id} className="hover:bg-[#E8F1FF]/20 transition-all">
                                                            <td className="px-3 py-4 text-xs font-bold text-gray-900">{s.studentName}</td>
                                                            <td className="px-3 py-4 text-xs font-bold text-gray-600">{s.fatherName}</td>
                                                            <td className="px-3 py-4 text-xs font-bold text-gray-600">{s.className}</td>
                                                            <td className="px-3 py-4">
                                                                <span className={`px-2 py-1 rounded-lg text-[9px] font-bold ${s.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : s.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>{s.status}</span>
                                                            </td>
                                                            <td className="px-3 py-4 text-right">
                                                                <div className="flex justify-end gap-1">
                                                                    <button onClick={() => startEditStudent(s)} className="p-1.5 bg-[#E8F1FF] text-[#003366] rounded-lg hover:bg-[#E8F1FF] transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                                                                    <button onClick={() => deleteStudent(s.id)} className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    {students.length === 0 && (
                                                        <tr><td colSpan={5} className="px-5 py-12 text-center text-gray-300 font-bold  tracking-tight text-[10px]">No students found</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </section>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight ">
                        School <span className="text-[#003366]">Registry</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-bold">
                        Centralized management of approved institutions and student records.
                    </p>
                </div>
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#003366]/40" />
                    <input
                        type="text"
                        placeholder="Search by name or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-gray-100 pl-11 pr-4 py-3 text-xs font-bold rounded-lg focus:outline-none focus:border-[#003366] shadow-sm transition-all  tracking-tight"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-[#FAFAFA] border-b border-gray-100">
                                <th className="px-6 py-5 text-[10px] font-bold text-[#003366]/40 tracking-tight ">School Details</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#003366]/40 tracking-tight text-center ">Type</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-[#003366]/40 tracking-tight text-center ">Status</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-[#003366]/40 tracking-tight ">Assign Trainer</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-[#003366]/40 tracking-tight text-right ">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredInstitutions.map((insti) => (
                                <tr key={insti.id} className="hover:bg-[#E8F1FF]/20 transition-all group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#E8F1FF] rounded-lg flex items-center justify-center border border-blue-100 transition-colors">
                                                <Building2 className="w-5 h-5 text-[#003366]" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-[14px] tracking-tight ">{insti.instiName}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <p className="text-[10px] font-bold text-[#003366] tracking-wide bg-[#E8F1FF] px-1.5 py-0.5 rounded-lg">#{insti.uniqueId}</p>
                                                    <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 tracking-wide "><MapPin className="w-3 h-3" />{insti.district}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <span className="text-[10px] font-bold text-[#003366]/40 border border-[#003366]/10 px-2 py-1 rounded-lg tracking-tight bg-[#FAFAFA] ">{insti.instiType}</span>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-bold tracking-wider border ${insti.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : insti.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>{insti.status}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        {insti.status === 'APPROVED' ? (
                                            <div className="relative group/select max-w-[220px]">
                                                <select disabled={actionLoading === insti.id} className="w-full bg-[#FAFAFA] border border-gray-100 rounded-lg px-4 py-2 text-[11px] font-bold text-gray-700 outline-none focus:border-[#003366] transition-all appearance-none cursor-pointer pr-10" value={insti.trainerId || ''} onChange={(e) => assignTrainer(insti.id, e.target.value)}>
                                                    <option value="">+ ASSIGN TRAINER</option>
                                                    {trainers.map(t => (<option key={t.uniqueId} value={t.uniqueId}>{t.fullName.toUpperCase()}</option>))}
                                                </select>
                                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-[#003366]/40 rotate-90 group-hover/select:text-[#003366]" />
                                            </div>
                                        ) : (
                                            <p className="text-[10px] font-bold text-gray-300 italic ">Pending Approval</p>
                                        )}
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => handleViewDetails(insti)} className="px-3 py-2 bg-white text-[#003366] hover:bg-[#E8F1FF] border border-[#003366]/10 text-[10px] font-bold rounded-lg transition-all flex items-center gap-2  tracking-tight">
                                                <Eye className="w-3.5 h-3.5" /> Details
                                            </button>
                                            {insti.status === 'PENDING' && (
                                                <>
                                                    <button onClick={() => updateStatus(insti.id, 'APPROVED')} className="px-4 py-2 bg-[#003366] text-white text-[10px] font-bold rounded-lg hover:bg-[#004080] transition-all  tracking-tight shadow-md shadow-blue-900/10" disabled={actionLoading === insti.id}>Approve</button>
                                                    <button onClick={() => updateStatus(insti.id, 'DECLINED')} className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 text-[10px] font-bold rounded-lg hover:bg-rose-100 transition-all  tracking-tight" disabled={actionLoading === insti.id}>Decline</button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredInstitutions.length === 0 && (
                        <div className="p-20 text-center bg-white border-t border-gray-50">
                            <Building2 className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                            <p className="text-gray-300 font-bold text-[11px] tracking-wide ">No schools matching your search</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

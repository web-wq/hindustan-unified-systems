'use client';

import { useState, useEffect } from 'react';
import {
    Search,
    GraduationCap,
    School,
    Building2,
    MapPin,
    Calendar,
    Phone,
    Plus,
    Pencil,
    Trash2,
    Check,
    X,
    UserPlus,
    Users,
    FileSpreadsheet,
    UploadCloud,
    Download,
    Loader2
} from 'lucide-react';
import * as XLSX from 'xlsx';

type Institution = {
    id: string;
    uniqueId: string;
    instiName: string;
    district: string;
};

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
    district: string;
    status: string;
    createdAt: string;
};

const emptyForm = {
    studentName: '', fatherName: '', motherName: '', dob: '', className: '',
    gender: '', bloodGroup: '', scoutGuide: '', aadharNo: '', address: '',
    phoneNo: '', parentEmail: '', district: '', schoolName: ''
};

export default function AdminStudentsPage() {
    const [institutions, setInstitutions] = useState<Institution[]>([]);
    const [selectedInsti, setSelectedInsti] = useState<string>('');
    const [students, setStudents] = useState<Student[]>([]);
    const [loadingInsti, setLoadingInsti] = useState(true);
    const [loadingStudents, setLoadingStudents] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [showAddModal, setShowAddModal] = useState(false);
    const [studentForm, setStudentForm] = useState({ ...emptyForm });
    const [addingStudent, setAddingStudent] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editData, setEditData] = useState<any>();

    const [showBulkModal, setShowBulkModal] = useState(false);
    const [bulkLoading, setBulkLoading] = useState(false);
    const [bulkPreview, setBulkPreview] = useState<any[]>([]);
    const [bulkFile, setBulkFile] = useState<File | null>(null);

    useEffect(() => {
        const fetchInstitutions = async () => {
            try {
                const res = await fetch('/api/admin/insti');
                if (res.ok) setInstitutions(await res.json());
            } catch (error) { console.error('Failed to fetch institutions', error); }
            setLoadingInsti(false);
        };
        fetchInstitutions();
    }, []);

    const fetchStudents = async (uniqueId: string) => {
        setLoadingStudents(true);
        try {
            const res = await fetch(`/api/admin/schools/${uniqueId}/students`);
            if (res.ok) {
                const data = await res.json();
                setStudents(Array.isArray(data) ? data : []);
            }
        } catch (error) { console.error('Failed to fetch students', error); }
        setLoadingStudents(false);
    };

    useEffect(() => {
        if (!selectedInsti) { setStudents([]); return; }
        fetchStudents(selectedInsti);
    }, [selectedInsti]);

    const handleAddStudent = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedInsti) return;
        setAddingStudent(true);
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti}/students`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentForm)
            });
            if (res.ok) {
                setShowAddModal(false);
                const insti = institutions.find(i => i.uniqueId === selectedInsti);
                setStudentForm({ ...emptyForm, district: insti?.district || '', schoolName: insti?.instiName || '' });
                fetchStudents(selectedInsti);
            }
        } catch (e) { console.error(e); }
        setAddingStudent(false);
    };

    const startEdit = (s: Student) => {
        setEditingId(s.id);
        setEditData({
            studentName: s.studentName, fatherName: s.fatherName, motherName: s.motherName || '',
            dob: s.dob, className: s.className, gender: s.gender || '', bloodGroup: s.bloodGroup || '',
            scoutGuide: s.scoutGuide || '', aadharNo: s.aadharNo, address: s.address,
            phoneNo: s.phoneNo, parentEmail: s.parentEmail || '', status: s.status
        });
    };

    const saveEdit = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti}/students/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editData)
            });
            if (res.ok) { setEditingId(null); fetchStudents(selectedInsti); }
        } catch (e) { console.error(e); }
    };

    const deleteStudent = async (id: string) => {
        if (!confirm('Are you sure you want to delete this student?')) return;
        try {
            const res = await fetch(`/api/admin/schools/${selectedInsti}/students/${id}`, { method: 'DELETE' });
            if (res.ok) fetchStudents(selectedInsti);
        } catch (e) { console.error(e); }
    };

    const handleBulkUpload = async () => {
        if (!selectedInsti || bulkPreview.length === 0) return;
        setBulkLoading(true);
        try {
            const insti = institutions.find(i => i.uniqueId === selectedInsti);
            const res = await fetch(`/api/admin/students/bulk`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    students: bulkPreview,
                    instiId: selectedInsti,
                    schoolName: insti?.instiName,
                    district: insti?.district
                })
            });
            if (res.ok) {
                setShowBulkModal(false);
                setBulkPreview([]);
                setBulkFile(null);
                fetchStudents(selectedInsti);
                alert('Students uploaded successfully!');
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to upload students');
            }
        } catch (e) {
            console.error(e);
            alert('An error occurred during upload');
        }
        setBulkLoading(false);
    };

    const processExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setBulkFile(file);

        const reader = new FileReader();
        reader.onload = (evt) => {
            const bstr = evt.target?.result;
            const wb = XLSX.read(bstr, { type: 'binary' });
            const wsname = wb.SheetNames[0];
            const ws = wb.Sheets[wsname];
            const data = XLSX.utils.sheet_to_json(ws);

            const mappedData = data.map((row: any) => ({
                studentName: row['Student Name'] || row['Name'] || '',
                fatherName: row['Father Name'] || row['Father'] || '',
                motherName: row['Mother Name'] || row['Mother'] || '',
                dob: row['Date of Birth'] || row['DOB'] || '',
                className: row['Class'] || row['Grade'] || '',
                gender: row['Gender'] || '',
                bloodGroup: row['Blood Group'] || '',
                scoutGuide: row['Scout/Guide'] || row['Scout'] || '',
                aadharNo: row['Aadhar No'] || row['Aadhar'] || '',
                phoneNo: row['Phone No'] || row['Phone'] || row['Mobile'] || '',
                parentEmail: row['Email'] || row['Parent Email'] || '',
                address: row['Address'] || '',
                district: row['District'] || '',
                schoolName: row['School Name'] || ''
            }));

            setBulkPreview(mappedData);
        };
        reader.readAsBinaryString(file);
    };

    const downloadTemplate = () => {
        const headers = [
            'Student Name', 'Father Name', 'Mother Name', 'Date of Birth',
            'Class', 'Gender', 'Blood Group', 'Scout/Guide',
            'Aadhar No', 'Phone No', 'Parent Email', 'District', 'Address'
        ];
        const ws = XLSX.utils.aoa_to_sheet([headers]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Template");
        XLSX.writeFile(wb, "Student_Bulk_Upload_Template.xlsx");
    };

    const filteredStudents = students.filter(student =>
        student.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.fatherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.className.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all min-w-[80px]";
    const formInputCls = "w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all";

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
                        Student <span className="text-[#003366]">Management</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-medium">
                        View, add, edit and manage students by institution.
                    </p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-2">
                    <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Select Institution</label>
                    <div className="relative">
                        <select
                            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                            value={selectedInsti}
                            onChange={(e) => { setSelectedInsti(e.target.value); setEditingId(null); }}
                            disabled={loadingInsti}
                        >
                            <option value="">-- Choose School/College --</option>
                            {institutions.map((insti) => (
                                <option key={insti.id} value={insti.uniqueId}>
                                    {insti.instiName} ({insti.uniqueId})
                                </option>
                            ))}
                        </select>
                        <Building2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div className="flex-1 space-y-2">
                    <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Search Students</label>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Name, Father's Name, Class..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 pl-11 pr-4 py-3 text-sm font-bold text-gray-900 rounded-lg focus:outline-none focus:border-blue-500 transition-all"
                            disabled={!selectedInsti}
                        />
                    </div>
                </div>

                {selectedInsti && (
                    <div className="flex items-end gap-3">
                        <button
                            onClick={downloadTemplate}
                            className="flex items-center gap-2 px-4 py-3 rounded-lg text-[10px] font-bold  tracking-tight transition-all bg-white text-[#003366] border border-orange-200 hover:bg-[#E8F1FF]"
                        >
                            <Download className="w-3.5 h-3.5" /> Template
                        </button>
                        <button
                            onClick={() => setShowBulkModal(true)}
                            className="flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold  tracking-tight transition-all shadow-lg bg-[#003366] text-white hover:bg-[#003366]"
                        >
                            <FileSpreadsheet className="w-4 h-4" /> Bulk Upload
                        </button>
                        <button
                            onClick={() => {
                                const insti = institutions.find(i => i.uniqueId === selectedInsti);
                                setStudentForm({ ...emptyForm, district: insti?.district || '', schoolName: insti?.instiName || '' });
                                setShowAddModal(true);
                            }}
                            className="flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold  tracking-tight transition-all shadow-lg bg-[#003366] text-white hover:bg-[#003366]"
                        >
                            <Plus className="w-4 h-4" /> Add Student
                        </button>
                    </div>
                )}
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {!selectedInsti ? (
                    <div className="flex flex-col items-center justify-center h-full py-20 opacity-50">
                        <School className="w-16 h-16 text-gray-200 mb-4" />
                        <p className="text-gray-400 font-bold  tracking-tight text-xs">Select an institution to view students</p>
                    </div>
                ) : loadingStudents ? (
                    <div className="flex items-center justify-center h-full py-20">
                        <div className="w-6 h-6 border-2 border-[#003366] border-t-transparent animate-spin rounded-lg mr-3"></div>
                        <span className="text-xs font-bold text-gray-400  tracking-tight">Loading students...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="text-left border-collapse" style={{ tableLayout: 'auto', width: 'max-content', minWidth: '100%' }}>
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-5 py-4 text-[10px] font-bold text-[#003366]  tracking-tight whitespace-nowrap border border-gray-200 bg-[#E8F1FF]/30">Student ID</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">School/College Name</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Student Name</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Class / Grade</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Gender</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Scout / Guide</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">D.O.B</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Aadhar No</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Father Name</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Mother Name</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Phone No</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Parent Email</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Address</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Blood Group</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">District</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Status</th>
                                    <th className="px-5 py-4 text-[10px] font-bold text-gray-400  tracking-tight whitespace-nowrap border border-gray-200">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredStudents.map((student) => (
                                    <tr key={student.id} className="hover:bg-[#E8F1FF]/20 transition-all group">
                                        {editingId === student.id ? (
                                            <>
                                                <td className="px-4 py-2 border border-gray-200 text-xs font-bold text-[#003366] font-mono tracking-wide bg-[#E8F1FF]/20 whitespace-nowrap">{student.studentUniqueId || '-'}</td>
                                                <td className="px-3 py-2 border border-gray-200 text-xs font-bold text-gray-600 whitespace-nowrap">{student.schoolName || '-'}</td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.studentName} onChange={(e) => setEditData({ ...editData, studentName: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.className} onChange={(e) => setEditData({ ...editData, className: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editData.gender} onChange={(e) => setEditData({ ...editData, gender: e.target.value })}>
                                                        <option value="">-</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editData.scoutGuide} onChange={(e) => setEditData({ ...editData, scoutGuide: e.target.value })}>
                                                        <option value="">-</option><option value="Scout">Scout</option><option value="Guide">Guide</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200"><input type="date" className={inputCls} value={editData.dob} onChange={(e) => setEditData({ ...editData, dob: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.aadharNo} onChange={(e) => setEditData({ ...editData, aadharNo: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.fatherName} onChange={(e) => setEditData({ ...editData, fatherName: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.motherName} onChange={(e) => setEditData({ ...editData, motherName: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.phoneNo} onChange={(e) => setEditData({ ...editData, phoneNo: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.parentEmail} onChange={(e) => setEditData({ ...editData, parentEmail: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200"><input className={inputCls} value={editData.address} onChange={(e) => setEditData({ ...editData, address: e.target.value })} /></td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editData.bloodGroup} onChange={(e) => setEditData({ ...editData, bloodGroup: e.target.value })}>
                                                        <option value="">-</option><option value="A+">A+</option><option value="A-">A-</option><option value="B+">B+</option><option value="B-">B-</option><option value="AB+">AB+</option><option value="AB-">AB-</option><option value="O+">O+</option><option value="O-">O-</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200 text-xs font-bold text-gray-600 whitespace-nowrap">{student.district}</td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <select className={inputCls} value={editData.status} onChange={(e) => setEditData({ ...editData, status: e.target.value })}>
                                                        <option value="APPROVED">APPROVED</option><option value="PENDING">PENDING</option><option value="DECLINED">DECLINED</option>
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2 border border-gray-200">
                                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                                        <button onClick={() => saveEdit(student.id)} className="p-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"><Check className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => setEditingId(null)} className="p-1.5 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"><X className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="px-5 py-4 text-xs font-bold text-[#003366] font-mono tracking-wide border border-gray-200 bg-[#E8F1FF]/20 whitespace-nowrap">{student.studentUniqueId || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-900 border border-gray-200 whitespace-nowrap">{student.schoolName || '-'}</td>
                                                <td className="px-5 py-4 border border-gray-200 whitespace-nowrap">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-[#E8F1FF] rounded-lg flex items-center justify-center border border-orange-100 shadow-sm flex-shrink-0">
                                                            <GraduationCap className="w-4 h-4 text-[#003366]" />
                                                        </div>
                                                        <span className="font-bold text-gray-900 text-xs">{student.studentName}</span>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.className}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.gender || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.scoutGuide || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.dob}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 font-mono tracking-wide border border-gray-200 whitespace-nowrap">{student.aadharNo}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.fatherName}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.motherName || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.phoneNo}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.parentEmail || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 min-w-[300px] leading-relaxed">{student.address}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.bloodGroup || '-'}</td>
                                                <td className="px-5 py-4 text-xs font-bold text-gray-600 border border-gray-200 whitespace-nowrap">{student.district}</td>
                                                <td className="px-5 py-4 border border-gray-200 whitespace-nowrap">
                                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${student.status === 'APPROVED' ? 'bg-green-100 text-green-700' : student.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{student.status}</span>
                                                </td>
                                                <td className="px-5 py-4 border border-gray-200 whitespace-nowrap">
                                                    <div className="flex items-center gap-1">
                                                        <button onClick={() => startEdit(student)} className="p-1.5 bg-[#E8F1FF] text-[#003366] rounded-lg hover:bg-[#E8F1FF] transition-colors" title="Edit"><Pencil className="w-3.5 h-3.5" /></button>
                                                        <button onClick={() => deleteStudent(student.id)} className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                                                    </div>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                                {filteredStudents.length === 0 && (
                                    <tr>
                                        <td colSpan={17} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <Users className="w-12 h-12 text-gray-200 mb-3" />
                                                <p className="text-gray-400 font-bold  tracking-tight text-xs">No students found</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {showAddModal && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-2xl rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="bg-[#003366] p-6 text-white flex justify-between items-center flex-shrink-0">
                            <div>
                                <h3 className="text-lg font-bold  tracking-tight">Add Student</h3>
                                <p className="text-[10px] font-bold text-blue-200  tracking-tight">
                                    {institutions.find(i => i.uniqueId === selectedInsti)?.instiName || 'Institution'}
                                </p>
                            </div>
                            <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleAddStudent} className="p-8 space-y-6 overflow-y-auto">
                            
                            <div>
                                <p className="text-[10px] font-bold text-gray-400  tracking-tight mb-3 flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5" /> Personal Details</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5 col-span-2">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Student Name *</label>
                                        <input required className={formInputCls} placeholder="Full name" value={studentForm.studentName} onChange={(e) => setStudentForm({ ...studentForm, studentName: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Father Name *</label>
                                        <input required className={formInputCls} value={studentForm.fatherName} onChange={(e) => setStudentForm({ ...studentForm, fatherName: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Mother Name</label>
                                        <input className={formInputCls} value={studentForm.motherName} onChange={(e) => setStudentForm({ ...studentForm, motherName: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Date of Birth</label>
                                        <input type="date" className={formInputCls} value={studentForm.dob} onChange={(e) => setStudentForm({ ...studentForm, dob: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Class</label>
                                        <input className={formInputCls} placeholder="e.g. 10th" value={studentForm.className} onChange={(e) => setStudentForm({ ...studentForm, className: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Gender</label>
                                        <select className={formInputCls} value={studentForm.gender} onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}>
                                            <option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Blood Group</label>
                                        <select className={formInputCls} value={studentForm.bloodGroup} onChange={(e) => setStudentForm({ ...studentForm, bloodGroup: e.target.value })}>
                                            <option value="">Select</option><option value="A+">A+</option><option value="A-">A-</option><option value="B+">B+</option><option value="B-">B-</option><option value="AB+">AB+</option><option value="AB-">AB-</option><option value="O+">O+</option><option value="O-">O-</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Scout / Guide</label>
                                        <select className={formInputCls} value={studentForm.scoutGuide} onChange={(e) => setStudentForm({ ...studentForm, scoutGuide: e.target.value })}>
                                            <option value="">Select</option><option value="Scout">Scout</option><option value="Guide">Guide</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="text-[10px] font-bold text-gray-400  tracking-tight mb-3 flex items-center gap-2"><UserPlus className="w-3.5 h-3.5" /> Contact & Identification</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Aadhar No</label>
                                        <input className={formInputCls} placeholder="12-digit Aadhar" value={studentForm.aadharNo} onChange={(e) => setStudentForm({ ...studentForm, aadharNo: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Phone No</label>
                                        <input className={formInputCls} placeholder="10-digit mobile" value={studentForm.phoneNo} onChange={(e) => setStudentForm({ ...studentForm, phoneNo: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Parent Email</label>
                                        <input type="email" className={formInputCls} value={studentForm.parentEmail} onChange={(e) => setStudentForm({ ...studentForm, parentEmail: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">District</label>
                                        <input className={formInputCls} value={studentForm.district} onChange={(e) => setStudentForm({ ...studentForm, district: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5 col-span-2">
                                        <label className="text-[10px] font-bold text-gray-400  tracking-tight ml-1">Address</label>
                                        <textarea rows={2} className={formInputCls} value={studentForm.address} onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" disabled={addingStudent} className="w-full bg-gray-900 text-white py-4 rounded-lg text-[10px] font-bold  tracking-tight hover:bg-[#003366] transition-all shadow-xl disabled:opacity-50">
                                {addingStudent ? 'Saving...' : 'Add Student'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
            
            {showBulkModal && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-4xl rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
                        <div className="bg-[#003366] p-6 text-white flex justify-between items-center flex-shrink-0">
                            <div>
                                <h3 className="text-lg font-bold  tracking-tight">Bulk Student Upload</h3>
                                <p className="text-[10px] font-bold text-orange-200  tracking-tight">
                                    Upload Excel file for {institutions.find(i => i.uniqueId === selectedInsti)?.instiName || 'Institution'}
                                </p>
                            </div>
                            <button onClick={() => setShowBulkModal(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
                        </div>

                        <div className="p-8 space-y-8 overflow-y-auto">
                            {!bulkFile ? (
                                <div className="border-4 border-dashed border-gray-100 rounded-lg p-12 text-center space-y-4">
                                    <div className="w-20 h-20 bg-[#E8F1FF] rounded-lg flex items-center justify-center mx-auto">
                                        <UploadCloud className="w-10 h-10 text-[#003366]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-900 ">Click to browse or drag and drop</p>
                                        <p className="text-xs text-gray-400 font-medium mt-1">Excel files (.xlsx, .xls) only</p>
                                    </div>
                                    <input
                                        type="file"
                                        accept=".xlsx, .xls"
                                        onChange={processExcel}
                                        className="hidden"
                                        id="excel-upload"
                                    />
                                    <label
                                        htmlFor="excel-upload"
                                        className="inline-block px-8 py-3 bg-[#003366] text-white rounded-lg text-[10px] font-bold  tracking-tight cursor-pointer hover:bg-[#003366] transition-all shadow-lg"
                                    >
                                        Select File
                                    </label>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center border border-green-100">
                                                <Check className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900 ">{bulkFile.name}</p>
                                                <p className="text-[10px] text-green-600 font-bold  tracking-tight">{bulkPreview.length} students detected</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => { setBulkFile(null); setBulkPreview([]); }}
                                            className="text-[10px] font-bold text-red-500  tracking-tight hover:underline"
                                        >
                                            Change File
                                        </button>
                                    </div>

                                    <div className="border border-gray-100 rounded-lg overflow-hidden max-h-60 overflow-y-auto">
                                        <table className="w-full text-left border-collapse text-[10px]">
                                            <thead className="bg-gray-50 sticky top-0">
                                                <tr className="border-b border-gray-100">
                                                    <th className="px-4 py-3 font-bold text-gray-400  tracking-tight">Name</th>
                                                    <th className="px-4 py-3 font-bold text-gray-400  tracking-tight">Father</th>
                                                    <th className="px-4 py-3 font-bold text-gray-400  tracking-tight">Class</th>
                                                    <th className="px-4 py-3 font-bold text-gray-400  tracking-tight">Phone</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {bulkPreview.slice(0, 5).map((row, i) => (
                                                    <tr key={i}>
                                                        <td className="px-4 py-3 font-bold text-gray-900">{row.studentName}</td>
                                                        <td className="px-4 py-3 font-medium text-gray-600">{row.fatherName}</td>
                                                        <td className="px-4 py-3 font-medium text-gray-600">{row.className}</td>
                                                        <td className="px-4 py-3 font-medium text-gray-600">{row.phoneNo}</td>
                                                    </tr>
                                                ))}
                                                {bulkPreview.length > 5 && (
                                                    <tr>
                                                        <td colSpan={4} className="px-4 py-3 text-center text-gray-400 font-bold  italic">
                                                            ... and {bulkPreview.length - 5} more rows
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>

                                    <button
                                        onClick={handleBulkUpload}
                                        disabled={bulkLoading}
                                        className="w-full bg-[#003366] text-white py-4 rounded-lg text-[10px] font-bold  tracking-tight hover:bg-[#003366] transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {bulkLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                        {bulkLoading ? 'Processing...' : 'Confirm and Upload All'}
                                    </button>
                                </div>
                            )}

                            <div className="bg-[#E8F1FF] p-4 rounded-lg border border-blue-100">
                                <p className="text-[9px] font-bold text-[#003366]  tracking-tight mb-1">Instruction</p>
                                <p className="text-[10px] text-blue-700 leading-relaxed">
                                    Ensure your Excel file follows the header format. Missing fields will be left blank. Names, Father names and Class are recommended for identification.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

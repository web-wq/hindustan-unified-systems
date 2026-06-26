import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { students, instiId, schoolName, district } = body;

        if (!students || !Array.isArray(students) || students.length === 0) {
            return NextResponse.json({ error: 'No student data provided' }, { status: 400 });
        }

        if (!instiId) {
            return NextResponse.json({ error: 'Institution ID is required' }, { status: 400 });
        }

        const latestStudent = await prisma.studentAdmission.findFirst({
            where: {
                instiId: instiId,
                studentUniqueId: { not: null }
            },
            orderBy: { studentUniqueId: 'desc' },
            select: { studentUniqueId: true }
        });

        let nextSeq = 1;
        if (latestStudent?.studentUniqueId) {
            const lastFour = latestStudent.studentUniqueId.slice(-4);
            const parsed = parseInt(lastFour, 10);
            if (!isNaN(parsed)) nextSeq = parsed + 1;
        }

        const validatedEntries = students.map((s: any, index: number) => {
            const currentSeq = nextSeq + index;
            const studentUniqueId = `${instiId}${String(currentSeq).padStart(4, '0')}`;

            return {
                studentUniqueId,
                studentName: String(s.studentName || ''),
                fatherName: String(s.fatherName || ''),
                motherName: String(s.motherName || ''),
                dob: String(s.dob || ''),
                className: String(s.className || ''),
                aadharNo: String(s.aadharNo || ''),
                phoneNo: String(s.phoneNo || ''),
                parentEmail: String(s.parentEmail || ''),
                address: String(s.address || ''),
                district: district || String(s.district || ''),
                schoolName: schoolName || String(s.schoolName || ''),
                gender: String(s.gender || ''),
                bloodGroup: String(s.bloodGroup || ''),
                scoutGuide: String(s.scoutGuide || ''),
                instiId: instiId,
                status: 'APPROVED',
                studentSignature: '',
                principalSignature: '',
                seal: '',
            };
        });

        const result = await prisma.studentAdmission.createMany({
            data: validatedEntries,
            skipDuplicates: false,
        });

        return NextResponse.json({
            success: true,
            count: result.count,
            message: `${result.count} students registered successfully`
        }, { status: 201 });

    } catch (error) {
        console.error('Admin Bulk Student Upload Error:', error);
        return NextResponse.json({ error: 'Failed to process bulk registration' }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string }> }
) {
    try {
        const { uniqueId } = await params;

        const students = await prisma.studentAdmission.findMany({
            where: { instiId: uniqueId },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(students);
    } catch (error) {
        console.error('Fetch Students Error:', error);
        return NextResponse.json({ error: 'Failed to fetch students' }, { status: 500 });
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string }> }
) {
    try {
        const { uniqueId } = await params;
        const body = await request.json();

        const latestStudent = await prisma.studentAdmission.findFirst({
            where: {
                instiId: uniqueId,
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

        const studentUniqueId = `${uniqueId}${String(nextSeq).padStart(4, '0')}`;

        const student = await prisma.studentAdmission.create({
            data: {
                studentUniqueId,
                instiId: uniqueId,
                district: body.district || '',
                schoolName: body.schoolName || '',
                studentName: body.studentName || '',
                fatherName: body.fatherName || '',
                dob: body.dob || '',
                className: body.className || '',
                aadharNo: body.aadharNo || '',
                address: body.address || '',
                phoneNo: body.phoneNo || '',
                studentSignature: body.studentSignature || '',
                principalSignature: body.principalSignature || '',
                seal: body.seal || '',
                gender: body.gender || null,
                bloodGroup: body.bloodGroup || null,
                scoutGuide: body.scoutGuide || null,
                motherName: body.motherName || null,
                parentEmail: body.parentEmail || null,
                status: body.status || 'APPROVED',
            },
        });

        return NextResponse.json(student, { status: 201 });
    } catch (error) {
        console.error('Add Student Error:', error);
        return NextResponse.json({ error: 'Failed to add student' }, { status: 500 });
    }
}

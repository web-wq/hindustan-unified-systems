import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            district,
            schoolName,
            studentName,
            fatherName,
            dob,
            className,
            aadharNo,
            address,
            phoneNo,
            studentSignature,
            principalSignature,
            seal,
            instiId,

            udise,
            management,
            mandal,
            
            chairmanName,
            chairmanMobile,
            headName,
            headPhone,
            altPhone,
            principalEmail,
            instiEmail,
            coordinatorName,
            coordinatorMobile,
            mouStatus,
            mouStart,
            mouEnd,
            enrollmentEstimate,
            notes,
            staffCount,
            studentCount,
            totalClasses,
            feesCollected,
            recentUpdates
        } = body;

        if (!schoolName) {
            return NextResponse.json({ error: 'School Name is required' }, { status: 400 });
        }

        const submission = await prisma.studentAdmission.create({
            data: {
                district,
                schoolName,
                
                studentName: 'School Entry',
                fatherName: '',
                dob: '',
                className: '',
                aadharNo: '',
                phoneNo: '',
                studentSignature: '',
                principalSignature: '',
                seal: '',

                udise,
                management,
                mandal,
                address,
                chairmanName,
                chairmanMobile,
                headName,
                headPhone,
                altPhone,
                principalEmail,
                instiEmail, 
                coordinatorName,
                coordinatorMobile,
                mouStatus,
                mouStart,
                mouEnd,
                enrollmentEstimate,
                notes,
                staffCount,
                studentCount,
                totalClasses,
                feesCollected,
                recentUpdates,

                instiId: instiId || null,
                status: 'PENDING',
            },
        });

        return NextResponse.json(submission, { status: 201 });
    } catch (error) {
        console.error('Submission Error:', error);
        return NextResponse.json({ error: 'Failed to submit form' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const submissions = await prisma.studentAdmission.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(submissions);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
    }
}

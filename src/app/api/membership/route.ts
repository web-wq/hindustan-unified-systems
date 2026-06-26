import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const application = await prisma.membershipApplication.create({
            data: {
                candidateName: body.candidateName,
                fatherName: body.fatherName,
                motherName: body.motherName,
                qualification: body.qualification,
                occupation: body.occupation,
                nationality: body.nationality,
                religion: body.religion,
                dob: body.dob,
                aadhar: body.aadhar,
                address: body.address,
                pincode: body.pincode,
                phone: body.phone,
                email: body.email,
                emergencyContactName: body.emergencyContactName,
                emergencyRelationship: body.emergencyRelationship,
                declaration: body.declaration === true,
                place: body.place,
                date: body.date,
                availableDays: body.availableDays || "",
            }
        });

        return NextResponse.json({ success: true, data: application });
    } catch (error) {
        console.error('Membership Application Error:', error);
        return NextResponse.json({ success: false, error: 'Failed to submit application' }, { status: 500 });
    }
}

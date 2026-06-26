import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        if (body.photo && body.photo.length > 1.5 * 1024 * 1024) { 
            return NextResponse.json({ success: false, error: 'Image size must be less than 1MB' }, { status: 400 });
        }

        const volunteer = await prisma.volunteerApplication.create({
            data: {
                firstName: body.firstName,
                middleName: body.middleName || null,
                lastName: body.lastName,
                dob: body.dob,
                gender: body.gender,
                street: body.street,
                city: body.city,
                state: body.state,
                postalCode: body.postalCode,
                phone: body.phone,
                email: body.email,
                emergencyName: body.emergencyName,
                emergencyRelation: body.emergencyRelation,
                emergencyPhone: body.emergencyPhone,
                qualification: body.qualification,
                graduationYear: body.graduationYear,
                currentOccupation: body.currentOccupation,
                employer: body.employer || null,
                previousExperience: body.previousExperience || null,
                skills: body.skills,
                interests: body.interests,
                availableDays: body.availableDays.join(', '),
                preferredTime: body.preferredTime.join(', '),
                declaration: body.declaration === true,
                photo: body.photo || null,
                status: 'PENDING'
            }
        });

        return NextResponse.json({ success: true, data: volunteer });
    } catch (error) {
        console.error('Volunteer Application Error:', error);
        return NextResponse.json({ success: false, error: 'Failed to submit application' }, { status: 500 });
    }
}

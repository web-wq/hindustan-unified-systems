import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

async function generateUniqueId(role: string): Promise<string> {
    const prefix = `HSGA/${role}/`;

    const lastTrainer = await prisma.trainerRegistration.findFirst({
        where: {
            uniqueId: {
                startsWith: prefix
            }
        },
        orderBy: { uniqueId: 'desc' },
    });

    let nextNumber = 53;
    if (lastTrainer) {
        const parts = lastTrainer.uniqueId.split('/');
        const lastNumberStr = parts[parts.length - 1];
        const lastNumber = parseInt(lastNumberStr, 10);
        if (!isNaN(lastNumber)) {
            nextNumber = lastNumber + 1;
        }
    }

    const paddedNumber = String(nextNumber).padStart(4, '0');
    return `${prefix}${paddedNumber}`;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { fullName, phoneNo, email, role, department, district, password } = body;

        if (!fullName || !phoneNo || !email || !role || !department || !district || !password) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        const uniqueId = await generateUniqueId(role);

        const registration = await prisma.trainerRegistration.create({
            data: {
                uniqueId,
                fullName,
                phoneNo,
                email,
                role,
                department,
                district,
                password,
            },
        });

        return NextResponse.json({ uniqueId: registration.uniqueId, id: registration.id }, { status: 201 });
    } catch (error) {
        console.error('Trainer Registration Error:', error);
        return NextResponse.json({ error: 'Failed to register trainer' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const registrations = await prisma.trainerRegistration.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(registrations);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch registrations' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json();
        const { id, status } = body;

        if (!id || !status || !['APPROVED', 'DECLINED'].includes(status)) {
            return NextResponse.json({ error: 'Invalid request. Provide id and status (APPROVED or DECLINED).' }, { status: 400 });
        }

        const updateData: any = { status };
        if (status === 'APPROVED') {
            updateData.approvedAt = new Date();
        }

        const updated = await prisma.trainerRegistration.update({
            where: { id },
            data: updateData,
        });

        if (status === 'APPROVED') {
            await prisma.alert.create({
                data: {
                    title: 'Welcome to HSGA Telangana!',
                    message: 'Your registration has been approved. Please complete your professional profile within 15 days to maintain active login status.',
                    target: 'TRAINER',
                    targetId: updated.uniqueId,
                    priority: 'HIGH'
                }
            });
        }

        return NextResponse.json(updated);
    } catch (error) {
        console.error('Status Update Error:', error);
        return NextResponse.json({ error: 'Failed to update status' }, { status: 500 });
    }
}

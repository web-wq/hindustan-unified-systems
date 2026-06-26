import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const uniqueId = cookieStore.get('trainer_session')?.value;

        if (!uniqueId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const data = await req.json();

        const updatedTrainer = await prisma.trainerRegistration.update({
            where: { uniqueId },
            data: {
                ...data,
                isProfileComplete: true,
                status: 'PENDING'
            }
        });

        return NextResponse.json({ success: true, trainer: updatedTrainer });

    } catch (error) {
        console.error('Profile update error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const uniqueId = cookieStore.get('trainer_session')?.value;

        if (!uniqueId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const trainer = await prisma.trainerRegistration.findUnique({
            where: { uniqueId }
        });

        if (!trainer) {
            return NextResponse.json({ error: 'Trainer not found' }, { status: 404 });
        }

        return NextResponse.json(trainer);

    } catch (error) {
        console.error('Fetch profile error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

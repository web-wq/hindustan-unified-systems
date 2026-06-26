import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const docId = cookieStore.get('doc_session')?.value;

        if (!docId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const doc = await prisma.docRegistration.findUnique({
            where: { uniqueId: docId },
            select: { district: true }
        });

        if (!doc) {
            return NextResponse.json({ error: 'DOC not found' }, { status: 404 });
        }

        const trainers = await prisma.trainerRegistration.findMany({
            where: { district: doc.district },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(trainers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch trainers' }, { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const cookieStore = await cookies();
        const docId = cookieStore.get('doc_session')?.value;

        if (!docId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const doc = await prisma.docRegistration.findUnique({
            where: { uniqueId: docId },
            select: { district: true }
        });

        if (!doc) return NextResponse.json({ error: 'DOC not found' }, { status: 404 });

        const body = await request.json();
        const { id, status } = body;

        if (!id || !status || !['APPROVED', 'DECLINED'].includes(status)) {
            return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
        }

        // Verify trainer is in DOC's district
        const trainer = await prisma.trainerRegistration.findUnique({ where: { id } });
        if (!trainer || trainer.district !== doc.district) {
            return NextResponse.json({ error: 'Trainer not found or not in your district' }, { status: 403 });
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
                    message: `Your registration has been approved by your district DOC. Please complete your professional profile within 15 days to maintain active login status.`,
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

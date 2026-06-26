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
            select: {
                id: true,
                uniqueId: true,
                fullName: true,
                district: true,
                status: true,
            }
        });

        if (!doc) {
            return NextResponse.json({ error: 'DOC not found' }, { status: 404 });
        }

        return NextResponse.json(doc);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

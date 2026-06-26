import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const pendingRequests = await prisma.studentAdmission.findMany({
            where: { status: 'PENDING' },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(pendingRequests);
    } catch (error) {
        console.error('Fetch Pending Requests Error:', error);
        return NextResponse.json({ error: 'Failed to fetch pending requests' }, { status: 500 });
    }
}

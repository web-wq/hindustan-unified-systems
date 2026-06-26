import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const applications = await prisma.membershipApplication.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(applications);
    } catch (error) {
        console.error('Fetch Membership Applications Error:', error);
        return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const { id, status } = await req.json();
        const updated = await prisma.membershipApplication.update({
            where: { id },
            data: { status }
        });
        return NextResponse.json(updated);
    } catch (error) {
        console.error('Update Membership Application Error:', error);
        return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
    }
}

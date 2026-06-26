import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const collections = await prisma.amountCollected.findMany({
            where: { instiId },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(collections);
    } catch (error) {
        console.error('Fetch Amount Collected Error:', error);
        return NextResponse.json({ error: 'Failed to fetch collections' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const body = await request.json();
        const { type, amount, description, collectedFrom } = body;

        if (!type || !amount) {
            return NextResponse.json({ error: 'Type and amount are required' }, { status: 400 });
        }

        const collection = await prisma.amountCollected.create({
            data: {
                instiId,
                type,
                amount: Number(amount),
                description: description || '',
                collectedFrom: collectedFrom || '',
            },
        });

        return NextResponse.json(collection, { status: 201 });
    } catch (error) {
        console.error('Create Amount Collected Error:', error);
        return NextResponse.json({ error: 'Failed to create collection' }, { status: 500 });
    }
}

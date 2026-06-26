import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const orders = await prisma.uniformOrder.findMany({
            where: { instiId },
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(orders);
    } catch (error) {
        console.error('Fetch Uniform Orders Error:', error);
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const body = await request.json();
        const { studentName, className, quantity, uniformType, size, amount } = body;

        if (!studentName || !uniformType) {
            return NextResponse.json({ error: 'Student name and uniform type are required' }, { status: 400 });
        }

        const order = await prisma.uniformOrder.create({
            data: {
                instiId,
                studentName,
                className: className || '',
                quantity: Number(quantity) || 1,
                uniformType,
                size: size || '',
                amount: Number(amount) || 0,
            },
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error('Create Uniform Order Error:', error);
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}

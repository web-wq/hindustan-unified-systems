import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string }> }
) {
    try {
        const { uniqueId } = await params;

        const [uniforms, collections] = await Promise.all([
            prisma.uniformOrder.findMany({
                where: { instiId: uniqueId },
                orderBy: { createdAt: 'desc' },
            }),
            prisma.amountCollected.findMany({
                where: { instiId: uniqueId },
                orderBy: { createdAt: 'desc' },
            }),
        ]);

        const totalUniformOrders = uniforms.length;
        const totalUniformAmount = uniforms.reduce((sum: number, o: any) => sum + o.amount, 0);
        const totalCollected = collections.reduce((sum: number, c: any) => sum + c.amount, 0);

        return NextResponse.json({
            uniforms,
            collections,
            summary: {
                totalUniformOrders,
                totalUniformAmount,
                totalCollected,
            },
        });
    } catch (error) {
        console.error('Admin Fetch School Finance Error:', error);
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}

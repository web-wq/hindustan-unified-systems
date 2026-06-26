import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const body = await request.json();

        const updated = await prisma.uniformOrder.update({
            where: { id },
            data: body,
        });

        return NextResponse.json(updated);
    } catch (error) {
        console.error('Update Uniform Order Error:', error);
        return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const cookieStore = await cookies();
        const instiId = cookieStore.get('insti_session')?.value;
        if (!instiId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await params;

        await prisma.uniformOrder.delete({ where: { id } });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete Uniform Order Error:', error);
        return NextResponse.json({ error: 'Failed to delete order' }, { status: 500 });
    }
}

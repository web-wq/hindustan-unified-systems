import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string; studentId: string }> }
) {
    try {
        const { studentId } = await params;
        const body = await request.json();

        const updated = await prisma.studentAdmission.update({
            where: { id: studentId },
            data: body,
        });

        return NextResponse.json(updated);
    } catch (error) {
        console.error('Update Student Error:', error);
        return NextResponse.json({ error: 'Failed to update student' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string; studentId: string }> }
) {
    try {
        const { studentId } = await params;

        await prisma.studentAdmission.delete({ where: { id: studentId } });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete Student Error:', error);
        return NextResponse.json({ error: 'Failed to delete student' }, { status: 500 });
    }
}

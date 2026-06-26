import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string }> }
) {
    try {
        const { uniqueId } = await params;
        const { searchParams } = new URL(request.url);
        const date = searchParams.get('date');

        const where: any = { instiId: uniqueId };
        if (date) where.date = date;

        const records = await prisma.attendance.findMany({
            where,
            orderBy: { date: 'desc' },
        });

        const total = records.length;
        const present = records.filter((r: { status: string }) => r.status === 'PRESENT').length;
        const absent = records.filter((r: { status: string }) => r.status === 'ABSENT').length;
        const leave = records.filter((r: { status: string }) => r.status === 'LEAVE').length;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

        const byDate: Record<string, { total: number; present: number; absent: number; leave: number; percentage: number }> = {};
        records.forEach((r: { date: string; status: string }) => {
            if (!byDate[r.date]) byDate[r.date] = { total: 0, present: 0, absent: 0, leave: 0, percentage: 0 };
            byDate[r.date].total++;
            if (r.status === 'PRESENT') byDate[r.date].present++;
            if (r.status === 'ABSENT') byDate[r.date].absent++;
            if (r.status === 'LEAVE') byDate[r.date].leave++;
        });
        Object.values(byDate).forEach(d => {
            d.percentage = d.total > 0 ? Math.round((d.present / d.total) * 100) : 0;
        });

        return NextResponse.json({
            records,
            summary: { total, present, absent, leave, percentage },
            byDate,
        });
    } catch (error) {
        console.error('Admin Attendance Error:', error);
        return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
    }
}

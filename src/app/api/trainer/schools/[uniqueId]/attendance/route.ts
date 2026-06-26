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

        return NextResponse.json(records);
    } catch (error) {
        console.error('Fetch Attendance Error:', error);
        return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ uniqueId: string }> }
) {
    try {
        const { uniqueId } = await params;
        const body = await request.json();

        const { trainerId, date, records } = body;

        if (!trainerId || !date || !Array.isArray(records)) {
            return NextResponse.json({ error: 'Missing trainerId, date, or records' }, { status: 400 });
        }

        const results = await Promise.all(
            records.map((r: { studentId: string; status: string }) =>
                prisma.attendance.upsert({
                    where: {
                        studentId_date: {
                            studentId: r.studentId,
                            date: date,
                        },
                    },
                    update: { status: r.status, trainerId },
                    create: {
                        studentId: r.studentId,
                        instiId: uniqueId,
                        trainerId,
                        date,
                        status: r.status,
                    },
                })
            )
        );

        return NextResponse.json({ saved: results.length }, { status: 200 });
    } catch (error) {
        console.error('Mark Attendance Error:', error);
        return NextResponse.json({ error: 'Failed to save attendance' }, { status: 500 });
    }
}

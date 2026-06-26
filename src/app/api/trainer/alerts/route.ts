import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const trainerId = cookieStore.get('trainer_session')?.value;

        if (!trainerId) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const alerts = await prisma.alert.findMany({
            where: {
                OR: [
                    { target: 'ALL' },
                    { target: 'TRAINER', targetId: null },
                    { target: 'TRAINER', targetId: trainerId },
                ],
            },
            orderBy: { createdAt: 'desc' },
        });

        const readRecords = await prisma.alertRead.findMany({
            where: { readerId: trainerId },
        });
        const readAlertIds = new Set(readRecords.map((r: { alertId: string }) => r.alertId));

        const alertsWithStatus = alerts.map((alert: { id: string; title: string; message: string; target: string; priority: string; createdAt: Date }) => ({
            ...alert,
            isRead: readAlertIds.has(alert.id),
        }));

        const unreadCount = alertsWithStatus.filter((a: { isRead: boolean }) => !a.isRead).length;

        return NextResponse.json({ alerts: alertsWithStatus, unreadCount });
    } catch (error) {
        console.error('Trainer Alerts Error:', error);
        return NextResponse.json({ error: 'Failed to fetch alerts' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const cookieStore = await cookies();
        const trainerId = cookieStore.get('trainer_session')?.value;

        if (!trainerId) {
            return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
        }

        const body = await request.json();
        const { alertId } = body;

        if (!alertId) {
            return NextResponse.json({ error: 'Missing alertId' }, { status: 400 });
        }

        await prisma.alertRead.upsert({
            where: {
                alertId_readerId: { alertId, readerId: trainerId },
            },
            update: {},
            create: { alertId, readerId: trainerId },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Mark Read Error:', error);
        return NextResponse.json({ error: 'Failed to mark as read' }, { status: 500 });
    }
}

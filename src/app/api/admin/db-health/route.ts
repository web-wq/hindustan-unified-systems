import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const start = Date.now();
        await prisma.$queryRaw`SELECT 1`;
        const latency = Date.now() - start;

        return NextResponse.json({
            status: 'HEALTHY',
            latency: `${latency}ms`,
            timestamp: new Date().toISOString(),
            engine: 'PostgreSQL',
            connection: 'Stable'
        });
    } catch (error) {
        console.error('DB Health Check Error:', error);
        return NextResponse.json({
            status: 'UNHEALTHY',
            error: 'Connection Failed',
            timestamp: new Date().toISOString()
        }, { status: 500 });
    }
}

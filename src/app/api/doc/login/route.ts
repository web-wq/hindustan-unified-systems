import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { uniqueId, password } = body;

        if (!uniqueId || !password) {
            return NextResponse.json({ error: 'Unique ID and Password are required' }, { status: 400 });
        }

        const doc: any = await prisma.docRegistration.findUnique({
            where: { uniqueId: uniqueId.toUpperCase().trim() },
        });

        if (!doc || doc.password !== password) {
            return NextResponse.json({ error: 'Invalid DOC ID or Password. Please check and try again.' }, { status: 401 });
        }

        if (doc.status === 'PENDING') {
            return NextResponse.json({
                error: 'Your registration is still pending approval by the Admin.',
                status: 'PENDING'
            }, { status: 403 });
        }

        if (doc.status === 'DECLINED') {
            return NextResponse.json({
                error: 'Your registration has been declined.',
                status: 'DECLINED'
            }, { status: 403 });
        }

        const cookieStore = await cookies();
        cookieStore.set('doc_session', doc.uniqueId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24,
            path: '/',
        });

        return NextResponse.json({
            success: true,
            name: doc.fullName,
            uniqueId: doc.uniqueId,
            district: doc.district,
        });
    } catch (error) {
        console.error('DOC Login Error:', error);
        return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 });
    }
}

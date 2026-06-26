import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/mail';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { recipient, subject, message } = body;

        if (!recipient || !subject || !message) {
            return NextResponse.json(
                { error: 'Recipient, subject, and message are required' },
                { status: 400 }
            );
        }

        // Send the alert email
        await sendEmail({
            to: recipient,
            subject: subject,
            title: 'Official Notification',
            message: message,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error sending alert email:', error);
        return NextResponse.json(
            { error: 'Failed to send alert email' },
            { status: 500 }
        );
    }
}

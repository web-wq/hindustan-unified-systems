import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail } from '@/lib/mail';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, message, phone, subject } = body;

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 }
            );
        }

        const submission = await prisma.contactSubmission.create({
            data: {
                name,
                email,
                message,
                phone,
                subject,
            },
        });

        // Send email to Admin
        try {
            await sendEmail({
                to: 'hsgatelangana@gmail.com',
                subject: `New Query Received: ${subject || 'General Inquiry'}`,
                title: 'New Contact Submission',
                message: `You have received a new query from the HSGA portal.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
            });

            // Send email to User
            await sendEmail({
                to: email,
                subject: 'Query Received - HSGA Telangana',
                title: 'We have received your query',
                message: `Dear ${name},\n\nThank you for reaching out to the Hindusthan Scouts and Guides Association Telangana. We have received your query regarding "${subject || 'General Inquiry'}".\n\nOur team is reviewing your request and will contact you shortly.\n\nBest regards,\nHSGA Telangana Team`,
            });
        } catch (mailError) {
            console.error('Error sending contact emails:', mailError);
            // We still return success since the DB entry was created
        }

        return NextResponse.json({ success: true, submission }, { status: 201 });
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return NextResponse.json(
            { error: 'Failed to submit contact form' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const submissions = await prisma.contactSubmission.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(submissions);
    } catch (error) {
        console.error('Error fetching contact submissions:', error);
        return NextResponse.json(
            { error: 'Failed to fetch submissions' },
            { status: 500 }
        );
    }
}

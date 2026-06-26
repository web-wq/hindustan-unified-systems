import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST() {
    try {
        // Order matters for tables with foreign keys, but here we don't have explicit relations in schema.prisma models
        // We will clear all data tables
        await Promise.all([
            prisma.publicForm.deleteMany(),
            prisma.calendarEvent.deleteMany(),
            prisma.studentAdmission.deleteMany(),
            prisma.trainerRegistration.deleteMany(),
            prisma.instiRegister.deleteMany(),
            prisma.contactSubmission.deleteMany(),
            prisma.donationSubmission.deleteMany(),
            prisma.jobPosting.deleteMany(),
            prisma.jobApplication.deleteMany(),
            prisma.documentation.deleteMany(),
            prisma.membershipApplication.deleteMany(),
            prisma.volunteerApplication.deleteMany(),
            prisma.uniformOrder.deleteMany(),
            prisma.amountCollected.deleteMany(),
            prisma.attendance.deleteMany(),
            prisma.alert.deleteMany(),
            prisma.alertRead.deleteMany(),
            prisma.docRegistration.deleteMany(),
        ]);

        return NextResponse.json({ success: true, message: 'System data cleared successfully' });
    } catch (error: any) {
        console.error('Clear data error:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Failed to clear system data' },
            { status: 500 }
        );
    }
}

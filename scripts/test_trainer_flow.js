const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const uniqueId = 'TRAI-HSGA-TEST-001';
    const password = 'password123';

    console.log('1. Creating test trainer...');
    try {
        const trainer = await prisma.trainerRegistration.upsert({
            where: { uniqueId },
            update: { status: 'APPROVED' },
            create: {
                uniqueId,
                fullName: 'Test Trainer API',
                phoneNo: '9999999999',
                email: 'test@trainer.com',
                district: 'Hyderabad',
                password,
                status: 'APPROVED',
                isProfileComplete: true
            },
        });
        console.log('   Trainer created/updated:', trainer.uniqueId);
    } catch (e) {
        console.error('   Error creating trainer:', e);
        return;
    }

    console.log('\n2. Testing Login API...');
    try {
        const response = await fetch('http://localhost:3000/api/trainer/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ uniqueId, password }),
        });

        const data = await response.json();
        console.log('   Status:', response.status);
        console.log('   Response:', JSON.stringify(data, null, 2));

        if (response.ok && data.success) {
            console.log('\n✅ Login Test PASSED');
        } else {
            console.log('\n❌ Login Test FAILED');
        }
    } catch (e) {
        console.error('   Error calling API:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();

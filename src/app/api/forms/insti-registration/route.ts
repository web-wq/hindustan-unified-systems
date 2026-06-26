import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DISTRICT_CODES: { [key: string]: string } = {
    "Adilabad": "01",
    "Bhadradri Kothagudem": "02",
    "Hanumakonda": "03",
    "Hyderabad": "04",
    "Jagitial": "05",
    "Jayashankar Bhoopalpally": "06",
    "Jangoan": "07",
    "Jogulamba Gadwal": "08",
    "Kamareddy": "09",
    "Karimnagar": "10",
    "Khammam": "11",
    "Komaram Bheem Asifabad": "12",
    "Mahabubabad": "13",
    "Mahabubnagar": "14",
    "Mancherial": "15",
    "Medak": "16",
    "Medchal-Malkajgiri": "17",
    "Mulugu": "18",
    "Nagarkurnool": "19",
    "Nalgonda": "20",
    "Narayanpet": "21",
    "Nirmal": "22",
    "Nizamabad": "23",
    "Peddapalli": "24",
    "Rajanna Sircilla": "25",
    "Ranga Reddy": "26",
    "Sangareddy": "27",
    "Siddipet": "28",
    "Suryapet": "29",
    "Vikarabad": "30",
    "Wanaparthy": "31",
    "Warangal": "32",
    "Yadadri Bhuvanagiri": "33"
};

const INSTITUTION_TYPES: { [key: string]: string } = {
    "SCHOOL": "S",
    "COLLEGE": "C",
    "OTHER": "O"
};

async function generateUniqueId(district: string, instiType: string) {
    const districtCode = DISTRICT_CODES[district] || "00"; 
    const typeCode = INSTITUTION_TYPES[instiType] || "O";
    const year = new Date().getFullYear().toString().slice(-2); 

    const prefix = `TG${districtCode}${typeCode}`;
    const suffix = year;

    const lastRegistration = await prisma.instiRegister.findFirst({
        where: {
            uniqueId: {
                startsWith: prefix,
                endsWith: suffix
            }
        },
        orderBy: {
            uniqueId: 'desc' 
        }
    });

    let nextSequence = 1;
    if (lastRegistration) {

        const sequenceStr = lastRegistration.uniqueId.substring(5, 8);
        const sequence = parseInt(sequenceStr);
        if (!isNaN(sequence)) {
            nextSequence = sequence + 1;
        }
    }

    return `${prefix}${nextSequence.toString().padStart(3, '0')}${suffix}`;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { instiName, instiType, headName, phoneNo, email, district, password } = body;

        if (!instiName || !instiType || !headName || !phoneNo || !email || !district || !password) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        const uniqueId = await generateUniqueId(district, instiType);

        const registration = await prisma.instiRegister.create({
            data: {
                uniqueId,
                instiName,
                instiType,
                headName,
                phoneNo,
                email,
                district,
                password,
            },
        });

        return NextResponse.json({ uniqueId: registration.uniqueId, id: registration.id }, { status: 201 });
    } catch (error) {
        console.error('Institutional Registration Error:', error);
        return NextResponse.json({ error: 'Failed to register institution' }, { status: 500 });
    }
}

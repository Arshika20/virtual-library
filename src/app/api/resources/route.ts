import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
    let query: string | null = null;
    let category: string | null = null;
    try {
        const { searchParams } = new URL(request.url);
        query = searchParams.get('q');
        category = searchParams.get('category');
        const course = searchParams.get('course');
        const specialization = searchParams.get('specialization');
        const fileType = searchParams.get('fileType'); // e.g. "pdf,image,doc"
        const dateRange = searchParams.get('dateRange'); // e.g. "today", "7days", "30days", "year"

        // ✅ Build date filter
        let dateFilter: Date | null = null;
        if (dateRange) {
            const now = new Date();
            if (dateRange === 'today') {
                dateFilter = new Date(now.setHours(0, 0, 0, 0));
            } else if (dateRange === '7days') {
                dateFilter = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            } else if (dateRange === '30days') {
                dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
            } else if (dateRange === 'year') {
                dateFilter = new Date(new Date().getFullYear(), 0, 1); // Jan 1st this year
            }
        }

        // ✅ Build file type filter
        // fileType values from frontend: "pdf", "image", "doc"
        // DB stores: "application/pdf", "image/jpeg", "image/png", etc.
        let fileTypeConditions: any[] = [];
        if (fileType) {
            const types = fileType.split(',');
            fileTypeConditions = types.map((t) => {
                if (t === 'pdf') return { fileType: { contains: 'pdf', mode: 'insensitive' as any } };
                if (t === 'image') return { fileType: { contains: 'image', mode: 'insensitive' as any } };
                if (t === 'doc') return {
                    fileType: {
                        in: [
                            'application/msword',
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                            'text/plain'
                        ]
                    }
                };
                return {};
            });
        }

        const resources = await prisma.resource.findMany({
            where: {
                AND: [
                    // ✅ Search filter
                    query ? {
                        OR: [
                            { title: { contains: query, mode: 'insensitive' as any } },
                            { description: { contains: query, mode: 'insensitive' as any } },
                        ],
                    } : {},

                    // ✅ Category filter
                    category && category !== 'All' ? { category } : {},

                    // ✅ Course filter
                    course && course !== 'All' ? { course } : {},

                    // ✅ Specialization filter
                    specialization && specialization !== 'All' ? { specialization } : {},

                    // ✅ File type filter
                    fileTypeConditions.length > 0 ? { OR: fileTypeConditions } : {},

                    // ✅ Date range filter
                    dateFilter ? { createdAt: { gte: dateFilter } } : {},
                ],
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        console.log(`API FETCH: Successfully retrieved ${resources.length} resources`);
        return NextResponse.json(resources);

    } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        console.error('API FETCH ERROR:', errorMsg);
        return NextResponse.json({
            error: 'Database Service Error',
            message: errorMsg,
        }, { status: 500 });
    }
}
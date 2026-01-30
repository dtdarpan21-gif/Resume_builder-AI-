import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// Helper to get user from token
async function getUser(request: NextRequest) {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) return null
    return verifyToken(token)
}

export async function GET(request: NextRequest) {
    try {
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const resumes = await prisma.resume.findMany({
            where: { userId: user.id },
            orderBy: { updatedAt: 'desc' }
        })

        return NextResponse.json(resumes)
    } catch (error) {
        console.error('API Error:', error)
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const body = await request.json()
        const { title, data, templateId } = body

        const resume = await prisma.resume.create({
            data: {
                title: title || 'Untitled Resume',
                data,
                templateId: templateId || 'modern',
                atsScore: body.atsScore || null,
                userId: user.id
            }
        })

        return NextResponse.json(resume)
    } catch (error) {
        console.error('API Error:', error)
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

async function getUser(request: NextRequest) {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) return null
    return verifyToken(token)
}

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const resume = await prisma.resume.findFirst({
            where: { id: params.id, userId: user.id }
        })

        if (!resume) return NextResponse.json({ error: 'Not found' }, { status: 404 })

        return NextResponse.json(resume)
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const body = await request.json()
        const { title, data, templateId } = body

        const resume = await prisma.resume.update({
            where: { id: params.id, userId: user.id },
            data: {
                title,
                data,
                templateId,
                atsScore: body.atsScore,
                updatedAt: new Date()
            }
        })

        return NextResponse.json(resume)
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        await prisma.resume.delete({
            where: { id: params.id, userId: user.id }
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

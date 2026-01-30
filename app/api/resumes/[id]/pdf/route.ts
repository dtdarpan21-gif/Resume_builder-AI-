import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { renderToStream } from '@react-pdf/renderer'
import { ResumeDocument } from '@/components/pdf/resume-document'
import React from 'react'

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

        const resumeData = typeof resume.data === 'string' ? JSON.parse(resume.data) : resume.data

        // Default customization if not provided in saved data (future proofing)
        const customization = {
            fontFamily: "Helvetica",
            fontSize: "10",
            lineHeight: "1.2",
            sectionSpacing: "15",
            margins: "20mm"
        }

        const stream = await renderToStream(
            React.createElement(ResumeDocument, {
                data: resumeData,
                customization: customization
            }) as any
        )

        return new NextResponse(stream as any, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="${resume.title.replace(/\s+/g, '_')}.pdf"`,
            },
        })
    } catch (error) {
        console.error('PDF Generation Error:', error)
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

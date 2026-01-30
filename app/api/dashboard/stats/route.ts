import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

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
            where: { userId: user.id }
        }) as any[]

        const totalResumes = resumes.length

        const successRate = totalResumes > 0
            ? Math.round((resumes.filter(r => (r.atsScore || 0) >= 70).length / totalResumes) * 100)
            : 0

        const suggestionsCount = await prisma.suggestion.count({
            where: { userId: user.id } as any
        })

        // Profile Strength calculation logic
        let totalCompleteness = 0
        let totalAtsScore = 0

        resumes.forEach(r => {
            const data = typeof r.data === 'string' ? JSON.parse(r.data) : r.data as any
            let filledSections = 0
            const sections = ['personal', 'experience', 'education', 'skills', 'projects']
            sections.forEach(sec => {
                const content = data[sec]
                if (content) {
                    if (Array.isArray(content) && content.length > 0) {
                        // For arrays, check if the first item has at least some data
                        const firstItem = content[0]
                        if (typeof firstItem === 'object' && Object.values(firstItem).some(v => v !== '')) {
                            filledSections++
                        }
                    }
                    else if (typeof content === 'object' && Object.keys(content).length > 2) {
                        // For objects like personal info, check if it has more than just default values
                        if (content.fullName || content.email) filledSections++
                    }
                }
            })
            totalCompleteness += (filledSections / sections.length) * 100
            totalAtsScore += (r.atsScore || 0)
        })

        const avgCompleteness = totalResumes > 0 ? totalCompleteness / totalResumes : 0
        const avgAtsScore = totalResumes > 0 ? totalAtsScore / totalResumes : 0

        // Final strength = weighted average of completeness and ATS score + small bonus for suggestions
        const suggestionBonus = Math.min(suggestionsCount * 2, 10)
        const profileStrength = totalResumes > 0
            ? Math.min(Math.round((avgCompleteness * 0.4) + (avgAtsScore * 0.5) + suggestionBonus), 100)
            : 0

        return NextResponse.json({
            totalResumes,
            successRate,
            aiSuggestions: suggestionsCount,
            profileStrength
        })
    } catch (error) {
        console.error('Stats API Error:', error)
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}

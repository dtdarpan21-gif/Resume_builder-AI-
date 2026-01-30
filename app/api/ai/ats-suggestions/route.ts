import { NextRequest, NextResponse } from 'next/server'
import { getATSSuggestions } from '@/lib/ai-services'

export async function POST(req: NextRequest) {
    try {
        const { experienceLevel, domain, resumeText } = await req.json()

        if (!experienceLevel || !domain) {
            return NextResponse.json({ error: 'Experience level and domain are required' }, { status: 400 })
        }

        const suggestions = await getATSSuggestions(experienceLevel, domain, resumeText)

        return NextResponse.json(suggestions)
    } catch (error) {
        console.error('ATS suggestions error:', error)
        return NextResponse.json(
            { error: 'Failed to generate suggestions. Please check your AI service logs.' },
            { status: 500 }
        )
    }
}

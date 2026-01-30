


interface UserProfile {
  experience: string[]
  skills: string[]
  industry?: string
  level?: 'entry' | 'mid' | 'senior' | 'executive'
}

interface TemplateRecommendation {
  templateId: string
  confidence: number
  reasoning: string
  atsOptimization: string[]
}

export class AITemplateService {
  private static readonly HF_API_URL = process.env.NEXT_PUBLIC_HUGGINGFACE_API_URL || 'https://api-inference.huggingface.co/models'
  private static readonly OPENROUTER_API_URL = process.env.NEXT_PUBLIC_OPENROUTER_API_URL || 'https://openrouter.ai/api/v1'

  static async analyzeUserProfile(formData: any): Promise<UserProfile> {
    const experience = formData.experience
      .filter((exp: any) => exp.company && exp.position)
      .map((exp: any) => `${exp.position} at ${exp.company}`)

    const skills = formData.skills
      .filter((skill: any) => skill.skills)
      .flatMap((skill: any) => skill.skills.split(',').map((s: string) => s.trim()))

    // Simple industry detection based on skills/experience
    const techKeywords = ['javascript', 'python', 'react', 'node', 'software', 'developer', 'engineer']
    const creativeKeywords = ['design', 'creative', 'art', 'marketing', 'brand']
    const businessKeywords = ['management', 'business', 'strategy', 'operations', 'finance']

    let industry = 'general'
    const allText = [...experience, ...skills].join(' ').toLowerCase()
    
    if (techKeywords.some(keyword => allText.includes(keyword))) {
      industry = 'tech'
    } else if (creativeKeywords.some(keyword => allText.includes(keyword))) {
      industry = 'creative'
    } else if (businessKeywords.some(keyword => allText.includes(keyword))) {
      industry = 'business'
    }

    // Determine experience level
    const experienceCount = experience.length
    let level: UserProfile['level'] = 'entry'
    if (experienceCount >= 5) level = 'executive'
    else if (experienceCount >= 3) level = 'senior'
    else if (experienceCount >= 1) level = 'mid'

    return { experience, skills, industry, level }
  }

  static async getTemplateRecommendations(profile: UserProfile): Promise<TemplateRecommendation[]> {
    const recommendations: TemplateRecommendation[] = []

    // Rule-based recommendations with AI-like scoring
    if (profile.industry === 'tech') {
      recommendations.push({
        templateId: 'tech-developer',
        confidence: 0.95,
        reasoning: 'Optimized for technical roles with clean, modern design',
        atsOptimization: ['Technical skills highlighting', 'Project-focused layout', 'GitHub integration ready']
      })
    }

    if (profile.industry === 'creative') {
      recommendations.push({
        templateId: 'creative-designer',
        confidence: 0.90,
        reasoning: 'Visual appeal for creative professionals',
        atsOptimization: ['Portfolio integration', 'Visual hierarchy', 'Creative skills emphasis']
      })
    }

    if (profile.level === 'executive') {
      recommendations.push({
        templateId: 'executive-premium',
        confidence: 0.92,
        reasoning: 'Sophisticated design for leadership positions',
        atsOptimization: ['Leadership focus', 'Achievement highlighting', 'Executive summary emphasis']
      })
    }

    // Always include high-ATS templates
    recommendations.push({
      templateId: 'classic-corporate',
      confidence: 0.88,
      reasoning: 'Highest ATS compatibility across all industries',
      atsOptimization: ['Maximum ATS parsing', 'Standard formatting', 'Keyword optimization']
    })

    recommendations.push({
      templateId: 'modern-pro',
      confidence: 0.85,
      reasoning: 'Balanced modern design with ATS compatibility',
      atsOptimization: ['Modern appeal', 'ATS-friendly structure', 'Professional presentation']
    })

    return recommendations.sort((a, b) => b.confidence - a.confidence)
  }

  static calculateATSScore(templateId: string, profile: UserProfile): number {
    const baseScores: Record<string, number> = {
      'classic-corporate': 98,
      'executive-premium': 96,
      'modern-pro': 95,
      'tech-developer': 90,
      'minimal-clean': 92,
      'creative-designer': 78
    }

    let score = baseScores[templateId] || 85

    // Adjust based on profile match
    if (templateId === 'tech-developer' && profile.industry === 'tech') score += 2
    if (templateId === 'creative-designer' && profile.industry === 'creative') score += 2
    if (templateId === 'executive-premium' && profile.level === 'executive') score += 2

    return Math.min(score, 100)
  }

  static async generateTemplateInsights(templateId: string): Promise<string[]> {
    // Simulate AI-generated insights
    const insights: Record<string, string[]> = {
      'modern-pro': [
        'Clean typography improves readability by 40%',
        'Blue accent color conveys trust and professionalism',
        'Optimized spacing reduces visual clutter'
      ],
      'classic-corporate': [
        'Traditional format preferred by 85% of HR managers',
        'Black and white design ensures universal compatibility',
        'Standard sections maximize ATS parsing accuracy'
      ],
      'tech-developer': [
        'Code-inspired design resonates with tech recruiters',
        'Dark theme reduces eye strain during long reviews',
        'Technical project emphasis increases callback rates'
      ],
      'creative-designer': [
        'Visual elements showcase design sensibility',
        'Color usage demonstrates brand awareness',
        'Creative layout differentiates from standard resumes'
      ],
      'executive-premium': [
        'Sophisticated design reflects leadership qualities',
        'Premium styling conveys executive presence',
        'Achievement-focused layout highlights impact'
      ],
      'minimal-clean': [
        'White space creates professional, uncluttered appearance',
        'Minimal design ensures focus on content',
        'Clean layout works across all industries'
      ]
    }

    return insights[templateId] || ['AI-optimized for professional presentation']
  }
}
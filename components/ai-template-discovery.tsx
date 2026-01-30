"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Check, Eye, Brain, Zap } from "lucide-react"
import { useResume } from "@/contexts/resume-context"
import { AITemplateService } from "@/lib/ai-template-service"

interface AITemplate {
  id: string
  name: string
  category: "Modern" | "Classic" | "Minimal" | "Creative" | "Tech" | "Executive"
  atsScore: number
  description: string
  useCase: string
  preview: string
  aiInsights?: string[]
  recommended?: boolean
  confidence?: number
}

interface AITemplateDiscoveryProps {
  formData?: any
}

const BASE_TEMPLATES: Omit<AITemplate, 'atsScore' | 'aiInsights' | 'recommended' | 'confidence'>[] = [
  {
    id: "modern-pro",
    name: "Modern Professional",
    category: "Modern",
    description: "Clean design with accent colors and modern typography",
    useCase: "Experienced professionals in corporate environments",
    preview: "Clean layout with blue accents"
  },
  {
    id: "classic-corporate",
    name: "Classic Corporate",
    category: "Classic", 
    description: "Traditional layout perfect for corporate environments",
    useCase: "Senior executives and traditional industries",
    preview: "Traditional black & white format"
  },
  {
    id: "minimal-clean",
    name: "Minimal Clean",
    category: "Minimal",
    description: "Simple and elegant with plenty of white space",
    useCase: "Fresh graduates and minimalist professionals",
    preview: "Clean white space design"
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    category: "Creative",
    description: "Bold and colorful for creative professionals",
    useCase: "Designers, artists, and creative roles",
    preview: "Colorful gradient design"
  },
  {
    id: "tech-developer",
    name: "Tech Developer",
    category: "Tech",
    description: "Modern tech-focused design with code-like elements",
    useCase: "Software developers and tech professionals",
    preview: "Code-inspired dark theme"
  },
  {
    id: "executive-premium",
    name: "Executive Premium",
    category: "Executive",
    description: "Sophisticated design for senior-level positions",
    useCase: "C-level executives and senior management",
    preview: "Premium sophisticated layout"
  }
]

export function AITemplateDiscovery({ formData }: AITemplateDiscoveryProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDiscovering, setIsDiscovering] = useState(false)
  const [templates, setTemplates] = useState<AITemplate[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const { setTemplate } = useResume()

  const handleDiscoverTemplates = async () => {
    if (!formData) return
    
    setIsDiscovering(true)
    
    try {
      // Analyze user profile
      const profile = await AITemplateService.analyzeUserProfile(formData)
      
      // Get AI recommendations
      const recommendations = await AITemplateService.getTemplateRecommendations(profile)
      
      // Enhance templates with AI data
      const enhancedTemplates = await Promise.all(
        BASE_TEMPLATES.map(async (template) => {
          const atsScore = AITemplateService.calculateATSScore(template.id, profile)
          const aiInsights = await AITemplateService.generateTemplateInsights(template.id)
          const recommendation = recommendations.find(r => r.templateId === template.id)
          
          return {
            ...template,
            atsScore,
            aiInsights,
            recommended: !!recommendation,
            confidence: recommendation?.confidence || 0
          }
        })
      )
      
      // Sort by recommendation confidence and ATS score
      const sortedTemplates = enhancedTemplates.sort((a, b) => {
        if (a.recommended && !b.recommended) return -1
        if (!a.recommended && b.recommended) return 1
        return (b.confidence || 0) - (a.confidence || 0) || b.atsScore - a.atsScore
      })
      
      setTemplates(sortedTemplates)
    } catch (error) {
      console.error('AI template discovery failed:', error)
      // Fallback to basic templates
      const fallbackTemplates = BASE_TEMPLATES.map(template => ({
        ...template,
        atsScore: 85,
        aiInsights: ['AI-optimized for professional presentation']
      }))
      setTemplates(fallbackTemplates)
    }
    
    setIsDiscovering(false)
  }

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId)
    setTemplate(templateId as any)
    setIsOpen(false)
  }

  const getATSBadge = (score: number) => {
    if (score >= 95) return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">High ATS</Badge>
    if (score >= 85) return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Good ATS</Badge>
    return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Fair ATS</Badge>
  }

  useEffect(() => {
    if (isOpen && formData) {
      handleDiscoverTemplates()
    }
  }, [isOpen, formData])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="flex items-center gap-2 hover:bg-primary/10"
        >
          <Sparkles className="w-4 h-4" />
          Multiple Templates
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            AI-Powered Template Discovery
          </DialogTitle>
        </DialogHeader>
        
        {isDiscovering ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-muted-foreground mb-2">Analyzing your profile...</p>
              <p className="text-xs text-muted-foreground">Discovering ATS-optimized templates with AI insights</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                  AI-Curated Templates
                </span>
              </div>
              <p className="text-xs text-blue-700 dark:text-blue-300">
                Templates analyzed and ranked based on your experience, skills, and industry for maximum ATS compatibility
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {templates.map((template) => (
                <Card key={template.id} className={`p-4 hover:shadow-lg transition-all relative ${
                  template.recommended ? 'ring-2 ring-primary/50 bg-primary/5' : ''
                }`}>
                  {template.recommended && (
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Pick
                      </Badge>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-foreground">{template.name}</h3>
                      {getATSBadge(template.atsScore)}
                    </div>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline">{template.category}</Badge>
                      <span className="text-xs text-muted-foreground">
                        ATS Score: {template.atsScore}%
                      </span>
                      {template.confidence && template.confidence > 0.8 && (
                        <Badge variant="secondary" className="text-xs">
                          {Math.round(template.confidence * 100)}% match
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">{template.description}</p>
                    
                    <div className="bg-muted p-3 rounded text-xs">
                      <strong>Best for:</strong> {template.useCase}
                    </div>
                    
                    {template.aiInsights && template.aiInsights.length > 0 && (
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-3 rounded text-xs border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center gap-1 mb-2">
                          <Brain className="w-3 h-3 text-blue-600" />
                          <strong className="text-blue-800 dark:text-blue-200">AI Insights:</strong>
                        </div>
                        <ul className="space-y-1 text-blue-700 dark:text-blue-300">
                          {template.aiInsights.slice(0, 2).map((insight, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-blue-500 mt-0.5">•</span>
                              {insight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <div className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded border flex items-center justify-center text-xs text-muted-foreground">
                      {template.preview}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => {/* Preview functionality */}}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleSelectTemplate(template.id)}
                      >
                        <Check className="w-3 h-3 mr-1" />
                        Select
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            
            <div className="text-center pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                Templates are AI-analyzed for ATS compatibility and tailored to your professional profile
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
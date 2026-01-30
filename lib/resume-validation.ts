export interface ValidationResult {
  isValid: boolean
  missingFields: string[]
  warnings: string[]
}

export function validateResumeData(formData: {
  personal: {
    fullName: string
    email: string
    mobile: string
    address: string
    about: string
  }
  experience: Array<{
    company: string
    position: string
    startDate: string
    endDate: string
    description: string
  }>
  education: Array<{
    institution: string
    degree: string
    field: string
    graduationDate: string
    details: string
  }>
  skills: Array<{
    category: string
    skills: string
  }>
  projects: Array<{
    title: string
    description: string
    technologies: string
    link: string
  }>
  certifications: Array<{
    name: string
    issuer: string
    date: string
    credentialId: string
  }>
  achievements: Array<{
    title: string
    description: string
  }>
}): ValidationResult {
  const missingFields: string[] = []
  const warnings: string[] = []

  // Required fields validation
  if (!formData.personal.fullName.trim()) {
    missingFields.push("Full Name")
  }
  
  if (!formData.personal.email.trim()) {
    missingFields.push("Email")
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.personal.email)) {
    warnings.push("Email format appears invalid")
  }
  
  if (!formData.personal.mobile.trim()) {
    missingFields.push("Mobile Number")
  }

  // Check if at least one experience entry is filled
  const hasExperience = formData.experience.some(exp => 
    exp.company.trim() && exp.position.trim()
  )
  if (!hasExperience) {
    missingFields.push("At least one work experience")
  }

  // Check if at least one education entry is filled
  const hasEducation = formData.education.some(edu => 
    edu.institution.trim() && edu.degree.trim()
  )
  if (!hasEducation) {
    missingFields.push("At least one education entry")
  }

  // Warnings for recommended sections
  const hasSkills = formData.skills.some(skill => 
    skill.category.trim() && skill.skills.trim()
  )
  if (!hasSkills) {
    warnings.push("Consider adding skills to make your resume more competitive")
  }

  if (!formData.personal.about.trim()) {
    warnings.push("A professional summary can help highlight your key strengths")
  }

  const hasProjects = formData.projects.some(project => 
    project.title.trim() && project.description.trim()
  )
  if (!hasProjects) {
    warnings.push("Projects can showcase your practical experience")
  }

  return {
    isValid: missingFields.length === 0,
    missingFields,
    warnings
  }
}

export function getCompletionPercentage(formData: any): number {
  const sections = [
    // Required sections (weight: 2)
    { completed: !!(formData.personal.fullName && formData.personal.email && formData.personal.mobile), weight: 2 },
    { completed: formData.experience.some((exp: any) => exp.company && exp.position), weight: 2 },
    { completed: formData.education.some((edu: any) => edu.institution && edu.degree), weight: 2 },
    
    // Optional sections (weight: 1)
    { completed: !!formData.personal.about, weight: 1 },
    { completed: formData.skills.some((skill: any) => skill.category && skill.skills), weight: 1 },
    { completed: formData.projects.some((project: any) => project.title && project.description), weight: 1 },
    { completed: formData.certifications.some((cert: any) => cert.name && cert.issuer), weight: 1 },
    { completed: formData.achievements.some((achievement: any) => achievement.title && achievement.description), weight: 1 }
  ]

  const totalWeight = sections.reduce((sum, section) => sum + section.weight, 0)
  const completedWeight = sections
    .filter(section => section.completed)
    .reduce((sum, section) => sum + section.weight, 0)

  return Math.round((completedWeight / totalWeight) * 100)
}
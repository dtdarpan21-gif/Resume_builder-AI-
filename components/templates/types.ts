export interface TemplateProps {
    data: {
        personal: {
            fullName: string
            email: string
            mobile: string
            address: string
            about: string
        }
        experience: any[]
        education: any[]
        skills: any[]
        projects: any[]
        certifications: any[]
        achievements: any[]
    }
    customization: {
        template: string
        headingColor: string
        contentColor: string
        fontFamily: string
        fontSize?: string
        lineHeight?: string
    }
}

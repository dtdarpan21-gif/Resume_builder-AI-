import { TemplateProps } from "./types"

export function ModernTemplate({ data, customization }: TemplateProps) {
    const { personal, experience, education, skills, projects, certifications, achievements } = data

    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="border-b-4 border-primary pb-6">
                <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: customization.headingColor }}>
                    {personal.fullName || "Your Full Name"}
                </h1>
                <div className="mt-2 text-sm space-x-2" style={{ color: customization.contentColor }}>
                    <span>{personal.email}</span>
                    {personal.mobile && <span>• {personal.mobile}</span>}
                    {personal.address && <span>• {personal.address}</span>}
                </div>
            </header>

            {/* About */}
            {personal.about && (
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-3" style={{ color: customization.headingColor }}>
                        Professional Summary
                    </h2>
                    <p className="whitespace-pre-wrap">{personal.about}</p>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && experience[0].company && (
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: customization.headingColor }}>
                        Work Experience
                    </h2>
                    <div className="space-y-6">
                        {experience.map((exp: any, i: number) => (
                            <div key={i} className="group">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="text-lg font-bold">{exp.position}</h3>
                                    <span className="text-sm font-medium">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="text-md font-semibold text-primary">{exp.company}</div>
                                <p className="mt-2 text-sm whitespace-pre-wrap">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills?.length > 0 && skills[0].skills && (
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-3" style={{ color: customization.headingColor }}>
                        Technical Skills
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        {skills.map((s: any, i: number) => (
                            <div key={i}>
                                <span className="font-bold">{s.category}: </span>
                                <span>{s.skills}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && education[0].institution && (
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: customization.headingColor }}>
                        Education
                    </h2>
                    <div className="space-y-4">
                        {education.map((edu: any, i: number) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-lg">{edu.degree} in {edu.field}</h3>
                                    <span className="text-sm">{edu.graduationDate}</span>
                                </div>
                                <div className="text-md">{edu.institution}</div>
                                {edu.details && <p className="text-sm mt-1">{edu.details}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects?.length > 0 && projects[0].title && (
                <section>
                    <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: customization.headingColor }}>
                        Key Projects
                    </h2>
                    <div className="space-y-4">
                        {projects.map((proj: any, i: number) => (
                            <div key={i}>
                                <div className="flex justify-between">
                                    <h3 className="font-bold">{proj.title}</h3>
                                    {proj.link && <span className="text-sm text-blue-600 underline">{proj.link}</span>}
                                </div>
                                <p className="text-xs font-mono mb-1">{proj.technologies}</p>
                                <p className="text-sm">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

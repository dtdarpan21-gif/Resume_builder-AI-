import { TemplateProps } from "./types"

export function ClassicTemplate({ data, customization }: TemplateProps) {
    const { personal, experience, education, skills } = data

    return (
        <div className="space-y-6 text-center">
            <header className="border-b-2 border-black pb-4">
                <h1 className="text-3xl font-serif uppercase tracking-widest">{personal.fullName || "Your Full Name"}</h1>
                <div className="text-sm font-serif mt-1">
                    {personal.address} | {personal.mobile} | {personal.email}
                </div>
            </header>

            <section className="text-left">
                <h2 className="text-lg font-serif font-bold border-b border-gray-300 mb-2 uppercase">Experience</h2>
                {experience?.map((exp: any, i: number) => (
                    <div key={i} className="mb-4">
                        <div className="flex justify-between font-bold">
                            <span>{exp.company}</span>
                            <span>{exp.startDate} - {exp.endDate}</span>
                        </div>
                        <div className="italic">{exp.position}</div>
                        <p className="text-sm mt-1">{exp.description}</p>
                    </div>
                ))}
            </section>

            <section className="text-left">
                <h2 className="text-lg font-serif font-bold border-b border-gray-300 mb-2 uppercase">Education</h2>
                {education?.map((edu: any, i: number) => (
                    <div key={i} className="mb-2">
                        <div className="flex justify-between font-bold">
                            <span>{edu.institution}</span>
                            <span>{edu.graduationDate}</span>
                        </div>
                        <div>{edu.degree} in {edu.field}</div>
                    </div>
                ))}
            </section>
        </div>
    )
}

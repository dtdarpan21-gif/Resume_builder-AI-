import { TemplateProps } from "./types"

export function MinimalTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 border-l-2 border-slate-200">Minimal: {data.personal.fullName}</div>
}

export function CreativeTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 bg-purple-50 rounded-xl">Creative: {data.personal.fullName}</div>
}

export function TechTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 font-mono bg-black text-green-400">Tech: {data.personal.fullName}</div>
}

export function ExecutiveTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 shadow-xl border border-gold">Executive: {data.personal.fullName}</div>
}

import { TemplateProps } from "./types"
export function MinimalTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 border-l-2 border-slate-200">Minimal Template: {data.personal.fullName}</div>
}

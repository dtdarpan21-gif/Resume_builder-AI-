import { TemplateProps } from "./types"
export function ExecutiveTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 shadow-xl border border-zinc-200">Executive Template: {data.personal.fullName}</div>
}

import { TemplateProps } from "./types"
export function TechTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 font-mono bg-zinc-900 text-green-400">Tech Template: {data.personal.fullName}</div>
}

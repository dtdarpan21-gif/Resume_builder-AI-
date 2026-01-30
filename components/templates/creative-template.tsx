import { TemplateProps } from "./types"
export function CreativeTemplate({ data, customization }: TemplateProps) {
    return <div className="p-4 bg-purple-50 rounded-xl">Creative Template: {data.personal.fullName}</div>
}

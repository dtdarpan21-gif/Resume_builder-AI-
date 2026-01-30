"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { getResumeApi } from "@/lib/resume-api"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, Download, Settings, Type, Layout, Maximize } from "lucide-react"
import { AuthenticatedHeader } from "@/components/authenticated-header"
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer"
import { ResumeDocument } from "@/components/pdf/resume-document"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ExportResumePage() {
    const params = useParams()
    const router = useRouter()
    const resumeId = params.id as string

    const [resume, setResume] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [customization, setCustomization] = useState({
        fontFamily: "Helvetica",
        fontSize: "10",
        lineHeight: "1.2",
        sectionSpacing: "15",
        margins: "20mm"
    })

    useEffect(() => {
        const loadResume = async () => {
            try {
                const data = await getResumeApi(resumeId)
                setResume(data)
            } catch (error) {
                console.error("Failed to load resume:", error)
                router.push("/dashboard")
            } finally {
                setLoading(false)
            }
        }
        loadResume()
    }, [resumeId])

    if (loading || !resume) return <div className="p-8 text-center">Loading Resume Data...</div>

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-black">
            <AuthenticatedHeader />

            <div className="flex flex-col h-[calc(100vh-64px)]">
                {/* Toolbar */}
                <div className="bg-white dark:bg-slate-900 border-b border-border p-4 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" onClick={() => router.back()}>
                            <ChevronLeft className="w-4 h-4 mr-2" />
                            Back to Editor
                        </Button>
                        <h1 className="font-bold text-xl">Export "{resume.title}"</h1>
                    </div>
                    <PDFDownloadLink
                        document={<ResumeDocument data={resume.data} customization={customization} />}
                        fileName={`${resume.title.replace(/\s+/g, '_')}.pdf`}
                    >
                        {({ loading }) => (
                            <Button disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8">
                                <Download className="w-4 h-4 mr-2" />
                                {loading ? "Preparing PDF..." : "Download ATS PDF"}
                            </Button>
                        )}
                    </PDFDownloadLink>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar: Customization */}
                    <div className="w-80 border-r border-border bg-white dark:bg-slate-900 overflow-y-auto p-6 space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-2">
                                <Type className="w-5 h-5" />
                                <span>Typography</span>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Font Family</label>
                                <Select
                                    value={customization.fontFamily}
                                    onValueChange={(val) => setCustomization(prev => ({ ...prev, fontFamily: val }))}
                                >
                                    <SelectTrigger className="rounded-xl">
                                        <SelectValue placeholder="Select Font" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Helvetica">Helvetica (Sans-Serif)</SelectItem>
                                        <SelectItem value="Times-Roman">Times New Roman (Serif)</SelectItem>
                                        <SelectItem value="Courier">Courier (Monospace)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Font Size ({customization.fontSize}pt)</label>
                                </div>
                                <Slider
                                    value={[parseInt(customization.fontSize)]}
                                    min={8}
                                    max={14}
                                    step={0.5}
                                    onValueChange={(val) => setCustomization(prev => ({ ...prev, fontSize: val[0].toString() }))}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-2">
                                <Layout className="w-5 h-5" />
                                <span>Layout & Spacing</span>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Line Height ({customization.lineHeight})</label>
                                </div>
                                <Slider
                                    value={[parseFloat(customization.lineHeight)]}
                                    min={1}
                                    max={2}
                                    step={0.1}
                                    onValueChange={(val) => setCustomization(prev => ({ ...prev, lineHeight: val[0].toString() }))}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Section Spacing ({customization.sectionSpacing}px)</label>
                                </div>
                                <Slider
                                    value={[parseInt(customization.sectionSpacing)]}
                                    min={5}
                                    max={40}
                                    step={1}
                                    onValueChange={(val) => setCustomization(prev => ({ ...prev, sectionSpacing: val[0].toString() }))}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Margins</label>
                                <Select
                                    value={customization.margins}
                                    onValueChange={(val) => setCustomization(prev => ({ ...prev, margins: val }))}
                                >
                                    <SelectTrigger className="rounded-xl">
                                        <SelectValue placeholder="Select Margin" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="10mm">Narrow (10mm)</SelectItem>
                                        <SelectItem value="20mm">Standard (20mm)</SelectItem>
                                        <SelectItem value="25mm">Wide (25mm)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <Card className="p-4 bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800 rounded-2xl">
                            <p className="text-xs text-amber-800 dark:text-amber-400">
                                <strong>ATS Tip:</strong> Stick to standard fonts like Helvetica or Times New Roman and keep font size between 10pt and 12pt for best parsing.
                            </p>
                        </Card>
                    </div>

                    {/* Preview Panel */}
                    <div className="flex-1 bg-slate-200 dark:bg-black/50 p-8 flex justify-center overflow-auto">
                        <div className="w-full max-w-4xl h-full shadow-2xl bg-white rounded-lg overflow-hidden">
                            <PDFViewer width="100%" height="100%" showToolbar={false} className="border-none">
                                <ResumeDocument data={resume.data} customization={customization} />
                            </PDFViewer>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

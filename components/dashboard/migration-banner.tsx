"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UploadCloud, X, Loader2, CheckCircle } from "lucide-react"
import { getAllResumes } from "@/lib/resume-storage"
import { createResume } from "@/lib/resume-api"

export function MigrationBanner({ onMigrated }: { onMigrated: () => void }) {
    const [localResumes, setLocalResumes] = useState<any[]>([])
    const [isMigrating, setIsMigrating] = useState(false)
    const [isDone, setIsDone] = useState(false)
    const [show, setShow] = useState(false)

    useEffect(() => {
        const local = getAllResumes()
        if (local.length > 0) {
            setLocalResumes(local)
            setShow(true)
        }
    }, [])

    const handleMigrate = async () => {
        setIsMigrating(true)
        try {
            for (const resume of localResumes) {
                await createResume({
                    title: resume.title,
                    data: resume.data,
                    templateId: resume.templateId || "modern"
                })
            }
            localStorage.removeItem("resumes_data")
            setIsDone(true)
            setTimeout(() => {
                setShow(false)
                onMigrated()
            }, 2000)
        } catch (error) {
            console.error("Migration failed:", error)
        } finally {
            setIsMigrating(false)
        }
    }

    if (!show) return null

    return (
        <Card className="mb-8 p-6 bg-indigo-600 text-white border-none rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <UploadCloud className="w-32 h-32" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-2xl">
                        <UploadCloud className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Import Existing Resumes?</h3>
                        <p className="text-indigo-100 text-sm">We found {localResumes.length} resumes on this device. Sync them to your account to access them anywhere.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setShow(false)}
                        variant="ghost"
                        className="text-white hover:bg-white/10"
                    >
                        Later
                    </Button>
                    <Button
                        onClick={handleMigrate}
                        disabled={isMigrating || isDone}
                        className="bg-white text-indigo-600 hover:bg-slate-100 font-bold px-6 rounded-xl"
                    >
                        {isMigrating ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Importing...
                            </>
                        ) : isDone ? (
                            <>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Done!
                            </>
                        ) : (
                            "Import Now"
                        )}
                    </Button>
                </div>
            </div>
        </Card>
    )
}

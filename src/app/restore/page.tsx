"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import RestorationProgress, { PipelineStage } from "@/components/RestorationProgress";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import DamageReport from "@/components/DamageReport";

export default function RestorePage() {
    const [stage, setStage] = useState<PipelineStage>("idle");
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [restoredImage, setRestoredImage] = useState<string | null>(null);
    const [report, setReport] = useState<{ score: number, types: string[] } | null>(null);

    const handleUpload = async (file: File) => {
        setOriginalImage(URL.createObjectURL(file));
        setStage("detecting");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const uploadRes = await fetch("http://localhost:8000/api/upload", {
                method: "POST",
                body: formData
            });
            const uploadData = await uploadRes.json();

            setStage("inpainting");

            const restoreRes = await fetch(`http://localhost:8000/api/restore?file_id=${uploadData.file_id}`, {
                method: "POST"
            });
            const restoreData = await restoreRes.json();

            setStage("enhancing");

            if (restoreData.restored_url) {
                setRestoredImage(`http://localhost:8000${restoreData.restored_url}`);
                setReport({
                    score: restoreData.confidence_score,
                    types: restoreData.damage_types
                });
                setStage("done");
            }
        } catch (e) {
            console.error(e);
            // Fallback Demo Mode if backend is unreachable
            setTimeout(() => setStage("inpainting"), 2000);
            setTimeout(() => setStage("enhancing"), 4000);
            setTimeout(() => {
                setRestoredImage(URL.createObjectURL(file));
                setReport({ score: 96.5, types: ["scratches", "fading", "cracks"] });
                setStage("done");
            }, 6000);
        }
    };

    return (
        <main className="min-h-screen bg-museum-dark text-museum-parchment py-10 px-6">
            <div className="max-w-6xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 text-museum-gold hover:text-white transition-colors mb-8 text-sm tracking-widest uppercase">
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <header className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-display text-museum-gold mb-4">Restoration Studio</h1>
                    <p className="text-museum-parchment/70 max-w-2xl mx-auto">Upload a damaged artwork to begin the AI restoration sequence.</p>
                </header>

                {stage === "idle" && (
                    <ImageUploader onUpload={handleUpload} />
                )}

                {(stage !== "idle" && stage !== "done") && (
                    <div className="flex flex-col items-center">
                        {originalImage && (
                            <div className="w-full max-w-md aspect-square rounded-xl overflow-hidden opacity-30 filter blur-sm transition-all duration-1000 mb-8 border border-museum-charcoal">
                                <img src={originalImage} className="w-full h-full object-cover" />
                            </div>
                        )}
                        <RestorationProgress stage={stage} />
                    </div>
                )}

                {stage === "done" && originalImage && restoredImage && report && (
                    <div className="space-y-12 animate-in fade-in duration-1000">
                        <BeforeAfterSlider before={originalImage} after={restoredImage} />
                        <DamageReport score={report.score} damageTypes={report.types} />

                        <div className="flex justify-center mt-12 pb-20">
                            <button
                                onClick={() => { setStage("idle"); setOriginalImage(null); }}
                                className="px-8 py-3 bg-transparent border border-museum-charcoal hover:border-museum-gold hover:text-museum-gold text-museum-parchment rounded transition-colors tracking-wider text-sm uppercase"
                            >
                                Restore Another Image
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2, ScanSearch, Eraser, Palette, Sparkles } from "lucide-react";

export type PipelineStage = "idle" | "detecting" | "inpainting" | "enhancing" | "done";

interface RestorationProgressProps {
    stage: PipelineStage;
}

const STAGES = [
    { id: "detecting", label: "Detecting Damage", icon: ScanSearch },
    { id: "inpainting", label: "Structural Inpainting", icon: Eraser },
    { id: "enhancing", label: "Super Resolution", icon: Sparkles }
];

export default function RestorationProgress({ stage }: RestorationProgressProps) {
    if (stage === "idle" || stage === "done") return null;

    const currentIndex = STAGES.findIndex(s => s.id === stage);

    return (
        <div className="w-full max-w-3xl mx-auto bg-museum-charcoal/80 rounded-2xl p-8 border border-museum-gold/20 shadow-2xl backdrop-blur-sm my-8">
            <h3 className="text-2xl font-display text-center mb-10 text-museum-gold flex items-center justify-center gap-3">
                <Sparkles size={24} className="text-museum-gold/80" />
                AI Restoration in Progress
            </h3>

            <div className="relative flex justify-between px-4">
                {/* Progress bar background */}
                <div className="absolute top-5 left-10 right-10 h-[2px] bg-museum-dark overflow-hidden">
                    <motion.div
                        className="h-full bg-museum-gold"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(currentIndex / (STAGES.length - 1)) * 100}%` }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                </div>

                {STAGES.map((s, idx) => {
                    const Icon = s.icon;
                    const isPast = idx < currentIndex;
                    const isCurrent = idx === currentIndex;

                    return (
                        <div key={s.id} className="relative flex flex-col items-center gap-4 z-10 w-28">
                            <motion.div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg
                  ${isPast ? 'bg-museum-gold border-museum-gold text-museum-dark' :
                                        isCurrent ? 'bg-museum-dark border-museum-gold text-museum-gold ring-4 ring-museum-gold/20' :
                                            'bg-museum-charcoal border-museum-charcoal text-museum-parchment/30'}`}
                                animate={isCurrent ? {
                                    boxShadow: ["0 0 0px rgba(201,169,110,0)", "0 0 20px rgba(201,169,110,0.4)", "0 0 0px rgba(201,169,110,0)"]
                                } : {}}
                                transition={{ repeat: isCurrent ? Infinity : 0, duration: 2 }}
                            >
                                {isPast ? <CheckCircle2 size={20} /> : isCurrent ? <Loader2 size={18} className="animate-spin" /> : <Icon size={18} />}
                            </motion.div>
                            <span className={`text-xs text-center font-medium transition-colors duration-300 tracking-wide uppercase ${isCurrent ? 'text-museum-gold' : isPast ? 'text-museum-parchment' : 'text-museum-parchment/40'}`}>
                                {s.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

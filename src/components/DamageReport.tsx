"use client";

import { ShieldCheck, Crosshair, AlertTriangle, FileSearch } from "lucide-react";

interface DamageReportProps {
    score: number;
    damageTypes: string[];
}

export default function DamageReport({ score, damageTypes }: DamageReportProps) {
    return (
        <div className="w-full max-w-2xl mx-auto rounded-xl border border-museum-charcoal bg-museum-charcoal/20 p-6 shadow-xl overflow-hidden relative">
            <div className="absolute -right-12 -top-12 opacity-5 pointer-events-none">
                <ShieldCheck size={180} />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                <div className="flex-shrink-0 flex flex-col items-center justify-center p-4 bg-museum-dark rounded-lg border border-museum-gold/20 min-w-[140px]">
                    <span className="text-sm font-medium text-museum-parchment/60 mb-2 uppercase tracking-wide">Confidence</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-display text-museum-gold">{score.toFixed(1)}</span>
                        <span className="text-xl text-museum-gold/70">%</span>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <h4 className="flex items-center gap-2 text-lg font-display text-museum-parchment mb-4 pb-2 border-b border-museum-charcoal">
                        <FileSearch size={18} className="text-museum-gold" />
                        Restoration Analysis
                    </h4>

                    <ul className="space-y-3">
                        {damageTypes.map((dt, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-sm text-museum-parchment/80 bg-museum-dark/50 p-2.5 rounded border border-white/5">
                                <AlertTriangle size={14} className="text-amber-500" />
                                <span className="capitalize">{dt.replace("_", " ")}</span>
                                <span className="ml-auto text-xs bg-museum-charcoal px-2 py-0.5 rounded text-white/50">Restored</span>
                            </li>
                        ))}
                        {damageTypes.length === 0 && (
                            <li className="text-sm text-museum-parchment/50 italic">No specific damage types detected.</li>
                        )}
                    </ul>

                    <div className="mt-6 flex justify-end gap-3">
                        <button className="text-xs px-4 py-2 border border-museum-charcoal hover:border-museum-gold/50 rounded transition-colors text-museum-parchment/80">
                            Download PDF Report
                        </button>
                        <button className="text-xs px-4 py-2 bg-museum-gold text-museum-dark font-medium rounded hover:bg-white transition-colors">
                            Save Full Resolution
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

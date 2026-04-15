"use client";

import { useState, useRef } from "react";
import { GripVertical } from "lucide-react";

export default function BeforeAfterSlider({ before, after }: { before: string, after: string }) {
    const [position, setPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = "touches" in e
            ? e.touches[0].clientX - rect.left
            : (e as React.MouseEvent).clientX - rect.left;
        const pos = Math.min(Math.max((x / rect.width) * 100, 0), 100);
        setPosition(pos);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        handleMouseMove(e);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-[600px] overflow-hidden cursor-ew-resize select-none border border-museum-charcoal rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/5"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
        >
            <img src={after} className="absolute inset-0 w-full h-full object-contain bg-museum-charcoal/50" alt="Restored Artwork" draggable={false} />

            <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
                <img src={before} className="absolute inset-0 w-full h-[600px] object-contain bg-museum-dark" alt="Original Damaged Artwork" draggable={false} />
            </div>

            <div className="absolute top-0 bottom-0 w-0.5 bg-museum-gold/80 shadow-[0_0_15px_rgba(201,169,110,0.6)] z-10" style={{ left: `${position}%`, transform: 'translateX(-50%)' }}>
                <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-museum-dark border-2 border-museum-gold rounded-full shadow-2xl flex items-center justify-center text-museum-gold transition-transform hover:scale-110">
                    <GripVertical size={20} />
                </div>
            </div>

            <div className="absolute top-4 left-4 bg-black/70 text-museum-parchment text-xs font-bold px-3 py-1.5 rounded tracking-wider backdrop-blur-sm border border-white/10 uppercase z-20">Original</div>
            <div className="absolute top-4 right-4 bg-museum-gold text-museum-dark text-xs font-bold px-3 py-1.5 rounded tracking-wider shadow-lg uppercase z-20">Restored</div>
        </div>
    );
}

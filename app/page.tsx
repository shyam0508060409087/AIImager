import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, History } from "lucide-react";

export default function Home() {
    return (
        <main className="min-h-screen bg-museum-dark text-museum-parchment flex flex-col items-center">
            {/* Navbar */}
            <nav className="w-full flex justify-between items-center px-10 py-6 border-b border-museum-charcoal">
                <h1 className="font-display text-2xl tracking-widest text-museum-gold">RESTOR<span className="text-museum-parchment">AI</span></h1>
                <div className="flex gap-6 text-sm tracking-wide">
                    <Link href="/gallery" className="hover:text-museum-gold transition-colors">GALLERY</Link>
                    <span className="hover:text-museum-gold transition-colors cursor-not-allowed opacity-50">ABOUT</span>
                </div>
            </nav>

            {/* Hero */}
            <section className="flex-1 flex flex-col items-center justify-center text-center px-6 mt-20 max-w-4xl">
                <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-museum-gold/30 bg-museum-gold/10 text-museum-gold text-xs tracking-widest font-medium uppercase">
                    <Sparkles size={14} /> The AI Art Restoration Engine
                </div>

                <h2 className="font-display text-5xl md:text-7xl mb-8 leading-tight">
                    Every artifact deserves <br /> <span className="text-museum-gold italic">a second life.</span>
                </h2>

                <p className="text-lg md:text-xl text-museum-parchment/70 mb-12 max-w-2xl leading-relaxed">
                    Where history meets intelligence. We use generative AI to detect damage, intelligently inpaint missing regions, and restore the original glory of historical artworks in seconds.
                </p>

                <div className="flex gap-4">
                    <Link href="/restore" className="flex items-center gap-2 px-8 py-4 bg-museum-gold text-museum-dark font-medium text-lg rounded hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(201,169,110,0.5)]">
                        Start Restoration <ArrowRight size={20} />
                    </Link>
                    <Link href="/gallery" className="flex items-center gap-2 px-8 py-4 bg-transparent border border-museum-charcoal hover:border-museum-gold/50 text-museum-parchment/90 font-medium text-lg rounded transition-colors">
                        View Gallery
                    </Link>
                </div>
            </section>

            {/* Features Grid */}
            <section className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-24 mt-auto">
                <div className="flex flex-col items-center text-center p-6 border border-museum-charcoal/50 rounded-xl bg-museum-charcoal/20 backdrop-blur-sm shadow-xl">
                    <ShieldCheck size={32} className="text-museum-gold mb-4" />
                    <h3 className="text-lg font-display mb-2">Preservation First</h3>
                    <p className="text-sm text-museum-parchment/60">Non-destructive digital restoration preserving original composition.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 border border-museum-charcoal/50 rounded-xl bg-museum-charcoal/20 backdrop-blur-sm shadow-xl">
                    <History size={32} className="text-museum-gold mb-4" />
                    <h3 className="text-lg font-display mb-2">Seconds, Not Months</h3>
                    <p className="text-sm text-museum-parchment/60">Bypass extremely slow manual restoration processes using efficient AI pipelines.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6 border border-museum-charcoal/50 rounded-xl bg-museum-charcoal/20 backdrop-blur-sm shadow-xl">
                    <Sparkles size={32} className="text-museum-gold mb-4" />
                    <h3 className="text-lg font-display mb-2">Pixel-Perfect Scale</h3>
                    <p className="text-sm text-museum-parchment/60">Real-ESRGAN super resolution ensures output is museum-display quality.</p>
                </div>
            </section>
        </main>
    );
}

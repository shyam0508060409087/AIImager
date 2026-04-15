import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function GalleryPage() {
    const SAMPLES = [
        { title: "Mona Lisa (Craquelure Example)", type: "Painting", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/402px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg" },
        { title: "Vintage War Photo (Faded)", type: "Photograph", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/The_survivors_of_the_1st_Battalion%2C_The_Cameronians_%28Scottish_Rifles%29_at_Vimy_Ridge%2C_after_the_Battle_of_the_Somme%2C_1916.jpg/640px-The_survivors_of_the_1st_Battalion%2C_The_Cameronians_%28Scottish_Rifles%29_at_Vimy_Ridge%2C_after_the_Battle_of_the_Somme%2C_1916.jpg" },
        { title: "Damaged Document (Stains)", type: "Document", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Constitution_of_the_United_States%2C_page_1.jpg/452px-Constitution_of_the_United_States%2C_page_1.jpg" }
    ];

    return (
        <main className="min-h-screen bg-museum-dark text-museum-parchment py-10 px-6">
            <div className="max-w-6xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 text-museum-gold hover:text-white transition-colors mb-8 text-sm tracking-widest uppercase">
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <header className="mb-16 border-b border-museum-charcoal pb-8">
                    <h1 className="text-4xl md:text-5xl font-display text-museum-gold mb-4">Sample Artwork Archive</h1>
                    <p className="text-museum-parchment/70 max-w-2xl">Select a damaged artifact from the archive to restore instantly without uploading.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SAMPLES.map((sample, idx) => (
                        <div key={idx} className="group flex flex-col items-start border border-museum-charcoal rounded-xl overflow-hidden hover:border-museum-gold/50 transition-colors bg-museum-charcoal/10 pb-6 relative">
                            <div className="w-full h-64 bg-black overflow-hidden relative">
                                <img src={sample.url} alt={sample.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                                <div className="absolute top-3 left-3 bg-museum-dark/80 text-museum-gold text-xs px-2 py-1 rounded backdrop-blur border border-museum-charcoal/50">
                                    {sample.type}
                                </div>
                            </div>
                            <div className="px-6 mt-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-display mb-2">{sample.title}</h3>
                                <p className="text-sm text-museum-parchment/50 flex-1 mb-6">Historical artifact exhibiting standard aging degradation patterns.</p>
                                <Link href={`/restore`} className="inline-flex items-center gap-2 text-sm text-museum-gold hover:text-white transition-colors tracking-wide uppercase font-medium">
                                    Load in Studio <ArrowLeft className="rotate-180" size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}

import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: '--font-dm-sans' });
const cormorant = Cormorant_Garamond({
    weight: ['400', '500', '600', '700'],
    subsets: ["latin"],
    variable: '--font-cormorant'
});

export const metadata: Metadata = {
    title: "RestorAI | AI Art Restoration",
    description: "The AI Art Restoration Engine. Where history meets intelligence.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${dmSans.variable} ${cormorant.variable} font-sans bg-museum-dark text-museum-parchment antialiased`}>
                {children}
            </body>
        </html>
    );
}

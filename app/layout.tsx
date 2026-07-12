import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "JobHub AI – AI-Powered Job Aggregator",
        template: "%s | JobHub AI",
    },
    description:
        "Find your perfect job with AI-powered matching. JobHub aggregates thousands of listings from LinkedIn, Indeed, JobStreet and more.",
    keywords: ["jobs", "AI matching", "remote work", "career", "job search"],
    authors: [{ name: "JobHub AI" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        url: process.env.NEXT_PUBLIC_APP_URL,
        title: "JobHub AI – AI-Powered Job Aggregator",
        description:
            "Find your perfect job with AI-powered matching across 50k+ daily listings.",
        siteName: "JobHub AI",
    },
    twitter: {
        card: "summary_large_image",
        title: "JobHub AI",
        description: "AI-powered job search platform",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
    },
};

export const viewport: Viewport = {
    themeColor: "#00D4AA",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <body className="font-sans antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}

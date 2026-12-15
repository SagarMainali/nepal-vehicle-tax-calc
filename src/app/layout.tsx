import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans, Noto_Sans_Devanagari } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const notoSans = Noto_Sans({
    variable: "--font-noto-sans",
    subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
    variable: "--font-noto-devanagari",
    subsets: ["devanagari"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: "Nepal Bluebook Renewal & Vehicle Tax Calculator (FY 2083/84)",
        template: `%s | ${SITE_NAME}`,
    },
    description:
        "Calculate exact Nepal bluebook renewal costs, annual vehicle tax, late fines, and third-party insurance for bikes, cars, and EVs across all 7 provinces.",
    manifest: '/site.webmanifest',
    keywords: [
        "nepal bluebook calculator",
        "bluebook renewal calculator nepal",
        "vehicle tax calculator nepal",
        "bluebook fine calculator nepal",
        "bike tax nepal",
        "ev vehicle tax nepal",
    ],
    openGraph: {
        title: "Nepal Bluebook Renewal & Vehicle Tax Calculator (2083/84)",
        description:
            "Calculate exact Nepal bluebook renewal costs, annual vehicle tax, late fines, and third-party insurance for bikes, cars, and EVs across all 7 provinces.",
        url: SITE_URL,
        siteName: SITE_NAME,
        locale: "en_NP",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Nepal Bluebook Renewal & Vehicle Tax Calculator (2083/84)",
        description:
            "Calculate exact Nepal bluebook renewal costs, annual vehicle tax, late fines, and third-party insurance for bikes, cars, and EVs across all 7 provinces.",
    },
    alternates: {
        canonical: "/",
    },
    verification: {
        google: "pPZ0z6IZL-W1sb1v3v7boe8bgToW3wsAF_ZOwQfea7M",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en-NP"
            className={`${notoSans.variable} ${notoDevanagari.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col bg-zinc-50 font-sans text-foreground">
                <header className="border-b bg-card">
                    <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
                        <Link href="/" className="font-heading text-sm font-semibold tracking-tight">
                            Nepal Bluebook Calculator
                        </Link>
                        <p className="text-xs text-muted-foreground">
                            FY 2083/84
                        </p>
                    </div>
                </header>
                {children}
                <SiteFooter />
            </body>
        </html>
    );
}

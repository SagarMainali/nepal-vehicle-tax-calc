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
        default: "Nepal Bluebook Renewal & Fine Calculator (FY 2083/84)",
        template: `%s | ${SITE_NAME}`,
    },
    description:
        "Calculate Nepal provincial bluebook tax, late fines, renewal fees, and third-party insurance for FY 2083/84 — all 7 provinces, petrol and EV.",
    openGraph: {
        title: "Nepal Bluebook Renewal & Fine Calculator (FY 2083/84)",
        description:
            "Instant NPR estimate for vehicle tax, grace-period fines, renewal, and insurance across Nepal’s provinces.",
        url: "/",
        siteName: SITE_NAME,
        locale: "en_NP",
        type: "website",
    },
    alternates: {
        canonical: "/",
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

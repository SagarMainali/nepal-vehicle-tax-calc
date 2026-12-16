import { Suspense } from "react";
import { AdSlot } from "@/components/AdSlot";
import { BluebookCalculator } from "@/components/BluebookCalculator";
import { SeoFaq } from "@/components/SeoFaq";
import { faqJsonLd } from "@/lib/faqJsonLd";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/site"

const homeFaqs = [
    {
        question: "How is Nepal bluebook renewal tax calculated?",
        answer: "Base annual tax slabs and renewal fees are compiled for all 7 provinces using engine CC, EV motor power, or (in Madhesh) EV purchase price. Bagmati Province late penalties follow current billing rules, while penalties for other provinces are estimated from provincial transport acts alongside Nepal Insurance Authority third-party insurance.",
    },
    {
        question: "What is the fiscal-year grace period trap?",
        answer: "In provinces like Bagmati, Koshi, and Lumbini, the penalty-free window ends at Ashar end even if 90 days have not passed. A Jestha expiry can become overdue on Shrawan 1. The timeline highlights your expiry date, actual deadline, and raw 90-day mark.",
    },
    {
        question: "Is this an official Yatayat payment portal?",
        answer: "No. This is an unofficial planning and estimation tool based on Provincial Finance Acts 2083 and the Nepal Insurance Authority Motor Tariff. Always confirm your final payable total at your local Yatayat office or authorised payment channel.",
    },
];

export const metadata: Metadata = {
    title: "Nepal Bluebook Renewal & Vehicle Tax Calculator (FY 2083/84)",
    description:
        "Calculate exact Nepal bluebook renewal costs, annual vehicle tax, late fines, and third-party insurance for bikes, cars, and EVs across all 7 provinces.",
    alternates: { canonical: "/" },
};

const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Nepal Bluebook Renewal & Vehicle Tax Calculator",
    url: SITE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NPR",
    },
    description:
        "Calculate exact Nepal bluebook renewal costs, annual vehicle tax, late fines, and third-party insurance for bikes, cars, and EVs across all 7 provinces.",
};

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["Nepal Bluebook Renewal Calculator", "Nepal Vehicle Tax Calculator"],
    url: SITE_URL,
};

export default function Home() {
    const jsonLd = faqJsonLd(homeFaqs);

    return (
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8">
            <div className="space-y-2">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">
                    Nepal Bluebook Renewal &amp; Vehicle Tax Calculator
                </h1>
                <p className="text-muted-foreground">
                    Vehicle tax calculator Nepal for all 7 provinces. Convert your BS expiry date,
                    estimate late penalties, and include third-party insurance for bikes, cars, and EVs.
                </p>
            </div>
            <AdSlot id="top-banner" />
            <Suspense fallback={<p className="text-sm text-muted-foreground">Loading calculator…</p>}>
                <BluebookCalculator />
            </Suspense>
            <section className="space-y-3">
                <h2 className="font-heading text-xl font-semibold">FAQs</h2>
                <SeoFaq items={homeFaqs} />
            </section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
        </main>
    );
}

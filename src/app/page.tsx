import { Suspense } from "react";
import { AdSlot } from "@/components/AdSlot";
import { BluebookCalculator } from "@/components/BluebookCalculator";
import { SeoFaq } from "@/components/SeoFaq";
import { faqJsonLd } from "@/lib/faqJsonLd";
import type { Metadata } from "next";

const homeFaqs = [
    {
        question: "How is Nepal bluebook tax calculated in FY 2083/84?",
        answer: "Annual tax is set by each province’s Finance Act, using engine CC, EV motor power, or (in Madhesh) EV purchase price. This calculator adds late fines, renewal fees, optional age surcharge, and NIA third-party insurance.",
    },
    {
        question: "What is the grace period trap?",
        answer: "Some provinces end the penalty-free window at Ashar or Chaitra even if 90 days have not passed. A Jestha expiry can therefore become overdue at fiscal year-end. The timeline shows expiry, the legal deadline, and the raw 90-day mark.",
    },
    {
        question: "Is this an official Yatayat payment site?",
        answer: "No. It is an unofficial estimator based on Provincial Finance Acts 2083 and the Nepal Insurance Authority Motor Tariff. Pay only at an authorised transport office or licensed facilitator.",
    },
];

export const metadata: Metadata = {
    title: "Nepal Bluebook Renewal & Fine Calculator (FY 2083/84)",
    description:
        "Free Nepal bluebook calculator for all 7 provinces. See tax, fines, renewal fee, insurance, and the fiscal-year grace period trap.",
    alternates: { canonical: "/" },
};

export default function Home() {
    const jsonLd = faqJsonLd(homeFaqs);

    return (
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8">
            <div className="space-y-2">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">
                    Nepal Bluebook Renewal & Fine Calculator
                </h1>
                <p className="text-muted-foreground">
                    FY 2083/84 tax, fines, and insurance for bikes, cars, and
                    EVs — Bagmati, Koshi, Madhesh, Gandaki, Lumbini, Karnali,
                    and Sudurpashchim.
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
        </main>
    );
}

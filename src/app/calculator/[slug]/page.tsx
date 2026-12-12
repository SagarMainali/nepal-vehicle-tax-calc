import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { BluebookCalculator } from "@/components/BluebookCalculator";
import { ProvincialSlabTable } from "@/components/ProvincialSlabTable";
import { SeoFaq } from "@/components/SeoFaq";
import { faqJsonLd } from "@/lib/faqJsonLd";
import {
    SEO_LANDING_PAGES,
    SEO_PAGE_BY_SLUG,
} from "@/data/seoLandingPages";
import { SITE_URL } from "@/lib/site";

type PageParams = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    return SEO_LANDING_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
    params,
}: PageParams): Promise<Metadata> {
    const { slug } = await params;
    const page = SEO_PAGE_BY_SLUG[slug];
    if (!page) {
        return { title: "Calculator" };
    }

    const url = `/calculator/${page.slug}`;
    return {
        title: page.title,
        description: page.description,
        alternates: { canonical: url },
        openGraph: {
            title: page.title,
            description: page.description,
            url,
            type: "website",
        },
    };
}

async function CalculatorLandingContent({ params }: PageParams) {
    const { slug } = await params;
    const page = SEO_PAGE_BY_SLUG[slug];
    if (!page) notFound();

    const jsonLd = faqJsonLd(page.faqs);

    return (
        <>
            <div className="space-y-2">
                <h1 className="font-heading text-3xl font-semibold tracking-tight">
                    {page.h1}
                </h1>
                <p className="text-muted-foreground">{page.intro}</p>
            </div>
            <AdSlot id="top-banner" />
            <BluebookCalculator
                key={page.slug}
                defaultProvince={page.defaultProvince}
                defaultCategory={page.defaultCategory}
                defaultEngineSpec={page.defaultEngineSpec}
            />
            <ProvincialSlabTable provinceId={page.defaultProvince} />
            <section className="space-y-3">
                <h2 className="font-heading text-xl font-semibold">FAQs</h2>
                <SeoFaq items={page.faqs} />
            </section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        ...jsonLd,
                        url: `${SITE_URL}/calculator/${page.slug}`,
                    }),
                }}
            />
        </>
    );
}

export default function CalculatorLandingPage({ params }: PageParams) {
    return (
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8">
            <Suspense
                fallback={
                    <p className="text-sm text-muted-foreground">
                        Loading calculator…
                    </p>
                }
            >
                <CalculatorLandingContent params={params} />
            </Suspense>
        </main>
    );
}

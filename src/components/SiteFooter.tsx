import Link from "next/link";
import { SEO_LANDING_PAGES } from "@/data/seoLandingPages";

export function SiteFooter() {
    return (
        <footer className="mt-auto border-t bg-card">
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
                <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <Link href="/" className="text-muted-foreground hover:text-foreground">
                        Calculator
                    </Link>
                    {SEO_LANDING_PAGES.map((page) => (
                        <Link
                            key={page.slug}
                            href={`/calculator/${page.slug}`}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            {page.h1.replace(" Calculator", "")}
                        </Link>
                    ))}
                </nav>
                <p className="text-xs leading-relaxed text-muted-foreground">
                    Estimates are based on the Provincial Finance Acts 2083 (FY
                    2083/84) and the Nepal Insurance Authority Motor Tariff
                    (including VAT and stamp duty). Amounts charged at a
                    Transport Management Office (Yatayat) can differ. This tool
                    is unofficial and for planning only — it is not a government
                    payment portal.
                </p>
            </div>
        </footer>
    );
}

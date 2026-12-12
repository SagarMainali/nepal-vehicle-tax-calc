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
                    Annual vehicle tax slabs and third-party insurance rates are compiled for FY 2083/84 (2026/27). Bagmati Province late penalties reflect current billing rules; penalties for other provinces are estimated from provincial transport acts. Confirm final payable totals at your local Yatayat office.
                </p>
            </div>
        </footer>
    );
}

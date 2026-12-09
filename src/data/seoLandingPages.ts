import { ProvinceId, VehicleCategory } from "./taxRules";
import type { FaqItem } from "@/lib/faqJsonLd";

export type SeoLandingPage = {
    slug: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
    defaultProvince: ProvinceId;
    defaultCategory: VehicleCategory;
    defaultEngineSpec: number;
    faqs: FaqItem[];
};

export const SEO_LANDING_PAGES: SeoLandingPage[] = [
    {
        slug: "bagmati-bike-tax-calculator",
        title: "Bagmati Bike Tax Calculator FY 2083/84 | Bluebook Renewal",
        description:
            "Calculate Bagmati Province motorcycle bluebook tax, 90-day grace fines, renewal fee, and third-party insurance for FY 2083/84.",
        h1: "Bagmati Bike Tax & Bluebook Renewal Calculator",
        intro: "Estimate annual vehicle tax for petrol two-wheelers registered in Bagmati Province, including Kathmandu Valley. Figures follow the Bagmati Finance Act 2083 and the 90-day penalty-free window.",
        defaultProvince: "bagmati",
        defaultCategory: "bike",
        defaultEngineSpec: 150,
        faqs: [
            {
                question: "How much is Bagmati Province bike tax in FY 2083/84?",
                answer: "A 150cc motorcycle in Bagmati pays NPR 5,000 annual tax. 125cc and below is NPR 3,000; 151–225cc is NPR 6,500. Add a NPR 300 renewal fee plus third-party insurance.",
            },
            {
                question: "When do Bagmati bluebook fines start?",
                answer: "Bagmati allows a full 90-day grace period from the expiry date. After that, same-year fines step 5%, 10%, then 20%, and later unpaid fiscal years attract 32% per year.",
            },
            {
                question: "Does this include Kathmandu Valley transport offices?",
                answer: "Yes. Bagmati Province rules apply to Kathmandu, Lalitpur, Bhaktapur and the rest of the province. Always confirm the final receipt at your Yatayat office.",
            },
        ],
    },
    {
        slug: "bagmati-car-tax-calculator",
        title: "Bagmati Car Tax Calculator FY 2083/84 | Four-Wheeler Bluebook",
        description:
            "Estimate Bagmati Province car and jeep annual tax, late fines, NPR 500 renewal fee, and NIA third-party insurance for FY 2083/84.",
        h1: "Bagmati Car Tax & Bluebook Calculator",
        intro: "Use this calculator for petrol and diesel four-wheelers in Bagmati Province. Tax slabs are based on engine CC in the Bagmati Finance Act 2083.",
        defaultProvince: "bagmati",
        defaultCategory: "car",
        defaultEngineSpec: 1200,
        faqs: [
            {
                question: "What is the Bagmati tax on a 1200cc car?",
                answer: "Cars up to 1500cc in Bagmati pay NPR 25,000 annual tax. Renewal fee is NPR 500. Third-party insurance for up to 1600cc is about NPR 8,495 including VAT and stamp.",
            },
            {
                question: "Is there a 90-day grace period for cars in Bagmati?",
                answer: "Yes. Bagmati uses a straight 90-day deadline from the bluebook expiry date, with no fiscal-year cutoff. Fines start only after that window.",
            },
            {
                question: "Does the old-vehicle surcharge apply to cars?",
                answer: "If your car is older than the 15/20-year threshold used by the province, switch on the 10% green/age surcharge to include it in the estimate.",
            },
        ],
    },
    {
        slug: "ev-bluebook-renewal-nepal",
        title: "EV Bluebook Renewal Nepal FY 2083/84 | Electric Vehicle Tax",
        description:
            "Calculate electric bike and car bluebook tax across Nepal’s provinces for FY 2083/84, including Watts, kW, and Madhesh purchase-price slabs.",
        h1: "EV Bluebook Renewal Calculator for Nepal",
        intro: "Electric two- and four-wheelers are taxed by motor Watts or kW in most provinces. Madhesh is the exception: FY 2083/84 EV tax is based on purchase price in NPR.",
        defaultProvince: "bagmati",
        defaultCategory: "ev_bike",
        defaultEngineSpec: 1000,
        faqs: [
            {
                question: "How is EV bluebook tax calculated in Nepal?",
                answer: "Most provinces tax e-bikes by motor Watts and e-cars by kW. Enter motor power, province, and expiry date. Lumbini also applies a 20% private EV rebate on base tax.",
            },
            {
                question: "Does Madhesh tax electric vehicles differently?",
                answer: "Yes. Madhesh Province FY 2083/84 taxes EVs by vehicle purchase price, not Watts or kW. Switch the province to Madhesh and enter NPR price instead of motor power.",
            },
            {
                question: "Is third-party insurance required for EVs?",
                answer: "Annual third-party motor insurance is still required. This calculator uses Nepal Insurance Authority private-vehicle tariffs plus VAT and stamp duty.",
            },
        ],
    },
    {
        slug: "koshi-vehicle-tax-calculator",
        title: "Koshi Vehicle Tax Calculator FY 2083/84 | Grace Period Trap",
        description:
            "Koshi Province bluebook tax and fines with the 90-day or Ashar-end deadline. See if your Jestha expiry is cut short by the fiscal year.",
        h1: "Koshi Province Vehicle Tax Calculator",
        intro: "Koshi cuts the penalty-free window at Ashar end if 90 days would spill into the next fiscal year. That “grace period trap” is why Jestha expiries can become overdue sooner than you expect.",
        defaultProvince: "koshi",
        defaultCategory: "bike",
        defaultEngineSpec: 125,
        faqs: [
            {
                question: "What is the Koshi grace period trap?",
                answer: "Koshi allows 90 days or until Ashar end, whichever comes first. If your bluebook expires in Jestha, the legal deadline is Ashar end, not a full 90 days later.",
            },
            {
                question: "How do Koshi late fines work?",
                answer: "Koshi uses a flat rule: 10% in the same fiscal year after the deadline, then 20% for each unpaid later fiscal year. There is also an amnesty note for dues older than 3 years if paid by Jestha end 2084.",
            },
            {
                question: "What is Koshi tax on a 125cc bike?",
                answer: "Up to 125cc in Koshi is NPR 3,100 annual tax, plus a NPR 200 two-wheeler renewal fee.",
            },
        ],
    },
    {
        slug: "gandaki-pokhara-bluebook-calculator",
        title: "Gandaki / Pokhara Bluebook Calculator FY 2083/84",
        description:
            "Gandaki Province (Pokhara) bluebook tax, stepped late fines, and the FY 2083/84 fine waiver if paid by Baisakh end 2084.",
        h1: "Gandaki Province (Pokhara) Bluebook Calculator",
        intro: "Gandaki uses a 90-day grace period and stepped fines (40%, 60%, 80%, capped at 100%) for missed fiscal years. Pokhara and the rest of Gandaki follow the same Finance Act 2083 slabs.",
        defaultProvince: "gandaki",
        defaultCategory: "bike",
        defaultEngineSpec: 150,
        faqs: [
            {
                question: "How much is motorcycle tax in Pokhara / Gandaki?",
                answer: "A 150cc bike in Gandaki pays NPR 5,000 annual tax. 125cc is NPR 3,000 and 151–225cc is NPR 6,500, plus a NPR 300 renewal fee.",
            },
            {
                question: "What amnesty is available in Gandaki for FY 2083/84?",
                answer: "Fines on fiscal years prior to 2083/84 are waived if you pay by Baisakh end 2084. Confirm at the Gandaki transport office when you renew.",
            },
            {
                question: "How do Gandaki late fines escalate?",
                answer: "After the 90-day window, the first year uses 5%/10%/20% steps. Later missed years jump 40%, 60%, 80%, then 100%.",
            },
        ],
    },
    {
        slug: "lumbini-vehicle-tax-calculator",
        title: "Lumbini Vehicle Tax Calculator FY 2083/84 | 20% EV Rebate",
        description:
            "Lumbini Province bluebook tax with Ashar-end cutoff, stepped fines, 20% private EV rebate, and 50% late-fine waiver until Chaitra end 2083.",
        h1: "Lumbini Province Vehicle Tax Calculator",
        intro: "Lumbini combines the 90-day or Ashar-end deadline with stepped fines. Private electric vehicles receive a 20% rebate on base tax under the Lumbini Finance Act 2083.",
        defaultProvince: "lumbini",
        defaultCategory: "bike",
        defaultEngineSpec: 150,
        faqs: [
            {
                question: "Does Lumbini give a discount on electric vehicles?",
                answer: "Yes. Private EVs pay 80% of the listed base tax (a 20% rebate). The calculator applies this automatically when you choose an EV category in Lumbini.",
            },
            {
                question: "What late-fine waiver exists in Lumbini?",
                answer: "There is a 50% waiver on late tax fines for payments made by Chaitra end 2083. Treat this as planning guidance and verify at the office.",
            },
            {
                question: "Does Lumbini have a fiscal-year cutoff?",
                answer: "Yes. Like Koshi, the penalty-free period is 90 days or Ashar end, whichever is earlier.",
            },
        ],
    },
    {
        slug: "madhesh-ev-vehicle-tax-calculator",
        title: "Madhesh EV Tax Calculator FY 2083/84 | Taxed by Purchase Price",
        description:
            "Madhesh Province electric vehicle tax is based on NPR purchase price, not Watts or kW. Calculate e-bike and e-car bluebook dues for FY 2083/84.",
        h1: "Madhesh Province EV Vehicle Tax Calculator",
        intro: "Unlike other provinces, Madhesh FY 2083/84 taxes electric two- and four-wheelers by purchase price. Enter the vehicle’s NPR price; the calculator switches labels and quick-select amounts automatically.",
        defaultProvince: "madhesh",
        defaultCategory: "ev_car",
        defaultEngineSpec: 2500000,
        faqs: [
            {
                question: "Why does Madhesh ask for EV price instead of kW?",
                answer: "The Madhesh Finance Act 2083 taxes electric vehicles by purchase price slabs (for example e-cars up to NPR 30 lakh, 50 lakh, 1 crore).",
            },
            {
                question: "What is tax on a NPR 42 lakh electric car in Madhesh?",
                answer: "NPR 42 lakh falls in the up-to-50-lakh slab, which is NPR 15,000 annual tax before renewal fee and insurance.",
            },
            {
                question: "Are petrol bikes in Madhesh still taxed by CC?",
                answer: "Yes. Only EV categories switch to purchase price. Petrol two- and four-wheelers still use engine CC slabs.",
            },
        ],
    },
];

export const SEO_PAGE_BY_SLUG: Record<string, SeoLandingPage> =
    Object.fromEntries(SEO_LANDING_PAGES.map((page) => [page.slug, page]));

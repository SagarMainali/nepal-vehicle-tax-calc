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
        title: "Bagmati Bike Bluebook Renewal & Tax Calculator (2083/84)",
        description:
            "Calculate Bagmati Province motorcycle bluebook tax, 90-day grace fines, renewal fee, and third-party insurance for FY 2083/84.",
        h1: "Bagmati Bike Bluebook Renewal & Tax Calculator",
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
        title: "Bagmati Car Bluebook Renewal & Tax Calculator (2083/84)",
        description:
            "Estimate Bagmati Province car and jeep annual tax, late fines, NPR 500 renewal fee, and NIA third-party insurance for FY 2083/84.",
        h1: "Bagmati Car Bluebook Renewal & Tax Calculator",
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
                answer: "Yes. Bagmati allows up to 90 days from the bluebook expiry date, capped at Ashar end if the fiscal year closes earlier. Fines start only after that deadline.",
            },
            {
                question: "Does the old-vehicle surcharge apply to cars?",
                answer: "If your car is older than the 15/20-year threshold used by the province, switch on the 10% green/age surcharge to include it in the estimate.",
            },
        ],
    },
    {
        slug: "ev-bluebook-renewal-nepal",
        title: "EV Bluebook Renewal & Tax Calculator Nepal (2083/84)",
        description:
            "Calculate electric bike and car bluebook tax across Nepal’s provinces for FY 2083/84, including Watts, kW, and Madhesh purchase-price slabs.",
        h1: "EV Bluebook Renewal & Tax Calculator Nepal",
        intro: "Electric two- and four-wheelers are taxed by motor Watts or kW in most provinces. Madhesh is the exception: FY 2083/84 EV tax is based on purchase price in NPR. EV tax method (Watts, kW, or Madhesh price) and provincial tax slabs are compiled for all 7 provinces. Late penalties are billing-verified only in Bagmati; elsewhere they are estimates.",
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
        title: "Koshi Vehicle Tax & Bluebook Renewal Calculator (2083/84)",
        description:
            "Koshi Province bluebook tax calculator: verified annual tax and renewal fees, plus estimated late penalties using the 90-day or Ashar-end rule from the provincial transport act.",
        h1: "Koshi Vehicle Tax & Bluebook Renewal Calculator",
        intro: "Use this calculator for Koshi Province vehicle tax. Annual tax slabs and renewal fees are verified. Late penalties and the possible Ashar-end cutoff are estimated from provincial transport rules, not from live counter billing. Confirm the payable total at your Yatayat office.",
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
                answer: "Penalty percentages shown here (about 10% in the same fiscal year, then 20% for later unpaid years) are estimates from the provincial act. Any amnesty for older dues is also unverified billing. Base tax and the NPR 200 two-wheeler renewal fee are the verified parts.",
            },
            {
                question: "What is Koshi tax on a 125cc bike?",
                answer: "Up to 125cc in Koshi is NPR 3,100 annual tax, plus a NPR 200 two-wheeler renewal fee.",
            },
        ],
    },
    {
        slug: "gandaki-pokhara-bluebook-calculator",
        title: "Pokhara / Gandaki Bluebook Renewal Calculator (2083/84)",
        description:
            "Pokhara / Gandaki bluebook calculator for verified annual tax and renewal fees. Late penalties and any fine waiver are estimated from the provincial transport act.",
        h1: "Pokhara / Gandaki Bluebook Renewal Calculator",
        intro: "Annual tax slabs for Gandaki (including Pokhara) are verified from the Finance Act 2083. The 90-day window, stepped late fines, and any waiver are estimates, not current billing extracts. Confirm at the Gandaki transport office.",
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
                answer: "The act mentions a waiver for older fines if paid by Baisakh end 2084. Treat that as an estimate; Bagmati is the only province whose penalties here reflect current billing.",
            },
            {
                question: "How do Gandaki late fines escalate?",
                answer: "After the 90-day window, the first year uses 5%/10%/20% steps. Later missed years jump 40%, 60%, 80%, then 100%.",
            },
        ],
    },
    {
        slug: "lumbini-vehicle-tax-calculator",
        title: "Lumbini Vehicle Tax & Bluebook Renewal Calculator (2083/84)",
        description:
            "Lumbini Province bluebook tax with Ashar-end cutoff, stepped fines, 20% private EV rebate, and 50% late-fine waiver until Chaitra end 2083.",
        h1: "Lumbini Vehicle Tax & Bluebook Renewal Calculator",
        intro: "Lumbini annual tax slabs, renewal fees, and the 20% private EV rebate on base tax are compiled from the Finance Act. The Ashar-end cutoff and any late-fine waiver are estimated from provincial transport rules.",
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
                answer: "Estimated as 90 days or Ashar end, whichever is earlier — confirm exact deadlines at your local Yatayat office.",
            },
        ],
    },
    {
        slug: "madhesh-ev-vehicle-tax-calculator",
        title: "Madhesh EV Bluebook Renewal & Tax Calculator (2083/84)",
        description:
            "Madhesh Province electric vehicle tax is based on NPR purchase price, not Watts or kW. Calculate e-bike and e-car bluebook dues for FY 2083/84.",
        h1: "Madhesh EV Bluebook Renewal & Tax Calculator",
        intro: "Unlike other provinces, Madhesh FY 2083/84 taxes electric two- and four-wheelers by purchase price. Enter the vehicle’s NPR price; the calculator switches labels and quick-select amounts automatically. Purchase-price tax slabs and renewal fees are verified. Late penalties, if shown, are estimates from the provincial transport act, confirm exact arrears at your local Yatayat office.",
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
            {
                question: "Are Madhesh late fines officially verified?",
                answer: "No. Only Bagmati penalties in this calculator follow current billing rules. Other provinces’ penalties are estimated.",
            },
        ],
    },
];

export const SEO_PAGE_BY_SLUG: Record<string, SeoLandingPage> =
    Object.fromEntries(SEO_LANDING_PAGES.map((page) => [page.slug, page]));

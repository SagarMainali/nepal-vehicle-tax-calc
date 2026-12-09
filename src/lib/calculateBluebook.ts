import NepaliDate from 'nepali-date-converter';
import {
    PROVINCE_TAX_RULES,
    THIRD_PARTY_INSURANCE,
    ProvinceId,
    VehicleCategory,
    FineRuleType,
} from '../data/taxRules';

export interface CalculationInput {
    province: ProvinceId;
    category: VehicleCategory;
    /** CC for petrol/diesel, Watts for ev_bike, kW for ev_car, or NPR price for Madhesh EVs */
    engineSpec: number;
    /** BS Expiry Date in 'YYYY-MM-DD' format (e.g., '2083-02-15') */
    expiryDateBs: string;
    /** Payment Date in JS Date (defaults to today) */
    paymentDateAd?: Date;
    /** Include annual Third-Party Insurance (default: true) */
    includeInsurance?: boolean;
    /** Apply 10% old-vehicle surcharge for vehicles > 15/20 years old (default: false) */
    isOldVehicle?: boolean;
}

export interface FiscalYearBreakdown {
    fiscalYearLabel: string; // e.g., "2082/83"
    baseTax: number;
    fineRatePercent: number;
    fineAmount: number;
    isCurrentAdvanceYear: boolean;
}

export interface CalculationResult {
    provinceName: string;
    nepaliProvinceName: string;
    fiscalYearBreakdown: FiscalYearBreakdown[];
    totalBaseTax: number;
    totalTaxFine: number;
    renewalFee: number;
    renewalFeeFine: number;
    insuranceAmount: number;
    oldVehicleSurcharge: number;
    grandTotal: number;
    // Metadata for the "Grace Period Trap" Visual Timeline
    timeline: {
        expiryDateBs: string;
        raw90DayDeadlineBs: string;
        actualDeadlineBs: string;
        wasCutOffByFiscalYear: boolean;
        daysCutShort: number;
        isOverdue: boolean;
        daysOverdue: number;
        isLapsedRegistration: boolean;
        amnestyNote?: string;
    };
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function stripTime(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number): Date {
    const res = new Date(date);
    res.setDate(res.getDate() + days);
    return stripTime(res);
}

function diffDays(later: Date, earlier: Date): number {
    return Math.floor((stripTime(later).getTime() - stripTime(earlier).getTime()) / MS_PER_DAY);
}

function parseBsDate(bsStr: string): { year: number; month: number; day: number; adDate: Date } {
    const [y, m, d] = bsStr.split('-').map(Number);
    // NepaliDate uses 0-indexed months (0 = Baisakh, 3 = Shrawan, 11 = Chaitra)
    const nd = new NepaliDate(y, m - 1, d);
    return { year: y, month: m, day: d, adDate: stripTime(nd.toJsDate()) };
}

function formatBsDate(adDate: Date): string {
    const nd = new NepaliDate(adDate);
    const y = nd.getYear();
    const m = String(nd.getMonth() + 1).padStart(2, '0');
    const d = String(nd.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

/** Finds the exact last AD day of a BS month (handles 29, 30, 31, or 32 days automatically) */
function getBsMonthEndAdDate(bsYear: number, bsMonth1Indexed: number): Date {
    for (let day = 32; day >= 28; day--) {
        try {
            const nd = new NepaliDate(bsYear, bsMonth1Indexed - 1, day);
            if (nd.getYear() === bsYear && nd.getMonth() === bsMonth1Indexed - 1 && nd.getDate() === day) {
                return stripTime(nd.toJsDate());
            }
        } catch {
            continue;
        }
    }
    throw new Error(`Invalid BS year/month: ${bsYear}-${bsMonth1Indexed}`);
}

/** Returns starting BS year of the fiscal year (e.g., Shrawan 2083 -> 2083, Ashar 2083 -> 2082) */
function getFiscalYearStart(bsYear: number, bsMonth1Indexed: number): number {
    return bsMonth1Indexed >= 4 ? bsYear : bsYear - 1;
}

function formatFiscalYear(fyStart: number): string {
    return `${fyStart}/${String(fyStart + 1).slice(-2)}`;
}

function lookupSlab(slabs: { max: number; tax?: number; totalPayable?: number }[], value: number): number {
    for (const slab of slabs) {
        if (value <= slab.max) {
            return slab.tax ?? slab.totalPayable ?? 0;
        }
    }
    return 0;
}

function getFinePercentage(
    rule: FineRuleType,
    daysPastDeadline: number,
    elapsedFiscalYearsAfterDue: number
): number {
    if (daysPastDeadline <= 0) return 0;

    switch (rule) {
        case 'STANDARD_32':
            if (elapsedFiscalYearsAfterDue === 0) {
                if (daysPastDeadline <= 30) return 5;
                if (daysPastDeadline <= 75) return 10;
                return 20;
            }
            // Flat 32% per completed prior fiscal year (matches TMIS & eSewa)
            return 32;

        case 'STANDARD_30':
            if (elapsedFiscalYearsAfterDue === 0) {
                if (daysPastDeadline <= 30) return 5;
                if (daysPastDeadline <= 75) return 10;
                return 20;
            }
            // Flat 30% per completed prior fiscal year
            return 30;

        case 'KOSHI_FLAT':
            return elapsedFiscalYearsAfterDue === 0 ? 10 : 20;

        case 'KARNALI_FLAT':
            return elapsedFiscalYearsAfterDue === 0 ? 20 : 30;

        case 'STEPPED_20':
            // Gandaki: 5%/10%/20% in same FY, then 40%, 60%, 80%, 100% cap
            if (elapsedFiscalYearsAfterDue === 0) {
                if (daysPastDeadline <= 30) return 5;
                if (daysPastDeadline <= 75) return 10;
                return 20;
            }
            return Math.min(20 + elapsedFiscalYearsAfterDue * 20, 100);

        case 'LUMBINI_STEPPED':
            // Lumbini: 20% immediately in same FY, then 40%, 60%, 80%, 100%, 120% cap
            if (elapsedFiscalYearsAfterDue === 0) return 20;
            return Math.min(20 + elapsedFiscalYearsAfterDue * 20, 120);
    }
}

export function calculateBluebookExpense(input: CalculationInput): CalculationResult {
    const config = PROVINCE_TAX_RULES[input.province];
    const paymentAd = stripTime(input.paymentDateAd ?? new Date());
    const expiry = parseBsDate(input.expiryDateBs);

    // 1. Base Annual Vehicle Tax
    let baseAnnualTax = lookupSlab(config.slabs[input.category], input.engineSpec);
    if (
        config.evRebatePercent &&
        (input.category === 'ev_bike' || input.category === 'ev_car')
    ) {
        baseAnnualTax = Math.round(baseAnnualTax * (1 - config.evRebatePercent / 100));
    }

    // 2. Determine Due Fiscal Year & Legal Deadline (Grace Period Trap Check)
    const dueFyStart = getFiscalYearStart(expiry.year, expiry.month);
    const currentFyStart = getFiscalYearStart(
        new NepaliDate(paymentAd).getYear(),
        new NepaliDate(paymentAd).getMonth() + 1
    );

    const dueAsharEndAd = getBsMonthEndAdDate(dueFyStart + 1, 3); // Month 3 = Ashar
    const dueChaitraEndAd = getBsMonthEndAdDate(dueFyStart + 1, 12); // Month 12 = Chaitra
    const raw90DayAd = addDays(expiry.adDate, 90);

    let actualDeadlineAd = raw90DayAd;

    if (config.deadlineRule === '90_DAYS_OR_ASHAR_END') {
        actualDeadlineAd = raw90DayAd < dueAsharEndAd ? raw90DayAd : dueAsharEndAd;
    } else if (config.deadlineRule === '90_DAYS_OR_CHAITRA_END') {
        actualDeadlineAd = raw90DayAd < dueChaitraEndAd ? raw90DayAd : dueChaitraEndAd;
    } else if (config.deadlineRule === 'CHAITRA_END_OR_ASHAR_END') {
        // Sudurpashchim: Chaitra end for older dues, Ashar end if registered/due after Chaitra
        actualDeadlineAd = expiry.adDate <= dueChaitraEndAd ? dueChaitraEndAd : dueAsharEndAd;
    }

    const daysCutShort = Math.max(0, diffDays(raw90DayAd, actualDeadlineAd));
    const wasCutOffByFiscalYear = daysCutShort > 0;
    const daysOverdue = Math.max(0, diffDays(paymentAd, actualDeadlineAd));
    const isOverdue = daysOverdue > 0;

    // 3. Calculate Year-by-Year Tax & Fines up to Current Fiscal Year
    const endFyToPay = Math.max(dueFyStart, currentFyStart);
    const fiscalYearBreakdown: FiscalYearBreakdown[] = [];

    for (let fy = dueFyStart; fy <= endFyToPay; fy++) {
        const isDueYear = fy === dueFyStart;
        // For subsequent missed years, the due window closed at that FY's Ashar end
        const fyAsharEnd = getBsMonthEndAdDate(fy + 1, 3);
        const fyDeadline = isDueYear ? actualDeadlineAd : fyAsharEnd;

        const daysPastThisFyDeadline = Math.max(0, diffDays(paymentAd, fyDeadline));
        const elapsedFysAfterThis = Math.max(0, currentFyStart - fy);

        let fineRatePercent = getFinePercentage(
            config.fineRule,
            daysPastThisFyDeadline,
            elapsedFysAfterThis
        );

        // TMIS/eSewa Rollover Rule: Vehicles entering the active fiscal year already in arrears
        // forfeit the 90-day grace period and incur the maximum same-FY fine tier immediately.
        if (fy === currentFyStart && !isDueYear && isOverdue) {
            if (config.fineRule === 'KOSHI_FLAT') {
                fineRatePercent = 10;
            } else {
                fineRatePercent = 20;
            }
        }

        const fineAmount = Math.round((baseAnnualTax * fineRatePercent) / 100);

        fiscalYearBreakdown.push({
            fiscalYearLabel: formatFiscalYear(fy),
            baseTax: baseAnnualTax,
            fineRatePercent,
            fineAmount,
            isCurrentAdvanceYear: fy === currentFyStart && !isOverdue,
        });
    }

    const totalBaseTax = fiscalYearBreakdown.reduce((sum, item) => sum + item.baseTax, 0);
    const totalTaxFine = fiscalYearBreakdown.reduce((sum, item) => sum + item.fineAmount, 0);

    // 4. Renewal Fee (Navikaran Dastur) + 100% per overdue year (capped at 500%)
    const isTwoWheeler = input.category === 'bike' || input.category === 'ev_bike';
    const renewalFee = isTwoWheeler ? config.renewalFee.bike : config.renewalFee.car;
    const overdueYearsCount = fiscalYearBreakdown.filter((fy) => fy.fineRatePercent > 0).length;
    const renewalFeeFine = isOverdue
        ? renewalFee * Math.min(Math.max(overdueYearsCount, 1), 5)
        : 0;

    // 5. Third-Party Insurance & Optional Age Surcharge
    const insuranceAmount =
        input.includeInsurance !== false
            ? lookupSlab(THIRD_PARTY_INSURANCE[input.category], input.engineSpec)
            : 0;

    const oldVehicleSurcharge = input.isOldVehicle ? Math.round(totalBaseTax * 0.1) : 0;

    const grandTotal =
        totalBaseTax +
        totalTaxFine +
        renewalFee +
        renewalFeeFine +
        insuranceAmount +
        oldVehicleSurcharge;

    return {
        provinceName: config.name,
        nepaliProvinceName: config.nepaliName,
        fiscalYearBreakdown,
        totalBaseTax,
        totalTaxFine,
        renewalFee,
        renewalFeeFine,
        insuranceAmount,
        oldVehicleSurcharge,
        grandTotal,
        timeline: {
            expiryDateBs: input.expiryDateBs,
            raw90DayDeadlineBs: formatBsDate(raw90DayAd),
            actualDeadlineBs: formatBsDate(actualDeadlineAd),
            wasCutOffByFiscalYear,
            daysCutShort,
            isOverdue,
            daysOverdue,
            amnestyNote: config.amnestyNote,
            isLapsedRegistration: overdueYearsCount >= 5,
        },
    };
}

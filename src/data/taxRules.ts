// Verified against Provincial Finance Acts 2083 (FY 2083/84) & NIA Motor Tariff

export type ProvinceId =
    | 'koshi'
    | 'madhesh'
    | 'bagmati'
    | 'gandaki'
    | 'lumbini'
    | 'karnali'
    | 'sudurpashchim';

export type VehicleCategory = 'bike' | 'car' | 'ev_bike' | 'ev_car';

export interface TaxSlab {
    max: number; // Upper limit inclusive (use Infinity for top slab)
    tax: number; // Annual tax in NPR
}

export type DeadlineRule =
    | '90_DAYS'
    | '90_DAYS_OR_ASHAR_END'
    | '90_DAYS_OR_CHAITRA_END'
    | 'CHAITRA_END_OR_ASHAR_END';

export type FineRuleType =
    | 'STANDARD_32' // 5% (<=30d), 10% (31-75d), 20% (same FY), +32% per elapsed FY
    | 'STANDARD_30' // 5% (<=30d), 10% (31-75d), 20% (same FY), +30% per elapsed FY
    | 'KOSHI_FLAT'  // 10% (same FY), 20% per unpaid FY
    | 'KARNALI_FLAT'// 20% (same FY), 30% per unpaid FY
    | 'STEPPED_20' // 5%/10%/20% first FY, then 40%, 60%, 80%, 100%+ per FY (Gandaki)
    | 'LUMBINI_STEPPED';// 20% first FY, then 40%, 60%, 80%, 100%, 120% per FY (Lumbini)

export interface ProvinceConfig {
    id: ProvinceId;
    name: string;
    nepaliName: string;
    lawReference: string;
    renewalFee: {
        bike: number;
        car: number;
    };
    deadlineRule: DeadlineRule;
    fineRule: FineRuleType;
    penaltyVerified: boolean; 
    evTaxedByPrice?: boolean; // True only for Madhesh FY 2083/84
    evRebatePercent?: number; // Lumbini gives 20% rebate on private EV tax
    amnestyNote?: string;     // Active FY 2083/84 fine waiver info
    slabs: {
        bike: TaxSlab[];        // Measured in CC
        car: TaxSlab[];         // Measured in CC
        ev_bike: TaxSlab[];     // Measured in Watts (or NPR if evTaxedByPrice)
        ev_car: TaxSlab[];      // Measured in kW (or NPR if evTaxedByPrice)
    };
}

export const PROVINCE_TAX_RULES: Record<ProvinceId, ProvinceConfig> = {
    bagmati: {
        id: 'bagmati',
        name: 'Bagmati Province',
        nepaliName: 'बागमती प्रदेश',
        lawReference: 'Bagmati Finance Act 2083 & Vehicle Act 2075',
        renewalFee: { bike: 300, car: 500 },
        deadlineRule: '90_DAYS_OR_ASHAR_END',
        fineRule: 'STANDARD_32',
        penaltyVerified: true,
        slabs: {
            bike: [
                { max: 125, tax: 3000 },
                { max: 150, tax: 5000 },
                { max: 225, tax: 6500 },
                { max: 400, tax: 12000 },
                { max: 650, tax: 25000 },
                { max: Infinity, tax: 35000 },
            ],
            car: [
                { max: 1000, tax: 22000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 27000 },
                { max: 2500, tax: 37000 },
                { max: 3000, tax: 50000 },
                { max: 3500, tax: 65000 },
                { max: Infinity, tax: 70000 },
            ],
            ev_bike: [
                { max: 50, tax: 1000 },
                { max: 350, tax: 1500 },
                { max: 1000, tax: 2000 },
                { max: 1500, tax: 2500 },
                { max: Infinity, tax: 3000 },
            ],
            ev_car: [
                { max: 50, tax: 6500 },
                { max: 125, tax: 15000 },
                { max: 200, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
        },
    },

    koshi: {
        id: 'koshi',
        name: 'Koshi Province',
        nepaliName: 'कोशी प्रदेश',
        lawReference: 'Koshi Finance Act 2083',
        renewalFee: { bike: 200, car: 400 },
        deadlineRule: '90_DAYS_OR_ASHAR_END',
        fineRule: 'KOSHI_FLAT',
        penaltyVerified: false,
        amnestyNote: 'Over 3 years overdue: fines older than 3 years waived if paid by Jestha end 2084.',
        slabs: {
            bike: [
                { max: 125, tax: 3100 },
                { max: 150, tax: 5100 },
                { max: 200, tax: 6500 },
                { max: 250, tax: 8000 },
                { max: 400, tax: 11000 },
                { max: Infinity, tax: 20000 },
            ],
            car: [
                { max: 1000, tax: 23000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 32000 },
                { max: 2500, tax: 38000 },
                { max: 3000, tax: 46000 },
                { max: 3500, tax: 63000 },
                { max: Infinity, tax: 70000 },
            ],
            ev_bike: [
                { max: 350, tax: 1800 },
                { max: 1000, tax: 2000 },
                { max: 1500, tax: 2500 },
                { max: 2000, tax: 3000 },
                { max: Infinity, tax: 4000 },
            ],
            ev_car: [
                { max: 50, tax: 7000 },
                { max: 125, tax: 15000 },
                { max: 200, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
        },
    },

    madhesh: {
        id: 'madhesh',
        name: 'Madhesh Province',
        nepaliName: 'मधेश प्रदेश',
        lawReference: 'Madhesh Finance Act 2083 & Vehicle Act 2081',
        renewalFee: { bike: 300, car: 400 },
        deadlineRule: '90_DAYS',
        fineRule: 'STANDARD_30',
        penaltyVerified: false,
        evTaxedByPrice: true, // Input in NPR instead of Watts/kW
        slabs: {
            bike: [
                { max: 125, tax: 3000 },
                { max: 160, tax: 5000 },
                { max: 250, tax: 6500 },
                { max: 400, tax: 11000 },
                { max: Infinity, tax: 20000 },
            ],
            car: [
                { max: 1000, tax: 22000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 27000 },
                { max: 2500, tax: 37000 },
                { max: 3000, tax: 50000 },
                { max: Infinity, tax: 60000 },
            ],
            ev_bike: [
                { max: 250000, tax: 2000 },
                { max: 350000, tax: 3000 },
                { max: Infinity, tax: 5000 },
            ],
            ev_car: [
                { max: 3000000, tax: 11000 },
                { max: 5000000, tax: 15000 },
                { max: 10000000, tax: 25000 },
                { max: Infinity, tax: 40000 },
            ],
        },
    },

    gandaki: {
        id: 'gandaki',
        name: 'Gandaki Province',
        nepaliName: 'गण्डकी प्रदेश',
        lawReference: 'Gandaki Finance Act 2083',
        renewalFee: { bike: 300, car: 500 },
        deadlineRule: '90_DAYS',
        fineRule: 'STEPPED_20',
        penaltyVerified: false,
        amnestyNote: 'Fines on fiscal years prior to 2083/84 waived if paid by Baisakh end 2084.',
        slabs: {
            bike: [
                { max: 125, tax: 3000 },
                { max: 150, tax: 5000 },
                { max: 225, tax: 6500 },
                { max: 400, tax: 11000 },
                { max: 650, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
            car: [
                { max: 1000, tax: 22000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 27000 },
                { max: 2500, tax: 37000 },
                { max: 3000, tax: 50000 },
                { max: 3500, tax: 60000 },
                { max: Infinity, tax: 65000 },
            ],
            ev_bike: [
                { max: 50, tax: 1000 },
                { max: 350, tax: 1500 },
                { max: 1000, tax: 2000 },
                { max: 1500, tax: 2500 },
                { max: Infinity, tax: 3000 },
            ],
            ev_car: [
                { max: 50, tax: 12000 },
                { max: 100, tax: 17000 },
                { max: 150, tax: 22000 },
                { max: 200, tax: 27000 },
                { max: Infinity, tax: 32000 },
            ],
        },
    },

    lumbini: {
        id: 'lumbini',
        name: 'Lumbini Province',
        nepaliName: 'लुम्बिनी प्रदेश',
        lawReference: 'Lumbini Finance Act 2083 & Road Transport Act 2076',
        renewalFee: { bike: 300, car: 400 },
        deadlineRule: '90_DAYS_OR_ASHAR_END',
        fineRule: 'LUMBINI_STEPPED',
        penaltyVerified: false,
        evRebatePercent: 20, // Private EVs pay 80% of base tax
        amnestyNote: '50% waiver on late tax fines for payments made by Chaitra end 2083.',
        slabs: {
            bike: [
                { max: 125, tax: 3000 },
                { max: 150, tax: 5000 },
                { max: 225, tax: 6500 },
                { max: 400, tax: 11000 },
                { max: 650, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
            car: [
                { max: 1000, tax: 22000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 27000 },
                { max: 2500, tax: 37000 },
                { max: 3000, tax: 50000 },
                { max: 3500, tax: 60000 },
                { max: Infinity, tax: 65000 },
            ],
            ev_bike: [
                { max: 500, tax: 0 },
                { max: 1000, tax: 2500 },
                { max: 1500, tax: 3000 },
                { max: Infinity, tax: 3500 },
            ],
            ev_car: [
                { max: 50, tax: 11000 },
                { max: 125, tax: 17000 },
                { max: 225, tax: 22000 },
                { max: Infinity, tax: 35000 },
            ],
        },
    },

    karnali: {
        id: 'karnali',
        name: 'Karnali Province',
        nepaliName: 'कर्णाली प्रदेश',
        lawReference: 'Karnali Finance Act 2083',
        renewalFee: { bike: 200, car: 500 },
        deadlineRule: '90_DAYS_OR_ASHAR_END',
        fineRule: 'KARNALI_FLAT',
        penaltyVerified: false,
        slabs: {
            bike: [
                { max: 125, tax: 2700 },
                { max: 150, tax: 4300 },
                { max: 250, tax: 5500 },
                { max: 400, tax: 10000 },
                { max: 650, tax: 16000 },
                { max: Infinity, tax: 20000 },
            ],
            car: [
                { max: 1000, tax: 21000 },
                { max: 1500, tax: 23000 },
                { max: 2000, tax: 26000 },
                { max: 2500, tax: 35000 },
                { max: 3000, tax: 40000 },
                { max: 3500, tax: 56000 },
                { max: Infinity, tax: 62000 },
            ],
            ev_bike: [
                { max: 500, tax: 1000 },
                { max: 1000, tax: 1500 },
                { max: 1500, tax: 2000 },
                { max: 3000, tax: 3000 },
                { max: Infinity, tax: 5000 },
            ],
            ev_car: [
                { max: 20, tax: 7000 },
                { max: 50, tax: 10000 },
                { max: 150, tax: 15000 },
                { max: 200, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
        },
    },

    sudurpashchim: {
        id: 'sudurpashchim',
        name: 'Sudurpashchim Province',
        nepaliName: 'सुदूरपश्चिम प्रदेश',
        lawReference: 'Sudurpashchim Vehicle Act 2079 & Finance Act 2082 (Extended)',
        renewalFee: { bike: 300, car: 500 },
        deadlineRule: 'CHAITRA_END_OR_ASHAR_END',
        fineRule: 'STANDARD_30',
        penaltyVerified: false,
        amnestyNote: '5+ years unpaid: all tax and renewal fines waived when dues are paid.',
        slabs: {
            bike: [
                { max: 125, tax: 2800 },
                { max: 150, tax: 5000 },
                { max: 250, tax: 6500 },
                { max: 400, tax: 11000 },
                { max: 650, tax: 20000 },
                { max: Infinity, tax: 30000 },
            ],
            car: [
                { max: 1000, tax: 22000 },
                { max: 1500, tax: 25000 },
                { max: 2000, tax: 27000 },
                { max: 2500, tax: 37000 },
                { max: 3000, tax: 50000 },
                { max: 3500, tax: 65000 },
                { max: Infinity, tax: 70000 },
            ],
            ev_bike: [
                { max: 50, tax: 0 },
                { max: 350, tax: 1000 },
                { max: 1000, tax: 1700 },
                { max: 1500, tax: 2500 },
                { max: Infinity, tax: 3500 },
            ],
            ev_car: [
                { max: 50, tax: 12000 },
                { max: 125, tax: 18000 },
                { max: 200, tax: 24000 },
                { max: Infinity, tax: 35000 },
            ],
        },
    },
};
// Nationwide Third-Party Insurance (NIA Tariff + 13% VAT + Stamp Duty)
// Private cars assume standard 5-seat capacity
export const THIRD_PARTY_INSURANCE = {
    bike: [
        { max: 149, totalPayable: 1715 },
        { max: 250, totalPayable: 1941 },
        { max: Infinity, totalPayable: 2167 },
    ],
    car: [
        { max: 1000, totalPayable: 7365 },
        { max: 1600, totalPayable: 8495 },
        { max: Infinity, totalPayable: 10755 },
    ],
    ev_bike: [
        { max: 800, totalPayable: 1715 },
        { max: 1200, totalPayable: 1945 },
        { max: Infinity, totalPayable: 2167 },
    ],
    ev_car: [
        { max: 20, totalPayable: 7365 },
        { max: Infinity, totalPayable: 8495 },
    ],
};
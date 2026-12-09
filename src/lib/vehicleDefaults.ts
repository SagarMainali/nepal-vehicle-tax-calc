import { PROVINCE_TAX_RULES, ProvinceId, VehicleCategory } from "@/data/taxRules";

export const PROVINCE_ORDER: ProvinceId[] = [
    "bagmati",
    "koshi",
    "madhesh",
    "gandaki",
    "lumbini",
    "karnali",
    "sudurpashchim",
];

export const BS_MONTHS = [
    { value: "01", label: "Baisakh" },
    { value: "02", label: "Jestha" },
    { value: "03", label: "Ashar" },
    { value: "04", label: "Shrawan" },
    { value: "05", label: "Bhadra" },
    { value: "06", label: "Ashoj" },
    { value: "07", label: "Kartik" },
    { value: "08", label: "Mangsir" },
    { value: "09", label: "Poush" },
    { value: "10", label: "Magh" },
    { value: "11", label: "Falgun" },
    { value: "12", label: "Chaitra" },
] as const;

export const BS_YEARS = Array.from({ length: 2084 - 2076 + 1 }, (_, i) =>
    String(2076 + i)
);

export const BS_DAYS = Array.from({ length: 32 }, (_, i) =>
    String(i + 1).padStart(2, "0")
);

export const DEFAULT_EXPIRY_BS = "2083-04-01";

export const CATEGORY_LABELS: Record<
    VehicleCategory,
    { short: string; long: string }
> = {
    bike: { short: "Bike", long: "2-Wheeler Petrol" },
    car: { short: "Car", long: "4-Wheeler Petrol/Diesel" },
    ev_bike: { short: "EV Bike", long: "Electric 2-Wheeler" },
    ev_car: { short: "EV Car", long: "Electric 4-Wheeler" },
};

const DEFAULT_SPECS: Record<VehicleCategory, number> = {
    bike: 150,
    car: 1200,
    ev_bike: 1000,
    ev_car: 99,
};

export function isEvPriceMode(
    province: ProvinceId,
    category: VehicleCategory
): boolean {
    return Boolean(
        PROVINCE_TAX_RULES[province].evTaxedByPrice &&
            (category === "ev_bike" || category === "ev_car")
    );
}

export function defaultEngineSpec(
    province: ProvinceId,
    category: VehicleCategory
): number {
    if (isEvPriceMode(province, category)) {
        return category === "ev_bike" ? 200000 : 2500000;
    }
    return DEFAULT_SPECS[category];
}

export function enginePills(
    province: ProvinceId,
    category: VehicleCategory
): number[] {
    if (isEvPriceMode(province, category)) {
        return category === "ev_bike"
            ? [200000, 300000, 400000]
            : [2500000, 4000000, 6000000];
    }
    switch (category) {
        case "bike":
            return [125, 150, 160, 200, 250];
        case "car":
            return [1000, 1200, 1500, 2000];
        case "ev_bike":
            return [350, 1000, 1500];
        case "ev_car":
            return [50, 99, 150];
    }
}

export function specUnit(
    province: ProvinceId,
    category: VehicleCategory
): { label: string; suffix: string } {
    if (isEvPriceMode(province, category)) {
        return { label: "Vehicle Price in NPR", suffix: "NPR" };
    }
    switch (category) {
        case "bike":
        case "car":
            return { label: "Engine CC", suffix: "cc" };
        case "ev_bike":
            return { label: "Motor Watts", suffix: "W" };
        case "ev_car":
            return { label: "Motor Power", suffix: "kW" };
    }
}

export function formatEngineSpec(
    province: ProvinceId,
    category: VehicleCategory,
    spec: number
): string {
    const { suffix } = specUnit(province, category);
    if (suffix === "NPR") return `NPR ${formatCompact(spec)}`;
    return `${formatCompact(spec)}${suffix}`;
}

function formatCompact(n: number): string {
    return n.toLocaleString("en-IN");
}

export function formatPill(value: number, suffix: string): string {
    if (suffix === "NPR") return formatCompact(value);
    return `${formatCompact(value)}${suffix}`;
}

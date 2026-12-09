import { PROVINCE_TAX_RULES, ProvinceId, VehicleCategory } from "@/data/taxRules";
import { formatNpr, formatNumber } from "@/lib/formatNpr";
import { isEvPriceMode } from "@/lib/vehicleDefaults";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const CATEGORIES: VehicleCategory[] = ["bike", "car", "ev_bike", "ev_car"];

const TITLES: Record<VehicleCategory, string> = {
    bike: "2-Wheeler Petrol (CC)",
    car: "4-Wheeler Petrol/Diesel (CC)",
    ev_bike: "Electric 2-Wheeler",
    ev_car: "Electric 4-Wheeler",
};

function unitFor(province: ProvinceId, category: VehicleCategory): string {
    if (isEvPriceMode(province, category)) return "NPR";
    if (category === "bike" || category === "car") return "cc";
    if (category === "ev_bike") return "W";
    return "kW";
}

function slabLabel(
    prevMax: number | null,
    max: number,
    unit: string
): string {
    const formatBound = (n: number) =>
        unit === "NPR" ? formatNumber(n) : `${formatNumber(n)} ${unit}`;

    if (!Number.isFinite(max)) {
        return prevMax === null ? `All ${unit}` : `Above ${formatBound(prevMax)}`;
    }
    if (prevMax === null) return `Up to ${formatBound(max)}`;
    return `${formatBound(prevMax)} – ${formatBound(max)}`;
}

export function ProvincialSlabTable({ provinceId }: { provinceId: ProvinceId }) {
    const config = PROVINCE_TAX_RULES[provinceId];

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {config.name} tax slabs · FY 2083/84
                </CardTitle>
                <CardDescription>{config.lawReference}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {CATEGORIES.map((category) => {
                    const unit = unitFor(provinceId, category);
                    const slabs = config.slabs[category];
                    let prev: number | null = null;

                    return (
                        <div key={category}>
                            <h3 className="mb-2 text-sm font-medium">
                                {TITLES[category]}
                                {isEvPriceMode(provinceId, category)
                                    ? " (purchase price)"
                                    : category === "ev_bike"
                                      ? " (Watts)"
                                      : category === "ev_car"
                                        ? " (kW)"
                                        : ""}
                            </h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b text-muted-foreground">
                                            <th className="py-2 pr-3 text-left font-medium">
                                                Slab
                                            </th>
                                            <th className="py-2 text-right font-medium">
                                                Annual tax
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {slabs.map((slab, index) => {
                                            const label = slabLabel(
                                                prev,
                                                slab.max,
                                                unit
                                            );
                                            prev = Number.isFinite(slab.max)
                                                ? slab.max
                                                : prev;
                                            return (
                                                <tr
                                                    key={`${category}-${index}`}
                                                    className="border-b last:border-0"
                                                >
                                                    <td className="py-2 pr-3">
                                                        {label}
                                                    </td>
                                                    <td className="py-2 text-right tabular-nums">
                                                        {formatNpr(slab.tax)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })}
                {config.evRebatePercent ? (
                    <p className="text-sm text-muted-foreground">
                        Private EVs in {config.name} receive a{" "}
                        {config.evRebatePercent}% rebate on base tax.
                    </p>
                ) : null}
            </CardContent>
        </Card>
    );
}

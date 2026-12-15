"use client";

import { useEffect, useMemo, useState } from "react";
import {
    PROVINCE_TAX_RULES,
    ProvinceId,
    VehicleCategory,
} from "@/data/taxRules";
import {
    calculateBluebookExpense,
    type CalculationResult,
} from "@/lib/calculateBluebook";
import { formatNpr } from "@/lib/formatNpr";
import { WHATSAPP_NUMBER } from "@/lib/site";
import {
    BS_DAYS,
    BS_MONTHS,
    BS_YEARS,
    CATEGORY_LABELS,
    // DEFAULT_EXPIRY_BS,
    PROVINCE_ORDER,
    defaultEngineSpec,
    enginePills,
    formatEngineSpec,
    formatPill,
    isEvPriceMode,
    specUnit,
} from "@/lib/vehicleDefaults";
import { AdSlot } from "@/components/AdSlot";
import { GracePeriodTimeline } from "@/components/GracePeriodTimeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface BluebookCalculatorProps {
    defaultProvince?: ProvinceId;
    defaultCategory?: VehicleCategory;
    defaultEngineSpec?: number;
}

// function parseExpiry(bs: string) {
//     const [year, month, day] = bs.split("-");
//     return { year, month, day };
// }

export function BluebookCalculator({
    defaultProvince = "bagmati",
    defaultCategory = "bike",
    defaultEngineSpec: defaultSpecProp,
}: BluebookCalculatorProps) {
    const [province, setProvince] = useState<ProvinceId>(defaultProvince);
    const [category, setCategory] = useState<VehicleCategory>(defaultCategory);
    const [engineSpec, setEngineSpec] = useState(
        defaultSpecProp ?? defaultEngineSpec(defaultProvince, defaultCategory)
    );
    // const initialExpiry = parseExpiry(DEFAULT_EXPIRY_BS);
    // const [year, setYear] = useState(initialExpiry.year);
    // const [month, setMonth] = useState(initialExpiry.month);
    // const [day, setDay] = useState(initialExpiry.day);

    // no initial value
    const [year, setYear] = useState('');
    const [month, setMonth] = useState('');
    const [day, setDay] = useState('');
    const [includeInsurance, setIncludeInsurance] = useState(true);
    const [isOldVehicle, setIsOldVehicle] = useState(false);
    const [paymentDateAd, setPaymentDateAd] = useState<Date | null>(null);

    useEffect(() => {
        setPaymentDateAd(new Date());
    }, []);

    const expiryDateBs = (year && month && day) ? `${year}-${month}-${day}` : '';
    const priceMode = isEvPriceMode(province, category);
    const unit = specUnit(province, category);
    const pills = enginePills(province, category);
    const config = PROVINCE_TAX_RULES[province];

    const result: CalculationResult | { error: string } | null = useMemo(() => {
        if (!expiryDateBs || !paymentDateAd) return null;
        try {
            return calculateBluebookExpense({
                province,
                category,
                engineSpec,
                expiryDateBs,
                paymentDateAd,
                includeInsurance,
                isOldVehicle,
            });
        } catch {
            return {
                error: "That BS date is not valid for the selected year and month. Pick another day.",
            };
        }
    }, [
        province,
        category,
        engineSpec,
        expiryDateBs,
        paymentDateAd,
        includeInsurance,
        isOldVehicle,
    ]);

    function handleProvince(next: ProvinceId) {
        const nextPrice = isEvPriceMode(next, category);
        setProvince(next);
        if (nextPrice !== priceMode) {
            setEngineSpec(defaultEngineSpec(next, category));
        }
    }

    function handleCategory(next: VehicleCategory) {
        setCategory(next);
        setEngineSpec(defaultEngineSpec(province, next));
    }

    function openWhatsApp(calc: CalculationResult) {
        const text = `Hi, I want to renew my ${calc.provinceName} ${CATEGORY_LABELS[category].long} (${formatEngineSpec(province, category, engineSpec)}) bluebook expiring ${expiryDateBs}. Estimated total: NPR ${calc.grandTotal.toLocaleString("en-IN")}.`;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">
                        Bluebook Renewal Calculator
                    </CardTitle>
                    <CardDescription>
                        FY 2083/84 provincial tax, fines, renewal fee, and
                        third-party insurance — {config.nepaliName}.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="province">Province</Label>
                        <Select
                            value={province}
                            onValueChange={(value) => {
                                if (value) handleProvince(value as ProvinceId);
                            }}
                            items={PROVINCE_ORDER.map((id) => ({
                                value: id,
                                label: `${PROVINCE_TAX_RULES[id].name} · ${PROVINCE_TAX_RULES[id].nepaliName}`,
                            }))}
                        >
                            <SelectTrigger
                                id="province"
                                className="h-11 w-full"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {PROVINCE_ORDER.map((id) => (
                                    <SelectItem key={id} value={id}>
                                        {PROVINCE_TAX_RULES[id].name} ·{" "}
                                        {PROVINCE_TAX_RULES[id].nepaliName}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="pt-1">
                            {config.penaltyVerified ? (
                                <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                                    FY 2083/84 Rates & Fines Verified
                                </Badge>
                            ) : (
                                <Badge variant="secondary">
                                    FY 2083/84 Base Tax Verified · Fines Estimated
                                </Badge>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Vehicle Category</Label>
                        <Tabs
                            value={category}
                            onValueChange={(value) => {
                                if (value) {
                                    handleCategory(value as VehicleCategory);
                                }
                            }}
                        >
                            <TabsList className="flex h-auto min-h-11 w-full flex-wrap gap-1">
                                {(
                                    [
                                        "bike",
                                        "car",
                                        "ev_bike",
                                        "ev_car",
                                    ] as VehicleCategory[]
                                ).map((id) => (
                                    <TabsTrigger
                                        key={id}
                                        value={id}
                                        className="h-10 min-w-[calc(50%-4px)] flex-1 px-2 sm:min-w-0"
                                    >
                                        <span className="sm:hidden">
                                            {CATEGORY_LABELS[id].short}
                                        </span>
                                        <span className="hidden sm:inline">
                                            {CATEGORY_LABELS[id].long}
                                        </span>
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>

                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <Label htmlFor="engine-spec">{unit.label}</Label>
                            {priceMode ? (
                                <Badge variant="secondary" className="h-auto whitespace-normal py-1">
                                    Madhesh Province FY 2083/84 taxes EVs by
                                    purchase price
                                </Badge>
                            ) : null}
                        </div>
                        <Input
                            id="engine-spec"
                            type="number"
                            min={0}
                            inputMode="numeric"
                            className="h-11"
                            value={engineSpec}
                            onChange={(event) =>
                                setEngineSpec(Number(event.target.value) || 0)
                            }
                        />
                        <div className="flex flex-wrap gap-2">
                            {pills.map((pill) => {
                                const selected = engineSpec === pill;
                                return (
                                    <Button
                                        key={pill}
                                        type="button"
                                        variant={
                                            selected ? "secondary" : "outline"
                                        }
                                        className="h-11"
                                        onClick={() => setEngineSpec(pill)}
                                    >
                                        {formatPill(pill, unit.suffix)}
                                    </Button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Expiry Date (BS)</Label>
                        <div className="grid grid-cols-3 gap-2">
                            <Select
                                value={year}
                                onValueChange={(value) => {
                                    if (value) setYear(value);
                                }}
                                items={BS_YEARS.map((y) => ({
                                    value: y,
                                    label: y,
                                }))}
                            >
                                <SelectTrigger className="h-11 w-full">
                                    <SelectValue placeholder="Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    {BS_YEARS.map((y) => (
                                        <SelectItem key={y} value={y}>
                                            {y}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select
                                value={month}
                                onValueChange={(value) => {
                                    if (value) setMonth(value);
                                }}
                                items={BS_MONTHS.map((m) => ({
                                    value: m.value,
                                    label: m.label,
                                }))}
                            >
                                <SelectTrigger className="h-11 w-full">
                                    <SelectValue placeholder="Month" />
                                </SelectTrigger>
                                <SelectContent>
                                    {BS_MONTHS.map((m) => (
                                        <SelectItem
                                            key={m.value}
                                            value={m.value}
                                        >
                                            {m.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select
                                value={day}
                                onValueChange={(value) => {
                                    if (value) setDay(value);
                                }}
                                items={BS_DAYS.map((d) => ({
                                    value: d,
                                    label: d,
                                }))}
                            >
                                <SelectTrigger className="h-11 w-full">
                                    <SelectValue placeholder="Day" />
                                </SelectTrigger>
                                <SelectContent>
                                    {BS_DAYS.map((d) => (
                                        <SelectItem key={d} value={d}>
                                            {d}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <p className="font-mono text-xs text-muted-foreground">
                            {expiryDateBs}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <Label className="flex h-14 items-center justify-between gap-3 rounded-lg border px-3">
                            <span>Include Annual Third-Party Insurance</span>
                            <Switch
                                checked={includeInsurance}
                                onCheckedChange={setIncludeInsurance}
                            />
                        </Label>
                        <Label className="flex h-auto min-h-14 items-center justify-between gap-3 rounded-lg border px-3 py-2">
                            <span>
                                Vehicle older than 15/20 years (+10% Green/Age
                                surcharge)
                            </span>
                            <Switch
                                checked={isOldVehicle}
                                onCheckedChange={setIsOldVehicle}
                            />
                        </Label>
                    </div>
                </CardContent>
            </Card>

            {result === null ? (
                <Card>
                    <CardContent className="text-sm text-blue-500">
                        Please select 'Expiry Date'!
                    </CardContent>
                </Card>
            ) : "error" in result ? (
                <Card className="border-destructive/40 bg-destructive/5">
                    <CardContent className="pt-1">
                        <p className="text-sm text-destructive">{result.error}</p>
                    </CardContent>
                </Card>
            ) : (
                <Results
                    result={result}
                    onRenew={() => openWhatsApp(result)}
                    penaltyVerified={config.penaltyVerified}
                />
            )}
        </div>
    );
}

function Results({
    result,
    onRenew,
    penaltyVerified,
}: {
    result: CalculationResult;
    onRenew: () => void;
    penaltyVerified: boolean;
}) {
    const { timeline } = result;

    return (
        <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                    <CardDescription className="text-primary-foreground/70">
                        Estimated grand total
                    </CardDescription>
                    <CardTitle className="font-heading text-4xl font-semibold tracking-tight">
                        {formatNpr(result.grandTotal)}
                    </CardTitle>
                    <p className="text-sm text-primary-foreground/80">
                        {result.provinceName} · {result.nepaliProvinceName}
                    </p>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                    <Line
                        label="Base Tax"
                        value={formatNpr(result.totalBaseTax)}
                    />
                    <Separator className="bg-primary-foreground/20" />
                    <Line
                        label="Tax Fines"
                        value={formatNpr(result.totalTaxFine)}
                    />
                    <Separator className="bg-primary-foreground/20" />
                    <Line
                        label="Renewal Fee + Fine"
                        value={formatNpr(
                            result.renewalFee + result.renewalFeeFine
                        )}
                    />
                    {result.oldVehicleSurcharge > 0 ? (
                        <>
                            <Separator className="bg-primary-foreground/20" />
                            <Line
                                label="Old-Vehicle Surcharge"
                                value={formatNpr(result.oldVehicleSurcharge)}
                            />
                        </>
                    ) : null}
                    <Separator className="bg-primary-foreground/20" />
                    <Line
                        label="Third-Party Insurance"
                        value={formatNpr(result.insuranceAmount)}
                    />
                </CardContent>
            </Card>

            {timeline.isLapsedRegistration ? (
                <Card className="border-destructive bg-destructive/10">
                    <CardHeader>
                        <Badge variant="destructive">
                            Lapsed Registration
                        </Badge>
                        <CardTitle className="text-destructive">
                            Registration May Have Lapsed (5+ Fiscal Years
                            Overdue)
                        </CardTitle>
                        <CardDescription className="text-destructive/90">
                            Under provincial transport law, registrations
                            unrenewed for 5+ fiscal years may be automatically
                            cancelled and require re-registration at the Yatayat
                            office.
                        </CardDescription>
                    </CardHeader>
                </Card>
            ) : null}

            {timeline.wasCutOffByFiscalYear ? (
                <Card className="border-amber-500/50 bg-amber-50 dark:bg-amber-950/30">
                    <CardHeader>
                        <Badge variant="destructive">
                            Grace Period Trap Alert
                        </Badge>
                        <CardTitle>
                            Because your expiry collided with the fiscal year
                            cutoff, your penalty-free window was cut short by{" "}
                            {timeline.daysCutShort} days!
                        </CardTitle>
                    </CardHeader>
                </Card>
            ) : null}

            {!penaltyVerified && timeline.isOverdue ? (
                <Card className="border-amber-500/40 bg-amber-50 dark:bg-amber-950/20">
                    <CardHeader className="gap-2">
                        <Badge variant="secondary">Estimated Penalty Notice</Badge>
                        <CardDescription className="text-amber-900 dark:text-amber-200">
                            Annual vehicle tax slabs and renewal fees for{" "}
                            {result.provinceName} are verified from FY 2083/84 schedules.
                            Late fine percentages are estimated from provincial transport
                            acts—please confirm exact arrears at your local Yatayat office.
                        </CardDescription>
                    </CardHeader>
                </Card>
            ) : null}

            {timeline.amnestyNote ? (
                <Card className="border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/20">
                    <CardHeader className="gap-2">
                        <Badge className="bg-emerald-700 text-white">
                            FY 2083/84 Amnesty
                        </Badge>
                        <CardDescription className="text-emerald-900 dark:text-emerald-200">
                            {timeline.amnestyNote}
                        </CardDescription>
                    </CardHeader>
                </Card>
            ) : null}

            <Card>
                <CardHeader>
                    <CardTitle>Grace Period Timeline</CardTitle>
                    <CardDescription>
                        Expiry, legal deadline, and the raw 90-day mark.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <GracePeriodTimeline timeline={timeline} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Fiscal Year-by-Year Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[32rem] text-left text-sm">
                            <thead>
                                <tr className="border-b text-muted-foreground">
                                    <th className="py-2 pr-3 font-medium">
                                        Fiscal Year
                                    </th>
                                    <th className="py-2 pr-3 font-medium">
                                        Base Tax
                                    </th>
                                    <th className="py-2 pr-3 font-medium">
                                        Fine %
                                    </th>
                                    <th className="py-2 pr-3 font-medium">
                                        Fine Amount
                                    </th>
                                    <th className="py-2 font-medium">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {result.fiscalYearBreakdown.map((row) => (
                                    <tr
                                        key={row.fiscalYearLabel}
                                        className="border-b last:border-0"
                                    >
                                        <td className="py-2.5 pr-3 font-medium">
                                            {row.fiscalYearLabel}
                                            {row.isCurrentAdvanceYear ? (
                                                <span className="ml-2 text-xs font-normal text-muted-foreground">
                                                    current
                                                </span>
                                            ) : null}
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            {formatNpr(row.baseTax)}
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            {row.fineRatePercent}%
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            {formatNpr(row.fineAmount)}
                                        </td>
                                        <td className="py-2.5 font-medium">
                                            {formatNpr(
                                                row.baseTax + row.fineAmount
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <AdSlot id="below-breakdown" />

            <Button
                className="h-12 w-full text-base"
                onClick={onRenew}
            >
                Renew Doorstep in Kathmandu / Pokhara / Chitwan (WhatsApp)
            </Button>
        </div>
    );
}

function Line({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-primary-foreground/80">{label}</span>
            <span className="font-medium tabular-nums">{value}</span>
        </div>
    );
}

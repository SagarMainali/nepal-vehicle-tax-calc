import type { CalculationResult } from "@/lib/calculateBluebook";
import NepaliDate from "nepali-date-converter";

type Timeline = CalculationResult["timeline"];

// get date in milliseconds
function bsToMs(bs: string): number {
    const [year, month, day] = bs.split("-").map(Number);
    return new NepaliDate(year, month - 1, day).toJsDate().getTime();
}

export function GracePeriodTimeline({ timeline }: { timeline: Timeline }) {
    const expiryMs = bsToMs(timeline.expiryDateBs);
    const legalMs = bsToMs(timeline.actualDeadlineBs);
    const raw90Ms = bsToMs(timeline.raw90DayDeadlineBs);

    const min = Math.min(expiryMs, legalMs, raw90Ms);
    const max = Math.max(expiryMs, legalMs, raw90Ms);
    const span = Math.max(max - min, 1);

    const getPct = (ms: number) => ((ms - min) / span) * 100;

    const items = [
        {
            key: "expiry",
            label: "Expiry Date",
            date: timeline.expiryDateBs,
            dotClass: "bg-foreground",
            pct: getPct(expiryMs),
        },
        {
            key: "raw90",
            label: "Raw 90-Day Mark",
            date: timeline.raw90DayDeadlineBs,
            dotClass: "bg-amber-500",
            pct: getPct(raw90Ms),
        },
        {
            key: "legal",
            label: "Legal Penalty-Free Deadline",
            date: timeline.actualDeadlineBs,
            dotClass: "bg-emerald-600",
            pct: getPct(legalMs),
        },
    ];

    return (
        <div className="space-y-5">
            {/* Clean visual track with dots only */}
            <div className="relative mx-2 mt-2 h-2 rounded-full bg-muted">
                <div
                    className="absolute inset-y-0 rounded-full bg-emerald-600/25"
                    style={{
                        left: `${getPct(expiryMs)}%`,
                        width: `${Math.max(getPct(legalMs) - getPct(expiryMs), 2)}%`,
                    }}
                />
                {items.map((item) => (
                    <div
                        key={item.key}
                        title={`${item.label}: ${item.date}`}
                        className={`absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-background ${item.dotClass}`}
                        style={{ left: `${item.pct}%` }}
                    />
                ))}
            </div>

            {/* Non-overlapping 3-column legend */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {items.map((item) => (
                    <div
                        key={item.key}
                        className="flex items-start gap-2.5 rounded-lg border bg-muted/30 p-2.5"
                    >
                        <span
                            className={`mt-1 size-2.5 shrink-0 rounded-full ${item.dotClass}`}
                        />
                        <div className="min-w-0">
                            <p className="text-xs font-medium leading-snug text-foreground">
                                {item.label}
                            </p>
                            <p className="font-mono text-xs text-muted-foreground">
                                {item.date}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {timeline.isOverdue ? (
                <p className="text-sm text-destructive">
                    {timeline.daysOverdue} day
                    {timeline.daysOverdue === 1 ? "" : "s"} past the legal
                    penalty-free deadline.
                </p>
            ) : (
                <p className="text-sm text-emerald-700">
                    Still inside the penalty-free window for this expiry.
                </p>
            )}
        </div>
    );
}

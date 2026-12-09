import { cn } from "@/lib/utils";

type AdSlotId = "top-banner" | "below-breakdown";

export function AdSlot({ id }: { id: AdSlotId }) {
    const isBanner = id === "top-banner";

    return (
        <aside
            id={`ad-${id}`}
            aria-label="Advertisement"
            className={cn(
                "flex w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 text-xs text-muted-foreground",
                isBanner ? "min-h-[90px]" : "min-h-[250px]"
            )}
        >
            Advertisement
        </aside>
    );
}

export function formatNpr(amount: number): string {
    return `रु. ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatNumber(amount: number): string {
    return amount.toLocaleString("en-IN");
}

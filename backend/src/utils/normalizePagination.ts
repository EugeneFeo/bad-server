export default function normalizePagination(
    value: unknown,
    defaultValue: number,
    max: number
) {
    const number = typeof value === 'string' || typeof value === 'number'
        ? Number(value)
        : NaN

    if (!Number.isFinite(number) || number < 1) {
        return defaultValue
    }

    return Math.min(Math.floor(number), max)
}

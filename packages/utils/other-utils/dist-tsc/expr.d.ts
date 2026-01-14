/**
 * Aggregates multiple arrays of numbers into a single array using a specified strategy.
 *
 * This function aggregates element-wise across all input arrays.
 *
 * @param {Array<Array<number>>} arrays - List of arrays to aggregate
 * (e.g., multiple gene expression arrays).
 * @param {string|number} strategy - Aggregation method:
 * - 'first', 'last', or number: Selects a specific array.
 * - 'sum', 'mean': Mathematical aggregation.
 * - 'difference': Subtracts the second array from the first (requires exactly 2 arrays).
 * @returns {Array<number>|null} - The aggregated array or null on error/empty input.
 */
export declare function aggregateFeatureArrays(arrays: Array<Array<number>>, strategy: string | number): number[] | Float64Array | null;
//# sourceMappingURL=expr.d.ts.map
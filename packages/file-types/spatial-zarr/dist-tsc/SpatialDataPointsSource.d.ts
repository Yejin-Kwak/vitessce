export default class SpatialDataPointsSource extends SpatialDataTableSource {
    /**
     *
     * @param {string} path A path to within shapes.
     * @returns {Promise<"0.1">} The format version.
     */
    getPointsFormatVersion(path: string): Promise<"0.1">;
    /**
     *
     * @param {string} elementPath
     * @returns {Promise<Array<any>|null>}
     */
    loadPointsIndex(elementPath: string): Promise<Array<any> | null>;
    /**
     *
     * @param {string} elementPath The path to the points element,
     * like "points/element_name".
     * @returns {Promise<{
     *  data: [ZarrTypedArray<any>, ZarrTypedArray<any>],
     *  shape: [number, number],
     * }>} A promise for a zarr array containing the data.
     */
    loadPoints(elementPath: string): Promise<{
        data: [ZarrTypedArray<any>, ZarrTypedArray<any>];
        shape: [number, number];
    }>;
}
import SpatialDataTableSource from './SpatialDataTableSource.js';
import type { TypedArray as ZarrTypedArray } from 'zarrita';
//# sourceMappingURL=SpatialDataPointsSource.d.ts.map
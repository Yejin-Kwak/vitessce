/**
 * Wrapper around useFeatureSelectionMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [featureData, loadedSelections, extents, normData, featureStatus, errors]
 */
export function useSegmentationMultiFeatureSelection(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useFeatureSelectionMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [featureData, loadedSelections, extents, normData, featureStatus, errors]
 */
export function useSpotMultiFeatureSelection(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useObsFeatureMatrixIndicesMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [indicesData, status, errors]
 */
export function useSegmentationMultiObsFeatureMatrixIndices(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useObsFeatureMatrixIndicesMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [indicesData, status, errors]
 */
export function useSpotMultiObsFeatureMatrixIndices(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useObsLabelsMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [data, status, errors]
 */
export function usePointMultiObsLabels(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useObsLocationsMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [data, status, errors]
 */
export function useSegmentationMultiObsLocations(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
/**
 * Wrapper around useObsSetsMultiLevel.
 * @param {object} coordinationScopes
 * @param {object} coordinationScopesBy
 * @param {object} loaders
 * @param {string} dataset
 * @returns {array} [data, status, errors]
 */
export function useSegmentationMultiObsSets(coordinationScopes: object, coordinationScopesBy: object, loaders: object, dataset: string): array;
//# sourceMappingURL=data-hooks-multilevel.d.ts.map
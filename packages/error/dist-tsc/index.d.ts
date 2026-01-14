export class VitessceError extends Error {
    constructor(message: any);
}
export class LoaderNotFoundError extends VitessceError {
}
export class DataLoaderError extends VitessceError {
}
export class JsonLoaderValidationError extends DataLoaderError {
}
export class UnknownSpatialDataFormatError extends DataLoaderError {
}
export class DataFetchError extends DataLoaderError {
}
export class ZarrNodeNotFoundError extends DataLoaderError {
}
//# sourceMappingURL=index.d.ts.map
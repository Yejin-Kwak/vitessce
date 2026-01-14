class VitessceError extends Error {
  constructor(message) {
    super(message);
    this.name = "VitessceError";
  }
}
class LoaderNotFoundError extends VitessceError {
  constructor(message) {
    super(message);
    this.name = "LoaderNotFoundError";
  }
}
class DataLoaderError extends VitessceError {
  constructor(message) {
    super(message);
    this.name = "DataLoaderError";
  }
}
class JsonLoaderValidationError extends DataLoaderError {
  constructor(message) {
    super(message);
    this.name = "JsonLoaderValidationError";
  }
}
class UnknownSpatialDataFormatError extends DataLoaderError {
  constructor(message) {
    super(message);
    this.name = "UnknownSpatialDataFormatError";
  }
}
class DataFetchError extends DataLoaderError {
  constructor(message) {
    super(message);
    this.name = "DataFetchError";
  }
}
class ZarrNodeNotFoundError extends DataLoaderError {
  constructor(message) {
    super(message);
    this.name = "ZarrNodeNotFoundError";
  }
}
export {
  DataFetchError,
  DataLoaderError,
  JsonLoaderValidationError,
  LoaderNotFoundError,
  UnknownSpatialDataFormatError,
  VitessceError,
  ZarrNodeNotFoundError
};

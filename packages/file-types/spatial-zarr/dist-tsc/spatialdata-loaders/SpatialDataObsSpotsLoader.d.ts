/**
   * Loader for embedding arrays located in anndata.zarr stores.
   */
export default class SpatialDataObsSpotsLoader extends AbstractTwoStepLoader<any> {
    constructor(dataSource: any, params: import("@vitessce/types").LoaderParams);
    loadModelMatrix(): Promise<math.Matrix4>;
    modelMatrix: math.Matrix4 | undefined;
    /**
       * Class method for loading embedding coordinates, such as those from UMAP or t-SNE.
       * @returns {Promise} A promise for an array of columns.
       */
    loadSpots(): Promise<any>;
    locations: any;
    loadRadius(): Promise<any>;
    radius: any;
    loadObsIndex(): Promise<any>;
    load(): Promise<LoaderResult<{
        obsIndex: any;
        obsSpots: any;
    }>>;
}
import { AbstractTwoStepLoader } from '@vitessce/abstract';
import { math } from '@vitessce/gl';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=SpatialDataObsSpotsLoader.d.ts.map
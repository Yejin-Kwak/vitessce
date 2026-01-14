export default class PrecomputedMeshDataLoader extends AbstractTwoStepLoader<any> {
    constructor(dataSource: any, params: import("@vitessce/types").LoaderParams);
    load(url: any): Promise<LoaderResult<{
        obsIndex: null;
        obsSegmentations: {};
        obsSegmentationsType: string;
    }>>;
}
import { AbstractTwoStepLoader } from '@vitessce/abstract';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=PrecomputedMeshDataLoader.d.ts.map
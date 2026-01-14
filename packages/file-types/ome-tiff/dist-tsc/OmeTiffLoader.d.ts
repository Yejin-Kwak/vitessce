export default class OmeTiffLoader extends AbstractTwoStepLoader<any> {
    constructor(dataSource: any, params: import("../../abstract/node_modules/@vitessce/types/dist-tsc").LoaderParams);
    loadOffsets(): Promise<any>;
    load(): Promise<LoaderResult<{
        image: {
            loaders: any;
            meta: any;
            instance: ImageWrapper;
        };
        featureIndex: string[];
    }>>;
    autoImageCache: Promise<any[]> | undefined;
}
import { AbstractTwoStepLoader } from '@vitessce/abstract';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=OmeTiffLoader.d.ts.map
export default class GenomicProfilesZarrLoader extends AbstractTwoStepLoader<any> {
    constructor(dataSource: any, params: import("@vitessce/types").LoaderParams);
    loadAttrs(): Promise<any>;
    attrs: any;
    load(): Promise<LoaderResult<{
        genomicProfiles: {
            storeRoot: any;
            attrs: any;
        };
    }>>;
}
import { AbstractTwoStepLoader } from '@vitessce/abstract';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=GenomicProfilesZarrLoader.d.ts.map
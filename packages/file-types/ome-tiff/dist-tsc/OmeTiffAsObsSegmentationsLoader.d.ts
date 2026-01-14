export default class OmeTiffAsObsSegmentationsLoader extends OmeTiffLoader {
    load(): Promise<LoaderResult<{
        obsSegmentationsType: string;
        obsSegmentations: {
            loaders: any;
            meta: any;
            instance: ImageWrapper;
        };
    }>>;
}
import OmeTiffLoader from './OmeTiffLoader.js';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=OmeTiffAsObsSegmentationsLoader.d.ts.map
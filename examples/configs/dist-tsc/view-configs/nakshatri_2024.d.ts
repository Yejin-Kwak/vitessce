export namespace nakshatri2024natureMedH5ad {
    let version: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: {
            fileType: string;
            url: string;
            coordinationValues: {
                obsType: string;
                featureType: string;
                featureValueType: string;
                embeddingType: string;
            };
            options: {
                featureLabels: {
                    path: string;
                };
                obsFeatureMatrix: {
                    path: string;
                };
                obsEmbedding: {
                    path: string;
                };
                obsSets: {
                    name: string;
                    path: string;
                }[];
                refSpecUrl: string;
            };
        }[];
    }[];
    let initStrategy: string;
    namespace coordinationSpace {
        namespace embeddingType {
            let UMAP: string;
        }
        namespace obsType {
            let A: string;
        }
        namespace featureType {
            let A_1: string;
            export { A_1 as A };
        }
        namespace featureValueType {
            let A_2: string;
            export { A_2 as A };
        }
        namespace featureValueColormapRange {
            let A_3: number[];
            export { A_3 as A };
        }
    }
    let layout: ({
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            obsType: string;
            embeddingType?: undefined;
            featureType?: undefined;
            featureValueType?: undefined;
            featureValueColormapRange?: undefined;
        };
        uid: string;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            embeddingType: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            featureValueColormapRange: string;
        };
        uid: string;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            featureType: string;
            obsType?: undefined;
            embeddingType?: undefined;
            featureValueType?: undefined;
            featureValueColormapRange?: undefined;
        };
        uid: string;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        uid: string;
        coordinationScopes?: undefined;
    })[];
}
//# sourceMappingURL=nakshatri_2024.d.ts.map
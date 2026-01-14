export namespace kpmpSpatialAtlasOct2024 {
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
        namespace embeddingObsSetLabelsVisible {
            let A_3: boolean;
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
            featureType?: undefined;
            featureSelection?: undefined;
            embeddingType?: undefined;
            featureValueType?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            obsType: string;
            featureType: string;
            featureSelection?: undefined;
            embeddingType?: undefined;
            featureValueType?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            obsType: string;
            featureType: string;
            featureSelection: string;
            embeddingType?: undefined;
            featureValueType?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        uid: string;
        props?: undefined;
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
            embeddingObsSetLabelsVisible: string;
            featureSelection?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        h: number;
        w: number;
        x: number;
        y: number;
        coordinationScopes: {
            featureType: string;
            obsType?: undefined;
            featureSelection?: undefined;
            embeddingType?: undefined;
            featureValueType?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        props: {
            enableMultiSelect: boolean;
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
            featureSelection: string;
            obsType?: undefined;
            embeddingType?: undefined;
            featureValueType?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        props: {
            enableMultiSelect: boolean;
        };
        uid: string;
    })[];
}
//# sourceMappingURL=kpmp_spatial_atlas_oct_2024.d.ts.map
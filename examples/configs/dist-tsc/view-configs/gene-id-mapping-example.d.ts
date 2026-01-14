export namespace geneIdMappingExample {
    namespace coordinationSpace {
        namespace dataset {
            let A: string;
        }
        namespace embeddingType {
            let A_1: string;
            export { A_1 as A };
        }
        namespace obsLabelsType {
            let A_2: string;
            export { A_2 as A };
            export let B: string;
            export let C: string;
            export let D: string;
            export let E: string;
        }
    }
    let datasets: {
        files: {
            fileType: string;
            options: {
                featureLabels: {
                    path: string;
                };
                obsEmbedding: {
                    dims: number[];
                    embeddingType: string;
                    path: string;
                }[];
                obsFeatureMatrix: {
                    initialFeatureFilterPath: string;
                    path: string;
                };
                obsLabels: {
                    obsLabelsType: string;
                    path: string;
                }[];
                obsSets: {
                    name: string;
                    path: string;
                }[];
            };
            url: string;
        }[];
        name: string;
        uid: string;
    }[];
    let description: string;
    let initStrategy: string;
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            embeddingType: string;
            obsLabelsType: string[];
        };
        h: number;
        w: number;
        x: number;
        y: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsLabelsType: string[];
            embeddingType?: undefined;
        };
        h: number;
        w: number;
        x: number;
        y: number;
    })[];
    let name: string;
    let version: string;
}
//# sourceMappingURL=gene-id-mapping-example.d.ts.map
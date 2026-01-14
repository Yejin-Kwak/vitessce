export namespace citeSeq {
    let version: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: {
            fileType: string;
            url: string;
            options: {
                obsEmbedding: {
                    path: string;
                    dims: number[];
                    embeddingType: string;
                }[];
                obsSets: ({
                    name: string;
                    path: string;
                } | {
                    name: string;
                    path: string[];
                })[];
                obsFeatureMatrix: {
                    path: string;
                };
            };
            coordinationValues: {
                featureType: string;
                featureValueType: string;
            };
        }[];
    }[];
    namespace coordinationSpace {
        namespace dataset {
            let A: string;
        }
        namespace embeddingType {
            let A_1: string;
            export { A_1 as A };
            export let B: string;
        }
        namespace featureType {
            let A_2: string;
            export { A_2 as A };
            let B_1: string;
            export { B_1 as B };
        }
        namespace featureValueType {
            let A_3: string;
            export { A_3 as A };
            let B_2: string;
            export { B_2 as B };
        }
        namespace featureSelection {
            let A_4: string[];
            export { A_4 as A };
            let B_3: string[];
            export { B_3 as B };
        }
        namespace obsColorEncoding {
            let A_5: string;
            export { A_5 as A };
            let B_4: string;
            export { B_4 as B };
        }
        namespace featureValueColormapRange {
            let A_6: number[];
            export { A_6 as A };
            let B_5: number[];
            export { B_5 as B };
        }
        namespace embeddingZoom {
            let A_7: number;
            export { A_7 as A };
        }
        namespace embeddingTargetX {
            let A_8: number;
            export { A_8 as A };
        }
        namespace embeddingTargetY {
            let A_9: number;
            export { A_9 as A };
        }
        namespace embeddingObsSetLabelsVisible {
            let A_10: boolean;
            export { A_10 as A };
        }
        namespace obsSetSelection {
            let A_11: string[][];
            export { A_11 as A };
        }
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            embeddingType: string;
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            featureValueColormapRange: string;
            embeddingZoom: string;
            embeddingTargetX: string;
            embeddingTargetY: string;
            embeddingObsSetLabelsVisible: string;
            obsSetSelection: string;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props?: undefined;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            featureValueColormapRange: string;
            obsSetSelection: string;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props?: undefined;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsSetSelection: string;
            embeddingType?: undefined;
            featureType?: undefined;
            featureValueType?: undefined;
            featureSelection?: undefined;
            obsColorEncoding?: undefined;
            featureValueColormapRange?: undefined;
            embeddingZoom?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props?: undefined;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            featureValueColormapRange: string;
            obsSetSelection: string;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            transpose: boolean;
        };
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=cite-seq.d.ts.map
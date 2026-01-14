export namespace multiome {
    let version: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: ({
            fileType: string;
            url: string;
            options: {
                obsEmbedding: {
                    path: string;
                    dims: number[];
                    embeddingType: string;
                }[];
                obsSets: {
                    name: string;
                    path: string;
                }[];
                obsFeatureMatrix: {
                    path: string;
                    featureFilterPath: string;
                };
            };
            coordinationValues: {
                featureType: string;
                featureValueType: string;
            };
        } | {
            fileType: string;
            url: string;
            options?: undefined;
            coordinationValues?: undefined;
        })[];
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
            let A_4: null;
            export { A_4 as A };
            let B_3: null;
            export { B_3 as B };
            export let C: string[];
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
        namespace genomicTargetX {
            let A_11: number;
            export { A_11 as A };
        }
        namespace genomicTargetY {
            let A_12: number;
            export { A_12 as A };
        }
        namespace genomicZoomX {
            let A_13: number;
            export { A_13 as A };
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
            genomicTargetX?: undefined;
            genomicTargetY?: undefined;
            genomicZoomX?: undefined;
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
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            genomicTargetX?: undefined;
            genomicTargetY?: undefined;
            genomicZoomX?: undefined;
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
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            genomicTargetX?: undefined;
            genomicTargetY?: undefined;
            genomicZoomX?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            transpose: boolean;
        };
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            genomicTargetX: string;
            genomicTargetY: string;
            genomicZoomX: string;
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
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=multiome.d.ts.map
export namespace osmFish {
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
                obsLocations: {
                    path: string;
                };
                obsSegmentations: {
                    path: string;
                };
                obsEmbedding: {
                    path: string;
                    dims: number[];
                    embeddingType: string;
                }[];
                obsSets: {
                    name: string;
                    path: string[];
                }[];
                obsFeatureMatrix: {
                    path: string;
                };
            };
        } | {
            fileType: string;
            url: string;
            options?: undefined;
        })[];
    }[];
    namespace coordinationSpace {
        namespace dataset {
            let A: string;
        }
        namespace embeddingType {
            let A_1: string;
            export { A_1 as A };
        }
        namespace spatialZoom {
            let A_2: number;
            export { A_2 as A };
            export let B: number;
        }
        namespace spatialTargetX {
            let A_3: number;
            export { A_3 as A };
            let B_1: number;
            export { B_1 as B };
        }
        namespace spatialTargetY {
            let A_4: number;
            export { A_4 as A };
            let B_2: number;
            export { B_2 as B };
        }
        namespace spatialImageLayer {
            let A_5: {
                type: string;
                index: number;
                visible: boolean;
                colormap: null;
                opacity: number;
                domainType: string;
                transparentColor: null;
                renderingMode: string;
                use3d: boolean;
                channels: {
                    selection: {
                        c: number;
                    };
                    color: number[];
                    visible: boolean;
                    slider: number[];
                }[];
            }[];
            export { A_5 as A };
        }
        namespace spatialSegmentationLayer {
            export namespace A_6 {
                let opacity: number;
                let radius: number;
                let visible: boolean;
                let stroked: boolean;
            }
            export { A_6 as A };
        }
        namespace embeddingZoom {
            let A_7: number;
            export { A_7 as A };
        }
        namespace obsSetSelection {
            let A_8: string[][];
            export { A_8 as A };
        }
        namespace obsColorEncoding {
            let A_9: string;
            export { A_9 as A };
        }
        namespace featureSelection {
            let A_10: string[];
            export { A_10 as A };
            let B_3: string[];
            export { B_3 as B };
        }
        namespace embeddingObsSetLabelsVisible {
            let A_11: boolean;
            export { A_11 as A };
        }
        namespace embeddingObsSetLabelSize {
            let A_12: number;
            export { A_12 as A };
        }
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialImageLayer: string;
            spatialSegmentationLayer: string;
            featureSelection?: undefined;
            obsSetSelection?: undefined;
            obsColorEncoding?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            featureSelection: string;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            obsSetSelection?: undefined;
            obsColorEncoding?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsSetSelection: string;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            featureSelection?: undefined;
            obsColorEncoding?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialImageLayer: string;
            spatialSegmentationLayer: string;
            obsSetSelection: string;
            obsColorEncoding: string;
            featureSelection?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialImageLayer: string;
            spatialSegmentationLayer: string;
            featureSelection: string;
            obsSetSelection?: undefined;
            obsColorEncoding?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            embeddingType: string;
            embeddingZoom: string;
            obsSetSelection: string;
            obsColorEncoding: string;
            embeddingObsSetLabelsVisible: string;
            embeddingObsSetLabelSize: string;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            featureSelection?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsSetSelection: string;
            featureSelection: string;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            obsColorEncoding?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=osmfish.d.ts.map
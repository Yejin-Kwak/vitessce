export namespace visium {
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
                obsSets: ({
                    name: string;
                    path: string;
                } | {
                    name: string;
                    path: string[];
                })[];
                obsFeatureMatrix: {
                    path: string;
                    initialFeatureFilterPath: string;
                };
            };
            coordinationValues: {
                obsType: string;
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
        namespace obsType {
            let A_1: string;
            export { A_1 as A };
        }
        namespace spatialSegmentationLayer {
            export namespace A_2 {
                let radius: number;
                let stroked: boolean;
                let visible: boolean;
                let opacity: number;
            }
            export { A_2 as A };
        }
        namespace spatialImageLayer {
            let A_3: {
                type: string;
                index: number;
                colormap: null;
                transparentColor: null;
                opacity: number;
                domainType: string;
                channels: {
                    selection: {
                        c: number;
                    };
                    color: number[];
                    visible: boolean;
                    slider: number[];
                }[];
            }[];
            export { A_3 as A };
        }
        namespace spatialZoom {
            let A_4: number;
            export { A_4 as A };
        }
        namespace spatialTargetX {
            let A_5: number;
            export { A_5 as A };
        }
        namespace spatialTargetY {
            let A_6: number;
            export { A_6 as A };
        }
        namespace obsColorEncoding {
            let A_7: string;
            export { A_7 as A };
            export let B: string;
            export let C: string;
        }
        namespace featureSelection {
            let A_8: string[];
            export { A_8 as A };
            let B_1: string[];
            export { B_1 as B };
        }
        namespace featureValueColormapRange {
            let A_9: number[];
            export { A_9 as A };
        }
        namespace obsSetSelection {
            let A_10: string[][];
            export { A_10 as A };
        }
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            spatialSegmentationLayer: string;
            spatialImageLayer: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            obsColorEncoding: string;
            obsSetSelection: string;
            featureSelection?: undefined;
            featureValueColormapRange?: undefined;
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
            obsType: string;
            spatialSegmentationLayer: string;
            spatialImageLayer: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            obsColorEncoding: string;
            featureSelection: string;
            featureValueColormapRange: string;
            obsSetSelection?: undefined;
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
            obsType: string;
            spatialSegmentationLayer: string;
            spatialImageLayer: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
            obsColorEncoding?: undefined;
            obsSetSelection?: undefined;
            featureSelection?: undefined;
            featureValueColormapRange?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            disableChannelsIfRgbDetected: boolean;
        };
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            obsColorEncoding: string;
            obsSetSelection: string;
            spatialSegmentationLayer?: undefined;
            spatialImageLayer?: undefined;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            featureSelection?: undefined;
            featureValueColormapRange?: undefined;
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
            obsType: string;
            obsColorEncoding: string;
            featureSelection: string;
            spatialSegmentationLayer?: undefined;
            spatialImageLayer?: undefined;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            obsSetSelection?: undefined;
            featureValueColormapRange?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props?: undefined;
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=visium.d.ts.map
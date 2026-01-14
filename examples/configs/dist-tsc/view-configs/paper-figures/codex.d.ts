export namespace codex {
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
                };
                schemaVersion?: undefined;
                usePhysicalSizeScaling?: undefined;
                images?: undefined;
                renderLayers?: undefined;
            };
            coordinationValues: {
                obsType: string;
                featureType: string;
                featureValueType: string;
            };
        } | {
            fileType: string;
            options: {
                schemaVersion: string;
                usePhysicalSizeScaling: boolean;
                images: {
                    name: string;
                    type: string;
                    url: string;
                    metadata: {
                        omeTiffOffsetsUrl: string;
                        isBitmask: boolean;
                    };
                }[];
                renderLayers: string[];
                obsLocations?: undefined;
                obsEmbedding?: undefined;
                obsSets?: undefined;
                obsFeatureMatrix?: undefined;
            };
            url?: undefined;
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
        }
        namespace featureType {
            let A_2: string;
            export { A_2 as A };
        }
        namespace featureSelection {
            let A_3: string[];
            export { A_3 as A };
        }
        namespace featureValueColormapRange {
            let A_4: number[];
            export { A_4 as A };
        }
        namespace embeddingZoom {
            let A_5: number;
            export { A_5 as A };
        }
        namespace spatialTargetX {
            let A_6: number;
            export { A_6 as A };
        }
        namespace spatialTargetY {
            let A_7: number;
            export { A_7 as A };
        }
        namespace spatialZoom {
            let A_8: number;
            export { A_8 as A };
        }
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            featureType: string;
            featureSelection: string;
            featureValueColormapRange: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialZoom: string;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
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
            embeddingType: string;
            featureType: string;
            featureSelection: string;
            featureValueColormapRange: string;
            embeddingZoom: string;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialZoom?: undefined;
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
            featureSelection: string;
            featureValueColormapRange: string;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialZoom?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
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
            featureSelection: string;
            featureValueColormapRange: string;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialZoom?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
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
//# sourceMappingURL=codex.d.ts.map
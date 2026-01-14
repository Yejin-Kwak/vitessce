export namespace multimodalIms {
    let version: string;
    let uid: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: ({
            fileType: string;
            url: string;
            coordinationValues?: undefined;
            options?: undefined;
        } | {
            fileType: string;
            url: string;
            coordinationValues: {
                obsType: string;
                embeddingType?: undefined;
                featureType?: undefined;
                featureValueType?: undefined;
            };
            options?: undefined;
        } | {
            url: string;
            coordinationValues: {
                obsType: string;
                embeddingType?: undefined;
                featureType?: undefined;
                featureValueType?: undefined;
            };
            fileType: string;
            options: {
                path: string;
                dims?: undefined;
            };
        } | {
            url: string;
            coordinationValues: {
                obsType: string;
                embeddingType: string;
                featureType?: undefined;
                featureValueType?: undefined;
            };
            fileType: string;
            options: {
                path: string;
                dims: number[];
            };
        } | {
            url: string;
            coordinationValues: {
                obsType: string;
                embeddingType?: undefined;
                featureType?: undefined;
                featureValueType?: undefined;
            };
            fileType: string;
            options: {
                name: string;
                path: string;
            }[];
        } | {
            url: string;
            coordinationValues: {
                featureType: string;
                obsType?: undefined;
                embeddingType?: undefined;
                featureValueType?: undefined;
            };
            fileType: string;
            options: {
                path: string;
                dims?: undefined;
            };
        } | {
            url: string;
            coordinationValues: {
                obsType: string;
                featureType: string;
                featureValueType: string;
                embeddingType?: undefined;
            };
            fileType: string;
            options: {
                path: string;
                dims?: undefined;
            };
        })[];
    }[];
    namespace coordinationSpace {
        namespace embeddingType {
            let A: string;
            let B: string;
        }
        namespace spatialZoom {
            let A_1: number;
            export { A_1 as A };
        }
        namespace spatialRotation {
            let A_2: number;
            export { A_2 as A };
        }
        namespace spatialTargetX {
            let A_3: number;
            export { A_3 as A };
        }
        namespace spatialTargetY {
            let A_4: number;
            export { A_4 as A };
        }
        namespace spatialTargetZ {
            let A_5: number;
            export { A_5 as A };
        }
        namespace spatialRotationX {
            let A_6: number;
            export { A_6 as A };
        }
        namespace spatialRotationY {
            let A_7: null;
            export { A_7 as A };
        }
        namespace spatialRotationZ {
            let A_8: null;
            export { A_8 as A };
        }
        namespace spatialRotationOrbit {
            let A_9: number;
            export { A_9 as A };
        }
        namespace spatialOrbitAxis {
            let A_10: null;
            export { A_10 as A };
        }
        namespace spatialAxisFixed {
            let A_11: boolean;
            export { A_11 as A };
        }
        namespace spatialImageLayer {
            let A_12: {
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
                        t: number;
                        z: number;
                    };
                    color: number[];
                    visible: boolean;
                    slider: number[];
                }[];
                modelMatrix: number[];
                resolution: number;
                xSlice: number[];
                ySlice: number[];
                zSlice: number[];
            }[];
            export { A_12 as A };
        }
        namespace spatialSegmentationLayer {
            let A_13: {
                channels: {
                    color: number[];
                    selection: {
                        c: number;
                        t: number;
                        z: number;
                    };
                    slider: number[];
                    visible: boolean;
                }[];
                colormap: null;
                transparentColor: number[];
                index: number;
                opacity: number;
                domainType: string;
                renderingMode: string;
                type: string;
                use3d: boolean;
                visible: boolean;
            }[];
            export { A_13 as A };
        }
        namespace dataset {
            let A_14: string;
            export { A_14 as A };
        }
        namespace obsType {
            let A_15: string;
            export { A_15 as A };
        }
        namespace featureType {
            let A_16: string;
            export { A_16 as A };
        }
        namespace featureValueType {
            let A_17: string;
            export { A_17 as A };
        }
        namespace obsLabelsType {
            let A_18: null;
            export { A_18 as A };
        }
        namespace embeddingZoom {
            let A_19: number;
            export { A_19 as A };
            let B_1: number;
            export { B_1 as B };
        }
        namespace embeddingRotation {
            let A_20: number;
            export { A_20 as A };
        }
        namespace embeddingTargetX {
            let A_21: number;
            export { A_21 as A };
            let B_2: number;
            export { B_2 as B };
        }
        namespace embeddingTargetY {
            let A_22: number;
            export { A_22 as A };
            let B_3: number;
            export { B_3 as B };
        }
        namespace embeddingTargetZ {
            let A_23: number;
            export { A_23 as A };
            let B_4: number;
            export { B_4 as B };
        }
        namespace embeddingObsSetPolygonsVisible {
            let A_24: boolean;
            export { A_24 as A };
            let B_5: boolean;
            export { B_5 as B };
        }
        namespace embeddingObsSetLabelsVisible {
            let A_25: boolean;
            export { A_25 as A };
            let B_6: boolean;
            export { B_6 as B };
        }
        namespace embeddingObsSetLabelSize {
            let A_26: number;
            export { A_26 as A };
            let B_7: number;
            export { B_7 as B };
        }
        namespace embeddingObsRadius {
            let A_27: number;
            export { A_27 as A };
            let B_8: number;
            export { B_8 as B };
        }
        namespace embeddingObsOpacity {
            let A_28: number;
            export { A_28 as A };
            let B_9: number;
            export { B_9 as B };
        }
        namespace embeddingObsRadiusMode {
            let A_29: string;
            export { A_29 as A };
        }
        namespace embeddingObsOpacityMode {
            let A_30: string;
            export { A_30 as A };
        }
        namespace spatialNeighborhoodLayer {
            let A_31: null;
            export { A_31 as A };
        }
        namespace spatialPointLayer {
            let A_32: null;
            export { A_32 as A };
        }
        namespace heatmapZoomX {
            let A_33: number;
            export { A_33 as A };
        }
        namespace heatmapZoomY {
            let A_34: number;
            export { A_34 as A };
        }
        namespace heatmapTargetX {
            let A_35: number;
            export { A_35 as A };
        }
        namespace heatmapTargetY {
            let A_36: number;
            export { A_36 as A };
        }
        namespace obsFilter {
            let A_37: null;
            export { A_37 as A };
        }
        namespace obsHighlight {
            let A_38: string;
            export { A_38 as A };
        }
        namespace obsSetSelection {
            let A_39: string[][];
            export { A_39 as A };
        }
        namespace obsSetExpansion {
            let A_40: never[];
            export { A_40 as A };
        }
        namespace obsSetHighlight {
            let A_41: null;
            export { A_41 as A };
        }
        namespace obsSetColor {
            let A_42: {
                path: string[];
                color: number[];
            }[];
            export { A_42 as A };
        }
        namespace obsColorEncoding {
            let A_43: string;
            export { A_43 as A };
        }
        namespace featureFilter {
            let A_44: null;
            export { A_44 as A };
        }
        namespace featureHighlight {
            let A_45: null;
            export { A_45 as A };
        }
        namespace featureSelection {
            let A_46: null;
            export { A_46 as A };
        }
        namespace tooltipsVisible {
            let A_47: boolean;
            export { A_47 as A };
        }
        namespace featureValueColormap {
            let A_48: string;
            export { A_48 as A };
        }
        namespace featureValueColormapRange {
            let A_49: number[];
            export { A_49 as A };
        }
        namespace additionalObsSets {
            let A_50: null;
            export { A_50 as A };
        }
        namespace moleculeHighlight {
            let A_51: null;
            export { A_51 as A };
        }
    }
    let layout: ({
        component: string;
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            spatialAxisFixed: string;
            spatialOrbitAxis: string;
            spatialRotation: string;
            spatialRotationOrbit: string;
            spatialRotationX: string;
            spatialRotationY: string;
            spatialRotationZ: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialTargetZ: string;
            spatialZoom: string;
            spatialImageLayer: string;
            spatialSegmentationLayer: string;
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            obsLabelsType: string;
            spatialNeighborhoodLayer: string;
            spatialPointLayer: string;
            obsFilter: string;
            obsHighlight: string;
            obsSetSelection: string;
            obsSetHighlight: string;
            obsSetColor: string;
            obsColorEncoding: string;
            featureHighlight: string;
            featureSelection: string;
            tooltipsVisible: string;
            featureValueColormap: string;
            featureValueColormapRange: string;
            additionalObsSets: string;
            moleculeHighlight: string;
            heatmapZoomX?: undefined;
            heatmapZoomY?: undefined;
            heatmapTargetX?: undefined;
            heatmapTargetY?: undefined;
            featureFilter?: undefined;
            obsSetExpansion?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingRotation?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingTargetZ?: undefined;
            embeddingObsSetPolygonsVisible?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
            embeddingObsRadius?: undefined;
            embeddingObsOpacity?: undefined;
            embeddingObsRadiusMode?: undefined;
            embeddingObsOpacityMode?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            spatialAxisFixed: string;
            spatialOrbitAxis: string;
            spatialRotation: string;
            spatialRotationOrbit: string;
            spatialRotationX: string;
            spatialRotationY: string;
            spatialRotationZ: string;
            spatialTargetX: string;
            spatialTargetY: string;
            spatialTargetZ: string;
            spatialZoom: string;
            spatialImageLayer: string;
            spatialSegmentationLayer: string;
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            spatialNeighborhoodLayer: string;
            spatialPointLayer: string;
            obsLabelsType?: undefined;
            obsFilter?: undefined;
            obsHighlight?: undefined;
            obsSetSelection?: undefined;
            obsSetHighlight?: undefined;
            obsSetColor?: undefined;
            obsColorEncoding?: undefined;
            featureHighlight?: undefined;
            featureSelection?: undefined;
            tooltipsVisible?: undefined;
            featureValueColormap?: undefined;
            featureValueColormapRange?: undefined;
            additionalObsSets?: undefined;
            moleculeHighlight?: undefined;
            heatmapZoomX?: undefined;
            heatmapZoomY?: undefined;
            heatmapTargetX?: undefined;
            heatmapTargetY?: undefined;
            featureFilter?: undefined;
            obsSetExpansion?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingRotation?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingTargetZ?: undefined;
            embeddingObsSetPolygonsVisible?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
            embeddingObsRadius?: undefined;
            embeddingObsOpacity?: undefined;
            embeddingObsRadiusMode?: undefined;
            embeddingObsOpacityMode?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        props: {
            transpose: boolean;
            variablesLabelOverride: string;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            obsLabelsType: string;
            heatmapZoomX: string;
            heatmapZoomY: string;
            heatmapTargetX: string;
            heatmapTargetY: string;
            obsFilter: string;
            obsHighlight: string;
            obsSetSelection: string;
            obsSetHighlight: string;
            obsSetColor: string;
            obsColorEncoding: string;
            featureFilter: string;
            featureHighlight: string;
            featureSelection: string;
            tooltipsVisible: string;
            featureValueColormap: string;
            featureValueColormapRange: string;
            additionalObsSets: string;
            spatialAxisFixed?: undefined;
            spatialOrbitAxis?: undefined;
            spatialRotation?: undefined;
            spatialRotationOrbit?: undefined;
            spatialRotationX?: undefined;
            spatialRotationY?: undefined;
            spatialRotationZ?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialTargetZ?: undefined;
            spatialZoom?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            spatialNeighborhoodLayer?: undefined;
            spatialPointLayer?: undefined;
            moleculeHighlight?: undefined;
            obsSetExpansion?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingRotation?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingTargetZ?: undefined;
            embeddingObsSetPolygonsVisible?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
            embeddingObsRadius?: undefined;
            embeddingObsOpacity?: undefined;
            embeddingObsRadiusMode?: undefined;
            embeddingObsOpacityMode?: undefined;
        };
        uid: string;
    } | {
        component: string;
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            obsSetSelection: string;
            obsSetExpansion: string;
            obsSetHighlight: string;
            obsSetColor: string;
            obsColorEncoding: string;
            featureSelection: string;
            additionalObsSets: string;
            spatialAxisFixed?: undefined;
            spatialOrbitAxis?: undefined;
            spatialRotation?: undefined;
            spatialRotationOrbit?: undefined;
            spatialRotationX?: undefined;
            spatialRotationY?: undefined;
            spatialRotationZ?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialTargetZ?: undefined;
            spatialZoom?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            featureType?: undefined;
            featureValueType?: undefined;
            obsLabelsType?: undefined;
            spatialNeighborhoodLayer?: undefined;
            spatialPointLayer?: undefined;
            obsFilter?: undefined;
            obsHighlight?: undefined;
            featureHighlight?: undefined;
            tooltipsVisible?: undefined;
            featureValueColormap?: undefined;
            featureValueColormapRange?: undefined;
            moleculeHighlight?: undefined;
            heatmapZoomX?: undefined;
            heatmapZoomY?: undefined;
            heatmapTargetX?: undefined;
            heatmapTargetY?: undefined;
            featureFilter?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingRotation?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingTargetZ?: undefined;
            embeddingObsSetPolygonsVisible?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
            embeddingObsRadius?: undefined;
            embeddingObsOpacity?: undefined;
            embeddingObsRadiusMode?: undefined;
            embeddingObsOpacityMode?: undefined;
        };
        uid: string;
        props?: undefined;
    } | {
        component: string;
        props: {
            variablesLabelOverride: string;
            transpose?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            obsSetSelection: string;
            obsColorEncoding: string;
            featureFilter: string;
            featureHighlight: string;
            featureSelection: string;
            spatialAxisFixed?: undefined;
            spatialOrbitAxis?: undefined;
            spatialRotation?: undefined;
            spatialRotationOrbit?: undefined;
            spatialRotationX?: undefined;
            spatialRotationY?: undefined;
            spatialRotationZ?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialTargetZ?: undefined;
            spatialZoom?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            obsLabelsType?: undefined;
            spatialNeighborhoodLayer?: undefined;
            spatialPointLayer?: undefined;
            obsFilter?: undefined;
            obsHighlight?: undefined;
            obsSetHighlight?: undefined;
            obsSetColor?: undefined;
            tooltipsVisible?: undefined;
            featureValueColormap?: undefined;
            featureValueColormapRange?: undefined;
            additionalObsSets?: undefined;
            moleculeHighlight?: undefined;
            heatmapZoomX?: undefined;
            heatmapZoomY?: undefined;
            heatmapTargetX?: undefined;
            heatmapTargetY?: undefined;
            obsSetExpansion?: undefined;
            embeddingType?: undefined;
            embeddingZoom?: undefined;
            embeddingRotation?: undefined;
            embeddingTargetX?: undefined;
            embeddingTargetY?: undefined;
            embeddingTargetZ?: undefined;
            embeddingObsSetPolygonsVisible?: undefined;
            embeddingObsSetLabelsVisible?: undefined;
            embeddingObsSetLabelSize?: undefined;
            embeddingObsRadius?: undefined;
            embeddingObsOpacity?: undefined;
            embeddingObsRadiusMode?: undefined;
            embeddingObsOpacityMode?: undefined;
        };
        uid: string;
    } | {
        component: string;
        x: number;
        y: number;
        w: number;
        h: number;
        coordinationScopes: {
            embeddingType: string;
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            obsLabelsType: string;
            embeddingZoom: string;
            embeddingRotation: string;
            embeddingTargetX: string;
            embeddingTargetY: string;
            embeddingTargetZ: string;
            embeddingObsSetPolygonsVisible: string;
            embeddingObsSetLabelsVisible: string;
            embeddingObsSetLabelSize: string;
            embeddingObsRadius: string;
            embeddingObsOpacity: string;
            embeddingObsRadiusMode: string;
            embeddingObsOpacityMode: string;
            obsFilter: string;
            obsHighlight: string;
            obsSetSelection: string;
            obsSetHighlight: string;
            obsSetColor: string;
            obsColorEncoding: string;
            featureHighlight: string;
            featureSelection: string;
            tooltipsVisible: string;
            featureValueColormap: string;
            featureValueColormapRange: string;
            additionalObsSets: string;
            spatialAxisFixed?: undefined;
            spatialOrbitAxis?: undefined;
            spatialRotation?: undefined;
            spatialRotationOrbit?: undefined;
            spatialRotationX?: undefined;
            spatialRotationY?: undefined;
            spatialRotationZ?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
            spatialTargetZ?: undefined;
            spatialZoom?: undefined;
            spatialImageLayer?: undefined;
            spatialSegmentationLayer?: undefined;
            spatialNeighborhoodLayer?: undefined;
            spatialPointLayer?: undefined;
            moleculeHighlight?: undefined;
            heatmapZoomX?: undefined;
            heatmapZoomY?: undefined;
            heatmapTargetX?: undefined;
            heatmapTargetY?: undefined;
            featureFilter?: undefined;
            obsSetExpansion?: undefined;
        };
        uid: string;
        props?: undefined;
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=multimodal-ims.d.ts.map
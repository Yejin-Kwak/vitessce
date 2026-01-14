export namespace spatialDataKpmp2023 {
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
                image: {
                    path: string;
                    coordinateSystem: string;
                };
                obsFeatureMatrix?: undefined;
                obsSegmentations?: undefined;
                obsSets?: undefined;
            };
            coordinationValues?: undefined;
        } | {
            fileType: string;
            url: string;
            options: {
                obsFeatureMatrix: {
                    path: string;
                };
                obsSegmentations: {
                    path: string;
                    tablePath: string;
                    coordinateSystem: string;
                };
                image?: undefined;
                obsSets?: undefined;
            };
            coordinationValues: {
                fileUid: string;
                obsType: string;
                featureType: string;
                featureValueType: string;
            };
        } | {
            fileType: string;
            url: string;
            options: {
                obsSegmentations: {
                    path: string;
                    tablePath: string;
                    coordinateSystem: string;
                };
                image?: undefined;
                obsFeatureMatrix?: undefined;
                obsSets?: undefined;
            };
            coordinationValues: {
                fileUid: string;
                obsType: string;
                featureType: string;
                featureValueType: string;
            };
        } | {
            fileType: string;
            url: string;
            options: {
                obsFeatureMatrix: {
                    path: string;
                };
                obsSets: {
                    obsSets: ({
                        name: string;
                        path: string;
                    } | {
                        name: string;
                        path: string[];
                    })[];
                    tablePath: string;
                };
                obsSegmentations: {
                    path: string;
                    tablePath: string;
                    coordinateSystem: string;
                };
                image?: undefined;
            };
            coordinationValues: {
                fileUid: string;
                obsType: string;
                featureType: string;
                featureValueType: string;
            };
        })[];
    }[];
    namespace coordinationSpace {
        export namespace dataset {
            let A: string;
        }
        export namespace featureType {
            let A_1: string;
            export { A_1 as A };
        }
        export namespace featureValueType {
            let A_2: string;
            export { A_2 as A };
        }
        export namespace obsType {
            let A_3: string;
            export { A_3 as A };
            export let B: string;
            export let C: string;
            export let D: string;
            export let init_A_obsSegmentations_0: string;
            export let init_A_obsSegmentations_1: string;
            export let init_A_obsSegmentations_2: string;
        }
        export namespace featureSelection {
            let A_4: null;
            export { A_4 as A };
            let B_1: string[];
            export { B_1 as B };
            let C_1: null;
            export { C_1 as C };
            let D_1: null;
            export { D_1 as D };
        }
        export namespace obsColorEncoding {
            let A_5: string;
            export { A_5 as A };
            let B_2: string;
            export { B_2 as B };
            let C_2: string;
            export { C_2 as C };
            let D_2: string;
            export { D_2 as D };
            let init_A_obsSegmentations_0_1: string;
            export { init_A_obsSegmentations_0_1 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_1: string;
            export { init_A_obsSegmentations_1_1 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_1: string;
            export { init_A_obsSegmentations_2_1 as init_A_obsSegmentations_2 };
        }
        export namespace featureValueColormapRange {
            let A_6: number[];
            export { A_6 as A };
            let B_3: number[];
            export { B_3 as B };
            let init_A_obsSegmentations_0_2: number[];
            export { init_A_obsSegmentations_0_2 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_2: number[];
            export { init_A_obsSegmentations_1_2 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_2: number[];
            export { init_A_obsSegmentations_2_2 as init_A_obsSegmentations_2 };
            export let init_A_obsSegmentations_3: number[];
            export let init_A_obsSegmentations_4: number[];
        }
        export namespace imageLayer {
            let init_A_image_0: string;
        }
        export namespace spatialLayerOpacity {
            let init_A_image_0_1: number;
            export { init_A_image_0_1 as init_A_image_0 };
        }
        export namespace photometricInterpretation {
            let init_A_image_0_2: string;
            export { init_A_image_0_2 as init_A_image_0 };
        }
        export namespace metaCoordinationScopes {
            export namespace init_A_image_0_3 {
                let imageLayer_1: string[];
                export { imageLayer_1 as imageLayer };
            }
            export { init_A_image_0_3 as init_A_image_0 };
            export namespace init_A_obsSegmentations_0_3 {
                let segmentationLayer: string[];
            }
            export { init_A_obsSegmentations_0_3 as init_A_obsSegmentations_0 };
        }
        export namespace metaCoordinationScopesBy {
            export namespace init_A_image_0_4 {
                export namespace imageLayer_2 {
                    export namespace spatialLayerOpacity_1 {
                        let init_A_image_0_5: string;
                        export { init_A_image_0_5 as init_A_image_0 };
                    }
                    export { spatialLayerOpacity_1 as spatialLayerOpacity };
                    export namespace photometricInterpretation_1 {
                        let init_A_image_0_6: string;
                        export { init_A_image_0_6 as init_A_image_0 };
                    }
                    export { photometricInterpretation_1 as photometricInterpretation };
                }
                export { imageLayer_2 as imageLayer };
            }
            export { init_A_image_0_4 as init_A_image_0 };
            export namespace init_A_obsSegmentations_0_4 {
                export namespace segmentationLayer_1 {
                    namespace fileUid {
                        let init_A_obsSegmentations_0_5: string;
                        export { init_A_obsSegmentations_0_5 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_3: string;
                        export { init_A_obsSegmentations_1_3 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_3: string;
                        export { init_A_obsSegmentations_2_3 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_1: string;
                        export { init_A_obsSegmentations_3_1 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_1: string;
                        export { init_A_obsSegmentations_4_1 as init_A_obsSegmentations_4 };
                        export let init_A_obsSegmentations_5: string;
                        export let init_A_obsSegmentations_6: string;
                    }
                    namespace segmentationChannel {
                        let init_A_obsSegmentations_0_6: string[];
                        export { init_A_obsSegmentations_0_6 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_4: string[];
                        export { init_A_obsSegmentations_1_4 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_4: string[];
                        export { init_A_obsSegmentations_2_4 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_2: string[];
                        export { init_A_obsSegmentations_3_2 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_2: string[];
                        export { init_A_obsSegmentations_4_2 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_1: string[];
                        export { init_A_obsSegmentations_5_1 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_1: string[];
                        export { init_A_obsSegmentations_6_1 as init_A_obsSegmentations_6 };
                    }
                }
                export { segmentationLayer_1 as segmentationLayer };
                export namespace segmentationChannel_1 {
                    export namespace spatialTargetC {
                        let init_A_obsSegmentations_0_7: string;
                        export { init_A_obsSegmentations_0_7 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_5: string;
                        export { init_A_obsSegmentations_1_5 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_5: string;
                        export { init_A_obsSegmentations_2_5 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_3: string;
                        export { init_A_obsSegmentations_3_3 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_3: string;
                        export { init_A_obsSegmentations_4_3 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_2: string;
                        export { init_A_obsSegmentations_5_2 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_2: string;
                        export { init_A_obsSegmentations_6_2 as init_A_obsSegmentations_6 };
                    }
                    export namespace obsType_1 {
                        let init_A_obsSegmentations_0_8: string;
                        export { init_A_obsSegmentations_0_8 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_6: string;
                        export { init_A_obsSegmentations_1_6 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_6: string;
                        export { init_A_obsSegmentations_2_6 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_4: string;
                        export { init_A_obsSegmentations_3_4 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_4: string;
                        export { init_A_obsSegmentations_4_4 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_3: string;
                        export { init_A_obsSegmentations_5_3 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_3: string;
                        export { init_A_obsSegmentations_6_3 as init_A_obsSegmentations_6 };
                    }
                    export { obsType_1 as obsType };
                    export namespace featureType_1 {
                        let init_A_obsSegmentations_0_9: string;
                        export { init_A_obsSegmentations_0_9 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_7: string;
                        export { init_A_obsSegmentations_1_7 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_7: string;
                        export { init_A_obsSegmentations_2_7 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_5: string;
                        export { init_A_obsSegmentations_3_5 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_5: string;
                        export { init_A_obsSegmentations_4_5 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_4: string;
                        export { init_A_obsSegmentations_5_4 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_4: string;
                        export { init_A_obsSegmentations_6_4 as init_A_obsSegmentations_6 };
                    }
                    export { featureType_1 as featureType };
                    export namespace featureValueType_1 {
                        let init_A_obsSegmentations_0_10: string;
                        export { init_A_obsSegmentations_0_10 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_8: string;
                        export { init_A_obsSegmentations_1_8 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_8: string;
                        export { init_A_obsSegmentations_2_8 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_6: string;
                        export { init_A_obsSegmentations_3_6 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_6: string;
                        export { init_A_obsSegmentations_4_6 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_5: string;
                        export { init_A_obsSegmentations_5_5 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_5: string;
                        export { init_A_obsSegmentations_6_5 as init_A_obsSegmentations_6 };
                    }
                    export { featureValueType_1 as featureValueType };
                    export namespace featureSelection_1 {
                        let init_A_obsSegmentations_0_11: string;
                        export { init_A_obsSegmentations_0_11 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_3_7: string;
                        export { init_A_obsSegmentations_3_7 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_7: string;
                        export { init_A_obsSegmentations_4_7 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_6_6: string;
                        export { init_A_obsSegmentations_6_6 as init_A_obsSegmentations_6 };
                    }
                    export { featureSelection_1 as featureSelection };
                    export namespace spatialChannelVisible {
                        let init_A_obsSegmentations_0_12: string;
                        export { init_A_obsSegmentations_0_12 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_9: string;
                        export { init_A_obsSegmentations_1_9 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_9: string;
                        export { init_A_obsSegmentations_2_9 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_8: string;
                        export { init_A_obsSegmentations_3_8 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_8: string;
                        export { init_A_obsSegmentations_4_8 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_6: string;
                        export { init_A_obsSegmentations_5_6 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_7: string;
                        export { init_A_obsSegmentations_6_7 as init_A_obsSegmentations_6 };
                    }
                    export namespace spatialChannelColor {
                        let init_A_obsSegmentations_0_13: string;
                        export { init_A_obsSegmentations_0_13 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_10: string;
                        export { init_A_obsSegmentations_1_10 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_10: string;
                        export { init_A_obsSegmentations_2_10 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_9: string;
                        export { init_A_obsSegmentations_3_9 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_9: string;
                        export { init_A_obsSegmentations_4_9 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_7: string;
                        export { init_A_obsSegmentations_5_7 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_8: string;
                        export { init_A_obsSegmentations_6_8 as init_A_obsSegmentations_6 };
                    }
                    export namespace spatialChannelOpacity {
                        let init_A_obsSegmentations_0_14: string;
                        export { init_A_obsSegmentations_0_14 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_11: string;
                        export { init_A_obsSegmentations_1_11 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_11: string;
                        export { init_A_obsSegmentations_2_11 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_10: string;
                        export { init_A_obsSegmentations_3_10 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_10: string;
                        export { init_A_obsSegmentations_4_10 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_8: string;
                        export { init_A_obsSegmentations_5_8 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_9: string;
                        export { init_A_obsSegmentations_6_9 as init_A_obsSegmentations_6 };
                    }
                    export namespace obsColorEncoding_1 {
                        let init_A_obsSegmentations_0_15: string;
                        export { init_A_obsSegmentations_0_15 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_12: string;
                        export { init_A_obsSegmentations_1_12 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_12: string;
                        export { init_A_obsSegmentations_2_12 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_11: string;
                        export { init_A_obsSegmentations_3_11 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_11: string;
                        export { init_A_obsSegmentations_4_11 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_9: string;
                        export { init_A_obsSegmentations_5_9 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_10: string;
                        export { init_A_obsSegmentations_6_10 as init_A_obsSegmentations_6 };
                    }
                    export { obsColorEncoding_1 as obsColorEncoding };
                    export namespace featureValueColormapRange_1 {
                        let init_A_obsSegmentations_0_16: string;
                        export { init_A_obsSegmentations_0_16 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_13: string;
                        export { init_A_obsSegmentations_1_13 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_13: string;
                        export { init_A_obsSegmentations_2_13 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_12: string;
                        export { init_A_obsSegmentations_3_12 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_12: string;
                        export { init_A_obsSegmentations_4_12 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_10: string;
                        export { init_A_obsSegmentations_5_10 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_11: string;
                        export { init_A_obsSegmentations_6_11 as init_A_obsSegmentations_6 };
                    }
                    export { featureValueColormapRange_1 as featureValueColormapRange };
                    export namespace featureAggregationStrategy {
                        let init_A_obsSegmentations_0_17: string;
                        export { init_A_obsSegmentations_0_17 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_14: string;
                        export { init_A_obsSegmentations_1_14 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_14: string;
                        export { init_A_obsSegmentations_2_14 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_13: string;
                        export { init_A_obsSegmentations_3_13 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_13: string;
                        export { init_A_obsSegmentations_4_13 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_11: string;
                        export { init_A_obsSegmentations_5_11 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_12: string;
                        export { init_A_obsSegmentations_6_12 as init_A_obsSegmentations_6 };
                    }
                    export namespace spatialSegmentationFilled {
                        let init_A_obsSegmentations_0_18: string;
                        export { init_A_obsSegmentations_0_18 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_15: string;
                        export { init_A_obsSegmentations_1_15 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_15: string;
                        export { init_A_obsSegmentations_2_15 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_14: string;
                        export { init_A_obsSegmentations_3_14 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_14: string;
                        export { init_A_obsSegmentations_4_14 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_12: string;
                        export { init_A_obsSegmentations_5_12 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_13: string;
                        export { init_A_obsSegmentations_6_13 as init_A_obsSegmentations_6 };
                    }
                    export namespace obsHighlight {
                        let init_A_obsSegmentations_0_19: string;
                        export { init_A_obsSegmentations_0_19 as init_A_obsSegmentations_0 };
                        let init_A_obsSegmentations_1_16: string;
                        export { init_A_obsSegmentations_1_16 as init_A_obsSegmentations_1 };
                        let init_A_obsSegmentations_2_16: string;
                        export { init_A_obsSegmentations_2_16 as init_A_obsSegmentations_2 };
                        let init_A_obsSegmentations_3_15: string;
                        export { init_A_obsSegmentations_3_15 as init_A_obsSegmentations_3 };
                        let init_A_obsSegmentations_4_15: string;
                        export { init_A_obsSegmentations_4_15 as init_A_obsSegmentations_4 };
                        let init_A_obsSegmentations_5_13: string;
                        export { init_A_obsSegmentations_5_13 as init_A_obsSegmentations_5 };
                        let init_A_obsSegmentations_6_14: string;
                        export { init_A_obsSegmentations_6_14 as init_A_obsSegmentations_6 };
                    }
                }
                export { segmentationChannel_1 as segmentationChannel };
            }
            export { init_A_obsSegmentations_0_4 as init_A_obsSegmentations_0 };
        }
        export namespace segmentationLayer_2 {
            let init_A_obsSegmentations_0_20: string;
            export { init_A_obsSegmentations_0_20 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_17: string;
            export { init_A_obsSegmentations_1_17 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_17: string;
            export { init_A_obsSegmentations_2_17 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_16: string;
            export { init_A_obsSegmentations_3_16 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_16: string;
            export { init_A_obsSegmentations_4_16 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_14: string;
            export { init_A_obsSegmentations_5_14 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_15: string;
            export { init_A_obsSegmentations_6_15 as init_A_obsSegmentations_6 };
        }
        export { segmentationLayer_2 as segmentationLayer };
        export namespace fileUid_1 {
            let init_A_obsSegmentations_0_21: string;
            export { init_A_obsSegmentations_0_21 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_18: string;
            export { init_A_obsSegmentations_1_18 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_18: string;
            export { init_A_obsSegmentations_2_18 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_17: string;
            export { init_A_obsSegmentations_3_17 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_17: string;
            export { init_A_obsSegmentations_4_17 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_15: string;
            export { init_A_obsSegmentations_5_15 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_16: string;
            export { init_A_obsSegmentations_6_16 as init_A_obsSegmentations_6 };
        }
        export { fileUid_1 as fileUid };
        export namespace segmentationChannel_2 {
            let init_A_obsSegmentations_0_22: string;
            export { init_A_obsSegmentations_0_22 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_19: string;
            export { init_A_obsSegmentations_1_19 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_19: string;
            export { init_A_obsSegmentations_2_19 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_18: string;
            export { init_A_obsSegmentations_3_18 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_18: string;
            export { init_A_obsSegmentations_4_18 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_16: string;
            export { init_A_obsSegmentations_5_16 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_17: string;
            export { init_A_obsSegmentations_6_17 as init_A_obsSegmentations_6 };
        }
        export { segmentationChannel_2 as segmentationChannel };
        export namespace spatialTargetC_1 {
            let init_A_obsSegmentations_0_23: number;
            export { init_A_obsSegmentations_0_23 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_20: number;
            export { init_A_obsSegmentations_1_20 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_20: number;
            export { init_A_obsSegmentations_2_20 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_19: number;
            export { init_A_obsSegmentations_3_19 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_19: number;
            export { init_A_obsSegmentations_4_19 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_17: number;
            export { init_A_obsSegmentations_5_17 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_18: number;
            export { init_A_obsSegmentations_6_18 as init_A_obsSegmentations_6 };
        }
        export { spatialTargetC_1 as spatialTargetC };
        export namespace spatialChannelVisible_1 {
            let init_A_obsSegmentations_0_24: boolean;
            export { init_A_obsSegmentations_0_24 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_21: boolean;
            export { init_A_obsSegmentations_1_21 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_21: boolean;
            export { init_A_obsSegmentations_2_21 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_20: boolean;
            export { init_A_obsSegmentations_3_20 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_20: boolean;
            export { init_A_obsSegmentations_4_20 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_18: boolean;
            export { init_A_obsSegmentations_5_18 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_19: boolean;
            export { init_A_obsSegmentations_6_19 as init_A_obsSegmentations_6 };
        }
        export { spatialChannelVisible_1 as spatialChannelVisible };
        export namespace spatialChannelColor_1 {
            let init_A_obsSegmentations_0_25: number[];
            export { init_A_obsSegmentations_0_25 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_22: number[];
            export { init_A_obsSegmentations_1_22 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_22: number[];
            export { init_A_obsSegmentations_2_22 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_21: number[];
            export { init_A_obsSegmentations_3_21 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_21: number[];
            export { init_A_obsSegmentations_4_21 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_19: number[];
            export { init_A_obsSegmentations_5_19 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_20: number[];
            export { init_A_obsSegmentations_6_20 as init_A_obsSegmentations_6 };
        }
        export { spatialChannelColor_1 as spatialChannelColor };
        export namespace spatialChannelOpacity_1 {
            let init_A_obsSegmentations_0_26: number;
            export { init_A_obsSegmentations_0_26 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_23: number;
            export { init_A_obsSegmentations_1_23 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_23: number;
            export { init_A_obsSegmentations_2_23 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_22: number;
            export { init_A_obsSegmentations_3_22 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_22: number;
            export { init_A_obsSegmentations_4_22 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_20: number;
            export { init_A_obsSegmentations_5_20 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_21: number;
            export { init_A_obsSegmentations_6_21 as init_A_obsSegmentations_6 };
        }
        export { spatialChannelOpacity_1 as spatialChannelOpacity };
        export namespace featureAggregationStrategy_1 {
            let init_A_obsSegmentations_0_27: string;
            export { init_A_obsSegmentations_0_27 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_24: string;
            export { init_A_obsSegmentations_1_24 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_24: string;
            export { init_A_obsSegmentations_2_24 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_23: string;
            export { init_A_obsSegmentations_3_23 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_23: string;
            export { init_A_obsSegmentations_4_23 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_21: string;
            export { init_A_obsSegmentations_5_21 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_22: string;
            export { init_A_obsSegmentations_6_22 as init_A_obsSegmentations_6 };
        }
        export { featureAggregationStrategy_1 as featureAggregationStrategy };
        export namespace spatialSegmentationFilled_1 {
            let init_A_obsSegmentations_0_28: boolean;
            export { init_A_obsSegmentations_0_28 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_25: boolean;
            export { init_A_obsSegmentations_1_25 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_25: boolean;
            export { init_A_obsSegmentations_2_25 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_24: boolean;
            export { init_A_obsSegmentations_3_24 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_24: boolean;
            export { init_A_obsSegmentations_4_24 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_22: boolean;
            export { init_A_obsSegmentations_5_22 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_23: boolean;
            export { init_A_obsSegmentations_6_23 as init_A_obsSegmentations_6 };
        }
        export { spatialSegmentationFilled_1 as spatialSegmentationFilled };
        export namespace obsHighlight_1 {
            let init_A_obsSegmentations_0_29: null;
            export { init_A_obsSegmentations_0_29 as init_A_obsSegmentations_0 };
            let init_A_obsSegmentations_1_26: null;
            export { init_A_obsSegmentations_1_26 as init_A_obsSegmentations_1 };
            let init_A_obsSegmentations_2_26: null;
            export { init_A_obsSegmentations_2_26 as init_A_obsSegmentations_2 };
            let init_A_obsSegmentations_3_25: null;
            export { init_A_obsSegmentations_3_25 as init_A_obsSegmentations_3 };
            let init_A_obsSegmentations_4_25: null;
            export { init_A_obsSegmentations_4_25 as init_A_obsSegmentations_4 };
            let init_A_obsSegmentations_5_23: null;
            export { init_A_obsSegmentations_5_23 as init_A_obsSegmentations_5 };
            let init_A_obsSegmentations_6_24: null;
            export { init_A_obsSegmentations_6_24 as init_A_obsSegmentations_6 };
        }
        export { obsHighlight_1 as obsHighlight };
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            metaCoordinationScopes: string[];
            metaCoordinationScopesBy: string[];
            obsType?: undefined;
            featureType?: undefined;
            featureValueType?: undefined;
            featureSelection?: undefined;
            obsColorEncoding?: undefined;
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
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            metaCoordinationScopes?: undefined;
            metaCoordinationScopesBy?: undefined;
            featureValueColormapRange?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            title: string;
            jitter?: undefined;
        };
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            metaCoordinationScopes?: undefined;
            metaCoordinationScopesBy?: undefined;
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
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            featureValueColormapRange: string;
            metaCoordinationScopes?: undefined;
            metaCoordinationScopesBy?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            title: string;
            jitter?: undefined;
        };
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            obsType: string;
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            featureValueColormapRange: string;
            metaCoordinationScopes?: undefined;
            metaCoordinationScopesBy?: undefined;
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
            featureType: string;
            featureValueType: string;
            featureSelection: string;
            obsColorEncoding: string;
            metaCoordinationScopes?: undefined;
            metaCoordinationScopesBy?: undefined;
            featureValueColormapRange?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
        props: {
            jitter: boolean;
            title?: undefined;
        };
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=spatialdata-kpmp.d.ts.map
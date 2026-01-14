export const neumanOop2023: object;
export namespace neumannAutoInit {
    let version: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: {
            fileType: string;
            coordinationValues: {
                fileUid: string;
            };
            url: string;
        }[];
    }[];
    namespace coordinationSpace {
        let fileUid: {
            PAS: string;
            AF: string;
            'IMS PosMode': string;
            'IMS NegMode': string;
        };
        namespace photometricInterpretation {
            let BlackIsZero: string;
            let RGB: string;
        }
        let spatialLayerVisible: {
            PAS: boolean;
            AF: boolean;
            'IMS PosMode': boolean;
            'IMS NegMode': boolean;
        };
        let spatialLayerTransparentColor: {
            AF: number[];
            'IMS PosMode': number[];
            'IMS NegMode': number[];
        };
        namespace metaCoordinationScopes {
            namespace A {
                let imageLayer: string[];
            }
        }
        namespace metaCoordinationScopesBy {
            export namespace A_1 {
                export namespace imageLayer_1 {
                    export namespace fileUid_1 {
                        let init_A_image_0: string;
                        let init_A_image_1: string;
                        let init_A_image_2: string;
                        let init_A_image_3: string;
                    }
                    export { fileUid_1 as fileUid };
                    export namespace photometricInterpretation_1 {
                        let init_A_image_0_1: string;
                        export { init_A_image_0_1 as init_A_image_0 };
                        let init_A_image_1_1: string;
                        export { init_A_image_1_1 as init_A_image_1 };
                        let init_A_image_2_1: string;
                        export { init_A_image_2_1 as init_A_image_2 };
                        let init_A_image_3_1: string;
                        export { init_A_image_3_1 as init_A_image_3 };
                    }
                    export { photometricInterpretation_1 as photometricInterpretation };
                    export namespace spatialLayerVisible_1 {
                        let init_A_image_0_2: string;
                        export { init_A_image_0_2 as init_A_image_0 };
                        let init_A_image_1_2: string;
                        export { init_A_image_1_2 as init_A_image_1 };
                        let init_A_image_2_2: string;
                        export { init_A_image_2_2 as init_A_image_2 };
                        let init_A_image_3_2: string;
                        export { init_A_image_3_2 as init_A_image_3 };
                    }
                    export { spatialLayerVisible_1 as spatialLayerVisible };
                    export namespace spatialLayerTransparentColor_1 {
                        let init_A_image_1_3: string;
                        export { init_A_image_1_3 as init_A_image_1 };
                        let init_A_image_2_3: string;
                        export { init_A_image_2_3 as init_A_image_2 };
                        let init_A_image_3_3: string;
                        export { init_A_image_3_3 as init_A_image_3 };
                    }
                    export { spatialLayerTransparentColor_1 as spatialLayerTransparentColor };
                    export namespace imageChannel {
                        let init_A_image_0_3: string[];
                        export { init_A_image_0_3 as init_A_image_0 };
                        let init_A_image_1_4: string[];
                        export { init_A_image_1_4 as init_A_image_1 };
                        let init_A_image_2_4: string[];
                        export { init_A_image_2_4 as init_A_image_2 };
                        let init_A_image_3_4: string[];
                        export { init_A_image_3_4 as init_A_image_3 };
                    }
                }
                export { imageLayer_1 as imageLayer };
            }
            export { A_1 as A };
        }
    }
    let layout: {
        component: string;
        coordinationScopes: {
            metaCoordinationScopes: string[];
            metaCoordinationScopesBy: string[];
        };
        x: number;
        y: number;
        w: number;
        h: number;
    }[];
    let initStrategy: string;
}
//# sourceMappingURL=neumann-oop.d.ts.map
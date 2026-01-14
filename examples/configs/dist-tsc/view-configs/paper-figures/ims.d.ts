export namespace ims {
    let version: string;
    let name: string;
    let description: string;
    let datasets: {
        uid: string;
        name: string;
        files: {
            fileType: string;
            options: {
                schemaVersion: string;
                images: {
                    name: string;
                    type: string;
                    url: string;
                    metadata: {
                        omeTiffOffsetsUrl: string;
                        isBitmask: boolean;
                    };
                }[];
            };
        }[];
    }[];
    namespace coordinationSpace {
        namespace dataset {
            let A: string;
            let B: string;
            let C: string;
            let D: string;
        }
        namespace spatialZoom {
            let A_1: null;
            export { A_1 as A };
        }
        namespace spatialTargetX {
            let A_2: null;
            export { A_2 as A };
        }
        namespace spatialTargetY {
            let A_3: null;
            export { A_3 as A };
        }
    }
    let layout: ({
        component: string;
        coordinationScopes: {
            dataset: string;
            spatialZoom: string;
            spatialTargetX: string;
            spatialTargetY: string;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    } | {
        component: string;
        coordinationScopes: {
            dataset: string;
            spatialZoom?: undefined;
            spatialTargetX?: undefined;
            spatialTargetY?: undefined;
        };
        x: number;
        y: number;
        w: number;
        h: number;
    })[];
    let initStrategy: string;
}
//# sourceMappingURL=ims.d.ts.map
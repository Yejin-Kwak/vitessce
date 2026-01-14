export default class JsonLoader extends AbstractTwoStepLoader<any> {
    constructor(dataSource: any, params: any);
    schema: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodObject<{
        xy: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodNumber, "many">>;
        genes: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodNumber>>;
        factors: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
        poly: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodArray<import("zod").ZodNumber, "many">, "many">>;
        mappings: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodNumber, "many">>>;
    }, "strict", import("zod").ZodTypeAny, {
        xy?: number[] | undefined;
        genes?: Record<string, number> | undefined;
        factors?: Record<string, string> | undefined;
        poly?: number[][] | undefined;
        mappings?: Record<string, number[]> | undefined;
    }, {
        xy?: number[] | undefined;
        genes?: Record<string, number> | undefined;
        factors?: Record<string, string> | undefined;
        poly?: number[][] | undefined;
        mappings?: Record<string, number[]> | undefined;
    }>> | import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodArray<import("zod").ZodArray<import("zod").ZodNumber, "many">, "many">> | import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodObject<{
        poly: import("zod").ZodArray<import("zod").ZodArray<import("zod").ZodNumber, "many">, "many">;
    }, "strict", import("zod").ZodTypeAny, {
        poly: number[][];
    }, {
        poly: number[][];
    }>> | import("zod").ZodObject<{
        schemaVersion: import("zod").ZodLiteral<"0.0.2">;
        usePhysicalSizeScaling: import("zod").ZodOptional<import("zod").ZodBoolean>;
        renderLayers: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString, "many">>;
        images: import("zod").ZodArray<import("zod").ZodObject<{
            name: import("zod").ZodString;
            url: import("zod").ZodString;
            type: import("zod").ZodString;
            metadata: import("zod").ZodOptional<import("zod").ZodObject<{
                dimensions: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                    field: import("zod").ZodString;
                    type: import("zod").ZodEnum<["quantitative", "nominal", "ordinal", "temporal"]>;
                    values: import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodString, "many">>;
                }, "strip", import("zod").ZodTypeAny, {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }, {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }>, "many">>;
                isPyramid: import("zod").ZodOptional<import("zod").ZodBoolean>;
                transform: import("zod").ZodOptional<import("zod").ZodUnion<[import("zod").ZodObject<{
                    scale: import("zod").ZodNumber;
                    translate: import("zod").ZodObject<{
                        y: import("zod").ZodNumber;
                        x: import("zod").ZodNumber;
                    }, "strip", import("zod").ZodTypeAny, {
                        x: number;
                        y: number;
                    }, {
                        x: number;
                        y: number;
                    }>;
                }, "strip", import("zod").ZodTypeAny, {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                }, {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                }>, import("zod").ZodObject<{
                    matrix: import("zod").ZodArray<import("zod").ZodNumber, "many">;
                }, "strip", import("zod").ZodTypeAny, {
                    matrix: number[];
                }, {
                    matrix: number[];
                }>]>>;
                isBitmask: import("zod").ZodOptional<import("zod").ZodBoolean>;
                omeTiffOffsetsUrl: import("zod").ZodOptional<import("zod").ZodString>;
            }, "strip", import("zod").ZodTypeAny, {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            }, {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            }>>;
            requestInit: import("zod").ZodOptional<import("zod").ZodObject<{
                method: import("zod").ZodOptional<import("zod").ZodString>;
                headers: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodAny>>;
                body: import("zod").ZodOptional<import("zod").ZodString>;
                mode: import("zod").ZodOptional<import("zod").ZodString>;
                credentials: import("zod").ZodOptional<import("zod").ZodString>;
                cache: import("zod").ZodOptional<import("zod").ZodString>;
                redirect: import("zod").ZodOptional<import("zod").ZodString>;
                referrer: import("zod").ZodOptional<import("zod").ZodString>;
                integrity: import("zod").ZodOptional<import("zod").ZodString>;
            }, "strip", import("zod").ZodTypeAny, {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            }, {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            }>>;
        }, "strip", import("zod").ZodTypeAny, {
            type: string;
            name: string;
            url: string;
            metadata?: {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            } | undefined;
            requestInit?: {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            } | undefined;
        }, {
            type: string;
            name: string;
            url: string;
            metadata?: {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            } | undefined;
            requestInit?: {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            } | undefined;
        }>, "many">;
    }, "strip", import("zod").ZodTypeAny, {
        schemaVersion: "0.0.2";
        images: {
            type: string;
            name: string;
            url: string;
            metadata?: {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            } | undefined;
            requestInit?: {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            } | undefined;
        }[];
        usePhysicalSizeScaling?: boolean | undefined;
        renderLayers?: string[] | undefined;
    }, {
        schemaVersion: "0.0.2";
        images: {
            type: string;
            name: string;
            url: string;
            metadata?: {
                dimensions?: {
                    values: string[] | null;
                    type: "quantitative" | "nominal" | "ordinal" | "temporal";
                    field: string;
                }[] | undefined;
                isPyramid?: boolean | undefined;
                transform?: {
                    scale: number;
                    translate: {
                        x: number;
                        y: number;
                    };
                } | {
                    matrix: number[];
                } | undefined;
                isBitmask?: boolean | undefined;
                omeTiffOffsetsUrl?: string | undefined;
            } | undefined;
            requestInit?: {
                method?: string | undefined;
                headers?: Record<string, any> | undefined;
                body?: string | undefined;
                mode?: string | undefined;
                credentials?: string | undefined;
                cache?: string | undefined;
                redirect?: string | undefined;
                referrer?: string | undefined;
                integrity?: string | undefined;
            } | undefined;
        }[];
        usePhysicalSizeScaling?: boolean | undefined;
        renderLayers?: string[] | undefined;
    }> | import("zod").ZodEffects<import("zod").ZodUnion<[import("zod").ZodObject<{
        version: import("zod").ZodLiteral<"0.1.3">;
        tree: import("zod").ZodArray<import("zod").ZodType<{
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        }, import("zod").ZodTypeDef, {
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        }>, "many">;
    }, "strip", import("zod").ZodTypeAny, {
        version: "0.1.3";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }, {
        version: "0.1.3";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }>, import("zod").ZodObject<{
        version: import("zod").ZodLiteral<"0.1.2">;
        tree: import("zod").ZodArray<import("zod").ZodType<{
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: string[];
                name: string;
                color?: number[] | undefined;
            }>;
        }, import("zod").ZodTypeDef, {
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: string[];
                name: string;
                color?: number[] | undefined;
            }>;
        }>, "many">;
    }, "strip", import("zod").ZodTypeAny, {
        version: "0.1.2";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: string[];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }, {
        version: "0.1.2";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: string[];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }>]>, {
        version: "0.1.3";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }, {
        version: "0.1.2";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: string[];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    } | {
        version: "0.1.3";
        tree: ({
            name: string;
            color?: number[] | undefined;
        } & {
            children: Array<({
                name: string;
                color?: number[] | undefined;
            } & any) | {
                set: [string, number | null][];
                name: string;
                color?: number[] | undefined;
            }>;
        })[];
    }>;
    load(): Promise<any>;
    data: any;
    validate(data: any): (boolean | null)[] | (string | boolean | undefined)[];
}
import { AbstractTwoStepLoader } from '@vitessce/abstract';
//# sourceMappingURL=JsonLoader.d.ts.map
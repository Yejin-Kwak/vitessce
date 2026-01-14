export default class RasterLoader extends JsonLoader {
    schema: import("zod").ZodObject<{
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
    }>;
    load(): Promise<LoaderResult<{
        loaders: any;
        meta: any;
    }>>;
    autoImageCache: Promise<any[]> | undefined;
}
import JsonLoader from '../json-loaders/JsonLoader.js';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=RasterJsonLoader.d.ts.map
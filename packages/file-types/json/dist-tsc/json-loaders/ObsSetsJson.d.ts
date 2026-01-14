export default class ObsSetsJsonLoader extends JsonLoader {
    schema: import("zod").ZodEffects<import("zod").ZodUnion<[import("zod").ZodObject<{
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
    load(): Promise<LoaderResult<{
        obsIndex: any;
        obsSets: object;
        obsSetsMembership: Map<any, any>;
    }>>;
}
import JsonLoader from './JsonLoader.js';
import { LoaderResult } from '@vitessce/abstract';
//# sourceMappingURL=ObsSetsJson.d.ts.map
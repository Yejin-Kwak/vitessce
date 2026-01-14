export namespace VolumeShader {
    export namespace uniforms {
        namespace u_size {
            let value: Vector3;
        }
        namespace clim0 {
            let value_1: Vector2;
            export { value_1 as value };
        }
        namespace clim1 {
            let value_2: Vector2;
            export { value_2 as value };
        }
        namespace clim2 {
            let value_3: Vector2;
            export { value_3 as value };
        }
        namespace clim3 {
            let value_4: Vector2;
            export { value_4 as value };
        }
        namespace clim4 {
            let value_5: Vector2;
            export { value_5 as value };
        }
        namespace clim5 {
            let value_6: Vector2;
            export { value_6 as value };
        }
        namespace clim6 {
            let value_7: Vector2;
            export { value_7 as value };
        }
        namespace clim7 {
            let value_8: Vector2;
            export { value_8 as value };
        }
        namespace xClip {
            let value_9: Vector2;
            export { value_9 as value };
        }
        namespace yClip {
            let value_10: Vector2;
            export { value_10 as value };
        }
        namespace zClip {
            let value_11: Vector2;
            export { value_11 as value };
        }
        namespace u_window_size {
            let value_12: Vector2;
            export { value_12 as value };
        }
        namespace u_vol_scale {
            let value_13: Vector3;
            export { value_13 as value };
        }
        namespace u_renderstyle {
            let value_14: number;
            export { value_14 as value };
        }
        namespace brickCacheTex {
            export let type: string;
            let value_15: null;
            export { value_15 as value };
        }
        namespace pageTableTex {
            let type_1: string;
            export { type_1 as type };
            let value_16: null;
            export { value_16 as value };
        }
        namespace color0 {
            let value_17: Vector4;
            export { value_17 as value };
        }
        namespace color1 {
            let value_18: Vector4;
            export { value_18 as value };
        }
        namespace color2 {
            let value_19: Vector4;
            export { value_19 as value };
        }
        namespace color3 {
            let value_20: Vector4;
            export { value_20 as value };
        }
        namespace color4 {
            let value_21: Vector4;
            export { value_21 as value };
        }
        namespace color5 {
            let value_22: Vector4;
            export { value_22 as value };
        }
        namespace color6 {
            let value_23: Vector4;
            export { value_23 as value };
        }
        namespace channelMapping {
            let value_24: number[];
            export { value_24 as value };
        }
        namespace resGlobal {
            let value_25: Vector2;
            export { value_25 as value };
        }
        namespace res0 {
            let value_26: Vector2;
            export { value_26 as value };
        }
        namespace res1 {
            let value_27: Vector2;
            export { value_27 as value };
        }
        namespace res2 {
            let value_28: Vector2;
            export { value_28 as value };
        }
        namespace res3 {
            let value_29: Vector2;
            export { value_29 as value };
        }
        namespace res4 {
            let value_30: Vector2;
            export { value_30 as value };
        }
        namespace res5 {
            let value_31: Vector2;
            export { value_31 as value };
        }
        namespace res6 {
            let value_32: Vector2;
            export { value_32 as value };
        }
        namespace maxChannels {
            let value_33: number;
            export { value_33 as value };
        }
        namespace lodFactor {
            let value_34: number;
            export { value_34 as value };
        }
        namespace near {
            let value_35: number;
            export { value_35 as value };
        }
        namespace far {
            let value_36: number;
            export { value_36 as value };
        }
        namespace opacity {
            let value_37: number;
            export { value_37 as value };
        }
        namespace volumeCount {
            let value_38: number;
            export { value_38 as value };
        }
        namespace boxSize {
            let value_39: Vector3;
            export { value_39 as value };
        }
        namespace renderRes {
            let value_40: number;
            export { value_40 as value };
        }
        namespace voxelExtents {
            let value_41: Vector3;
            export { value_41 as value };
        }
        namespace anchor0 {
            let value_42: Vector3;
            export { value_42 as value };
        }
        namespace anchor1 {
            let value_43: Vector3;
            export { value_43 as value };
        }
        namespace anchor2 {
            let value_44: Vector3;
            export { value_44 as value };
        }
        namespace anchor3 {
            let value_45: Vector3;
            export { value_45 as value };
        }
        namespace anchor4 {
            let value_46: Vector3;
            export { value_46 as value };
        }
        namespace anchor5 {
            let value_47: Vector3;
            export { value_47 as value };
        }
        namespace anchor6 {
            let value_48: Vector3;
            export { value_48 as value };
        }
        namespace anchor7 {
            let value_49: Vector3;
            export { value_49 as value };
        }
        namespace anchor8 {
            let value_50: Vector3;
            export { value_50 as value };
        }
        namespace anchor9 {
            let value_51: Vector3;
            export { value_51 as value };
        }
        namespace scale0 {
            let value_52: Vector3;
            export { value_52 as value };
        }
        namespace scale1 {
            let value_53: Vector3;
            export { value_53 as value };
        }
        namespace scale2 {
            let value_54: Vector3;
            export { value_54 as value };
        }
        namespace scale3 {
            let value_55: Vector3;
            export { value_55 as value };
        }
        namespace scale4 {
            let value_56: Vector3;
            export { value_56 as value };
        }
        namespace scale5 {
            let value_57: Vector3;
            export { value_57 as value };
        }
        namespace scale6 {
            let value_58: Vector3;
            export { value_58 as value };
        }
        namespace scale7 {
            let value_59: Vector3;
            export { value_59 as value };
        }
        namespace scale8 {
            let value_60: Vector3;
            export { value_60 as value };
        }
        namespace scale9 {
            let value_61: Vector3;
            export { value_61 as value };
        }
    }
    export { volumeVertexShader as vertexShader };
    export { volumeFragmentShader as fragmentShader };
}
import { Vector3 } from 'three';
import { Vector2 } from 'three';
import { Vector4 } from 'three';
import { volumeVertexShader } from './shaders/VolumeVertexShader.js';
import { volumeFragmentShader } from './shaders/VolumeFragmentShader.js';
//# sourceMappingURL=VolumeShader.d.ts.map
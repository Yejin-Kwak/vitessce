/**
 * Manages the volume rendering state, shader setup, and uniform management
 * Serves as a replacement for many functions from three-utils.js
 */
export class VolumeRenderManager {
    uniforms: any;
    shader: {
        uniforms: {
            u_size: {
                value: import("three").Vector3;
            };
            clim0: {
                value: Vector2;
            };
            clim1: {
                value: Vector2;
            };
            clim2: {
                value: Vector2;
            };
            clim3: {
                value: Vector2;
            };
            clim4: {
                value: Vector2;
            };
            clim5: {
                value: Vector2;
            };
            clim6: {
                value: Vector2;
            };
            clim7: {
                value: Vector2;
            };
            xClip: {
                value: Vector2;
            };
            yClip: {
                value: Vector2;
            };
            zClip: {
                value: Vector2;
            };
            u_window_size: {
                value: Vector2;
            };
            u_vol_scale: {
                value: import("three").Vector3;
            };
            u_renderstyle: {
                value: number;
            };
            brickCacheTex: {
                type: string;
                value: null;
            };
            pageTableTex: {
                type: string;
                value: null;
            };
            color0: {
                value: import("three").Vector4;
            };
            color1: {
                value: import("three").Vector4;
            };
            color2: {
                value: import("three").Vector4;
            };
            color3: {
                value: import("three").Vector4;
            };
            color4: {
                value: import("three").Vector4;
            };
            color5: {
                value: import("three").Vector4;
            };
            color6: {
                value: import("three").Vector4;
            };
            channelMapping: {
                value: number[];
            };
            resGlobal: {
                value: Vector2;
            };
            res0: {
                value: Vector2;
            };
            res1: {
                value: Vector2;
            };
            res2: {
                value: Vector2;
            };
            res3: {
                value: Vector2;
            };
            res4: {
                value: Vector2;
            };
            res5: {
                value: Vector2;
            };
            res6: {
                value: Vector2;
            };
            maxChannels: {
                value: number;
            };
            lodFactor: {
                value: number;
            };
            near: {
                value: number;
            };
            far: {
                value: number;
            };
            opacity: {
                value: number;
            };
            volumeCount: {
                value: number;
            };
            boxSize: {
                value: import("three").Vector3;
            };
            renderRes: {
                value: number;
            };
            voxelExtents: {
                value: import("three").Vector3;
            };
            anchor0: {
                value: import("three").Vector3;
            };
            anchor1: {
                value: import("three").Vector3;
            };
            anchor2: {
                value: import("three").Vector3;
            };
            anchor3: {
                value: import("three").Vector3;
            };
            anchor4: {
                value: import("three").Vector3;
            };
            anchor5: {
                value: import("three").Vector3;
            };
            anchor6: {
                value: import("three").Vector3;
            };
            anchor7: {
                value: import("three").Vector3;
            };
            anchor8: {
                value: import("three").Vector3;
            };
            anchor9: {
                value: import("three").Vector3;
            };
            scale0: {
                value: import("three").Vector3;
            };
            scale1: {
                value: import("three").Vector3;
            };
            scale2: {
                value: import("three").Vector3;
            };
            scale3: {
                value: import("three").Vector3;
            };
            scale4: {
                value: import("three").Vector3;
            };
            scale5: {
                value: import("three").Vector3;
            };
            scale6: {
                value: import("three").Vector3;
            };
            scale7: {
                value: import("three").Vector3;
            };
            scale8: {
                value: import("three").Vector3;
            };
            scale9: {
                value: import("three").Vector3;
            };
        };
        vertexShader: string;
        fragmentShader: string;
    } | null;
    meshScale: number[];
    geometrySize: number[];
    boxSize: number[];
    zarrInit: boolean;
    channelsVisible: any[];
    channelTargetC: any[];
    zarrStoreNumResolutions: any;
    channelMaxResolutionIndex: any[];
    colors: any[];
    contrastLimits: any[];
    layerTransparency: number;
    xSlice: Vector2;
    ySlice: Vector2;
    zSlice: Vector2;
    originalScale: number[];
    physicalDimensions: number[];
    maxResolution: number[];
    maxRange: number;
    maxRangeSet: boolean;
    /**
     * Initialize shader and uniform objects
     */
    initializeShader(): void;
    /**
     * Extract rendering settings from coordination props
     * @param {Object} props - Component props
     * @returns {Object} Extracted rendering settings
     */
    extractRenderingSettingsFromProps(props: Object): Object;
    /**
     * Update the render settings from the given props
     * @param {Object} props - Component props
     * @returns {boolean} True if settings were successfully updated
     */
    updateFromProps(props: Object): boolean;
    renderingMode: any;
    /**
     * Update the rendering based on the current volume data from the data manager
     * @param {object} volumeDataManagerProps - Params derived from the volume data manager
     * @returns {Object|null} Updated rendering settings or null if rendering is not possible
     */
    updateRendering({ zarrStoreShapes, originalScaleXYZ, physicalDimensionsXYZ, maxResolutionXYZ, boxDimensionsXYZ, normalizedScaleXYZ, bcTHREE, ptTHREE, }: object): Object | null;
    normalizedScale: any;
    /**
     * Update shader uniforms with current rendering values
     * @param {Array} textures - List of 3D textures
     * @param {Object} dimensions - Dimensions object
     * @param {number} renderstyle - Rendering mode value
     * @param {Array} contrastLimits - List of contrast limits for each channel
     * @param {Array} colors - List of colors for each channel
     * @param {number} layerTransparency - Overall transparency value
     * @param {Vector2} xSlice - X clipping plane
     * @param {Vector2} ySlice - Y clipping plane
     * @param {Vector2} zSlice - Z clipping plane
     */
    updateUniforms(textures: any[], dimensions: Object, renderstyle: number, contrastLimits: any[], colors: any[], layerTransparency: number, xSlice: Vector2, ySlice: Vector2, zSlice: Vector2, brickCacheTexture: any, pageTableTexture: any): void;
    /**
     * Sets the processing render target
     * @param {WebGLMultipleRenderTargets} mrt - Multiple render targets object with 3 attachments
     */
    setChannelMapping(channelMapping: any): void;
    setZarrUniforms(zarrStore: any, PT: any): void;
}
import { Vector2 } from 'three';
//# sourceMappingURL=VolumeRenderManager.d.ts.map
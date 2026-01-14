export function _resolutionStatsToShapes(multiResolutionStats: any): any;
export function _resolutionStatsToBrickLayout(multiResolutionStats: any): any;
/**
 *
 * @param {[number, number, number][]} zarrStoreBrickLayout
 * @param {number} channelsZarrMappingsLength
 */
export function _initMRMCPT(zarrStoreBrickLayout: [number, number, number][], channelsZarrMappingsLength: number): {
    PT: {
        channelOffsets: number[][];
        anchors: never[];
        offsets: never[];
        xExtent: number;
        yExtent: number;
        zExtent: number;
        z0Extent: number;
        zTotal: number;
    };
    ptTHREE: Data3DTexture;
    bcTHREE: Data3DTexture;
};
export function _packPT(min: any, max: any, bcX: any, bcY: any, bcZ: any): number;
export function _ptToZarr(ptx: any, pty: any, ptz: any, ptInfo: any): {
    channel: number;
    resolution: number;
    x: number;
    y: number;
    z: number;
};
export function _requestBufferToRequestObjects(buffer: any, k: any): {
    requests: {
        x: number;
        y: number;
        z: number;
    }[];
    origRequestCount: number;
};
export class VolumeDataManager {
    constructor(glParam: any);
    gl: any;
    renderer: any;
    _originalGlParam: any;
    _isContextLost: boolean;
    _contextRestoredCallbacks: any[];
    deviceLimits: {
        maxTextureSize: any;
        max3DTextureSize: any;
        maxRenderbufferSize: any;
        maxUniformBufferBindings: any;
    };
    zarrStore: {
        resolutions: null;
        chunkSize: never[];
        shapes: never[];
        arrays: never[];
        dtype: string;
        physicalSizeTotal: never[];
        physicalSizeVoxel: never[];
        brickLayout: never[];
        channelCount: number;
        scales: never[];
        lowestDataRes: number;
    };
    ptTHREE: Data3DTexture | null;
    bcTHREE: Data3DTexture | null;
    channels: {
        maxChannels: number;
        zarrMappings: never[];
        colorMappings: never[];
        downsampleMin: never[];
        downsampleMax: never[];
    };
    PT: {
        channelOffsets: number[][];
        anchors: never[];
        offsets: never[];
        xExtent: number;
        yExtent: number;
        zExtent: number;
        z0Extent: number;
        zTotal: number;
    };
    bricksEverLoaded: Set<any>;
    isBusy: boolean;
    BCTimeStamps: any[];
    BCMinMax: any[];
    BCFull: boolean;
    BCUnusedIndex: number;
    bc2pt: any[];
    LRUStack: any[];
    triggerUsage: boolean;
    triggerRequest: boolean;
    timeStamp: number;
    k: number;
    noNewRequests: boolean;
    needsBailout: boolean;
    initStatus: string;
    initError: any;
    _lastChannelConfig: {
        zarrMappings: never[];
        colorMappings: never[];
        downsampleMin: never[];
        downsampleMax: never[];
    } | {
        zarrMappings: never[];
        colorMappings: never[];
        downsampleMin: never[];
        downsampleMax: never[];
    } | null;
    /**
     * Handle WebGL context loss
     */
    _handleContextLost(event: any): void;
    /**
     * Handle WebGL context restoration
     */
    _handleContextRestored(event: any): void;
    /**
     * Check if WebGL context is lost
     */
    isContextLost(): any;
    /**
     * Register a callback to be called when context is restored
     */
    onContextRestored(callback: any): void;
    initImages(images: any, imageLayerScopes: any): void;
    images: any;
    imageLayerScopes: any;
    /**
     * Initialize the VolumeDataManager with Zarr store details and device limits
     * This should be called ONCE at website initialization
     * TODO(mark): merge this with the constructor?
     * @returns {Promise<Object>} Object with Zarr store details and device limits
     */
    init(config: any): Promise<Object>;
    ngffMetadata: any;
    /**
     * Initialize the BrickCache and PageTable
     * MRMCPT: multi-resolution multi-channel page table
     *
     * Depends on:
     *   - zarrStore.brickLayout
     *   - zarrMappings.length (zarrMappings: the zarr channel index for every one of the up to 7 channels)
     *   -
     */
    initMRMCPT(): void;
    initTexture(): Promise<void>;
    updateChannels(channelProps: any): void;
    /**
     * Try to load a resolution level
     * @param {number} resolutionIndex - The resolution level to load
     * @param {Array} arrays - Array to store the loaded arrays
     * @returns {Promise} Promise resolving when the resolution is loaded or rejected
     */
    /**
     * Get physical dimensions
     * @returns {Array} Physical dimensions [X, Y, Z]
     */
    getPhysicalDimensionsXYZ(): any[];
    /**
     * Get the maximum resolution
     * @returns {number} Maximum resolution
     */
    getMaxResolutionXYZ(): number;
    getOriginalScaleXYZ(): never[];
    getNormalizedScaleXYZ(): number[];
    getBoxDimensionsXYZ(): number[];
    /**
     * Load a specific Zarr chunk based on [t,c,z,y,x] coordinates
     * @param {number} t - Time point (default 0)
     * @param {number} c - Channel (default 0)
     * @param {number} z - Z coordinate
     * @param {number} y - Y coordinate
     * @param {number} x - X coordinate
     * @param {number} resolution - Resolution level
     * @returns {Promise<Uint8Array>} 32x32x32 chunk data
     */
    loadZarrChunk(t: number | undefined, c: number | undefined, z: number, y: number, x: number, resolution: number): Promise<Uint8Array>;
    processRequestData(buffer: any): Promise<void>;
    processUsageData(buffer: any): Promise<void>;
    _evictBrick(bcIndex: any): void;
    _purgeChannel(ptChannelIndex: any): void;
    _updatePTEntry(ptX: any, ptY: any, ptZ: any, ptVal: any): void;
    /**
     *
     * @param {number} n The number of slots to allocate
     * @returns {{ bcIndex, x, y, z }[]} Array of brick cache coordinates for the allocated slots.
     */
    _allocateBCSlots(n: number): {
        bcIndex: any;
        x: any;
        y: any;
        z: any;
    }[];
    _uploadBrick(ptCoord: any, bcSlot: any): Promise<void>;
    handleBrickRequests(ptRequests: any): Promise<void>;
    _buildLRU(): void;
}
import { Data3DTexture } from 'three';
//# sourceMappingURL=VolumeDataManager.d.ts.map
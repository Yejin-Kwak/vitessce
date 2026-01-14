import type { ThemeType, SegmentationLayerCoordinationValues, SegmentationChannelCoordinationValues, SegmentationChannelSetters, SpotLayerCoordinationValues, SpotLayerSetters, FeatureLabelsData, PointLayerCoordinationValues, PointLayerSetters } from './types.js';
interface MultiLegendProps {
    theme?: ThemeType;
    maxHeight?: number;
    segmentationLayerScopes?: string[];
    segmentationLayerCoordination?: [Record<string, SegmentationLayerCoordinationValues>];
    segmentationChannelScopesByLayer?: Record<string, string[]>;
    segmentationChannelCoordination?: [
        Record<string, Record<string, SegmentationChannelCoordinationValues>>,
        Record<string, Record<string, SegmentationChannelSetters>>?
    ];
    segmentationMultiExpressionExtents?: Record<string, Record<string, [number, number][]>>;
    spotLayerScopes?: string[];
    spotLayerCoordination?: [
        Record<string, SpotLayerCoordinationValues>,
        Record<string, SpotLayerSetters>?
    ];
    spotMultiExpressionExtents?: Record<string, [number, number][]>;
    spotMultiFeatureLabels?: Record<string, FeatureLabelsData>;
    pointLayerScopes?: string[];
    pointLayerCoordination?: [
        Record<string, PointLayerCoordinationValues>,
        Record<string, PointLayerSetters>?
    ];
}
export default function MultiLegend(props: MultiLegendProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=MultiLegend.d.ts.map
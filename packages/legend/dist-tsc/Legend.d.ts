import type { Extent, FeatureAggregationStrategy, ObsColorEncoding, SetPath, ObsSetColorEntry } from './types.js';
interface LegendProps {
    /** Whether the legend is visible. */
    visible: boolean;
    /** Whether the legend should be positioned relative to its parent. */
    positionRelative?: boolean;
    /** Whether to use high contrast styling. */
    highContrast?: boolean;
    /** The observation type (e.g., 'cell', 'spot'). */
    obsType?: string;
    /** The feature type (e.g., 'gene'). */
    featureType?: string;
    /** The feature value type (e.g., 'expression'). */
    featureValueType?: string;
    /** Whether to consider selections for display. */
    considerSelections?: boolean;
    /** The current color encoding mode. */
    obsColorEncoding?: ObsColorEncoding;
    /** The selected features. */
    featureSelection?: string[];
    /** A map from feature IDs to labels. */
    featureLabelsMap?: Map<string, string>;
    /** The colormap name. */
    featureValueColormap?: string;
    /** The colormap range [min, max] as normalized values [0, 1]. */
    featureValueColormapRange?: [number, number];
    /** Setter for the colormap range. */
    setFeatureValueColormapRange?: (range: [number, number]) => void;
    /** The channel color as RGB array. */
    spatialChannelColor?: number[];
    /** The layer color as RGB array. */
    spatialLayerColor?: number[];
    /** The selected observation sets. */
    obsSetSelection?: SetPath[];
    /** The observation set colors. */
    obsSetColor?: ObsSetColorEntry[];
    /** The feature aggregation strategy. */
    featureAggregationStrategy?: FeatureAggregationStrategy;
    /** The extent of the data in tuple [min, max] or array of tuples. */
    extent?: Extent | null;
    /** The fraction of missing values. */
    missing?: number[] | null;
    /** The width of the legend. */
    width?: number;
    /** The height of the legend. */
    height?: number;
    /** The maximum height of the legend. */
    maxHeight?: number | null;
    /** The theme ('light' or 'dark'). */
    theme?: 'light' | 'dark' | 'light2';
    /** Whether to show the observation label. */
    showObsLabel?: boolean;
    /** Whether points are visible. */
    pointsVisible?: boolean;
    /** Whether contours are visible. */
    contoursVisible?: boolean;
    /** Whether contours are filled. */
    contoursFilled?: boolean;
    /** The contour percentiles. */
    contourPercentiles?: number[];
    /** The contour thresholds. */
    contourThresholds?: number[];
    /** The QC Metrics label to display when in qcMetrics mode. */
    qcMetricsLabel?: string;
}
/**
 * A component for displaying a legend.
 */
export default function Legend(props: LegendProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=Legend.d.ts.map
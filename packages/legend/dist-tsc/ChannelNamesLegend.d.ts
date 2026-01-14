import type { ImageLayerData, ImageLayerCoordinationValues, ImageChannelCoordinationValues } from './types.js';
interface ChannelNamesLegendProps {
    images: Record<string, ImageLayerData>;
    imageLayerScopes: string[];
    imageLayerCoordination: [Record<string, ImageLayerCoordinationValues>];
    imageChannelScopesByLayer: Record<string, string[]>;
    imageChannelCoordination: [Record<string, Record<string, ImageChannelCoordinationValues>>];
}
export default function ChannelNamesLegend(props: ChannelNamesLegendProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=ChannelNamesLegend.d.ts.map
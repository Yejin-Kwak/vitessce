import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect, useCallback, useMemo, useRef, } from 'react';
import { extent, quantileSorted } from 'd3-array';
import { isEqual } from 'lodash-es';
import { circle } from '@turf/circle';
import { TitleInfo, useReady, useUrls, useDeckCanvasSize, useUint8FeatureSelection, useExpressionValueGetter, useGetObsInfo, useObsEmbeddingData, useObsSetsData, useFeatureSelection, useObsFeatureMatrixIndices, useFeatureLabelsData, useMultiObsLabels, useSampleSetsData, useSampleEdgesData, useCoordination, useLoaders, useSetComponentHover, useSetComponentViewInfo, useInitialCoordination, useExpandedFeatureLabelsMap, useCoordinationScopes, } from '@vitessce/vit-s';
import { setObsSelection, mergeObsSets, getCellSetPolygons, getCellColors, stratifyArrays, } from '@vitessce/sets-utils';
import { pluralize as plur, commaNumber, aggregateFeatureArrays } from '@vitessce/utils';
import { Scatterplot, ScatterplotTooltipSubscriber, ScatterplotOptions, getPointSizeDevicePixels, getPointOpacity, } from '@vitessce/scatterplot';
import { Legend } from '@vitessce/legend';
import { ViewType, COMPONENT_COORDINATION_TYPES, ViewHelpMapping } from '@vitessce/constants-internal';
import { DEFAULT_CONTOUR_PERCENTILES } from './constants.js';
const DEFAULT_FEATURE_AGGREGATION_STRATEGY = 'first';
/**
 * A subscriber component for the scatterplot.
 * @param {object} props
 * @param {number} props.uuid The unique identifier for this component.
 * @param {string} props.theme The current theme name.
 * @param {object} props.coordinationScopes The mapping from coordination types to coordination
 * scopes.
 * @param {function} props.removeGridComponent The callback function to pass to TitleInfo,
 * to call when the component has been removed from the grid.
 * @param {string} props.title An override value for the component title.
 * @param {number} props.averageFillDensity Override the average fill density calculation
 * when using dynamic opacity mode.
 */
export function EmbeddingScatterplotSubscriber(props) {
    const { uuid, coordinationScopes: coordinationScopesRaw, closeButtonVisible, downloadButtonVisible, removeGridComponent, theme, observationsLabelOverride, title: titleOverride, helpText = ViewHelpMapping.SCATTERPLOT, 
    // Average fill density for dynamic opacity calculation.
    averageFillDensity, 
    // For the dual scatterplot:
    sampleSetSelection: sampleSetSelectionFromProps, 
    // Circle scale factor:
    circleScaleFactor = 0.8, } = props;
    const loaders = useLoaders();
    const coordinationScopes = useCoordinationScopes(coordinationScopesRaw);
    const setComponentHover = useSetComponentHover();
    const setComponentViewInfo = useSetComponentViewInfo(uuid);
    // Get "props" from the coordination space.
    const [{ dataset, obsType, featureType, featureValueType, sampleType, embeddingZoom: zoom, embeddingTargetX: targetX, embeddingTargetY: targetY, embeddingTargetZ: targetZ, embeddingType: mapping, obsFilter: cellFilter, obsHighlight: cellHighlight, featureSelection: geneSelection, obsSetSelection: cellSetSelection, obsSetColor: cellSetColor, obsColorEncoding: cellColorEncoding, additionalObsSets: additionalCellSets, embeddingObsSetPolygonsVisible: cellSetPolygonsVisible, embeddingObsSetLabelsVisible: cellSetLabelsVisible, embeddingObsSetLabelSize: cellSetLabelSize, embeddingObsRadius: cellRadiusFixed, embeddingObsRadiusMode: cellRadiusMode, embeddingObsOpacity: cellOpacityFixed, embeddingObsOpacityMode: cellOpacityMode, featureValueColormap: geneExpressionColormap, featureValueColormapRange: geneExpressionColormapRange, tooltipsVisible, sampleSetSelection: sampleSetSelectionFromCoordination, sampleSetColor, embeddingPointsVisible, embeddingContoursVisible, embeddingContoursFilled, embeddingContourPercentiles: contourPercentiles, contourColorEncoding, contourColor, featureAggregationStrategy, cellWhispererScores, }, { setEmbeddingZoom: setZoom, setEmbeddingTargetX: setTargetX, setEmbeddingTargetY: setTargetY, setEmbeddingTargetZ: setTargetZ, setObsFilter: setCellFilter, setObsSetSelection: setCellSetSelection, setObsHighlight: setCellHighlight, setObsSetColor: setCellSetColor, setObsColorEncoding: setCellColorEncoding, setAdditionalObsSets: setAdditionalCellSets, setEmbeddingObsSetPolygonsVisible: setCellSetPolygonsVisible, setEmbeddingObsSetLabelsVisible: setCellSetLabelsVisible, setEmbeddingObsSetLabelSize: setCellSetLabelSize, setEmbeddingObsRadius: setCellRadiusFixed, setEmbeddingObsRadiusMode: setCellRadiusMode, setEmbeddingObsOpacity: setCellOpacityFixed, setEmbeddingObsOpacityMode: setCellOpacityMode, setFeatureValueColormap: setGeneExpressionColormap, setFeatureValueColormapRange: setGeneExpressionColormapRange, setTooltipsVisible, setEmbeddingPointsVisible, setEmbeddingContoursVisible, setEmbeddingContoursFilled, setEmbeddingContourPercentiles: setContourPercentiles, setContourColorEncoding, setFeatureAggregationStrategy, }] = useCoordination(COMPONENT_COORDINATION_TYPES[ViewType.SCATTERPLOT], coordinationScopes);
    const { embeddingZoom: initialZoom, embeddingTargetX: initialTargetX, embeddingTargetY: initialTargetY, } = useInitialCoordination(COMPONENT_COORDINATION_TYPES[ViewType.SCATTERPLOT], coordinationScopes);
    const observationsLabel = observationsLabelOverride || obsType;
    const sampleSetSelection = (sampleSetSelectionFromProps
        || sampleSetSelectionFromCoordination);
    const featureAggregationStrategyToUse = featureAggregationStrategy
        ?? DEFAULT_FEATURE_AGGREGATION_STRATEGY;
    const [width, height, deckRef] = useDeckCanvasSize();
    const title = titleOverride || `Scatterplot (${mapping})`;
    const [
    // eslint-disable-next-line no-unused-vars
    obsLabelsTypes, obsLabelsData, obsLabelsStatus, obsLabelsUrls, obsLabelsErrors,] = useMultiObsLabels(coordinationScopes, obsType, loaders, dataset);
    // Get data from loaders using the data hooks.
    const [{ obsIndex: obsEmbeddingIndex, obsEmbedding }, obsEmbeddingStatus, obsEmbeddingUrls, obsEmbeddingError,] = useObsEmbeddingData(loaders, dataset, true, {}, {}, { obsType, embeddingType: mapping });
    const cellsCount = obsEmbeddingIndex?.length || 0;
    const [{ obsSets: cellSets, obsSetsMembership }, obsSetsStatus, obsSetsUrls, obsSetsError,] = useObsSetsData(loaders, dataset, false, { setObsSetSelection: setCellSetSelection, setObsSetColor: setCellSetColor }, { obsSetSelection: cellSetSelection, obsSetColor: cellSetColor }, { obsType });
    const [
    // eslint-disable-next-line no-unused-vars
    expressionData, loadedFeatureSelection, featureSelectionStatus, featureSelectionErrors,] = useFeatureSelection(loaders, dataset, false, geneSelection, { obsType, featureType, featureValueType });
    const [{ obsIndex: matrixObsIndex }, matrixIndicesStatus, matrixIndicesUrls, matrixIndicesError,] = useObsFeatureMatrixIndices(loaders, dataset, false, { obsType, featureType, featureValueType });
    const [{ featureLabelsMap: featureLabelsMapOrig }, featureLabelsStatus, featureLabelsUrls, featureLabelsError,] = useFeatureLabelsData(loaders, dataset, false, {}, {}, { featureType });
    const [featureLabelsMap, expandedFeatureLabelsStatus] = useExpandedFeatureLabelsMap(featureType, featureLabelsMapOrig, { stripCuriePrefixes: true });
    const [{ sampleSets }, sampleSetsStatus, sampleSetsUrl, sampleSetsError] = useSampleSetsData(loaders, dataset, false, {}, {}, { sampleType });
    const [{ sampleEdges }, sampleEdgesStatus, sampleEdgesUrl, sampleEdgesError] = useSampleEdgesData(loaders, dataset, false, {}, {}, { obsType, sampleType });
    const errors = [
        ...obsLabelsErrors,
        obsEmbeddingError,
        obsSetsError,
        ...featureSelectionErrors,
        matrixIndicesError,
        featureLabelsError,
        sampleSetsError,
        sampleEdgesError,
    ];
    const isReady = useReady([
        obsEmbeddingStatus,
        obsSetsStatus,
        featureSelectionStatus,
        featureLabelsStatus,
        expandedFeatureLabelsStatus,
        matrixIndicesStatus,
        sampleSetsStatus,
        sampleEdgesStatus,
    ]);
    const urls = useUrls([
        obsEmbeddingUrls,
        obsSetsUrls,
        matrixIndicesUrls,
        featureLabelsUrls,
        sampleSetsUrl,
        sampleEdgesUrl,
    ]);
    const [dynamicCellRadius, setDynamicCellRadius] = useState(cellRadiusFixed);
    const [dynamicCellOpacity, setDynamicCellOpacity] = useState(cellOpacityFixed);
    const [originalViewState, setOriginalViewState] = useState(null);
    const mergedCellSets = useMemo(() => mergeObsSets(cellSets, additionalCellSets), [cellSets, additionalCellSets]);
    const setCellSelectionProp = useCallback((v) => {
        setObsSelection(v, additionalCellSets, cellSetColor, setCellSetSelection, setAdditionalCellSets, setCellSetColor, setCellColorEncoding);
    }, [additionalCellSets, cellSetColor, setCellColorEncoding,
        setAdditionalCellSets, setCellSetColor, setCellSetSelection]);
    const cellColors = useMemo(() => getCellColors({
        cellSets: mergedCellSets,
        cellSetSelection,
        cellSetColor,
        obsIndex: matrixObsIndex,
        theme,
    }), [mergedCellSets, theme,
        cellSetSelection, cellSetColor, matrixObsIndex]);
    // cellSetPolygonCache is an array of tuples like [(key0, val0), (key1, val1), ...],
    // where the keys are cellSetSelection arrays.
    const [cellSetPolygonCache, setCellSetPolygonCache] = useState([]);
    const cacheHas = (cache, key) => cache.findIndex(el => isEqual(el[0], key)) !== -1;
    const cacheGet = (cache, key) => cache.find(el => isEqual(el[0], key))?.[1];
    const cellSetPolygons = useMemo(() => {
        if ((cellSetLabelsVisible || cellSetPolygonsVisible)
            && !cacheHas(cellSetPolygonCache, cellSetSelection)
            && mergedCellSets?.tree?.length
            && obsEmbedding
            && obsEmbeddingIndex
            && cellSetColor?.length) {
            const newCellSetPolygons = getCellSetPolygons({
                obsIndex: obsEmbeddingIndex,
                obsEmbedding,
                cellSets: mergedCellSets,
                cellSetSelection,
                cellSetColor,
                theme,
            });
            setCellSetPolygonCache(cache => [...cache, [cellSetSelection, newCellSetPolygons]]);
            return newCellSetPolygons;
        }
        return cacheGet(cellSetPolygonCache, cellSetSelection) || [];
    }, [cellSetPolygonsVisible, cellSetPolygonCache, cellSetLabelsVisible, theme,
        obsEmbeddingIndex, obsEmbedding, mergedCellSets, cellSetSelection, cellSetColor]);
    const cellSelection = useMemo(() => Array.from(cellColors.keys()), [cellColors]);
    const [xRange, yRange, xExtent, yExtent, numCells] = useMemo(() => {
        if (obsEmbedding && obsEmbedding.data && obsEmbedding.shape) {
            const cellCount = obsEmbedding.shape[1];
            const xE = extent(obsEmbedding.data[0]);
            const yE = extent(obsEmbedding.data[1]);
            const xR = xE[1] - xE[0];
            const yR = yE[1] - yE[0];
            return [xR, yR, xE, yE, cellCount];
        }
        return [null, null, null, null, null];
    }, [obsEmbedding]);
    // After cells have loaded or changed,
    // compute the cell radius scale based on the
    // extents of the cell coordinates on the x/y axes.
    useEffect(() => {
        if (xRange && yRange && width && height) {
            const pointSizeDevicePixels = getPointSizeDevicePixels(window.devicePixelRatio, zoom, xRange, yRange, width, height, numCells);
            setDynamicCellRadius(pointSizeDevicePixels);
            const nextCellOpacityScale = getPointOpacity(zoom, xRange, yRange, width, height, numCells, averageFillDensity);
            setDynamicCellOpacity(nextCellOpacityScale);
            if (typeof initialTargetX !== 'number' || typeof initialTargetY !== 'number') {
                // The view config did not define an initial viewState so
                // we calculate one based on the data and set it.
                const newTargetX = xExtent[0] + xRange / 2;
                const newTargetY = yExtent[0] + yRange / 2;
                const newZoom = Math.log2(Math.min(width / xRange, height / yRange));
                const notYetInitialized = (typeof targetX !== 'number' || typeof targetY !== 'number');
                const stillDefaultInitialized = (targetX === newTargetX && targetY === -newTargetY);
                if (notYetInitialized || stillDefaultInitialized) {
                    setTargetX(newTargetX);
                    // Graphics rendering has the y-axis going south so we need to multiply by negative one.
                    setTargetY(-newTargetY);
                    setZoom(newZoom);
                }
                setOriginalViewState({ target: [newTargetX, -newTargetY, 0], zoom: newZoom });
            }
            else if (!originalViewState) {
                // originalViewState has not yet been set and
                // the view config defined an initial viewState.
                setOriginalViewState({ target: [initialTargetX, initialTargetY, 0], zoom: initialZoom });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [xRange, yRange, xExtent, yExtent, numCells,
        width, height, initialZoom, zoom, initialTargetX, initialTargetY, averageFillDensity]);
    const getObsInfoBase = useGetObsInfo(observationsLabel, obsLabelsTypes, obsLabelsData, obsSetsMembership);
    // Create a map from obsId to matrix index for quick lookup
    const obsIdToMatrixIndexMap = useMemo(() => {
        if (matrixObsIndex) {
            return new Map(matrixObsIndex.map((obsId, idx) => [obsId, idx]));
        }
        return null;
    }, [matrixObsIndex]);
    const cellSelectionSet = useMemo(() => new Set(cellSelection), [cellSelection]);
    const getCellIsSelected = useCallback((object, { index }) => ((cellSelectionSet || new Set([])).has(obsEmbeddingIndex[index]) ? 1.0 : 0.0), [cellSelectionSet, obsEmbeddingIndex]);
    const cellRadius = (cellRadiusMode === 'manual' ? cellRadiusFixed : dynamicCellRadius);
    const cellOpacity = (cellOpacityMode === 'manual' ? cellOpacityFixed : dynamicCellOpacity);
    // Compute aggregated expression data if featureAggregationStrategyToUse is not null
    // and we have multiple features to aggregate.
    const aggregatedExpressionData = useMemo(() => {
        if (featureAggregationStrategyToUse != null && expressionData && expressionData.length > 1) {
            const aggregated = aggregateFeatureArrays(expressionData, featureAggregationStrategyToUse);
            // Return as array with single element to match expressionData structure
            return [aggregated];
        }
        return expressionData;
    }, [expressionData, featureAggregationStrategyToUse]);
    const { normData: uint8ExpressionData, extents: expressionExtents, missing: expressionMissing, } = useUint8FeatureSelection(aggregatedExpressionData);
    // CellWhisperer scores state - can be updated via global event without config change
    const [localCellWhispererScores, setLocalCellWhispererScores] = useState(cellWhispererScores);
    // QC Metrics scores state - separate from CellWhisperer
    const [localQCMetricsScores, setLocalQCMetricsScores] = useState(null);
    // QC Metrics label for tooltip display
    const [localQCMetricsLabel, setLocalQCMetricsLabel] = useState(null);
    // Local override for color encoding - allows switching to cellWhisperer or qcMetrics mode via event
    const [localCellColorEncoding, setLocalCellColorEncoding] = useState(null);
    const cellWhispererUpdateCountRef = useRef(0);
    const qcMetricsUpdateCountRef = useRef(0);
    // Sync with coordination space when it changes
    useEffect(() => {
        if (cellWhispererScores) {
            setLocalCellWhispererScores(cellWhispererScores);
        }
    }, [cellWhispererScores]);
    // Track previous values to detect external changes
    const prevCellColorEncodingRef = useRef(cellColorEncoding);
    const prevGeneSelectionRef = useRef(geneSelection);
    // Reset local override when user explicitly changes mode via Gene List or Cell Sets
    // Only reset when changing TO geneSelection (gene clicked) or TO cellSetSelection (cell set clicked)
    useEffect(() => {
        const prevEncoding = prevCellColorEncodingRef.current;
        const prevGenes = prevGeneSelectionRef.current;
        prevCellColorEncodingRef.current = cellColorEncoding;
        prevGeneSelectionRef.current = geneSelection;
        // Skip if localCellColorEncoding is already null
        if (localCellColorEncoding === null)
            return;
        // Case 1: User clicked a gene in Gene List (geneSelection changed AND encoding changed to geneSelection)
        const geneSelectionChanged = geneSelection?.length > 0 &&
            (!prevGenes || prevGenes.length === 0 ||
                (geneSelection[0] !== prevGenes?.[0]));
        if (geneSelectionChanged && cellColorEncoding === 'geneSelection') {
            setLocalCellColorEncoding(null);
            return;
        }
        // Case 2: User clicked Cell Sets panel (encoding explicitly changed to cellSetSelection)
        if (prevEncoding !== cellColorEncoding && cellColorEncoding === 'cellSetSelection') {
            setLocalCellColorEncoding(null);
            return;
        }
    }, [cellColorEncoding, geneSelection, localCellColorEncoding]);
    // Note: CellWhisperer/QCMetrics mode is cleared only when:
    // 1. User clicks on Cell Sets panel (calls setObsColorEncoding('cellSetSelection'))
    // 2. User selects a gene from Gene List
    // Cell Set Sizes filtering should NOT clear CellWhisperer/QCMetrics mode
    // Listen for CellWhisperer score updates from global event (for smooth transitions)
    useEffect(() => {
        const handleScoreUpdate = (event) => {
            const { scores, extent: scoreExtent, updateId } = event.detail;
            if (scores && scoreExtent) {
                cellWhispererUpdateCountRef.current += 1;
                // Set local state for scores
                setLocalCellWhispererScores({
                    data: scores,
                    extent: scoreExtent,
                });
                // Override color encoding to cellWhisperer mode (without config change)
                setLocalCellColorEncoding('cellWhisperer');
            }
        };
        window.addEventListener('cellWhispererScoreDirectUpdate', handleScoreUpdate);
        return () => window.removeEventListener('cellWhispererScoreDirectUpdate', handleScoreUpdate);
    }, []);
    // Listen for QC Metrics updates (separate color encoding from CellWhisperer)
    useEffect(() => {
        const handleQCMetricsUpdate = (event) => {
            const { values, extent: metricExtent, metricId } = event.detail;
            if (values && metricExtent) {
                qcMetricsUpdateCountRef.current += 1;
                // Use separate state for QC metrics
                setLocalQCMetricsScores({
                    data: Array.from(values),
                    extent: metricExtent,
                });
                // Store metric label for tooltip display
                setLocalQCMetricsLabel(metricId || 'QC Metric');
                // Override color encoding to qcMetrics mode (separate from cellWhisperer)
                setLocalCellColorEncoding('qcMetrics');
            }
        };
        window.addEventListener('qcMetricsDirectUpdate', handleQCMetricsUpdate);
        return () => window.removeEventListener('qcMetricsDirectUpdate', handleQCMetricsUpdate);
    }, []);
    // Listen for cell type selection from ChatBot (to avoid config change reload)
    useEffect(() => {
        const handleCellTypeSelect = (event) => {
            const { cellType } = event.detail;
            if (cellType) {
                // Use the coordination setter directly - no config change needed
                // Format: [['Cell Type', cellType]]
                setCellSetSelection([['Cell Type', cellType]]);
                // Switch to cellSetSelection color encoding
                setCellColorEncoding('cellSetSelection');
                // Clear CellWhisperer local override
                setLocalCellColorEncoding(null);
            }
        };
        window.addEventListener('cellWhispererCellTypeSelect', handleCellTypeSelect);
        return () => window.removeEventListener('cellWhispererCellTypeSelect', handleCellTypeSelect);
    }, [setCellSetSelection, setCellColorEncoding]);
    // Cache for all samples selection (computed once when mergedCellSets changes)
    const allSamplesSelectionRef = useRef(null);
    const prevSampleCountRef = useRef(-1);
    // Listen for sample selection from DataTable checkboxes (to avoid config change reload)
    useEffect(() => {
        const handleSampleSelect = (event) => {
            const { samples } = event.detail;
            const sampleCount = samples?.length || 0;
            // Skip if count unchanged (quick check)
            if (sampleCount === prevSampleCountRef.current)
                return;
            prevSampleCountRef.current = sampleCount;
            if (sampleCount > 0) {
                // Build selection array directly (avoid .map for speed)
                const selection = new Array(sampleCount);
                for (let i = 0; i < sampleCount; i++) {
                    selection[i] = ['Sample', samples[i]];
                }
                setCellSetSelection(selection);
            }
            else {
                // When all checkboxes are unchecked, select ALL samples
                // Use cached value if available
                if (!allSamplesSelectionRef.current) {
                    const sampleNode = mergedCellSets?.tree?.find(node => node.name === 'Sample');
                    if (sampleNode?.children) {
                        allSamplesSelectionRef.current = sampleNode.children.map(child => ['Sample', child.name]);
                    }
                }
                if (allSamplesSelectionRef.current) {
                    setCellSetSelection(allSamplesSelectionRef.current);
                }
                else {
                    setCellSetSelection(null);
                }
            }
            // Note: Sample selection does NOT clear CellWhisperer/QCMetrics mode
            // Users should be able to filter samples while viewing CellWhisperer or QC Metrics
        };
        window.addEventListener('sampleSelectionChange', handleSampleSelect);
        return () => window.removeEventListener('sampleSelectionChange', handleSampleSelect);
    }, [setCellSetSelection, mergedCellSets]);
    // Listen for Cell Sets panel click to clear CellWhisperer/QCMetrics mode
    useEffect(() => {
        const handleCellSetsPanelClick = () => {
            // Clear CellWhisperer/QCMetrics local override when user clicks Cell Sets panel
            if (localCellColorEncoding === 'cellWhisperer' || localCellColorEncoding === 'qcMetrics') {
                setLocalCellColorEncoding(null);
            }
        };
        window.addEventListener('cellSetsPanelClick', handleCellSetsPanelClick);
        return () => window.removeEventListener('cellSetsPanelClick', handleCellSetsPanelClick);
    }, [localCellColorEncoding]);
    // Listen for Gene List click to clear CellWhisperer/QCMetrics mode (handles re-clicking same gene)
    useEffect(() => {
        const handleGeneListClick = () => {
            // Always clear local scores and reset to gene selection mode
            // This forces a re-render even when clicking the same gene
            setLocalQCMetricsScores(null);
            setLocalQCMetricsLabel(null);
            setLocalCellWhispererScores(null);
            setLocalCellColorEncoding(null);
        };
        window.addEventListener('geneListClick', handleGeneListClick);
        return () => window.removeEventListener('geneListClick', handleGeneListClick);
    }, []);
    // Enhanced getObsInfo that includes expression/QC/CellWhisperer values
    const getObsInfo = useCallback((obsId) => {
        const baseInfo = getObsInfoBase(obsId);
        if (!baseInfo || !obsIdToMatrixIndexMap)
            return baseInfo;
        const matrixIdx = obsIdToMatrixIndexMap.get(obsId);
        if (matrixIdx === undefined)
            return baseInfo;
        // Determine current color encoding mode
        const currentEncoding = localCellColorEncoding || cellColorEncoding;
        // Add current expression value based on mode
        if (currentEncoding === 'geneSelection' && expressionData?.[0] && geneSelection?.length > 0) {
            // Get the gene name (use featureLabelsMap if available)
            const geneId = geneSelection[0];
            const geneLabel = featureLabelsMap?.get(geneId) || geneId;
            const value = expressionData[0][matrixIdx];
            if (value !== undefined) {
                baseInfo[geneLabel] = value.toFixed(3);
            }
        }
        else if (currentEncoding === 'cellWhisperer' && localCellWhispererScores?.data) {
            const value = localCellWhispererScores.data[matrixIdx];
            if (value !== undefined) {
                baseInfo['CellWhisperer Score'] = value.toFixed(3);
            }
        }
        else if (currentEncoding === 'qcMetrics' && localQCMetricsScores?.data) {
            const value = localQCMetricsScores.data[matrixIdx];
            if (value !== undefined) {
                baseInfo[localQCMetricsLabel || 'QC Metric'] = value.toFixed(3);
            }
        }
        return baseInfo;
    }, [getObsInfoBase, obsIdToMatrixIndexMap, localCellColorEncoding, cellColorEncoding,
        expressionData, geneSelection, featureLabelsMap,
        localCellWhispererScores, localQCMetricsScores, localQCMetricsLabel]);
    // Effective color encoding: local override takes precedence
    const effectiveCellColorEncoding = localCellColorEncoding || cellColorEncoding;
    // Process CellWhisperer scores if available (use local state for smooth updates)
    // Apply cellSetSelection filter - cells not in selection will be grayed out (value 0)
    const { normData: uint8CellWhispererData, extents: cellWhispererExtents, } = useMemo(() => {
        const scoresToUse = localCellWhispererScores;
        if (scoresToUse?.data && scoresToUse?.extent) {
            const [min, max] = scoresToUse.extent;
            const ratio = 255 / (max - min);
            // Create a Set of selected cell IDs for fast lookup
            const selectedCellIds = cellColors ? new Set(cellColors.keys()) : null;
            const normData = [new Uint8Array(scoresToUse.data.map((v, i) => {
                    // If cellSetSelection exists and this cell is not selected, return 0 (will be gray)
                    if (selectedCellIds && matrixObsIndex && !selectedCellIds.has(matrixObsIndex[i])) {
                        return 0;
                    }
                    return Math.floor((v - min) * ratio);
                }))];
            return { normData, extents: [scoresToUse.extent] };
        }
        return { normData: null, extents: null };
    }, [localCellWhispererScores, cellColors, matrixObsIndex, cellSetSelection]);
    // Process QC Metrics scores (separate from CellWhisperer)
    const { normData: uint8QCMetricsData, extents: qcMetricsExtents, } = useMemo(() => {
        const scoresToUse = localQCMetricsScores;
        if (scoresToUse?.data && scoresToUse?.extent) {
            const [min, max] = scoresToUse.extent;
            const ratio = 255 / (max - min);
            // Create a Set of selected cell IDs for fast lookup
            const selectedCellIds = cellColors ? new Set(cellColors.keys()) : null;
            const normData = [new Uint8Array(scoresToUse.data.map((v, i) => {
                    // If cellSetSelection exists and this cell is not selected, return 0 (will be gray)
                    if (selectedCellIds && matrixObsIndex && !selectedCellIds.has(matrixObsIndex[i])) {
                        return 0;
                    }
                    return Math.floor((v - min) * ratio);
                }))];
            return { normData, extents: [scoresToUse.extent] };
        }
        return { normData: null, extents: null };
    }, [localQCMetricsScores, cellColors, matrixObsIndex, cellSetSelection]);
    // Choose which data to use based on effectiveCellColorEncoding (includes local override)
    const activeExpressionData = effectiveCellColorEncoding === 'cellWhisperer'
        ? uint8CellWhispererData
        : effectiveCellColorEncoding === 'qcMetrics'
            ? uint8QCMetricsData
            : uint8ExpressionData;
    const activeExtents = effectiveCellColorEncoding === 'cellWhisperer'
        ? cellWhispererExtents
        : effectiveCellColorEncoding === 'qcMetrics'
            ? qcMetricsExtents
            : expressionExtents;
    // Use 'rdbu' (diverging blue-white-red) colormap for CellWhisperer mode
    // Use user-selected colormap for QC Metrics mode (same as Gene Expression)
    const effectiveColormap = effectiveCellColorEncoding === 'cellWhisperer'
        ? 'rdbu'
        : geneExpressionColormap;
    // Set up a getter function for gene expression values, to be used
    // by the DeckGL layer to obtain values for instanced attributes.
    const getExpressionValue = useExpressionValueGetter({
        instanceObsIndex: obsEmbeddingIndex,
        matrixObsIndex,
        expressionData: activeExpressionData,
    });
    // Sort the expression data array so that we can compute percentiles
    // using the d3 quantileSorted function for improved performance.
    const sortedWeights = useMemo(() => {
        if (uint8ExpressionData?.[0]) {
            const weights = uint8ExpressionData[0];
            return weights.toSorted();
        }
        return null;
    }, [uint8ExpressionData]);
    // Compute contour thresholds based on the entire expression data distribution
    // (not per-cellSet or per-sampleSet).
    const contourThresholds = useMemo(() => {
        if (sortedWeights) {
            const thresholds = (contourPercentiles || DEFAULT_CONTOUR_PERCENTILES)
                .map(p => quantileSorted(sortedWeights, p))
                .map(t => Math.max(t, 1.0));
            return thresholds;
        }
        return [1, 10, 100];
    }, [contourPercentiles, sortedWeights]);
    // Construct a circle polygon using Turf's circle function,
    // which surrounds all points in the scatterplot,
    // which we can use to position text labels along.
    const circleInfo = useMemo(() => {
        if (!originalViewState || !width || !height || !xRange || !yRange) {
            return null;
        }
        const center = [
            originalViewState.target[0],
            originalViewState.target[1],
        ];
        const scaleFactor = (2 ** originalViewState.zoom);
        if (!(typeof scaleFactor === 'number' && typeof center[0] === 'number' && typeof center[1] === 'number') || Number.isNaN(scaleFactor)) {
            return null;
        }
        const size = Math.max(xRange, yRange);
        // TODO: figure out a better solution than
        // scaling the radius by the arbitrary 0.8?
        const radius = ((size * Math.sqrt(2)) / 2) * circleScaleFactor;
        const numPoints = 96;
        const options = { steps: numPoints, units: 'degrees' };
        const circlePolygon = circle(center, radius, options);
        return {
            center,
            radius,
            polygon: circlePolygon,
            steps: numPoints,
        };
    }, [originalViewState, width, height, xRange, yRange, circleScaleFactor]);
    // It is possible for the embedding index+data to be out of order
    // with respect to the matrix index+data. Here, we align the embedding
    // data so that the rows are ordered the same as the matrix rows.
    // TODO: refactor this as a hook that can be used elsewhere to align data
    // from different data types with the expression matrix data.
    // Need to fallback to the original ordering if no matrix data is present.
    // TODO: do this everywhere and remove the need for the
    // useExpressionValueGetter hook and getter function.
    const [alignedEmbeddingIndex, alignedEmbeddingData] = useMemo(() => {
        // Sort the embedding data according to the matrix obsIndex.
        if (obsEmbedding?.data && obsEmbeddingIndex && matrixObsIndex) {
            const matrixIndexMap = new Map(matrixObsIndex.map((key, i) => ([key, i])));
            const toMatrixIndex = obsEmbeddingIndex.map(key => matrixIndexMap.get(key));
            const newEmbeddingIndex = new Array(obsEmbeddingIndex.length);
            const newEmbeddingData = [
                new obsEmbedding.data[0].constructor(obsEmbedding.data[0].length),
                new obsEmbedding.data[1].constructor(obsEmbedding.data[1].length),
            ];
            for (let i = 0; i < obsEmbeddingIndex.length; i++) {
                const matrixRowIndex = toMatrixIndex[i];
                newEmbeddingData[0][matrixRowIndex] = obsEmbedding.data[0][i];
                newEmbeddingData[1][matrixRowIndex] = obsEmbedding.data[1][i];
                newEmbeddingIndex[matrixRowIndex] = obsEmbeddingIndex[i];
            }
            return [newEmbeddingIndex, { ...obsEmbedding, data: newEmbeddingData }];
        }
        // Fall back to original ordering if no matrix data is present to align with.
        return [obsEmbeddingIndex, obsEmbedding];
    }, [matrixObsIndex, obsEmbeddingIndex, obsEmbedding]);
    const sampleIdToObsIdsMap = useMemo(() => {
        // sampleEdges maps obsId -> sampleId.
        // However when we stratify we want to map sampleId -> [obsId1, obsId2, ...].
        // Here we create this reverse mapping.
        if (sampleEdges) {
            const result = new Map();
            Array.from(sampleEdges.entries()).forEach(([obsId, sampleId]) => {
                if (!result.has(sampleId)) {
                    result.set(sampleId, [obsId]);
                }
                else {
                    result.get(sampleId).push(obsId);
                }
            });
            return result;
        }
        return null;
    }, [sampleEdges]);
    // Stratify multiple arrays: per-cellSet and per-sampleSet.
    const [stratifiedData, stratifiedDataCount] = useMemo(() => {
        if (alignedEmbeddingData?.data) {
            const [result, cellCountResult] = stratifyArrays(sampleEdges, sampleIdToObsIdsMap, sampleSets, sampleSetSelection, alignedEmbeddingIndex, mergedCellSets, cellSetSelection, {
                obsEmbeddingX: alignedEmbeddingData.data[0],
                obsEmbeddingY: alignedEmbeddingData.data[1],
                ...(uint8ExpressionData?.[0] ? { featureValue: uint8ExpressionData } : {}),
            }, featureAggregationStrategyToUse);
            return [result, cellCountResult];
        }
        return [null, null];
    }, [alignedEmbeddingIndex, alignedEmbeddingData, uint8ExpressionData,
        sampleEdges, sampleIdToObsIdsMap, sampleSets, sampleSetSelection,
        cellSetSelection, mergedCellSets, featureAggregationStrategyToUse,
    ]);
    const setViewState = ({ zoom: newZoom, target }) => {
        setZoom(newZoom);
        setTargetX(target[0]);
        setTargetY(target[1]);
        setTargetZ(target[2] || 0);
    };
    // TODO: Update this once the rendered points reflects the selection/filtering.
    const cellCountToUse = embeddingPointsVisible
        ? cellsCount
        : (stratifiedDataCount ?? cellsCount);
    return (_jsxs(TitleInfo, { title: title, info: `${commaNumber(cellCountToUse)} ${plur(observationsLabel, cellCountToUse)}`, closeButtonVisible: closeButtonVisible, downloadButtonVisible: downloadButtonVisible, removeGridComponent: removeGridComponent, urls: urls, theme: theme, isReady: isReady, helpText: helpText, errors: errors, options: (_jsx(ScatterplotOptions, { observationsLabel: observationsLabel, cellRadius: cellRadiusFixed, setCellRadius: setCellRadiusFixed, cellRadiusMode: cellRadiusMode, setCellRadiusMode: setCellRadiusMode, cellOpacity: cellOpacityFixed, setCellOpacity: setCellOpacityFixed, cellOpacityMode: cellOpacityMode, setCellOpacityMode: setCellOpacityMode, cellSetLabelsVisible: cellSetLabelsVisible, setCellSetLabelsVisible: setCellSetLabelsVisible, tooltipsVisible: tooltipsVisible, setTooltipsVisible: setTooltipsVisible, cellSetLabelSize: cellSetLabelSize, setCellSetLabelSize: setCellSetLabelSize, cellSetPolygonsVisible: cellSetPolygonsVisible, setCellSetPolygonsVisible: setCellSetPolygonsVisible, cellColorEncoding: cellColorEncoding, setCellColorEncoding: setCellColorEncoding, geneExpressionColormap: geneExpressionColormap, setGeneExpressionColormap: setGeneExpressionColormap, geneExpressionColormapRange: geneExpressionColormapRange, setGeneExpressionColormapRange: setGeneExpressionColormapRange, embeddingPointsVisible: embeddingPointsVisible, setEmbeddingPointsVisible: setEmbeddingPointsVisible, embeddingContoursVisible: embeddingContoursVisible, setEmbeddingContoursVisible: setEmbeddingContoursVisible, embeddingContoursFilled: embeddingContoursFilled, setEmbeddingContoursFilled: setEmbeddingContoursFilled, contourPercentiles: contourPercentiles, setContourPercentiles: setContourPercentiles, defaultContourPercentiles: DEFAULT_CONTOUR_PERCENTILES, contourColorEncoding: contourColorEncoding, setContourColorEncoding: setContourColorEncoding, featureAggregationStrategy: featureAggregationStrategy, setFeatureAggregationStrategy: setFeatureAggregationStrategy })), children: [_jsx(Scatterplot, { ref: deckRef, uuid: uuid, theme: theme, viewState: { zoom, target: [targetX, targetY, targetZ] }, setViewState: setViewState, originalViewState: originalViewState, obsEmbeddingIndex: obsEmbeddingIndex, obsEmbedding: obsEmbedding, cellFilter: cellFilter, cellSelection: cellSelection, cellHighlight: cellHighlight, cellColors: cellColors, cellSetPolygons: cellSetPolygons, cellSetLabelSize: cellSetLabelSize, cellSetLabelsVisible: cellSetLabelsVisible, cellSetPolygonsVisible: cellSetPolygonsVisible, setCellFilter: setCellFilter, setCellSelection: setCellSelectionProp, setCellHighlight: setCellHighlight, cellRadius: cellRadius, cellOpacity: cellOpacity, cellColorEncoding: effectiveCellColorEncoding, geneExpressionColormap: effectiveColormap, geneExpressionColormapRange: geneExpressionColormapRange, setComponentHover: () => {
                    setComponentHover(uuid);
                }, updateViewInfo: setComponentViewInfo, getExpressionValue: getExpressionValue, getCellIsSelected: getCellIsSelected, obsSetSelection: cellSetSelection, sampleSetSelection: sampleSetSelection, 
                // InternMap data structures where keys are
                // obsSet -> sampleSet -> arrayKey -> [].
                stratifiedData: stratifiedData, obsSetColor: cellSetColor, sampleSetColor: sampleSetColor, contourThresholds: contourThresholds, contourColorEncoding: contourColorEncoding, contourColor: contourColor, contoursFilled: embeddingContoursFilled, embeddingPointsVisible: embeddingPointsVisible, embeddingContoursVisible: embeddingContoursVisible, circleInfo: circleInfo, featureSelection: geneSelection }), tooltipsVisible && width && height ? (_jsx(ScatterplotTooltipSubscriber, { parentUuid: uuid, obsHighlight: cellHighlight, width: width, height: height, getObsInfo: getObsInfo, featureType: featureType, featureLabelsMap: featureLabelsMap })) : null, _jsx(Legend, { visible: true, theme: theme, featureType: featureType, featureValueType: featureValueType, obsColorEncoding: effectiveCellColorEncoding, featureSelection: geneSelection, featureLabelsMap: featureLabelsMap, featureValueColormap: effectiveColormap, featureValueColormapRange: geneExpressionColormapRange, setFeatureValueColormapRange: setGeneExpressionColormapRange, obsSetSelection: cellSetSelection, extent: activeExtents, missing: expressionMissing, qcMetricsLabel: localQCMetricsLabel, 
                // Contour percentile legend
                pointsVisible: embeddingPointsVisible, contoursVisible: embeddingContoursVisible, contoursFilled: embeddingContoursFilled, contourPercentiles: contourPercentiles || DEFAULT_CONTOUR_PERCENTILES, contourThresholds: contourThresholds, featureAggregationStrategy: featureAggregationStrategyToUse })] }));
}

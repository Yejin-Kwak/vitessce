import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable no-unused-vars */
// eslint gets confused by the "id" being within MUI's inputProps.
import React, { useState, useMemo, useCallback } from 'react';
import { useId } from 'react-aria';
import { makeStyles, Grid, Checkbox, Paper, Typography, Slider, MenuItem, Button, NativeSelect, MoreVert as MoreVertIcon, Visibility as VisibilityIcon, VisibilityOff as VisibilityOffIcon, } from '@vitessce/styles';
import { PopperMenu } from '@vitessce/vit-s';
import { SpotsIconSVG } from '@vitessce/icons';
import { capitalize } from '@vitessce/utils';
import { GLSL_COLORMAPS } from '@vitessce/gl';
import { useControllerSectionStyles, useEllipsisMenuStyles, useSelectStyles, } from './styles.js';
import ChannelColorPickerMenu from './ChannelColorPickerMenu.js';
const useStyles = makeStyles()(() => ({
    layerTypeSpotIcon: {
        height: '100%',
        marginLeft: '1px',
        fill: 'currentColor',
        fontSize: '20px',
        width: '50%',
        maxWidth: '20px',
    },
}));
function SpotLayerEllipsisMenu(props) {
    const { strokeWidth, setStrokeWidth, filled, setFilled, featureSelection, obsColorEncoding, setObsColorEncoding, featureValueColormap, setFeatureValueColormap, featureValueColormapRange, setFeatureValueColormapRange, tooltipsVisible, setTooltipsVisible, tooltipCrosshairsVisible, setTooltipCrosshairsVisible, legendVisible, setLegendVisible, } = props;
    const [open, setOpen] = useState(false);
    const { classes } = useStyles();
    const { classes: selectClasses } = useSelectStyles();
    const { classes: menuClasses } = useEllipsisMenuStyles();
    const filledId = useId();
    const strokeWidthId = useId();
    const colorEncodingId = useId();
    const quantitativeColormapId = useId();
    const colormapRangeId = useId();
    const tooltipsVisibleId = useId();
    const crosshairsVisibleId = useId();
    const legendVisibleId = useId();
    return (_jsxs(PopperMenu, { open: open, setOpen: setOpen, buttonIcon: _jsx(MoreVertIcon, {}), buttonClassName: menuClasses.imageLayerMenuButton, containerClassName: menuClasses.imageLayerPopperContainer, withPaper: true, "aria-label": "Open spot layer options menu", children: [_jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: filledId, children: "Filled:\u00A0" }), _jsx(Checkbox, { color: "primary", className: menuClasses.menuItemCheckbox, checked: filled, onChange: (e, v) => setFilled(v), slotProps: { input: { id: filledId, 'aria-label': 'Toggle between filled and stroked spots' } } })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: strokeWidthId, children: "Stroke Width:" }), _jsx(Slider, { disabled: filled, value: strokeWidth, min: 0.01, max: 5.0, step: 0.01, onChange: (e, v) => setStrokeWidth(v), className: menuClasses.menuItemSlider, orientation: "horizontal", id: strokeWidthId, "aria-label": "Stroke width slider" })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: colorEncodingId, children: "Color Encoding:\u00A0" }), _jsxs(NativeSelect, { onChange: e => setObsColorEncoding(e.target.value), value: obsColorEncoding, inputProps: { id: colorEncodingId, 'aria-label': 'Color encoding selector' }, classes: { root: selectClasses.selectRoot }, children: [_jsx("option", { value: "spatialLayerColor", children: "Static Color" }), _jsx("option", { value: "geneSelection", children: "Feature Value" }), _jsx("option", { value: "cellSetSelection", children: "Set Selection" })] })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: quantitativeColormapId, children: "Colormap:\u00A0" }), _jsx(NativeSelect, { onChange: e => setFeatureValueColormap(e.target.value), value: featureValueColormap, inputProps: { id: quantitativeColormapId, 'aria-label': 'Colormap selector' }, classes: { root: selectClasses.selectRoot }, children: GLSL_COLORMAPS.map(cmap => (_jsx("option", { value: cmap, children: cmap }, cmap))) })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: colormapRangeId, children: "Colormap Range:\u00A0" }), _jsx(Slider, { disabled: obsColorEncoding !== 'geneSelection', value: featureValueColormapRange, min: 0.0, max: 1.0, step: 0.01, onChange: (e, v) => setFeatureValueColormapRange(v), className: menuClasses.menuItemSlider, orientation: "horizontal", id: colormapRangeId, getAriaLabel: index => (index === 0 ? 'Low value colormap range slider' : 'High value colormap range slider') })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: tooltipsVisibleId, children: "Tooltips Visible:\u00A0" }), _jsx(Checkbox, { color: "primary", className: menuClasses.menuItemCheckbox, checked: tooltipsVisible, onChange: (e, v) => setTooltipsVisible(v), slotProps: { input: { id: tooltipsVisibleId, 'aria-label': 'Toggle tooltip visibility' } } })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: crosshairsVisibleId, children: "Tooltip Crosshairs Visible:\u00A0" }), _jsx(Checkbox, { color: "primary", className: menuClasses.menuItemCheckbox, checked: tooltipCrosshairsVisible, onChange: (e, v) => setTooltipCrosshairsVisible(v), slotProps: { input: { id: crosshairsVisibleId, 'aria-label': 'Toggle tooltip crosshair visibility' } } })] }), _jsxs(MenuItem, { dense: true, disableGutters: true, children: [_jsx("label", { className: menuClasses.imageLayerMenuLabel, htmlFor: legendVisibleId, children: "Legend Visible:\u00A0" }), _jsx(Checkbox, { color: "primary", className: menuClasses.menuItemCheckbox, checked: legendVisible, onChange: (e, v) => setLegendVisible(v), slotProps: { input: { id: legendVisibleId, 'aria-label': 'Toggle legend visibility' } } })] })] }));
}
export default function SpotLayerController(props) {
    const { theme, layerScope, layerCoordination, setLayerCoordination, palette = null, } = props;
    const { obsType, spatialLayerVisible: visible, spatialLayerOpacity: opacity, spatialSpotRadius: radius, spatialSpotFilled: filled, spatialSpotStrokeWidth: strokeWidth, spatialLayerColor: color, obsColorEncoding, featureSelection, featureValueColormap, featureValueColormapRange, tooltipsVisible, tooltipCrosshairsVisible, legendVisible, } = layerCoordination;
    const { setSpatialLayerVisible: setVisible, setSpatialLayerOpacity: setOpacity, setSpatialSpotRadius: setRadius, setSpatialSpotFilled: setFilled, setSpatialSpotStrokeWidth: setStrokeWidth, setSpatialLayerColor: setColor, setObsColorEncoding, setFeatureSelection, setFeatureValueColormap, setFeatureValueColormapRange, setTooltipsVisible, setTooltipCrosshairsVisible, setLegendVisible, } = setLayerCoordination;
    const label = capitalize(obsType);
    const visibleSetting = typeof visible === 'boolean' ? visible : true;
    const Visibility = useMemo(() => (visibleSetting
        ? VisibilityIcon
        : VisibilityOffIcon), [visibleSetting]);
    const isStaticColor = obsColorEncoding === 'spatialLayerColor';
    const isColormap = obsColorEncoding === 'geneSelection';
    const { classes } = useStyles();
    const { classes: lcClasses } = useControllerSectionStyles();
    const { classes: menuClasses } = useEllipsisMenuStyles();
    const handleVisibleChange = useCallback(() => {
        const nextVisible = typeof visible === 'boolean' ? !visible : false;
        setVisible(nextVisible);
    }, [visible, setVisible]);
    const handleOpacityChange = useCallback((e, v) => setOpacity(v), [setOpacity]);
    return (_jsx(Grid, { className: lcClasses.layerControllerGrid, children: _jsx(Paper, { elevation: 4, className: lcClasses.layerControllerRoot, children: _jsxs(Grid, { container: true, direction: "row", justifyContent: "space-between", children: [_jsx(Grid, { size: 1, children: _jsx(Button, { onClick: handleVisibleChange, className: menuClasses.imageLayerVisibleButton, "aria-label": "Toggle spot layer visibility", children: _jsx(Visibility, {}) }) }), _jsx(Grid, { size: 1, children: _jsx(ChannelColorPickerMenu, { theme: theme, color: color, setColor: setColor, palette: palette, isStaticColor: isStaticColor, isColormap: isColormap, featureValueColormap: featureValueColormap, visible: visible }) }), _jsx(Grid, { size: 6, children: _jsx(Typography, { className: menuClasses.imageLayerName, children: label }) }), _jsx(Grid, { size: 2, children: _jsx(Slider, { value: opacity, min: 0, max: 1, step: 0.001, onChange: handleOpacityChange, className: menuClasses.imageLayerOpacitySlider, orientation: "horizontal", "aria-label": `Adjust opacity for layer ${label}` }) }), _jsx(Grid, { size: 1, children: _jsx(SpotLayerEllipsisMenu, { filled: filled, setFilled: setFilled, strokeWidth: strokeWidth, setStrokeWidth: setStrokeWidth, featureSelection: featureSelection, obsColorEncoding: obsColorEncoding, setObsColorEncoding: setObsColorEncoding, featureValueColormap: featureValueColormap, setFeatureValueColormap: setFeatureValueColormap, featureValueColormapRange: featureValueColormapRange, setFeatureValueColormapRange: setFeatureValueColormapRange, tooltipsVisible: tooltipsVisible, setTooltipsVisible: setTooltipsVisible, tooltipCrosshairsVisible: tooltipCrosshairsVisible, setTooltipCrosshairsVisible: setTooltipCrosshairsVisible, legendVisible: legendVisible, setLegendVisible: setLegendVisible }) }), _jsx(Grid, { size: 1, children: _jsx(SpotsIconSVG, { className: classes.layerTypeSpotIcon }) })] }) }) }));
}

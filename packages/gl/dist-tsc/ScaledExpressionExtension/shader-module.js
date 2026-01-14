import { colormaps } from '../glsl/index.js';
/**
 *
 * Reference: https://github.com/visgl/deck.gl/blob/8.4-release/modules/layers/src/scatterplot-layer/scatterplot-layer-vertex.glsl.js
 * Reference: https://observablehq.com/@rreusser/selecting-the-right-opacity-for-2d-point-clouds
 * Reference: https://github.com/flekschas/regl-scatterplot/blob/5e3b03e/src/point.vs
 */
const vs = `
${colormaps}

// Custom attributes for Vitessce:
attribute float expressionValue;

// Custom uniforms for Vitessce:
uniform vec2 uColorScaleRange;
uniform bool uIsExpressionMode;

`;
const inject = {
    'vs:DECKGL_FILTER_COLOR': `
    if(uIsExpressionMode) {
      // isSelected comes from SelectionExtension (1.0 = selected, 0.0 = not selected)
      if(isSelected > 0.5) {
        // Selected cells: show gene expression colormap
        float normalizedExpressionValue = expressionValue / 255.0;
        float scaledExpressionValue = (normalizedExpressionValue - uColorScaleRange[0]) / max(0.005, (uColorScaleRange[1] - uColorScaleRange[0]));
        color.rgb = COLORMAP_FUNC(clamp(scaledExpressionValue, 0.0, 1.0)).rgb;
      } else {
        // Unselected cells: show gray color (like cellSetSelection mode)
        color.rgb = vec3(0.78, 0.78, 0.78); // rgb(200, 200, 200) normalized
      }
    }
  `,
};
export default {
    name: 'scaled-expression',
    vs,
    inject,
};

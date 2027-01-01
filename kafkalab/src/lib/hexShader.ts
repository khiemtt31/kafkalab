export const HEX_VERTEX_SHADER = /* glsl */ `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const HEX_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform vec2  u_resolution;
uniform float u_time;
uniform vec2  u_mouse;
uniform vec2  u_mouseTrail;
uniform vec2  u_mouseNorm;
uniform float u_focusStrength;

const float PI = 3.14159265359;
const float SECTOR = 1.0471975512; // PI / 3
const vec2 HEX_S = vec2(1.0, 1.73205080757);

// Signed distance to a flat-topped hexagon; swap p.yx for pointy-top.
float sdHexagon(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// Pointy-top hex grid tiling: returns (local.xy, cellId.xy).
vec4 getHex(vec2 p) {
  vec4 hC = floor(vec4(p, p - vec2(0.5, 1.0)) / HEX_S.xyxy) + 0.5;
  vec4 h = vec4(p - hC.xy * HEX_S, p - (hC.zw + 0.5) * HEX_S);
  return dot(h.xy, h.xy) < dot(h.zw, h.zw)
    ? vec4(h.xy, hC.xy)
    : vec4(h.zw, hC.zw + 0.5);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Soft layered white-to-champagne background matching globals.css.
vec3 baseGradient(vec2 uv) {
  float diag = clamp((uv.x * 0.62 + (1.0 - uv.y) * 0.58) * 0.92, 0.0, 1.0);
  vec3 c0 = vec3(1.000, 1.000, 1.000); // #ffffff
  vec3 c1 = vec3(1.000, 0.992, 0.957); // #fffdf4
  vec3 c2 = vec3(0.996, 0.965, 0.847); // #fef6d8
  vec3 c3 = vec3(0.965, 0.906, 0.698); // #f6e7b2

  vec3 col = mix(c0, c1, smoothstep(0.0, 0.38, diag));
  col = mix(col, c2, smoothstep(0.36, 0.74, diag));
  col = mix(col, c3, smoothstep(0.68, 1.0, diag));

  float topWhite = exp(-dot(uv - vec2(0.15, 0.82), uv - vec2(0.15, 0.82)) * 2.8);
  float bottomGold = exp(-dot(uv - vec2(0.88, 0.18), uv - vec2(0.88, 0.18)) * 3.0);
  float topCream = exp(-dot(uv - vec2(0.72, 0.84), uv - vec2(0.72, 0.84)) * 3.8);

  col = mix(col, vec3(1.000, 1.000, 1.000), topWhite * 0.65);
  col = mix(col, vec3(0.969, 0.902, 0.678), bottomGold * 0.42);
  col = mix(col, vec3(0.996, 0.953, 0.780), topCream * 0.32);
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float minDim = max(min(u_resolution.x, u_resolution.y), 1.0);
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);

  // Aspect-corrected coordinates centered at (0, 0), height in [-1, 1].
  vec2 screenP = (uv - 0.5) * 2.0;
  screenP.x *= aspect;

  vec2 mouseP = (u_mouse - 0.5) * 2.0;
  mouseP.x *= aspect;

  vec2 trailP = (u_mouseTrail - 0.5) * 2.0;
  trailP.x *= aspect;

  // Dual focus halo: sharp cursor core + softer lingering wake.
  float distPrimary = length(screenP - mouseP);
  float distTrail = length(screenP - trailP);

  float focusPrimary = (1.0 - smoothstep(0.06, 0.92, distPrimary)) * u_focusStrength;
  float focusTrail = (1.0 - smoothstep(0.10, 1.18, distTrail)) * u_focusStrength * 0.52;
  float focus = clamp(max(focusPrimary, focusTrail), 0.0, 1.0);
  float focusSharp = focus * sqrt(max(focus, 0.0));
  float coreGlow = exp(-distPrimary * distPrimary * 3.4) * u_focusStrength;
  float wideGlow = exp(-distPrimary * distPrimary * 1.15) * u_focusStrength;

  // Subtle 3D parallax + optical dome magnification right under the cursor.
  float gridScale = clamp(minDim / 98.0, 5.2, 9.6);
  vec2 parallax = u_mouseNorm * 0.065;
  vec2 lensOffset = (screenP - mouseP) * focusSharp * 0.055;
  vec2 worldP = (screenP - lensOffset + parallax) * gridScale * 0.5;

  // Deterministic pixel width in hex-grid units for extension-free AA.
  float px = gridScale / minDim;

  // Primary connected hexagonal grid.
  vec4 hex = getHex(worldP);
  vec2 local = hex.xy;
  vec2 cellId = hex.zw;
  float cellRand = hash21(cellId);

  // Neighbor-wave pulse radiating gently outward from cursor.
  float cellDist = length(cellId * HEX_S - ((mouseP + parallax) * gridScale * 0.5));
  float wave = 0.5 + 0.5 * sin(cellDist * 2.15 - u_time * 2.4 + cellRand * 1.6);
  float cellPulse = mix(0.85, 1.12, wave) * (0.9 + 0.1 * sin(u_time * 1.1 + cellRand * 6.2831));

  // Subtle morph: hovered hexes expand slightly tighter and sharpen up.
  float rOuter = mix(0.415, 0.438, focusSharp);
  float dOuter = sdHexagon(local.yx, rOuter);
  float dOuterEdge = abs(dOuter);

  // Angle folding into 6 neighbor directions (0°, 60°, 120°...) and 6 vertices (30°, 90°...).
  float ang = atan(local.y, local.x);
  float aEdge = mod(ang + SECTOR * 0.5, SECTOR) - SECTOR * 0.5;
  vec2 qEdge = length(local) * vec2(cos(aEdge), sin(aEdge));

  float aVert = mod(ang, SECTOR) - SECTOR * 0.5;
  vec2 qVert = length(local) * vec2(cos(aVert), sin(aVert));

  // Struts connecting every hexagon across the cell boundary to its 6 neighbors.
  float dBridge = sdSegment(qEdge, vec2(rOuter - 0.004, 0.0), vec2(0.506, 0.0));
  float dJoinNode = length(qEdge - vec2(0.5, 0.0));
  float rVert = rOuter / 0.866025404;
  float dVertNode = length(qVert - vec2(rVert, 0.0));

  // Optical depth-of-field: crisp razor edges near cursor, soft wide blur far away.
  float blurFar = 0.088;
  float blurNear = max(px * 1.15, 0.0040);
  float edgeBlur = mix(blurFar, blurNear, focusSharp);
  float strokeHalf = mix(0.020, 0.0052, focusSharp);

  float outerLine = 1.0 - smoothstep(strokeHalf, strokeHalf + edgeBlur, dOuterEdge);
  float bridgeLine = 1.0 - smoothstep(strokeHalf * 0.85, strokeHalf * 0.85 + edgeBlur, dBridge);
  float primaryNet = max(outerLine, bridgeLine);
  float joinNode = 1.0 - smoothstep(mix(0.018, 0.014, focusSharp), mix(0.072, 0.021, focusSharp), dJoinNode);
  float vertNode = 1.0 - smoothstep(mix(0.020, 0.016, focusSharp), mix(0.076, 0.023, focusSharp), dVertNode);
  float nodeMask = max(vertNode, joinNode);

  // Higher-resolution inner honeycomb + nested geodesic detail morphing in on focus.
  float detailReveal = smoothstep(0.14, 0.82, focus);
  float subScale = 3.0;
  vec4 subHex = getHex(local * subScale);
  float dSubEdge = abs(sdHexagon(subHex.yx, 0.46)) / subScale;
  float insideMask = 1.0 - smoothstep(-0.048, -0.014, dOuter);
  float subBlur = mix(0.032, max(px * 1.05, 0.0034), focusSharp);
  float subLine = (1.0 - smoothstep(0.0018, 0.0018 + subBlur, dSubEdge)) * insideMask * detailReveal;

  // Inner concentric bevel rings & connecting spokes inside each focused hexagon.
  float ringMorph = mix(0.86, 1.0, smoothstep(0.06, 0.85, focus));
  float dInnerHex = abs(sdHexagon(local.yx, 0.282 * ringMorph));
  float dCoreHex = abs(sdHexagon(local.yx, 0.125 * ringMorph));
  float dSpoke = sdSegment(qEdge, vec2(0.125 * ringMorph, 0.0), vec2(rOuter - 0.004, 0.0));
  float dCenterDot = length(local);

  float innerLine = (1.0 - smoothstep(0.0024, 0.0024 + subBlur, dInnerHex)) * detailReveal;
  float coreLine = (1.0 - smoothstep(0.0024, 0.0024 + subBlur, dCoreHex)) * smoothstep(0.28, 0.90, focus);
  float spokeLine = (1.0 - smoothstep(0.0020, 0.0020 + subBlur, dSpoke)) * smoothstep(0.22, 0.88, focus);
  float detailNet = max(max(innerLine * 0.85, coreLine * 0.92), spokeLine * 0.65);
  float centerDot = (1.0 - smoothstep(0.013, 0.020 + subBlur * 0.5, dCenterDot)) * smoothstep(0.24, 0.88, focus);

  // Subtle 3D relief shading (lit from upper-left). Safe normalize avoids NaN at cell center.
  float cellFill = 1.0 - smoothstep(-0.012, mix(0.06, 0.006, focusSharp), dOuter);
  vec2 lightDir = normalize(vec2(-0.65, 0.76));
  vec2 localDir = local / max(length(local), 0.0001);
  float bevelLit = clamp(dot(localDir, lightDir), -1.0, 1.0);
  float bevelRim = exp(-abs(dOuter + 0.018) * 32.0) * max(bevelLit, 0.0) * focusSharp;
  float bevelShade = exp(-abs(dOuter + 0.022) * 28.0) * max(-bevelLit, 0.0) * focusSharp;

  // Base canvas color (elegant white-yellow gradient).
  vec3 col = baseGradient(uv);

  // Gentle sunlit pool lifting the focal region without washing out mid-range lines.
  col = mix(col, vec3(1.000, 0.994, 0.945), wideGlow * 0.16);

  // Palette tuned for crisp luxury contrast on ivory/white-yellow.
  vec3 blurredGold = vec3(0.840, 0.735, 0.405);
  vec3 crispGold = vec3(0.745, 0.545, 0.125);
  vec3 warmAmber = vec3(0.955, 0.785, 0.245);
  vec3 sunlitGlow = vec3(1.000, 0.935, 0.585);
  vec3 pearlWhite = vec3(1.000, 0.998, 0.976);

  // Subtle luminous interior facet tint on hovered tiles.
  float facetGlow = cellFill * focusSharp * (0.14 + 0.09 * wave + 0.06 * cellRand);
  col = mix(col, mix(pearlWhite, sunlitGlow, 0.44), facetGlow);
  col = mix(col, vec3(0.865, 0.745, 0.355), bevelShade * 0.18);

  // Soft bloom / glow halos radiating from edges, struts, and nodes near cursor.
  float dPrimaryNet = min(dOuterEdge, dBridge);
  float dNodes = min(dVertNode, dJoinNode);
  float edgeHalo = (exp(-dPrimaryNet * 11.5) * 0.40 + exp(-dPrimaryNet * 28.0) * 0.60) * focus;
  float nodeHalo = (exp(-dNodes * 10.5) * 0.50 + exp(-dNodes * 24.0) * 0.72) * focus;
  float glowStrength = (edgeHalo * 0.50 + nodeHalo * 0.60) * cellPulse;

  col = mix(col, sunlitGlow, clamp(glowStrength * 0.68, 0.0, 0.80));
  col = mix(col, warmAmber, clamp((exp(-dPrimaryNet * 26.0) * 0.22 + exp(-dNodes * 20.0) * 0.32) * focusSharp * cellPulse, 0.0, 0.56));

  // Primary hexagon outlines and inter-hex connecting bridges (single pass = zero overlap seams).
  vec3 edgeColor = mix(blurredGold, crispGold, focus);
  float netAlpha = mix(0.16, 0.88, focus);
  col = mix(col, edgeColor, primaryNet * netAlpha);

  // Higher-resolution nested micro-hexes, concentric rings, and geodesic spokes.
  vec3 detailColor = mix(vec3(0.835, 0.675, 0.255), vec3(0.780, 0.580, 0.155), focusSharp);
  col = mix(col, detailColor, subLine * 0.22 * cellPulse);
  col = mix(col, mix(detailColor, warmAmber, 0.24), detailNet * 0.54);

  // Crisp 3D specular white rim along the light-facing bevel.
  col = mix(col, pearlWhite, bevelRim * 0.88);

  // Luminous vertex, bridge-junction, and center nodes (single pass = clean uniform junctions).
  vec3 nodeCore = mix(blurredGold, pearlWhite, focusSharp);
  float nodeRing = max(
    exp(-abs(dVertNode - 0.020) * 115.0),
    exp(-abs(dJoinNode - 0.017) * 120.0)
  ) * focusSharp;
  col = mix(col, crispGold, nodeRing * 0.74);
  col = mix(col, nodeCore, clamp(nodeMask * mix(0.11, 0.94, focusSharp), 0.0, 1.0));
  col = mix(col, pearlWhite, centerDot * 0.86);

  // Subtle sunlit core sparkle right beneath the cursor.
  col += vec3(0.085, 0.068, 0.022) * coreGlow * (edgeHalo + nodeHalo + 0.32);

  // Extremely subtle edge-blur fade at the far outer corners for atmospheric depth.
  float edgeVig = 1.0 - smoothstep(0.35, 1.38, length((uv - 0.5) * vec2(1.05, 1.0)));
  col = mix(baseGradient(uv), col, mix(0.68, 1.0, max(edgeVig, focus)));

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

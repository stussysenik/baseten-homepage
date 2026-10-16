/**
 * ASCII pixelation post-process. Rendering pipeline mirrors the reference:
 * scene → WebGLRenderTarget → fullscreen quad that quantises luminance into
 * glyphs sampled from a 9-character atlas (`/ascii-three.svg`).
 *
 * Uniform values are the ones observed on the live site: uPixelSize 20,
 * uCharCount 9, uDiscardThreshold 0.01, uVScaleY 0.8.
 */
export const ASCII_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`;

export const ASCII_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tChars;
uniform vec2 uResolution;
uniform float uPixelSize;
uniform float uCharCount;
uniform float uDiscardThreshold;
uniform float uVScaleY;
uniform vec3 uColor;

varying vec2 vUv;

void main() {
  vec2 scaled = vUv * uResolution * vec2(1.0, uVScaleY) / uPixelSize;
  vec2 cell = floor(scaled);
  vec2 cellUv = fract(scaled);

  vec2 sampleUv = (cell + 0.5) * uPixelSize / (uResolution * vec2(1.0, uVScaleY));
  sampleUv.y = 1.0 - sampleUv.y;
  vec4 texel = texture2D(tScene, sampleUv);

  float luma = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
  if (luma < uDiscardThreshold) discard;

  float charIndex = floor(luma * (uCharCount - 1.0) + 0.5);
  float glyph = texture2D(tChars, vec2((charIndex + cellUv.x) / uCharCount, cellUv.y)).a;
  if (glyph < 0.4) discard;

  gl_FragColor = vec4(uColor, 1.0);
}
`;

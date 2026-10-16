//
// ASCII Pixelation Shader (lowp + uVScaleY)
//

precision lowp float;
#define GLSLIFY 1
              // precision reducida

// ————— Uniforms —————
uniform sampler2D uMainTexture;    // escena original
uniform sampler2D uAsciiTexture;   // atlas ASCII (fila única)

uniform vec2  uResolution;         // tamaño pantalla en px
uniform float uPixelSize;          // tamaño de cada celda en px
uniform float uBorderPx;           // recorte dentro de la celda
uniform bool  uEnabled;            // toggle ASCII effect
uniform float uDiscardThreshold;   // umbral alpha para discard
uniform float uCharCount;          // número de glyphs en atlas
uniform float uVScaleY;            // **nuevo**: escala vertical para vCoord

// ————— Varying —————
varying vec2 vUv;

// ————— Constants ————— 
const vec3  LUMA        = vec3(0.299, 0.587, 0.114);
const vec3  ASCII_COLOR = vec3(205.0/255.0, 220.0/255.0, 199.0/255.0); // #CDC8C7
const float T_LOW       = 0.1;
const float T_HIGH      = 0.8;

void main() {
    // 0) Base color para fallback
    vec4 baseColor = texture2D(uMainTexture, vUv);

    // 1) Pixelación & muestreo de celda
    vec2 pixelCoord = vUv * uResolution;
    vec2 cellPos    = floor(pixelCoord / uPixelSize) * uPixelSize;
    vec4 color      = texture2D(uMainTexture, cellPos / uResolution);

    // 2) Transparencia
    if (color.a < uDiscardThreshold) {
        discard;
    }

    // 3) Brillo + ruido posicional
    float brightness = dot(color.rgb, LUMA);
    float noise      = fract(sin(dot(cellPos, vec2(12.9898, 78.233))) * 43758.5453);
    float mixedVal   = mix(brightness, noise, 0.15);

    // 4) Índice de glifo - specific chars for sea/land
    float THRESHOLD = 0.7;
    
    // Sea: chars 2,3,6 and more empty spaces (char 8)
    float seaChars[7] = float[7](
        2.0,                    
        3.0,                    
        6.0,                    
        float(uCharCount - 1.0), // Empty space
        float(uCharCount - 1.0), // Empty space
        float(uCharCount - 1.0), // Empty space
        float(uCharCount - 1.0)  // Empty space
    );
    
    // Land: all other chars
    float landChars[5] = float[5](0.0, 1.0, 4.0, 5.0, 7.0);
    
    float charIndex;
    if(mixedVal > THRESHOLD) {
        int seaIdx = int(mod(noise * 7.0, 7.0));
        charIndex = seaChars[seaIdx];
    } else {
        int landIdx = int(mod(noise * 5.0, 5.0));
        charIndex = landChars[landIdx];
    }

    // 5) UV local + recorte de bordes
    vec2 localUv     = fract(pixelCoord / uPixelSize);
    float innerRatio = (uPixelSize - 2.0 * uBorderPx) / uPixelSize;
    vec2 shrinkUv    = localUv * innerRatio + (uBorderPx / uPixelSize);

    // 6) Lookup ASCII con control de escala en Y
    float cellWidth   = 1.0 / uCharCount;
    float uCoord      = charIndex * cellWidth + shrinkUv.x * cellWidth;
    float vCoord      = clamp(shrinkUv.y * uVScaleY, 0.0, 1.0);
    float patternRaw  = texture2D(uAsciiTexture, vec2(uCoord, vCoord)).r;
    float pattern     = smoothstep(T_LOW, T_HIGH, patternRaw);

    // 7) Color ASCII final
    vec3 finalColor = mix(vec3(1.0), ASCII_COLOR, pattern);

    // 8) Mix con baseColor según uEnabled
    float e      = float(uEnabled);
    vec3 outRgb  = mix(baseColor.rgb, finalColor, e);
    float outA   = mix(baseColor.a, color.a, e);

    gl_FragColor = vec4(outRgb, outA);
}

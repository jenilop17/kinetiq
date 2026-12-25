/**
 * GLSL powering the hero / scrollytelling "attention core".
 * One chrome shader is shared by the liquid blob, orbital rings and floating shards,
 * with uniforms steering palette, displacement and energy per scroll stage.
 */

export const chromeVertex = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;

varying vec3 vWorldPos;
varying vec3 vNormalW;
varying float vDisp;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float noiseSum(vec3 p) {
  float t = uTime * 0.36;
  float n1 = snoise(p * uFreq + vec3(0.0, t, 0.0));
  float n2 = snoise(p * uFreq * 2.05 + vec3(t * 0.8, 1.7, -t * 0.25));
  float n3 = snoise(p * uFreq * 4.1 + vec3(0.0, -t * 0.45, 2.3));
  return n1 * 0.66 + n2 * 0.26 + n3 * 0.08;
}

void main() {
  vec3 p = position;
  vec3 n = normalize(normal);

  float base = noiseSum(p);
  vec3 dp = p + n * base * uAmp;

  // Recompute a smooth-ish normal from two neighbours displaced by the same noise field.
  vec3 up = abs(n.y) < 0.985 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(n, up));
  vec3 bitangent = cross(n, tangent);
  float eps = 0.04;

  vec3 p1 = p + tangent * eps;
  vec3 p2 = p + bitangent * eps;
  vec3 s1 = p1 + n * noiseSum(p1) * uAmp;
  vec3 s2 = p2 + n * noiseSum(p2) * uAmp;

  vec3 newN = normalize(cross(s1 - dp, s2 - dp));
  if (dot(newN, n) < 0.0) newN = -newN;

  vec4 world = modelMatrix * vec4(dp, 1.0);
  vWorldPos = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * newN);
  vDisp = base;

  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const chromeFragment = /* glsl */ `
uniform float uTime;
uniform float uStage;
uniform float uFlash;
uniform float uAlpha;

varying vec3 vWorldPos;
varying vec3 vNormalW;
varying float vDisp;

// Reflective studio palette. s = 0 ATTENTION (violet/cyan) → 1 DESIRE (coral/gold) → 2 CONVERSION (lime/chrome)
vec3 palette(vec3 d, float s) {
  d = normalize(d);
  float y = d.y * 0.5 + 0.5;
  float x = d.x * 0.5 + 0.5;
  float z = d.z * 0.5 + 0.5;
  float waves = 0.5 + 0.5 * sin(d.x * 4.2 + d.y * 3.4 + d.z * 2.1 + uTime * 0.12);

  // A — ATTENTION
  vec3 a = mix(vec3(0.035, 0.02, 0.18), vec3(0.36, 0.16, 0.95), smoothstep(0.05, 0.55, y));
  a = mix(a, vec3(1.0, 0.18, 0.55), smoothstep(0.25, 0.85, x * 0.65 + waves * 0.55));
  a = mix(a, vec3(0.08, 0.85, 0.98), smoothstep(0.50, 0.95, z * 0.75 + waves * 0.35) * 0.72);
  a += vec3(0.98, 0.96, 1.0) * pow(smoothstep(0.58, 1.0, y), 5.0) * 0.85;

  // B — DESIRE
  vec3 b = mix(vec3(0.12, 0.02, 0.07), vec3(1.0, 0.28, 0.12), smoothstep(0.05, 0.58, y));
  b = mix(b, vec3(1.0, 0.74, 0.28), smoothstep(0.30, 0.90, x * 0.70 + waves * 0.50));
  b = mix(b, vec3(1.0, 0.15, 0.55), smoothstep(0.45, 0.95, z * 0.80 + waves * 0.30) * 0.62);
  b += vec3(1.0, 0.95, 0.86) * pow(smoothstep(0.60, 1.0, y), 5.0) * 0.90;

  // C — CONVERSION
  vec3 c = mix(vec3(0.01, 0.06, 0.035), vec3(0.74, 0.98, 0.18), smoothstep(0.04, 0.58, y));
  c = mix(c, vec3(0.03, 0.58, 0.42), smoothstep(0.28, 0.88, x * 0.70 + waves * 0.50));
  c = mix(c, vec3(0.72, 0.82, 0.95), smoothstep(0.50, 0.95, z * 0.80 + waves * 0.30) * 0.58);
  c += vec3(0.96, 1.0, 0.86) * pow(smoothstep(0.62, 1.0, y), 5.0) * 0.85;

  vec3 col = mix(a, b, smoothstep(0.0, 1.0, s));
  col = mix(col, c, smoothstep(1.0, 2.0, s));
  return col;
}

void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 R = reflect(-V, N);
  R = normalize(R + vec3(vDisp) * 0.05);

  // Chromatic dispersion: sample red / green / blue along slightly different reflection vectors.
  vec3 envR = palette(normalize(R + N * 0.032), uStage);
  vec3 envG = palette(R, uStage);
  vec3 envB = palette(normalize(R - N * 0.032), uStage);
  vec3 col = vec3(envR.r, envG.g, envB.b);

  // Fresnel rim tinted per stage
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.2);
  vec3 rim = mix(vec3(0.55, 0.35, 1.0), vec3(1.0, 0.42, 0.28), smoothstep(0.0, 1.0, uStage));
  rim = mix(rim, vec3(0.80, 1.0, 0.30), smoothstep(1.0, 2.0, uStage));
  col += rim * fres * 1.25;
  col += rim * 0.06;

  // Studio key / rim / fill specular highlights
  vec3 H1 = normalize(normalize(vec3(0.45, 0.90, 0.65)) + V);
  vec3 H2 = normalize(normalize(vec3(-0.75, 0.35, 0.55)) + V);
  vec3 H3 = normalize(normalize(vec3(0.10, -0.80, 0.60)) + V);
  float spec = pow(max(dot(N, H1), 0.0), 120.0) * 2.1;
  spec += pow(max(dot(N, H2), 0.0), 48.0) * 0.55;
  spec += pow(max(dot(N, H3), 0.0), 30.0) * 0.25;
  col += vec3(1.0, 0.98, 0.96) * spec;

  // Directional shaping for volume
  float shade = 0.68 + 0.32 * smoothstep(-0.6, 0.8, dot(N, normalize(vec3(-0.25, 0.75, 0.75))));
  col *= shade;

  // Filmic contrast curve + energy flash
  col *= 1.0 + uFlash * 0.35;
  col = col / (col + vec3(0.82)) * 1.72;
  col = pow(max(col, 0.0), vec3(0.94));

  gl_FragColor = vec4(col, uAlpha);
  #include <colorspace_fragment>
}
`;

export const glowVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const glowFragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uIntensity;
varying vec2 vUv;

void main() {
  vec2 p = vUv - 0.5;
  float d = length(p) * 2.0;
  float halo = pow(smoothstep(1.0, 0.0, d), 2.6);
  float core = pow(smoothstep(0.42, 0.0, d), 2.0);
  vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 0.72, d));
  col = col * halo + uColorB * core * 0.55;
  gl_FragColor = vec4(col * uIntensity, 1.0);
  #include <colorspace_fragment>
}
`;

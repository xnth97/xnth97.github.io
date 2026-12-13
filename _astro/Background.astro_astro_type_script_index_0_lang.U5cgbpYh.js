import{t as e}from"./client.C5tmiID1.js";var t=`#define MOTION_RATE  1.0
#define GLITTER  1.0
#define BLOOM_GAIN   1.0
#define RIBBON_GAIN  1.0

// A theme can color the ribbons, their glow and the glitter; the renderer defines these before this source.
// For each of RIBBON, GLOW and GLITTER: _MODE 0 shows the color stops, 1 cycles through the rainbow; _COUNT stops (at most 6) have a
// color in _COLORS (#RRGGBB as 0..1, black included) and a place in _AT (0 at the left edge, 1 at the right).
// With no stops, the default is white. _GAIN_K scales the strength of the light, not its color.
#define WAVE_STOPS 6
#ifndef RIBBON_MODE
#define RIBBON_MODE 0
#define RIBBON_COUNT 0
#define RIBBON_COLORS vec3[WAVE_STOPS](vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0))
#define RIBBON_AT float[WAVE_STOPS](0.0, 0.0, 0.0, 0.0, 0.0, 0.0)
#define RIBBON_SPEED 1.0
#define RIBBON_GAIN_K 1.0
#endif
#ifndef GLOW_MODE
#define GLOW_MODE 0
#define GLOW_COUNT 0
#define GLOW_COLORS vec3[WAVE_STOPS](vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0))
#define GLOW_AT float[WAVE_STOPS](0.0, 0.0, 0.0, 0.0, 0.0, 0.0)
#define GLOW_SPEED 1.0
#define GLOW_GAIN_K 1.0
#endif
#ifndef GLITTER_MODE
#define GLITTER_MODE 0
#define GLITTER_COUNT 0
#define GLITTER_COLORS vec3[WAVE_STOPS](vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0), vec3(1.0))
#define GLITTER_AT float[WAVE_STOPS](0.0, 0.0, 0.0, 0.0, 0.0, 0.0)
#define GLITTER_SPEED 1.0
#define GLITTER_GAIN_K 1.0
#endif

vec3 wave_hue(float h) {
    return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
}

// Scales the color of the output; 1 leaves it as it is. Applied to the added color only, so it cannot hide what is behind.
#ifndef WAVE_SATURATION
#define WAVE_SATURATION 1.0
#endif

// The color of a part at one place across the screen: the rainbow, or the stops with a straight blend between neighbors.
vec3 wave_tint(int mode, vec3 colors[WAVE_STOPS], float at[WAVE_STOPS], int count, float speed, vec2 uv) {
    if (mode == 1) return wave_hue(uv.x * 0.6 + float(iFrame) * speed / 3600.0);
    if (count <= 0) return vec3(1.0);
    float x = clamp(uv.x, 0.0, 1.0);
    vec3 result = colors[0];
    for (int i = 1; i < WAVE_STOPS; ++i) {
        if (i < count && x > at[i - 1])
            result = mix(colors[i - 1], colors[i], clamp((x - at[i - 1]) / max(at[i] - at[i - 1], 0.0001), 0.0, 1.0));
    }
    return result;
}

// With WAVE_LIVE_TINT the color of each part is not compiled in: the host sets uLiveTint, one vec4 per part (ribbons, glow, particles)
// with the color in rgb and 1.0 in w for the rainbow. A color change then costs one uniform write, not a new shader.
#ifdef WAVE_LIVE_TINT
uniform vec4 uLiveTint[3];
vec3 wave_live(int part, vec2 uv, float speed) {
    vec4 tint = uLiveTint[part];
    return tint.w > 0.5 ? wave_hue(uv.x * 0.6 + float(iFrame) * speed / 3600.0) : tint.rgb;
}
#define RIBBON_TINT wave_live(0, uv, RIBBON_SPEED)
#define GLITTER_TINT wave_live(2, uv, GLITTER_SPEED)
#else
#define RIBBON_TINT wave_tint(RIBBON_MODE, RIBBON_COLORS, RIBBON_AT, RIBBON_COUNT, RIBBON_SPEED, uv)
#define GLITTER_TINT wave_tint(GLITTER_MODE, GLITTER_COLORS, GLITTER_AT, GLITTER_COUNT, GLITTER_SPEED, uv)
#endif
// The glow around the ribbons has no color of its own: it is the color of the ribbons.
#define GLOW_TINT RIBBON_TINT

// The result is premultiplied color plus a cover value, and the host draws it over the background with normal alpha blending:
// out = add + background * (1 - cover). A light colored with a full-bright channel has no cover and simply adds, as white light
// does. A darker color covers the background in proportion to how far its darkest channel is below 1, so black darkens it.
void wave_light(inout vec3 add, inout float cover, vec3 light, vec3 tint, float gain) {
    float strength = clamp(max(light.x, max(light.y, light.z)) * gain, 0.0, 1.0);
    add += light * gain * tint;
    cover += strength * (1.0 - min(tint.x, min(tint.y, tint.z)));
}

const float PI = 3.14159265;

const int   CLOTH_NODES = 19;   // lattice nodes per side
const int   PALETTE_ROW = 76;
const int   GLITTER_ROW = 77;

vec4 noise4(vec2 p) {
    uvec4 v = uvec4(floatBitsToUint(p.x), floatBitsToUint(p.y),
                    floatBitsToUint(p.x + p.y), 0x9e3779b9u) * 1664525u + 1013904223u;
    v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
    v ^= v >> 16u;
    v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
    return vec4(v >> 8u) * (1.0 / 16777216.0);
}

struct Palette {
    float luminance;
    float gloss;
    float lineDensity;
    float gain;
    float highlight;
    float yaw;
    float speck;
    float pivot;
    float farFocus;
    float farFocusSpan;
    float haloGain;
    vec3  scale;
};

const vec4 LUMINANCE_LUT = vec4(0.9, 1.12108, 0.701917, 1.06);
const vec4 GLOSS_LUT     = vec4(0.52, 0.463044, 0.638971, 0.501002);
const vec4 DENSITY_LUT   = vec4(1.75802, 1.86511, 1.86707, 1.75802);
const vec4 GAIN_LUT      = vec4(1.41, 1.10, 1.05, 1.20);
const vec4 HIGHLIGHT_LUT = vec4(0.999878, 0.999878, 0.899181, 0.999878);
const vec4 YAW_LUT       = vec4(10.0, 18.1208, 18.1208, 18.1208);
const vec4 SPECK_LUT     = vec4(0.0536233, 0.0536233, 0.0464771, 0.0464771);
const vec4 PIVOT_LUT     = vec4(-1.83395, -1.34164, -1.33509, -1.83395);
const vec4 SCALE_Y_LUT   = vec4(1.2, 1.27473, 1.27579, 1.2);
const vec4 SCALE_Z_LUT   = vec4(3.0, 2.88939, 2.88782, 3.0);
const vec4 FAR_FOCUS_LUT = vec4(12.8327, 12.0064, 12.2008, 12.6869);
const vec4 FAR_SPAN_LUT  = vec4(4.09678, 4.02735, 4.02735, 4.02735);
const vec4 HALO_GAIN_LUT = vec4(0.159705, 0.180536, 0.201367, 0.18748);

Palette palette_at(vec4 date) {
    float hour = date.w / 3600.0;
    float dawn = smoothstep(1.0, 5.0, hour);
    float day = smoothstep(7.0, 11.0, hour);
    float dusk = smoothstep(13.0, 17.0, hour);
    float night = smoothstep(19.0, 23.0, hour);
    vec4 weight = vec4(1.0 - dawn + night, dawn * (1.0 - day), day * (1.0 - dusk), dusk * (1.0 - night));

    Palette p;
    p.luminance = dot(weight, LUMINANCE_LUT);
    p.gloss = dot(weight, GLOSS_LUT);
    p.lineDensity = dot(weight, DENSITY_LUT);
    p.gain = dot(weight, GAIN_LUT) * 1.006;
    p.highlight = dot(weight, HIGHLIGHT_LUT);
    p.yaw = dot(weight, YAW_LUT);
    p.speck = dot(weight, SPECK_LUT);
    p.pivot = dot(weight, PIVOT_LUT);
    p.farFocus = dot(weight, FAR_FOCUS_LUT);
    p.farFocusSpan = dot(weight, FAR_SPAN_LUT);
    p.haloGain = dot(weight, HALO_GAIN_LUT);
    p.scale = vec3(3.2, dot(weight, SCALE_Y_LUT), dot(weight, SCALE_Z_LUT));
    return p;
}

// Palette is stored in four texels. Channel order must mirror
// palette_from_state().
vec4 palette_texel(Palette p, int index) {
    if (index == 0) return vec4(p.luminance, p.lineDensity, p.gain, p.gloss);
    if (index == 1) return vec4(p.speck, p.yaw, p.pivot, p.highlight);
    if (index == 2) return vec4(p.scale.z, p.scale.y, p.farFocus, p.farFocusSpan);
    if (index == 3) return vec4(p.haloGain, 0.0, 0.0, 0.0);
    return vec4(0.0);
}

Palette palette_from_state(sampler2D state) {
    vec4 a = texelFetch(state, ivec2(0, PALETTE_ROW), 0);
    vec4 b = texelFetch(state, ivec2(1, PALETTE_ROW), 0);
    vec4 c = texelFetch(state, ivec2(2, PALETTE_ROW), 0);
    vec4 d = texelFetch(state, ivec2(3, PALETTE_ROW), 0);

    Palette p;
    p.luminance = a.x;
    p.lineDensity = a.y;
    p.gain = a.z;
    p.gloss = a.w;
    p.speck = b.x;
    p.yaw = b.y;
    p.pivot = b.z;
    p.highlight = b.w;
    p.farFocus = c.z;
    p.farFocusSpan = c.w;
    p.haloGain = d.x;
    p.scale = vec3(3.2, c.y, c.x);
    return p;
}

// --- cloth geometry --------------------------------------------------------

const vec3  CLOTH_BOX = vec3(5.67726, 1.00077, 1.0);
const float CLOTH_BASE_Y = -0.469999;
const vec3  YAW_AXIS = vec3(-0.994157, 0.0867576, 0.065364);
// The shader's camera-space z offset includes the +2 particle-frame shift.
const vec3  MODEL_OFFSET = vec3(-8.2, -1.08844, -8.40287);
const float FOCAL_Y = 2.00569;
const float FOCAL_X = 2.00569 / (16.0 / 9.0);

vec4 spline_weights(float t) {
    float s = 1.0 - t, tt = t * t;
    return vec4(s * s * s,
                3.0 * tt * t - 6.0 * tt + 4.0,
                -3.0 * tt * t + 3.0 * tt + 3.0 * t + 1.0,
                tt * t) / 6.0;
}

vec4 spline_derivative(float t) {
    float s = 1.0 - t;
    return vec4(-s * s, 3.0 * t * t - 4.0 * t, -3.0 * t * t + 2.0 * t + 1.0, t * t) * 0.5;
}

// Bilinear patch lookup on the 19x19 lattice; returns the point plus its two
// parametric tangents.
void surface(sampler2D state, vec2 uv, int block,
             out vec3 position, out vec3 tangent_u, out vec3 tangent_v) {
    ivec2 cell = min(ivec2(uv), CLOTH_NODES - 4);
    vec2 local = uv - vec2(cell);
    vec4 wu = spline_weights(local.x), wv = spline_weights(local.y);
    vec4 du = spline_derivative(local.x), dv = spline_derivative(local.y);

    position = tangent_u = tangent_v = vec3(0.0);
    for (int a = 0; a < 4; ++a) {
        vec3 row = vec3(0.0), row_u = vec3(0.0);
        for (int b = 0; b < 4; ++b) {
            // int(iResolution.z) - 1 is always 0. It stops the Mali-G710 shader compiler from miscomputing this sum of 16 fetches.
            vec3 node = texelFetch(state, ivec2(cell.x + b + int(iResolution.z) - 1, block + cell.y + a), 0).xyz;
            row += wu[b] * node;
            row_u += du[b] * node;
        }
        position += wv[a] * row;
        tangent_u += wv[a] * row_u;
        tangent_v += dv[a] * row;
    }
}

// --- projection ------------------------------------------------------------

const float NEAR_PLANE = -1.0002;
const float NEAR_OFFSET = -0.2002;

vec4 to_clip(vec3 p) {
    return vec4(FOCAL_X * p.x, FOCAL_Y * p.y, NEAR_PLANE * p.z + NEAR_OFFSET, -p.z);
}

// Uniform stretch that keeps the 16:9 framing on non-16:9 screens.
vec2 aspect_fit(vec2 res) {
    float stretch = 16.0 / 9.0 * res.y / res.x;
    return stretch >= 1.0 ? vec2(stretch, 1.0) : vec2(1.0, 1.0 / stretch);
}

vec3 to_screen(vec3 p, vec2 res) {
    vec4 c = to_clip(p);
    vec2 ndc = c.xy * aspect_fit(res) / c.w;
    return vec3((ndc.x * 0.5 + 0.5) * res.x, (0.5 - 0.5 * ndc.y) * res.y, c.w);
}

vec3 ray_from_screen(vec2 pixel, vec2 res) {
    vec2 ndc = vec2(pixel.x / res.x * 2.0 - 1.0, 1.0 - pixel.y / res.y * 2.0) / aspect_fit(res);
    return vec3(ndc.x / FOCAL_X, ndc.y / FOCAL_Y, -1.0);
}

// --- shared tone / transform helpers ---------------------------------------

const float BLACK_LEVEL = 0.061;

vec3 filmic(vec3 radiance, Palette p) {
    vec3 x = max(p.gain * (radiance - BLACK_LEVEL), 0.0);
    return x * (1.0 + x / (p.highlight * p.highlight)) / (1.0 + x);
}

vec4 quat_mul(vec4 a, vec4 b) {
    return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz));
}

vec3 apply_quat(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

vec3 iridescent_tint(vec3 normal) {
    vec3 film = 0.5 + 0.5 * cos(2.0 * PI * (length(normal.xy) * 1.7 + vec3(0.0, 0.33, 0.67)));
    return vec3(1.0, 0.89, 0.85) * mix(vec3(1.0), film * 1.4, 0.35);
}

// --- glitter physics constants ---------------------------------------------

const float TICK = 0.0088883;
const float AIR_DRAG = 0.030551;
const float KICK_IMPULSE = 0.225311;
const float GRAVITY = -6.8e-5;
const float SPIN_RATE = 2.74 / 60.0;
const vec3  FIELD_LOW = vec3(-10.0, -10.0, -12.0);
const vec3  FIELD_HIGH = vec3(10.0, 10.0, 7.0);
const vec3  CAMERA_EYE = vec3(0.0, 0.0, 2.0);
const vec3  KEY_LAMP = vec3(4.16, 2.63, -7.6);
const vec2  NEAR_FOCUS = vec2(6.12435, 1.3193);

// --- shared texture addressing ---------------------------------------------

const int GLITTER_COLUMN_X = 128;
const int BUCKET_TEXELS = 12;

// Glitter slot \`id\` occupies row (id >> 6) + 32 * item in a 64-column strip.
ivec2 glitter_texel(int id, int item) {
    return ivec2(GLITTER_COLUMN_X + (id & 63), (id >> 6) + 32 * item);
}

int crossing_lanes(vec2 res) { return res.y >= 300.0 ? 2 : 1; }
int bucket_size(vec2 res) { return max(BUCKET_TEXELS, int(res.y / 34.0 + 0.5)); }
int bucket_origin(vec2 res) { return 128 * crossing_lanes(res) + 8; }

// ===========================================================================
// PASS 4 — composite: tone-mapped ribbon light, bloom, glitter sprites.
// ===========================================================================
#if WAVE_PASS == 4

vec3 upsample_glow(vec2 uv, ivec2 size) {
    vec2 texel = 1.0 / vec2(size);
    vec2 region = vec2(size) / iResolution.xy;
    vec3 near_sum = vec3(0.0), far_sum = vec3(0.0);

    for (int i = 0; i < 9; ++i) {
        vec2 offset = i == 0 ? vec2(0.0)
                    : i < 5 ? vec2((i & 1) != 0 ? 1.06 : -1.06, (i & 2) != 0 ? 1.06 : -1.06)
                    : vec2(i == 5 ? 4.0 : i == 6 ? -4.0 : 0.0, i == 7 ? 4.0 : i == 8 ? -4.0 : 0.0);
        vec2 tap = clamp(uv + offset * texel, 0.5 * texel, 1.0 - 0.5 * texel);
        vec3 beam = texture(iChannel3, vec2(tap.x, 1.0 - tap.y) * region).yzw;
        if (i < 5) near_sum += beam; else far_sum += beam;
    }
    return near_sum * 0.25 + far_sum * 0.1;
}

vec3 shade_glitter(int id, vec3 ray) {
    vec4 place = texelFetch(iChannel1, glitter_texel(id, 1), 0);
    vec4 normal = texelFetch(iChannel1, glitter_texel(id, 3), 0);
    vec4 halo = texelFetch(iChannel1, glitter_texel(id, 4), 0);
    vec3 point = place.xyz;
    vec3 colour = vec3(0.0);

    if (normal.w > 0.0) {
        vec4 turned = texelFetch(iChannel1, glitter_texel(id, 2), 0);
        vec3 n = apply_quat(turned, vec3(0.0, 0.0, 1.0));
        float facing = dot(ray, n);
        if (abs(facing) > 1e-9) {
            vec3 hit = CAMERA_EYE + ray * (dot(point - CAMERA_EYE, n) / facing) - point;
            vec2 uv = vec2(dot(hit, apply_quat(turned, vec3(1.0, 0.0, 0.0))),
                           dot(hit, apply_quat(turned, vec3(0.0, 1.0, 0.0)))) / place.w + 0.5;
            if (all(greaterThanEqual(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)))) {
                vec2 disc_params = texelFetch(iChannel1, glitter_texel(id, 5), 0).xy;
                float r = length(uv * 2.0 - 1.0);
                float width = 0.05 + 0.63 * disc_params.x;
                float edge_t = clamp((r - 0.5 + width) / (2.0 * width), 0.0, 1.0);
                float disc = 1.0 - edge_t * edge_t * (3.0 - 2.0 * edge_t);
                float profile = mix(disc, 1.0 - exp(-disc_params.y * disc), disc_params.x);
                vec3 at = hit + point;
                vec3 face = normalize(normal.xyz);
                vec3 lamp = normalize(KEY_LAMP - at);
                float highlight = pow(abs(dot(face, normalize(lamp + normalize(CAMERA_EYE - at)))), 35.2904);
                vec3 light = abs(dot(face, lamp)) * 8.0 + highlight * 74.74 * iridescent_tint(face);
                colour += profile * normal.w * (1.0 - exp(-0.0390458 * light));
            }
        }
    }

    if (halo.w > 0.0) {
        vec2 uv = ((CAMERA_EYE + ray * ((point.z - CAMERA_EYE.z) / ray.z)).xy - point.xy) / halo.w + 0.5;
        if (all(greaterThanEqual(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0))))
            colour += halo.rgb * exp(-4.44 * min(length(uv * 2.0 - 1.0), 1.0));
    }
    return colour;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 pixel = vec2(fragCoord.x, iResolution.y - fragCoord.y);
    vec2 uv = pixel / iResolution.xy;
    Palette pal = palette_from_state(iChannel0);
    ivec2 glow_size = max((ivec2(iResolution.xy) * 25 + 50) / 100, ivec2(1));
    vec3 radiance = vec3(BLACK_LEVEL + texelFetch(iChannel3, ivec2(fragCoord), 0).x);

    vec3 add = vec3((noise4(floor(fragCoord)).x - 0.5) / 255.0);
    float cover = 0.0;
    wave_light(add, cover, clamp(filmic(radiance, pal), 0.0, 1.0),
        RIBBON_TINT, RIBBON_GAIN_K);
    wave_light(add, cover, upsample_glow(uv, glow_size) * BLOOM_GAIN,
        GLOW_TINT, GLOW_GAIN_K);

    #if GLITTER_ENABLED
    ivec2 tile = ivec2(pixel) / bucket_size(iResolution.xy);
    int bins = bucket_origin(iResolution.xy);
    vec3 ray = ray_from_screen(pixel, iResolution.xy);
    vec3 glitter_tint = GLITTER_TINT;
    for (int k = 0; k < BUCKET_TEXELS; ++k) {
        vec4 ids = texelFetch(iChannel2, ivec2(tile.x * BUCKET_TEXELS + k, bins + tile.y), 0);
        if (ids.x < 0.0)
            break;
        for (int j = 0; j < 4; ++j)
            if (ids[j] >= 0.0)
                wave_light(add, cover, shade_glitter(int(ids[j]), ray), glitter_tint, GLITTER_GAIN_K);
    }
    #endif
    float grey = dot(add, vec3(0.213, 0.715, 0.072));
    fragColor = vec4(mix(vec3(grey), add, WAVE_SATURATION), clamp(cover, 0.0, 1.0));
}
#endif

// ===========================================================================
// PASS 3 — ribbon shading and bloom seed.
// ===========================================================================
#if WAVE_PASS == 3

vec4 read_crossing(int line, int slot, int lanes, int column) {
    return texelFetch(iChannel0, ivec2(column, line * lanes + slot), 0);
}

float thread_gain(float k) {
    return k <= 0.375 ? 0.5 - 1.92 * max(k - 0.125, 0.0)
                      : 0.02 * clamp((0.625 - k) * 4.0, 0.0, 1.0);
}

float gloss_gain(float u) {
    float x = (u - 0.058) / 0.0354;
    return u < 0.058 ? 0.99 * smoothstep(0.031, 0.058, u)
                     : 0.99 * pow(1.0 + x * x, -1.53);
}

// Triangular window across the 127 strips of one ribbon.
float edge_falloff(float n) {
    return min(1.0, min(n, 127.0 - n) * (10.0 / 127.0));
}

// A pixel takes the light of every segment it overlaps, weighted by the covered height. The strips of a ribbon
// share their edges, so the weights add up to one inside the ribbon, and a slope no longer climbs in whole pixels.
float segment_light(vec4 a, vec4 b, float y, float strip, Palette pal) {
    float low = min(a.x, b.x), high = max(a.x, b.x);
    float from = max(low, y - 0.5), to = min(high, y + 0.5);
    float cover = to - from;
    if (cover <= 0.0)
        return 0.0;
    float t = clamp((0.5 * (from + to) - a.x) / (b.x - a.x), 0.0, 1.0);
    vec4 c = mix(a, b, t);
    return cover * edge_falloff(c.w) * edge_falloff(strip + t)
         * (pal.luminance * c.y * thread_gain(c.y) + pal.gloss * c.y * gloss_gain(c.z));
}

float shade_ribbon(vec2 fragCoord, Palette pal) {
    int column = int(fragCoord.x);
    int lanes = crossing_lanes(iResolution.xy);
    float y = iResolution.y - fragCoord.y;
    float light = 0.0;

    for (int group = 0; group < 8; ++group) {
        vec2 bounds = texelFetch(iChannel0, ivec2(column, 128 * lanes + group), 0).xy;
        if (y + 0.5 < bounds.x || y - 0.5 > bounds.y)
            continue;

        for (int strip = 16 * group; strip < min(16 * group + 16, 127); ++strip) {
            vec4 a0 = read_crossing(strip, 0, lanes, column);
            vec4 b0 = read_crossing(strip + 1, 0, lanes, column);
            vec4 a1 = vec4(0.0, 0.0, 0.0, -1.0), b1 = a1;
            if (lanes == 2) {
                a1 = read_crossing(strip, 1, lanes, column);
                b1 = read_crossing(strip + 1, 1, lanes, column);
            }
            int hits_a = int(a0.w >= 0.0) + int(a1.w >= 0.0);
            int hits_b = int(b0.w >= 0.0) + int(b1.w >= 0.0);
            float s = float(strip);

            if (hits_a == hits_b) {
                if (hits_a >= 1 && abs(a0.w - b0.w) < 16.0)
                    light += segment_light(a0, b0, y, s, pal);
                if (hits_a == 2 && abs(a1.w - b1.w) < 16.0)
                    light += segment_light(a1, b1, y, s, pal);
            } else if (hits_a == 1 && hits_b == 2) {
                vec4 b = abs(a0.w - b0.w) <= abs(a0.w - b1.w) ? b0 : b1;
                if (abs(a0.w - b.w) < 16.0)
                    light += segment_light(a0, b, y, s, pal);
            } else if (hits_a == 2 && hits_b == 1) {
                vec4 a = abs(a0.w - b0.w) <= abs(a1.w - b0.w) ? a0 : a1;
                if (abs(a.w - b0.w) < 16.0)
                    light += segment_light(a, b0, y, s, pal);
            }
        }
    }

    return light * mix(0.847, 0.925, fragCoord.x / iResolution.x) * RIBBON_GAIN;
}

vec3 bloom_sample(vec2 fragCoord, ivec2 size, Palette pal) {
    vec2 uv = vec2(fragCoord.x, float(size.y) - fragCoord.y) / vec2(size);
    vec2 texel = 1.0 / iResolution.xy;
    vec3 sum = vec3(0.0);
    for (int y = -2; y <= 1; ++y)
        for (int x = -2; x <= 1; ++x) {
            vec2 tap = uv + (vec2(x, y) * 2.0 + 1.0) * texel;
            float light = texture(iChannel1, vec2(tap.x, 1.0 - tap.y)).x;
            sum += max(filmic(vec3(BLACK_LEVEL + light), pal) - 1.0, 0.0);
        }
    return sum / 16.0;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    Palette pal = palette_from_state(iChannel2);
    ivec2 size = max((ivec2(iResolution.xy) * 25 + 50) / 100, ivec2(1));
    fragColor = vec4(shade_ribbon(fragCoord, pal), 0.0, 0.0, 0.0);
    if (int(fragCoord.x) < size.x && int(fragCoord.y) < size.y)
        fragColor.yzw = bloom_sample(fragCoord, size, pal);
}
#endif

// ===========================================================================
// PASS 2 — screen-space crossing and glitter bucket tables.
// ===========================================================================
#if WAVE_PASS == 2

vec4 ribbon_point(int along, int line) {
    return texelFetch(iChannel0, ivec2(along, line), 0);
}

vec4 find_crossing(int line, float x, int nth) {
    vec4 a = ribbon_point(0, line);
    int found = 0;
    for (int i = 0; i < 127; ++i) {
        vec4 b = ribbon_point(i + 1, line);
        if ((a.x <= x) != (b.x <= x)) {
            if (found == nth) {
                float t = (x - a.x) / (b.x - a.x);
                vec4 c = mix(a, b, t);
                return vec4(c.y, c.z, c.w, float(i) + t);
            }
            ++found;
        }
        a = b;
    }
    return vec4(-1e9, 0.0, 0.0, -1.0);
}

vec4 line_bounds(int group, float x) {
    vec2 bounds = vec2(1e9, -1e9);
    for (int line = 16 * group; line <= min(16 * group + 16, 127); ++line) {
        vec4 a = ribbon_point(0, line);
        for (int i = 0; i < 127; ++i) {
            vec4 b = ribbon_point(i + 1, line);
            if ((a.x <= x) != (b.x <= x)) {
                float y = mix(a.y, b.y, (x - a.x) / (b.x - a.x));
                bounds = vec2(min(bounds.x, y), max(bounds.y, y));
            }
            a = b;
        }
    }
    return vec4(bounds, 0.0, 0.0);
}

vec4 bucket_ids(ivec2 bucket, int k, int size) {
    vec4 ids = vec4(-1.0);
    vec4 box = vec4(vec2(bucket * size), vec2(bucket * size + size));
    int found = 0;
    for (int id = 0; id < 2048; ++id) {
        vec4 rect = texelFetch(iChannel0, glitter_texel(id, 0), 0);
        if (rect.x <= box.z && rect.z >= box.x && rect.y <= box.w && rect.w >= box.y) {
            int slot = found - 4 * k;
            if (slot >= 0)
                ids[slot] = float(id);
            if (++found >= 4 * k + 4)
                break;
        }
    }
    return ids;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    ivec2 texel = ivec2(fragCoord);
    int lanes = crossing_lanes(iResolution.xy);
    int bins = bucket_origin(iResolution.xy);
    int size = bucket_size(iResolution.xy);
    ivec2 tiles = (ivec2(iResolution.xy) + size - 1) / size;

    fragColor = vec4(0.0);
    if (texel.y < 128 * lanes)
        fragColor = find_crossing(texel.y / lanes, fragCoord.x, texel.y % lanes);
    else if (texel.y < bins)
        fragColor = line_bounds(texel.y - 128 * lanes, fragCoord.x);
    #if GLITTER_ENABLED
    else if (texel.y < bins + tiles.y && texel.x < tiles.x * BUCKET_TEXELS)
        fragColor = bucket_ids(ivec2(texel.x / BUCKET_TEXELS, texel.y - bins), texel.x % BUCKET_TEXELS, size);
    #endif
}
#endif

// ===========================================================================
// PASS 1 — ribbon vertices and glitter sprite descriptors.
// ===========================================================================
#if WAVE_PASS == 1

vec4 ribbon_sample(ivec2 grid) {
    vec2 uv = vec2(grid >> 3) + vec2(grid & 7) * (16.0 / 127.0);
    vec3 p, along, across;
    surface(iChannel0, uv, 38, p, along, across);

    vec4 clip = to_clip(p);
    vec3 scale = vec3(FOCAL_X, FOCAL_Y, NEAR_PLANE);
    vec3 normal = cross(across * scale, along * scale);
    float span = length(clip.xyz);
    float facing = abs(dot(clip.xyz, normal)) / span;

    Palette pal = palette_from_state(iChannel0);
    float k = facing / span * pal.lineDensity;
    float cosine = facing / max(length(normal), 1e-12);
    vec3 pixel = to_screen(p, iResolution.xy);
    return vec4(pixel.xy, k, cosine * k);
}

vec4 glitter_descriptor(int id, int item) {
    ivec2 slot = ivec2(id & 63, id >> 6);
    vec4 place = texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW), 0);
    vec4 motion = texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW + 32), 0);
    vec4 q = normalize(texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW + 64), 0));

    vec3 p = place.xyz;
    vec3 toward = CAMERA_EYE - p;
    float d = length(toward);
    vec3 eye = toward / d;

    Palette pal = palette_from_state(iChannel0);
    vec4 focus = vec4(NEAR_FOCUS.x, NEAR_FOCUS.x + NEAR_FOCUS.y,
                      pal.farFocus, pal.farFocus + pal.farFocusSpan);
    float near_t = clamp((d - focus.y) / (focus.x - focus.y), 0.0, 1.0);
    float far_t = clamp((d - focus.z) / (focus.w - focus.z), 0.0, 1.0);
    float near_blur = pow(near_t, 2.47206);
    float far_blur = pow(far_t, 1.83324);

    float size = mix(mix(pal.speck, 0.0772033, near_blur), 0.874062, far_blur);
    float angle = 2.0 * atan(size / d) / 0.925;
    float face_on = clamp((d - focus.z + 0.4) / 0.2, 0.0, 1.0);
    vec4 turned = normalize(mix(q, vec4(0.0, 0.0, 0.0, 1.0),
                                clamp(angle * 13.19 + near_blur * 0.722 + face_on, 0.0, 1.0)));
    vec3 face = apply_quat(q, vec3(0.0, 0.0, 1.0));

    float age = place.w;
    vec3 edge = clamp(5.0 * min(p - FIELD_LOW, FIELD_HIGH - p), 0.0, 1.0);
    vec3 fade = edge * edge * (3.0 - 2.0 * edge);
    float shell = 1.0 + clamp((d - focus.z + 0.2) / 0.2, 0.0, 1.0)
                      - clamp((d - focus.z + 0.6) / 0.2, 0.0, 1.0);
    float lifetime = min(age, 0.02) * 50.0
                   * (1.0 - max(age - 0.94, 0.0) / 0.06) * shell
                   * (1.0 - clamp(far_t * angle * 13.9, 0.0, 1.0))
                   * (1.0 - clamp(near_t * angle * 6.24028, 0.0, 1.0))
                   * fade.x * fade.y * fade.z;
    float sprite_alpha = (1.0 - pow(clamp(1.0 - abs(dot(eye, apply_quat(turned, vec3(0.0, 0.0, 1.0)))), 0.0, 1.0), 1.33319))
                       * lifetime;
    float halo_alpha = (1.0 - pow(clamp(1.0 - abs(eye.z), 0.0, 1.0), 1.33319)) * lifetime;
    float highlight = pow(abs(dot(face, normalize(normalize(KEY_LAMP - p) + eye))), 35.2904);

    float side = size * FOCAL_Y * aspect_fit(iResolution.xy).y * 0.5 * iResolution.y / max(d, 0.1);
    float grow = max(2.0 / max(side, 1e-4), 1.0);
    float sprite_size = size * grow;
    float sprite_gain = sprite_alpha / (grow * grow) * GLITTER;
    float halo_size = size * 5.44386 * highlight;
    vec3 halo = halo_alpha * (1.0 - exp(-0.0390458 * highlight * 74.74 * iridescent_tint(face))) * pal.haloGain * GLITTER;

    bool alive = motion.w != 0.0;
    bool sprite_on = alive && sprite_gain > 0.1 / 255.0;
    bool halo_on = alive && max(halo.r, max(halo.g, halo.b)) > 0.1 / 255.0;

    if (item == 1) return vec4(p, sprite_size);
    if (item == 2) return turned;
    if (item == 3) return vec4(face, sprite_on ? sprite_gain : 0.0);
    if (item == 4) return vec4(halo, halo_on ? halo_size : 0.0);
    if (item == 5) return vec4(clamp(near_blur + far_blur, 0.0, 1.0), mix(0.85, 3.79, near_blur), 0.0, 0.0);

    // Screen-space bounds for the sprite and its halo.
    vec4 rect = vec4(1e9, 1e9, -1e9, -1e9);
    vec3 x_axis = apply_quat(turned, vec3(1.0, 0.0, 0.0));
    vec3 y_axis = apply_quat(turned, vec3(0.0, 1.0, 0.0));
    for (int corner = 0; corner < 8; ++corner) {
        vec2 c = vec2(corner & 1, (corner >> 1) & 1) - 0.5;
        bool halo_corner = corner >= 4;
        if (halo_corner ? !halo_on : !sprite_on)
            continue;
        vec3 at = halo_corner ? p + halo_size * vec3(c, 0.0)
                              : p + sprite_size * (c.x * x_axis + c.y * y_axis);
        vec3 pixel = to_screen(at - CAMERA_EYE, iResolution.xy);
        if (pixel.z < 0.1)
            return vec4(1e9, 1e9, -1e9, -1e9);
        rect = vec4(min(rect.xy, pixel.xy), max(rect.zw, pixel.xy));
    }
    return rect;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    ivec2 texel = ivec2(fragCoord);
    fragColor = vec4(0.0);
    if (texel.x < 128 && texel.y < 128)
        fragColor = ribbon_sample(texel);
    #if GLITTER_ENABLED
    else if (texel.x >= GLITTER_COLUMN_X && texel.x < GLITTER_COLUMN_X + 64 && texel.y < 192)
        fragColor = glitter_descriptor((texel.x - GLITTER_COLUMN_X) + 64 * (texel.y & 31), texel.y >> 5);
    #endif
}
#endif

// ===========================================================================
// PASS 0 — cloth lattice and glitter simulation.
// ===========================================================================
#if WAVE_PASS == 0

const float SIM_DT = 2.0e-4;
const float CLOTH_WRAP = 10.0;
const float SETTLE_FADE = 0.0216;
const float CLOCK_SEED = 0.8;
const float LAG_SEED = 0.7982;
const float LINK_REST = 0.306001;
const float LINK_TENSION = 0.25;
const float LINK_DAMPING = 2.0e-4;
const float WIND_PUSH = 0.1;
const float ANCHOR_PULL = 0.04;
const vec2  EDGE_SWING = vec2(0.4, 0.2);

float fixed_steps(float frame_delta) {
    return clamp(frame_delta * 60.0 * MOTION_RATE, 0.0, 8.0);
}

vec3 edge_curve(int row, float clock) {
    float phase = float(row) / 19.0 + clock;
    return vec3(0.0,
                EDGE_SWING.x * (0.5 + 0.5 * sin(11.0 * phase)),
                EDGE_SWING.y * 0.5 * (1.0 + cos(15.0 * phase)));
}

float ridge_wave(float u, float clock) {
    float crest = u - (sin(0.1 * clock) + 0.2) / 1.2;
    return 0.24 * (1.0 + tanh(u - 0.5)) * (3.0 + sin(2.0 * clock)) * sin(7.85 * u - 2.5 * clock - 1.25)
         + 0.5 * sin(0.25 * clock) + exp(-50.0 * crest * crest);
}

vec3 warp_cloth(vec3 grid, float clock, float settle, vec3 scale) {
    vec3 box = (grid - vec3(0.0, CLOTH_BASE_Y, 0.0)) / CLOTH_BOX;
    vec3 lattice = clamp(box, 0.0, 0.999) * vec3(8.0, 4.0, 4.0);
    vec3 cell = floor(lattice);
    vec4 wx = spline_weights(lattice.x - cell.x), wz = spline_weights(lattice.z - cell.z);

    vec2 ripple = vec2(0.0);
    for (int c = 0; c < 4; ++c) {
        float phase = 6.28 * clamp(cell.z + float(c) - 1.0, 0.0, 3.0) * 0.25;
        ripple += wz[c] * sin(vec2(clock + 100.0, clock) - phase) * 0.125;
    }

    vec2 shift = vec2(0.0);
    for (int a = 0; a < 4; ++a) {
        float u = clamp(cell.x + float(a) - 1.0, 0.0, 7.0) * 0.125;
        float height = mix(ridge_wave(u, clock + 100.0) + ripple.x,
                           ridge_wave(u, clock) + ripple.y, settle);
        shift += wx[a] * vec2(CLOTH_BOX.x * (1.3 * u * u + 0.2 * u - 0.15),
                             CLOTH_BOX.y * height + CLOTH_BASE_Y);
    }
    return (box + vec3(shift, 0.0)) * scale;
}

vec3 ribbon_node(vec3 node, float clock, Palette pal) {
    float x = node.x - pal.pivot;
    float u = clamp(x * 0.2, 0.0, 1.0);
    float flare = x < 0.0 ? 0.3 : 1.3 - cos(x * PI * 0.5) * (1.0 - u * u * (3.0 - 2.0 * u));
    vec3 p = warp_cloth(vec3(node.x, node.yz * flare), 10.0 * clock,
                        clamp(clock / SETTLE_FADE, 0.0, 1.0), pal.scale);
    float s = sin(radians(pal.yaw)), c = cos(radians(pal.yaw));
    return p * c + cross(YAW_AXIS, p) * s + YAW_AXIS * dot(YAW_AXIS, p) * (1.0 - c) + MODEL_OFFSET;
}

// Pre-baked seed state (positions and velocities) for every lattice node so the
// first frame already looks like a settled wave instead of a flat grid.
const uvec4 SEED_TABLE[181] = uvec4[181](
    uvec4(2906191770u,2228755344u,2449172255u,2161822228u), uvec4(2301935314u,3306521363u,2607879810u,1171993695u),
    uvec4(1923972644u,2259061680u,2435382735u,1536345199u), uvec4(1856515414u,1658852928u,2284369144u,1876716180u),
    uvec4(2275796104u,1944040486u,2741285927u,1121557426u), uvec4(2791754706u,2162400616u,2246300514u,1574552614u),
    uvec4(2586139404u,1654797278u,2040898205u,1957731016u), uvec4(2330006078u,2391703991u,2074159572u,2773959953u),
    uvec4(2342873457u,1427895360u,2287974662u,2748971992u), uvec4(2346750117u,2149581824u,2691505977u,1432249741u),
    uvec4(2394052333u,2296404984u,2049996425u,2971319362u), uvec4(2339073582u,1189078083u,2242473416u,1970003248u),
    uvec4(2502401369u,1733409459u,2389032206u,2049510576u), uvec4(2640512154u,1366094569u,2221114433u,2288741690u),
    uvec4(2342308830u,2044480215u,2791508868u,2178691550u), uvec4(2548079387u,1322674915u,2514533039u,2901472354u),
    uvec4(2094881387u,2052967612u,1972945416u,3267937070u), uvec4(1570466221u,2166760562u,1608454478u,1865104927u),
    uvec4(1424064758u,2308217864u,2380101797u,2149581824u), uvec4(2649691896u,1931758791u,2234625661u,1940024401u),
    uvec4(2267987483u,2149196743u,2431305154u,2649349417u), uvec4(2376674657u,618468668u,2351090956u,2018661532u),
    uvec4(2422457506u,2056811226u,2653121596u,2274827627u), uvec4(2464357336u,1394297885u,2485089146u,2334590023u),
    uvec4(2233801506u,2963254396u,2451237555u,2691198481u), uvec4(2334241360u,1062794535u,2161824255u,3038819579u),
    uvec4(2006493591u,1943862727u,1360609619u,1829891152u), uvec4(1159741705u,1298023710u,1134299280u,2888943203u),
    uvec4(2279225509u,2149581824u,1785237159u,1516490065u), uvec4(1869110863u,2808924806u,1965563352u,3151740007u),
    uvec4(2011219345u,2597203065u,1709376791u,2615610917u), uvec4(1524704458u,1662151731u,1659112535u,2728087420u),
    uvec4(1725850624u,1003805702u,1541542797u,2384683846u), uvec4(1936087869u,1767877649u,1944416993u,2891441547u),
    uvec4(1709099644u,2820635557u,1629784592u,3563140188u), uvec4(1537167797u,1881357279u,1633599822u,1633936477u),
    uvec4(1625600241u,2195307012u,1252282520u,2955418643u), uvec4(2044612685u,1138129797u,2098718885u,2149581824u),
    uvec4(1419994845u,1688243369u,1046826612u,2133080917u), uvec4(1486882319u,1524712114u,1197835697u,2401238010u),
    uvec4(1080419670u,3714312788u,925160693u,2828391280u), uvec4(933598349u,2283295089u,1214202921u,2170825384u),
    uvec4(1067787220u,1784734524u,1273459566u,2758048812u), uvec4(958501641u,2372488620u,1445302945u,2795832121u),
    uvec4(879090242u,2741044007u,1206278632u,3161040334u), uvec4(1315512700u,2115943460u,1911109951u,2773619744u),
    uvec4(2238245077u,3160521542u,2677967045u,2644478586u), uvec4(1947682981u,2149581824u,1319046988u,1768543400u),
    uvec4(1138970359u,2133449744u,1625816729u,2371892228u), uvec4(916653615u,2127977501u,1223013838u,2958891822u),
    uvec4(870706537u,2976126021u,958702855u,2686731098u), uvec4(1054856350u,2485964124u,950299711u,1725906210u),
    uvec4(1260940259u,1696168832u,1088279422u,2435021631u), uvec4(1218906910u,1410259841u,1289763511u,1712860496u),
    uvec4(1336314459u,1499182192u,1529278964u,2102315943u), uvec4(2238067117u,980822854u,2082873648u,3211330865u),
    uvec4(2707292417u,1362031831u,1914212517u,2149581824u), uvec4(1314490248u,1617378707u,1423830826u,1369768956u),
    uvec4(1218236095u,1504119864u,1835095652u,942185744u), uvec4(1495401992u,1994879902u,1486818712u,3085149381u),
    uvec4(1314710847u,2040939006u,1822559443u,1758809136u), uvec4(1524475015u,1708955015u,1394564130u,2149960336u),
    uvec4(1746756528u,1544813516u,1373553501u,1746738048u), uvec4(1503398631u,1156291796u,1642160795u,2079445524u),
    uvec4(1554016798u,2379551659u,2229113315u,2279883911u), uvec4(1407070553u,2771680274u,1574721851u,1517147154u),
    uvec4(2019248293u,2149581824u,2308253610u,1264196492u), uvec4(1989551926u,703425145u,2149111529u,2741065046u),
    uvec4(2228979311u,2925874627u,2119869985u,1852294165u), uvec4(2052787630u,2221814538u,1964668234u,2896757664u),
    uvec4(2207700196u,1721785640u,2279382146u,1922899487u), uvec4(2262529056u,2359049466u,2526694321u,1075544955u),
    uvec4(1977228122u,1659402918u,2169780989u,1274506219u), uvec4(2061005458u,2087412444u,1758886450u,841661179u),
    uvec4(1930717642u,2129128487u,1796573528u,2314040406u), uvec4(1578316014u,2095057514u,2199820453u,2149581824u),
    uvec4(2635593527u,1805808709u,2492884699u,2284578052u), uvec4(2463938166u,1814033755u,3008996882u,3304428265u),
    uvec4(2471855559u,3529077891u,2589168983u,1029126883u), uvec4(2593355010u,2736839856u,2568256664u,1297960357u),
    uvec4(2883206208u,2489091408u,2480337860u,2523224634u), uvec4(3008834419u,1154800138u,2572770052u,2543990106u),
    uvec4(2937594533u,1054962538u,2425539147u,2381929722u), uvec4(2543047159u,2170819403u,2320374159u,2591409250u),
    uvec4(2706831674u,1868544704u,2576574679u,2018362763u), uvec4(2351001765u,2149581824u,2438489817u,1517112120u),
    uvec4(2191150712u,2359645432u,1994081820u,2241469146u), uvec4(2408938948u,1524306932u,2383863133u,1691214502u),
    uvec4(2409139437u,2717551517u,2388061315u,2673933018u), uvec4(2707096612u,1134185315u,2824645580u,2765556791u),
    uvec4(2732145515u,2212920722u,2887588605u,2009877706u), uvec4(2782153394u,2602101954u,2631502414u,2190642521u),
    uvec4(2866063845u,2917383511u,2647818634u,3181325437u), uvec4(2639040807u,1700875385u,2811275462u,937689736u),
    uvec4(2912540840u,2438767159u,2380454053u,2149581824u), uvec4(1943279235u,1452747737u,1754598970u,2564751734u),
    uvec4(1834200516u,1537186853u,2358510965u,2846090158u), uvec4(2450681084u,2733390585u,2417124507u,1721756510u),
    uvec4(2211580981u,1516053557u,2241260500u,1968669691u), uvec4(2434270074u,2087044379u,2509495040u,1945590233u),
    uvec4(2568035009u,1838736468u,2488840777u,2043408565u), uvec4(2379340281u,698391931u,2241229203u,697195225u),
    uvec4(2060572971u,904033467u,2362683585u,2559937442u), uvec4(2295496803u,3428518699u,2015510616u,1641242954u),
    uvec4(2271369381u,2149581824u,1556926086u,2182437245u), uvec4(1489741354u,2955369148u,1385121220u,1645902799u),
    uvec4(1389196635u,1923816461u,1623934207u,2172901982u), uvec4(1464736915u,2400898366u,1267674170u,2423338162u),
    uvec4(1322683358u,2502816640u,1591178102u,1847524414u), uvec4(1444647701u,1605133545u,1670763189u,3018134049u),
    uvec4(1776013896u,1779824067u,1582561766u,2270565151u), uvec4(1590978954u,1291116070u,1448714535u,1666183998u),
    uvec4(1255424198u,2107529775u,1523493001u,2065315382u), uvec4(1922682921u,2299300886u,2090870949u,2149581824u),
    uvec4(1543808747u,2761759416u,1325825690u,1978041495u), uvec4(982228544u,2253941443u,1221369290u,2433890700u),
    uvec4(1426908548u,732358047u,1297059083u,2929284248u), uvec4(1246743735u,1319111393u,1297087558u,2074062415u),
    uvec4(1305762791u,2049168221u,1280744314u,1477792484u), uvec4(1293384466u,2304818416u,1398487736u,1488257793u),
    uvec4(1066955337u,2467877964u,907512299u,921812172u), uvec4(823468412u,800722499u,1259845933u,1213807369u),
    uvec4(923857076u,1466586014u,1783722110u,1044890713u), uvec4(1943861413u,2149581824u,1644824400u,2254195191u),
    uvec4(1841999591u,1299272577u,1615851150u,2350904269u), uvec4(1674470938u,2971562901u,1804455354u,2786728925u),
    uvec4(1636861260u,1528663375u,1838185720u,1906295419u), uvec4(1695777949u,1759732849u,1276376118u,1994142856u),
    uvec4(1595145156u,1504306074u,1242788723u,1667908482u), uvec4(1242919687u,867306433u,1159203503u,882199704u),
    uvec4(1423565384u,1986659448u,991607277u,3566730400u), uvec4(1071319431u,2510210465u,831914285u,2556560499u),
    uvec4(1263780056u,1316654226u,1914294437u,2149581824u), uvec4(2299514726u,3206812835u,1897015088u,2480685786u),
    uvec4(1851135668u,2770176947u,2219855454u,895288596u), uvec4(2412942843u,1507945480u,1679289785u,2401434933u),
    uvec4(1901671764u,1487160268u,1771652322u,2254986195u), uvec4(1604127888u,1745707956u,2077959203u,1844070170u),
    uvec4(1495096267u,1679133489u,1943616368u,2405209429u), uvec4(1855808243u,2669497097u,1637571228u,2225812257u),
    uvec4(1511631406u,1490891428u,1662886354u,2275646140u), uvec4(1327112540u,2011820657u,1641986304u,2740237206u),
    uvec4(2023209125u,2149581824u,2342086563u,2447586335u), uvec4(2270957338u,2695312273u,2702915294u,2003197037u),
    uvec4(2652468823u,2866352982u,2438786564u,1541041473u), uvec4(2187423128u,2598535937u,2342620484u,2112083191u),
    uvec4(2355201236u,1830255557u,2153823350u,1722310048u), uvec4(2283969544u,1384893734u,2275333033u,2836562706u),
    uvec4(2321552199u,1771498664u,2330047218u,1957786802u), uvec4(2711435906u,3185159544u,2337843773u,1654715395u),
    uvec4(2190836189u,2057840103u,2220474732u,2194345435u), uvec4(2279559472u,2229272459u,2207735973u,2149581824u),
    uvec4(2552282919u,2586618952u,2757574361u,2874940561u), uvec4(3193888387u,2762945643u,3378157073u,1876611971u),
    uvec4(3084996031u,2745707183u,2896270689u,1691050914u), uvec4(2691007736u,2359313393u,2632350868u,2430196694u),
    uvec4(2602910766u,1957004410u,3169149919u,1852203993u), uvec4(2510682981u,2124590222u,2858640156u,1742211813u),
    uvec4(2833826474u,2308537646u,2846044736u,2114535896u), uvec4(3046720069u,1205208538u,2866041308u,2505671585u),
    uvec4(2782310765u,2631256831u,2752827686u,1927207986u), uvec4(2354634917u,2149581824u,2895875820u,1864039469u),
    uvec4(3009425010u,1134613494u,2850020893u,2648867840u), uvec4(3294549418u,3013610534u,2942557523u,1490643914u),
    uvec4(2942686444u,1696254933u,3051693190u,2066510458u), uvec4(2946999336u,2057913253u,2733089727u,1775938422u),
    uvec4(2989114197u,1015583912u,2724825849u,1483233903u), uvec4(2821141142u,2803028989u,3265555008u,2908088996u),
    uvec4(3915409935u,1964608417u,3809991146u,1273537501u), uvec4(3562078621u,1813825933u,3537389851u,1814168543u),
    uvec4(3117744351u,2670010914u,2375796901u,2149581824u), uvec4(3327913602u,1507738222u,3114245651u,3265410152u),
    uvec4(3072069048u,1611717784u,3055058259u,1130242988u), uvec4(2694634744u,2056827999u,2841666722u,1541731588u),
    uvec4(2850128950u,2292259949u,3047269344u,2984903657u), uvec4(2820494189u,2690784020u,3382833952u,2819224303u),
    uvec4(3038870203u,1974073998u,3030626905u,916239279u), uvec4(3622029840u,1566588496u,3781091750u,2469229412u),
    uvec4(3725894052u,1323826082u,3373457696u,2838097143u), uvec4(3642050760u,2061998876u,2887465071u,2334432414u),
    uvec4(2266962085u,2149581824u,0u,0u)
);

const vec3 SEED_LOW = vec3(-0.5, -0.8, -0.8);
const vec3 SEED_SPAN = vec3(6.2, 2.2, 1.8);
const float SEED_SPEED = 24.0;

void seed_node(int index, out vec3 position, out vec3 velocity) {
    uvec4 pair = SEED_TABLE[index >> 1];
    uvec2 word = (index & 1) != 0 ? pair.zw : pair.xy;
    vec3 decode = 1.0 / vec3(2047.0, 2047.0, 1023.0);
    position = vec3(uvec3(word.x & 2047u, (word.x >> 11) & 2047u, word.x >> 22)) * decode * SEED_SPAN + SEED_LOW;
    velocity = (vec3(uvec3(word.y & 2047u, (word.y >> 11) & 2047u, word.y >> 22)) * decode - 0.5) * SEED_SPEED;
}

vec3 read_cloth(int row, int column) {
    return texelFetch(iChannel0, ivec2(column, row), 0).xyz;
}

void integrate_node(int row, int column, out vec3 node, out vec3 velocity, out float clock, out float lag) {
    vec4 held = texelFetch(iChannel0, ivec2(column, CLOTH_NODES + row), 0);
    float steps = fixed_steps(iTimeDelta);
    node = read_cloth(row, column);
    velocity = held.xyz;
    clock = held.w;
    lag = texelFetch(iChannel0, ivec2(0, CLOTH_NODES * 2), 0).w;

    // Four direct neighbours plus the four diagonal-ish long links.
    vec3 force = vec3(0.0);
    for (int link = 0; link < 8; ++link) {
        ivec2 delta = link == 0 ? ivec2(0, -1) : link == 1 ? ivec2(0, 1)
                    : link == 2 ? ivec2(-1, 0) : link == 3 ? ivec2(1, 0)
                    : link == 4 ? ivec2(0, -2) : link == 5 ? ivec2(0, 2)
                    : link == 6 ? ivec2(-2, 0) : ivec2(2, 0);
        ivec2 other = ivec2(row, column) + delta;
        if (all(greaterThanEqual(other, ivec2(0))) && all(lessThanEqual(other, ivec2(CLOTH_NODES - 1)))) {
            vec3 stretch = read_cloth(other.x, other.y) - node;
            float len = max(length(stretch), 1e-6);
            float rest = LINK_REST * (link < 4 ? 1.0 : 2.0);
            float stiffness = LINK_TENSION * (link < 4 ? 1.0 : 10.0);
            force += stretch * ((len - rest) * stiffness / len);
        }
    }

    vec3 jitter = noise4(vec2(float(row * CLOTH_NODES + column + 32768), float(iFrame))).xyz * 2.0 - 1.0;
    velocity += steps * force + sqrt(steps) * WIND_PUSH * jitter;
    node += velocity * (SIM_DT * steps);
    velocity -= velocity * (LINK_DAMPING * steps);
    clock += SIM_DT * steps;
    if (clock > CLOTH_WRAP)
        clock = 0.0;
    lag += (clock - lag) * (1.0 - pow(0.9, steps));

    if (column == 0)
        velocity.x += ANCHOR_PULL * steps;
    if (column == CLOTH_NODES - 1) {
        node = edge_curve(row, lag);
        velocity = vec3(0.0);
    }
}

void resolve_node(int row, int column, bool fresh, bool past,
                  out vec3 node, out vec3 velocity, out float clock, out float lag) {
    if (fresh) {
        seed_node(row * CLOTH_NODES + column, node, velocity);
        clock = CLOCK_SEED;
        lag = LAG_SEED;
        if (past) {
            node = column == CLOTH_NODES - 1 ? edge_curve(row, LAG_SEED - SIM_DT) : node - velocity * SIM_DT;
            clock -= SIM_DT;
        }
    } else {
        integrate_node(row, column, node, velocity, clock, lag);
    }
}

// Chooses the lattice texel a newborn flake starts from; most flakes reuse the
// caller's random spot, a few ride one of the moving diagonal streaks.
uvec2 spawn_texel(vec4 r, float choice, bool fresh) {
    uvec2 texel = uvec2(r.xy * 127.0);
    float clock = CLOCK_SEED;
    if (!fresh) {
        clock = texelFetch(iChannel0, ivec2(0, CLOTH_NODES), 0).w + SIM_DT * fixed_steps(iTimeDelta);
        if (clock > CLOTH_WRAP)
            clock = 0.0;
    }
    float frame_index = floor(clock / SIM_DT);
    float slot = floor(frame_index / 300.0);
    float since = frame_index - slot * 300.0;
    vec4 streak = noise4(vec2(slot, 4242.0));
    float start = floor(streak.z * 127.0);
    float cursor = floor((since - floor(streak.x * 34.0)) * 0.5);
    float span = min(floor(80.0 * (2.0 * streak.w - 1.0)) + 100.0, 128.0 - start);
    if (cursor >= 0.0 && cursor < span && choice < 0.06)
        texel = uvec2(uint(start + cursor), uint(floor(streak.y * 127.0)));
    return texel;
}

void launch(vec3 p, vec3 before, float steps, vec4 a, vec4 b, vec4 c, bool settled,
            out vec4 place, out vec4 motion, out vec4 orientation) {
    vec3 drift = (p - before) / (max(steps, 1e-6) * TICK);
    float pace = length(drift);
    float rate = max(0.001, 0.00285223 * (1.0 + 0.493003 * (2.0 * b.z - 1.0)));
    float r1 = sqrt(1.0 - c.x), r2 = sqrt(c.x);
    orientation = vec4(r1 * sin(2.0 * PI * c.y), r1 * cos(2.0 * PI * c.y),
                       r2 * sin(2.0 * PI * c.z), r2 * cos(2.0 * PI * c.z));

    if (steps < 1e-3 || pace < 1e-4) {
        place = vec4(p + vec3(0.0, 0.0, 2.0), 1.0);
        motion = vec4(0.0, 0.0, 0.0, rate);
        return;
    }

    vec3 axis = drift / pace * (b.x < 0.173899 ? -1.0 : 1.0);
    vec3 s1 = vec3(0.0, axis.z, -axis.y);
    vec3 s2 = vec3(-axis.z, 0.0, axis.x);
    vec3 s3 = vec3(axis.y, -axis.x, 0.0);
    float l1 = dot(s1, s1), l2 = dot(s2, s2), l3 = dot(s3, s3);
    vec3 side = normalize(l1 >= l2 && l1 >= l3 ? s1 : l2 >= l3 ? s2 : s3);
    vec3 third = cross(axis, side);
    float tilt = a.z * radians(51.8695);
    float around = a.w * 2.0 * PI;
    vec3 direction = axis * cos(tilt) + (side * cos(around) + third * sin(around)) * sin(tilt);
    float speed = max(0.15064, sqrt(pace * 0.19 * (1.0 + 0.282567 * (2.0 * b.y - 1.0))));
    vec3 velocity = vec3(direction.xy * speed, 0.0);
    float age = settled ? b.w : 0.0;
    place = vec4(p + vec3(0.0, 0.0, 2.0) + velocity * (TICK * age / rate), age);
    motion = vec4(velocity, rate);
}

bool advance_flake(float id, inout vec4 place, inout vec4 motion, inout vec4 orientation) {
    float steps = fixed_steps(iTimeDelta);
    vec3 kick = noise4(vec2(id, float(iFrame))).xyz * 2.0 - 1.0;
    vec4 r = noise4(vec2(id + 40960.0, 7.0));
    vec2 radius = sqrt(-2.0 * log(max(r.xz, 1e-7)));
    vec3 gust = vec3(radius.x * cos(2.0 * PI * r.y),
                     radius.x * sin(2.0 * PI * r.y),
                     radius.y * cos(2.0 * PI * r.w)) * 0.00052;

    motion.xyz += TICK * (sqrt(steps) * KICK_IMPULSE * kick
                        + steps * (vec3(0.0, GRAVITY, 0.0) - AIR_DRAG * motion.xyz))
                        + steps * gust;
    place.xyz += steps * TICK * motion.xyz;
    place.w += steps * motion.w;

    vec3 spin = vec3(sin(0.74 * PI * place.w), cos(0.34 * PI * place.w), cos(0.62 * PI * place.w));
    float angle = length(spin) * SPIN_RATE * steps;
    orientation = normalize(quat_mul(vec4(normalize(spin) * sin(0.5 * angle), cos(0.5 * angle)), orientation));

    return place.w > 0.99999
        || any(lessThan(place.xyz, FIELD_LOW))
        || any(greaterThan(place.xyz, FIELD_HIGH));
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    ivec2 texel = ivec2(fragCoord);
    fragColor = vec4(0.0);
    if (texel.x >= 64 || texel.y >= GLITTER_ROW + 96)
        return;

    bool fresh = iFrame == 0 || texelFetch(iChannel0, ivec2(0, 0), 0).w == 0.0;
    bool glitter = texel.y >= GLITTER_ROW;
    int block = glitter ? (texel.y - GLITTER_ROW) >> 5 : texel.y / CLOTH_NODES;

    if (texel.y == PALETTE_ROW) {
        if (texel.x < 6)
            fragColor = palette_texel(palette_at(iDate), texel.x);
        return;
    }
    #if !GLITTER_ENABLED
    if (glitter)
        return;
    #endif
    if (!glitter && texel.x >= CLOTH_NODES)
        return;
    if (!glitter && block == 3 && !fresh) {
        fragColor = vec4(texelFetch(iChannel0, ivec2(texel.x, texel.y - CLOTH_NODES), 0).xyz,
                         fixed_steps(iTimeDelta));
        return;
    }

    ivec2 slot = ivec2(texel.x, (texel.y - GLITTER_ROW) & 31);
    float id = float(slot.y * 64 + slot.x);
    vec4 place = vec4(0.0), motion = vec4(0.0), orientation = vec4(0.0);
    vec4 a = vec4(0.0), b = vec4(0.0), c = vec4(0.0);
    bool settled = false;
    bool born = false;
    vec2 uv = vec2(0.0);
    ivec2 origin = ivec2(texel.x, texel.y - block * CLOTH_NODES);
    vec4 wu = vec4(1.0, 0.0, 0.0, 0.0), wv = wu;
    int count = 1;
    bool control = block >= 2;

    if (glitter) {
        place = texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW), 0);
        motion = texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW + 32), 0);
        orientation = texelFetch(iChannel0, slot + ivec2(0, GLITTER_ROW + 64), 0);
        if (fresh)
            place = motion = orientation = vec4(0.0);
        settled = motion.w == 0.0;
        born = settled;
        if (!settled)
            born = advance_flake(id, place, motion, orientation);
        count = 0;
        if (born) {
            a = noise4(vec2(id + 8192.0, float(iFrame)));
            b = noise4(vec2(id + 16384.0, float(iFrame)));
            c = noise4(vec2(id + 24576.0, float(iFrame)));
            uvec2 lattice_texel = spawn_texel(a, c.w, fresh);
            uv = vec2(lattice_texel >> 3u) + vec2(lattice_texel & 7u) * (16.0 / 127.0);
            origin = min(ivec2(uv), CLOTH_NODES - 4);
            wu = spline_weights(uv.x - float(origin.x));
            wv = spline_weights(uv.y - float(origin.y));
            count = fresh ? 32 : 16;
            control = true;
        }
    }

    Palette pal = palette_at(iDate);
    vec3 node = vec3(0.0), velocity = vec3(0.0), now = vec3(0.0), before = vec3(0.0);
    vec3 row_sum = vec3(0.0);
    float clock = 0.0, lag = 0.0;

    for (int i = 0; i < count; ++i) {
        bool past = glitter ? i >= 16 : block == 3;
        int across = glitter ? (i >> 2) & 3 : 0;
        int along = glitter ? i & 3 : 0;
        resolve_node(origin.y + across, origin.x + along, fresh, past, node, velocity, clock, lag);
        if (control)
            row_sum += wu[along] * ribbon_node(node, clock, pal);
        if (along == 3 || !glitter) {
            if (past) before += wv[across] * row_sum;
            else now += wv[across] * row_sum;
            row_sum = vec3(0.0);
        }
    }

    if (!glitter) {
        fragColor = block == 0 ? vec4(node, 1.0)
                  : block == 1 ? vec4(velocity, clock)
                  : block == 2 ? vec4(now, lag)
                  : vec4(before, 1.0);
        return;
    }

    if (born) {
        vec3 tangent_u, tangent_v;
        if (!fresh)
            surface(iChannel0, uv, 38, before, tangent_u, tangent_v);
        launch(now, before, fresh ? 1.0 : fixed_steps(iTimeDelta), a, b, c, settled, place, motion, orientation);
    }
    fragColor = block == 0 ? place : block == 1 ? motion : orientation;
}
#endif
`,n={"waves-blue-day":{w:24,h:14,d:`PKHUN6PXNqPXNqfXM6XZMqnXMajYMKrYLarYLKrYLKzWLa/YKa3XKbHXKLHbJrPaJrbZI7fbIbfeH73dGrnhGLfgErjdDLHfN5jSNpjQM5vSMJzTMZ7TLqDULaDVK6LVKqTUKqXVKKXVJqfVJqfWJarWI6zWIq/WILDbH7LaHrfcGLXgGLbeE7feD7ThC7PfL4nJKorNLI7OKJDOKJLPJ5TQJ5bPJZfQJZjQIZrQIpzPIZ3TIKDOHqLTHqPSG6bXHKjVG6zYFavbF7DbErDeEbDeDK/dCa/eJnjDJ3zFJX7GJILHJITJIobKIYnLIYrMH4vMHZDNHI/QG5HLGZTSGJXPF5vRFZvRFZ/UEaHVE6jXDaXbDKnaC6nfB6reBajeHGa6Gmq8Hmy9Hm6/HnPBHHbAHXnFG3zEG37GGX/HGITEFYTIFYfGEovLD4zOD5DPDZPTDpXTC5nWCp3WCJ7XBaLZBZ/bA6HaFFOsFliyFly2F2K3F2a5GGi8Fmu8Fm6/FXDAE3TBEXbEEXnEDnzHC33JDoPFDYbGDojDDY3HDJHJCpHLCJTNB5XQBZjPA5rRDkCiEUijFEymE1KsElKvEVexElm2EF63EGC5D2O7EGe7CWi/CW6/DXO5DXa7Dni7DX6+DIK/DIXBCYnBCIzBBY/GBZDHA5HKBTGTDDWXDTyeEUCcEEajEEekDk6oDEqrDVKtCFSxBla3B12zDF+xCmWxDGewC2+wDHCxC3WyCnq2CH25BoK9BYO9BYnDAorBAiCFBiqJCC2LCTCUDDSUCDWZCzyZBj+gB0CiAkOnBkmiCEyjCFOjClShCl2hC12lCmWnCmqtCG6uB3OyB3m1BH+5BH6+A4bFABN1ABZ5Ax6ABCWABieGBi2JAiuOAzGOATGTBTiQBDiTBjySCEOTB0uTCEyXCFWbCVaeCV6kB2KpBmivBWyzBHO6A3m8AXvDAQ9jAA9sAA5rABJ0ABZ0ABl4AR16ASB/Ayd9AiaBBCyABTKDBTiHBjqMB0OSCUaUB06dBk+iBlmoBl2vBWSxBGi3Am+7A3K+AApYAA9aAQ9eABBhARBlABBoAhNqARVsARVzBB1zAh58BCN/AyuEBTCJBDaRAzqZBEKbBUihA0ylA1CsA1evAlq2AWK1AGS8AARQAAVSAAdUAAtUAAxaAAxdAA5kAA9oAhJrABVxAhpyASF/BSOCAyqMBi+MBjeZBTmdBD+hBEKjBkmnBUusAlGvBFG0AVW2AAZLAANNAAVNAARRAAxRAAtZAApeAw1jAxRsCBRrCB5zDR96DSaBDiuFDCyJCzCODTeWDj2UETmbCkGgCUCfCEqiBkmmB02p`},"waves-blue-higure":{w:24,h:14,d:`FFGHElGHFE+GE0+GEk2EEU6GEU6DEEyDFEx9DER5FUt7D0V4EkZ1EkR1DkNxD0JzCURzDUdsCkdqDkhuBkRmB0ZoC0hqBERmFVKIE1KIFlCHFU+HE0+GEU6EEEuCEE1/DkZ7E0p+EEZ6D0N3EEF1DEByDkBzDUJxDEJuDEZuC0VvB0NpB0ZsCEdoBUFtAkFqEVGGD1GFEk+FD06EEEuDDkqDDE1+C0d9D0p6C0N8DkZ6C0J1DUJ1DUF2CT10CT5zBz1xCkByCEJvCERxBkNsBUFtBkNxBEJvEFOHDlKHEFGGEE+FDU6EDE6CDUyBB0t9DEh8CUd8C0R6CEJ3Cz94CEJ2CEF2Cj91CUB0Bj94BD55Bz53AT12A0BzAz5wAEBwCVCHDU+HB06ECU6ECUyFDUmBC0h6DEd8CEd6C0Z7CUZ6B0R3BkJ6BkN7A0N5BUF7BEB7B0J7BEB5AEB6A0J6AT14AD17AT12CE2CBk+CCEyDCEuDB0uBB0uBC0l9CUh+CUd7BUiEB0eBBUWBBkV9BEN7BkN9BkN7B0V8B0F6BER8A0R6AUJ6AkR6BEB8AD17Bk2DCE6DCE+DCU+DBU6CCEuBBUyBBEp/BUqBB0WDB0iCBEWCAEiDAUSBAkaDAkR7AkR8AUR8BEZ9Akd/AkV7BEZ8AEZ9AUJ+AEmFBE+GAkyEA02EA0yEBE2ECEuFBkuDBkyEAEqHA0qGAEqHBUmDBkmDBEaDB0qBCEp/BUx+BUmBBkiBA0qDAEqDBU2GAEmCAE2DA1CDA0+EBE6EBE+EA06FAlCJAEyEAEyGAUuCAU2FAEyDBE2FAkyCBE2HAU1/Ak5/AE6AAk6DAE6CA1KEAFKFAE+KA1OJAE2BAU2GAFGGAFOFAlWMAFOHA1CGAlCGAlGGAUyGBE6EAUyGAlCCBE+EA1KFCU+FBVGFB1WGBlWJC1WNBVaMBVeMBFiQBliQAVOBAFKEAFKEAFGFAFODAFKFAFSEAFWEAFKEBVWGAFGEA1SEBVWIBVaIB1WHCFmMCliOC1mPDFqQB1uODl+TDWCSE2KZEGGVAFaCAFl/AFiDAFmDAVeBAFaDAVOGBFaGBlaGCFaJCFeFDFyJDliLDlqLDlqLEFuQD1yQFWCTE2CTEmKVFmKXFmSXGmSXG2SZAViCAFaEAFqBAFuCAFmBC16IDV6HEVqIEVyIFl6KFVuKF1+OGF6QHWCRHGOUIGSWIWWYIGOYHmeZH2aYIWeZIWeZJmqfJWmcAFqAAFl8AV+CA1yBDWCIDWCIEV6HF2GMGGGNHWOJGmGOHmWQIWSTIWWUImeWJWeZJWmaJ2qbJ2ucJ2ycJ22fKW2fL26gK2yf`},"waves-blue-night":{w:24,h:24,d:`ACRYACFWACFSABtTABpOABhQABZLABVMABBHAA1DAA5BAAc/AAY7AAM3AAAyAAEzAAAuAAArAAAqAAAlAAAjAAAjAAAhAAAhACNZACRYACBWAB5SABxTABlPABhNABVMABFIAA9EAAxCAAk/AAY8AAE3AAA0AAAyAAAvAAAuAAApAAAmAAAlAAAkAAAiAAAhACldACdcACZZACFXAB9UABxRABpPABVOABRKAA9GAA5FAAg+AAc+AAE3AAA3AAEyAAAxAAAuAAAsAAAqAAAmAAAmAAAkAAAlAC9gACxdAClaACZZACJWACBUABxPABlPABVLABJIAA5CAAtCAAc8AAU7AAE2AAA2AAAxAAAwAAAuAAAsAAArAAApAAApAAAmADVjADFeAC1fACtZACZYACRUACBSAB1MABhMABRJABJGAA4/AAtBAAY7AAU6AAE4AAE3AAA1AAAyAAAyAAAvAAAtAAArAAArADlkADZiADNeAC9cACtYAClXACRRACFQABxLABpKABVEABREAA5AAA0/AAg+AAg8AAU6AAE5AAE5AAA0AAA1AAAxAAAxAAAuAD9nAD1lADhgADNfADBaACxXAChTACVPACBNAB9LABpHABdGABNFABBDAA5DAApCAApBAAdAAAQ+AAQ9AAA6AAA3AAA2AAAzAERrAEFmAD1kADlfADVcADFZAC1WAClSACdQACJNACFMABtKABhIABZJABRKABJHAA5HAA5EAApEAApDAAc/AAM+AAA8AAA4AElsAEZpAEFkAD1hADpfADVaADJZAC9UACtSACpQACNQACJOAB1PABxPABhOABVOABVMABNLAA9KAA9IAAxFAApEAAVCAAJCAE5vAEprAEhoAEJlAD9hADtfADhcADNYADBXACxVACpTACdVACRTACBVAB9WABtQABpRABhOABdPABNMABJNAA9JAAxIAAdGAFFwAFBvAEtrAEpnAERlAEJkAD1gADpdADdcADJaADFcACxbACtcACZYACRaACNYACFUAB9UABtSABxRABlQABZPABNNAA9QAFh1AFNxAFFwAE9tAE1qAEdmAEVkAD5jAEJiADlgADdgADRfADJgAC1fAC1gACpdACVaACVZACRYACNXACBWAB5SABxUABZRAFx5AFl2AFd0AFRxAFFxAFBtAE1rAEloAEdoAEFlAEFnADtoADhnADVlADNkADJkACxgACxfACteAChcACpbACRZACVYAB5XAGF/AGF7AFt7AFx4AFd0AFZ0AFJxAFBxAE1sAEpuAEhsAEVsAEBsAD1qADppADlnADdmADRjADRkAC9hADBhAC1hACxeACleAGeEAGOCAGOAAGB+AF58AFp6AFt4AFR1AFZ2AFByAE9yAEtyAEhwAEhvAERtAENtAD5rAD5qADtoADpoADlnADVlADVmADJlAHCIAGqHAGqGAGmEAGeEAGR/AF+AAF98AFh5AFd6AFV5AFN2AE92AE90AEtyAEpxAEZvAEdwAERvAkJtAUFtAT5tAT5rAT1sAHKOAHCNAHKNAG+LAG+JAGmIAGqFAGOFAGOBAF+BAF19AFp8AFh6AFR4AFV5A1B2BFB1BFB2Bk1yB010B0p1CElxCEd0CEhzAHiTAHiSAHiQAHaQAHWOAHSKAG2KAG2JAGqHAGeFAGeDAGOCAGCCAV9/BVx+Clx/CVl8DVl6ClR5D1Z7D1N3D1R5E1B4E1J4AH6VAHyWAH6VAHyVAHqSAXmRAHiPAXWNAHOMAXCKAW2KBW2ICGqHCWeGDWWDD2SDEWGCEWCCEl+BFl9/F11/F1p/G1yAG1t+AIOZAISXAIKZAIOXAICXAICUAH2TA36TA3iPCXmQC3SODnWNEXGMEXGKE26KFm2IFm2KG2uHG2mHHmaHG2eEImWFIWSFJWOFAIeYAIecAIqbAIabAImaAIabCYaXDoKXEISWEn+UFX6UGXuRGXqTG3uRG3eQH3aPIHWPInKNJXSNJ3GMJ26KKm+LLGyKMG6IAIqdAIyeAIudAY6fAIueDYyeEoqcFYmcGIibHoaZHYWZJIKXIoCWJoGWJX+VKX6WKnqSLn2TLHaSMXuRL3aRNneSNXSPOnWQAIyfAI6fAJChAI+gDpOjFZGhHJChH4+gJY6eJoueKYudLIydLIibMImdMYabMYaaNYWaM4KZNYKYN4CWO4CYOn2VQX2VP3uUAI2fAZCiAJGhApSkF5OiGJOiIpKhJpKiJZCgK46gLY+fLIyfNIygMoudNYieNIqbN4acOYicOISZPYSbPYGZPoCZQoGXRICV`},"waves-blue-yoake":{w:24,h:24,d:`JG+mI3GlIm6nH3CnIHCoHm+mHG+jHW+kHXCjG22iGm2eHG+hG2ybGW2cGWybF26cGm+cEnKdE3OcFHWZD3OWDnCYDHKeB22YIm6lIW+kIW2lHm6kIG2lHW6kGm+hHG6jG2+hGWugGmydG2+gGWqZF2ubFWuYFmyaFW6aEW6aEHGaE3KZDnGYDm+WCG+bB2+YImuiIG2iHmyjG22jHG2lG2yhG2yfGm2fHGygGGqhFGibF2mdF2iYFGqZFmqZFWyaFWyaEG2aEHCaEnGcDG2ZC2yXCXCcCG+ZHmqkHmqkHWqjHGmlHWmlHGuiGWmfHGigGWmgFWqgFWeeFGqcFmaaFGaaE2ebEWaaE2ibDGqaDGyYDWuZC22YDm+cCGycBmybG2efHGOiG2akGWaiG2akGWOiGGidF2ScFmWcE2SdFWebFmWcEWKWEmSYEWWWD2WXEWeZDmuaC2yaDWqZCG2bCmyZBGqcBGiYF2OeGWOdFWOfFWWeFmSfFWSeFF+YFGKbFWCaD2GbEGCZDWKWFGObEmOaEGObD2OaDmabCmaZCWaaC2ecB2ebCWecA2idBGqcFlyfFV+dFF+fFWCdFF+eFGCcE2GcFGGcE2GcEGGbEGGbDmSYDl2YDF+aDmCaCmGaDGKbCmSdCWScCGegB2SdA2eeBWedA2WeElidElubEVubD1yYDlyYD1yZEF2ZEFyZD1yYEF6cC12XDVyWC12ZCV+YCmCcCmCaB2GaCmKaB2SdBmWfBGScA2WdBGSdA2ScDlSZDleYDVaVDFeWDFeWDVmXD1SYDlmYD1eZDFqXClqXCFiVC1ybCVyYCV6aB16ZB1+aBmCbBmCcBWSdAmKaAWSbAWOfAGKbDk+UDlGVDlOXClKXEFiYDVWYC1aZDVWYDFeYDViZC1eaCVqYC1abCVqaClyZCVuZBFuWC1+bBl+ZBGGbBGGaAmKaA2CdAmCbCUuQC02RC0+TDVCTDlGWDFKWClOXC1OXClKXClWXB1eXCVWbB1eZBlaaCFqYCFyXBlyYBl2XBmCcA2GYBWCaAWOZA2KcAWGaCEmNBUWLC06SCU6TC1CTDE6UCFGWCVCUClCWBlSUClCaA1OXBlKaBFSSBlqVBlmSBlyWBl2VB2GXBGKWBGKXAmKXAmObAmGZBUGLCkiPBkaJDEqSCUyRCU2TCU+VCE6VB0+UB1CaBVGXBFOVB1CVBFOUBlSVCVeUB1mUA1yWBV2TB1+VBWKUBWCYAmKbAGSaAz6HB0OKB0SLBkeLB0mLBUiNCEmTBUmNBUqUBUuWAUyUB1CXBlGUBlKRBVWUB1eRBliUB1uWBFyVBl2WBGCXBGKYAWOaAWKdAjyEBD+GBkCHBUWMB0OKBEeNBkeNBEePBEiMA0qVA0eSAkySB06RAk+OB1GQBVWPBlWSA1iSBFmUA16WA1+XAWSZA2CcAWWeADmBBDyFBD2FA0GHB0OLAkWJBEKPBEaLBkaOAkSOBUqQA0mNBUyMBlCPBlCNBlWPB1WRBleTB1yXBF6aBWGaBGOdA2ifA2OhADh+ADiDAj2DBECHA0GHAkGIAkGGAESKAEOHAUeLAkaMA0uJAkyJA0uJBFKLBlGOBVSRBFiSB1qWBF6ZB1+YAWObBWahBWSjADd5ATh8ADp/AjyBAD+DAT+DAECCAEKDAEKDAUCDBEaHAEaHBkmHA0yICE+KBVCNBlSRCFeTCFiYCF2ZCl6cBWOeCWmjB2WlATdyADt2ATp4ADp9ADx8AD5+AD1/AkOCAUGCBEGBA0KFB0WFBUqFCEuJCVCLCE6PCVSWClaVDVeYC12cCl+cC2OhCmKkDmmnAjdyADxwADp3ATt5ADx7ATx5ADx/Az+AAT2ACECBB0GDB0aEBkeHCUqLCk+OC06QDFWUD1WWDlqZDFufDF6gCmChD2akDmOlAThxADtwADt0ADt3Ajx3Aj15ATx5B0B7BkB8CD5/CEKCC0OECkeIDUmMDU2NDVCREFKYE1aXEVaaD1yeDVyeEl+jFGGlEmWnATdtADhtATtxADt0AjtxBjt2CTx8Bz18C0F+C0B9DkOHDkeHDkiMEUyQEE2OE1GWFVSZE1acFlibFFyfFF2fE2KjF16nF2GnATdsADxuADtsADxxBT5yCT14CT15DD96DkJ8E0KBEUWGFUiHE0uLFE2QF1GOFlOVFlWZGFiZGFidGlyeGV6fGV+hF16kG2GnAThrADpsADtuADtsBT5xCT90DD59DEJ7EUB/FEOAFEaFF0iLFUyLFlCMFlGPGVOXF1eWGFeXGlqaHFqgGV2eGmChGl2hGWKk`},"waves-lavender-day":{w:24,h:24,d:`bVama1aoblercleucVqyc1i2dFu5elq+eV2/e1zGfVvIfFzOflvQglzPgV3WgFzZg13ZhV3ZhF3ZhV3ZhV3ZhV3ZhV3ZhV3ZbFama1apcFircViwcliwdlu2dVq5eFq+e13BfFvHf17Ifl3OglzQg1/ShF7VhV7YhV7ag17ZhF7Zg17Zg17Zg17Zg17Zg17ZbFajblapc1eqdFmucVmxdVq1dly6fFu9eVzBgl7GflzKgV7Ogl3RhF7RhV/Wg17bg17YhV7ahV7ZhV7ZiF/Zh17Zh2DZh1/ZbVakcFanclirdViwd1mwdVu3fFy5elq+fl7BgFzHgl7HhV7Qg13Phl/ThWDYhWDZiWDZiWDZil/Zi1/Zi1/Zi1/Zi17Zi1/ZbVajdVapc1eqeVmudlmxfVy2e1y5e1u9gV7Cgl7IhV7Kg17PhWDQhF/Til/Xi17ail/Yil7ajGHZimDZi2HZil/ZimDZil/Zc1aiclaodVipdlivfFuwelu2fl25gVu+gl7Bhl7IhWDJhl/Rhl7QjV/UjGDZimHZjWHZjWHZi2DZkGDZjWDZkmTZkGTZkWTZclajd1amdVipfFmufFqwfl22g1y5gVy+hF7Bh2DJh17KiF/RjGDQjl/UjWPZjmDZkmTZkWTZkWXZkWXZlGTZkmbZk2TZkmXZdFahdlaneVeofVmufVuwg1y2gl64hVy9h2DDiF7Ii2DLjGDQj2HQj2HWkWXalWbZk2TZlWbZmGTZlWXZmGTZl2bZlWfZlmfZeVagd1amfleqelqtg1yvgVu2h165h129hV/Dj1/HjGDMkGDQkGLRkmTWlmTalmXZl2bZmGXZlmnZmGjZmGjZl2fZmGnZmGjZdVajfVakelepglmuhVywhFy2iF+4iV69jV7CjmDIkmDNkWTRlmXRlmXYmWXZmWjZmWjZm2rZnGfZmmjZnWfZnWrZnGnZnGnZfFagelalf1eog1qshFuwil21iV65jF69jmDCkWDHlGHQmGXPl2TTm2bXmGnanGjZn2jZn2fZnGnZomvZn2nZoGrZoGrZoGrZfFahfVakglephFmsh1yxiVyzi1+7kF+8j1/DmGHHl2XPmmXQm2bRmmnaoGjZoWfZoWjZomvZpGrZo2nZpGrZpGvZomrZo2zZfVahg1alhVemhlmti1yui121k1+6kV68ll/Dl2PGm2XRnGTPnWjVo2jZoGjZoWrZomvZo2nZo2vZo2zao2zZoWzZpW3Zo27ZgFaghFajhFani1msilyvkV20j1+6ll+9mF/Cn2TInmTPpWfQomnToWfapGvZpWrZqWrZpWvZqW3Zp2vYq2/aq23ZrHHaq3Dbg1ajhVahiFenilmsj1yukl20lV66mmG8nF3Em2bJpGTQpGrQpGfVpmnbqWrYqGrZqWvZrG3ZqmzYq3Dbr3DasHLbr3HasHHag1agh1aiiVanjVmrklywkly0mmC7ml+7nGDGpWPIpWbRp2jPq2jVqGrZqWrZrGzZrW3Zs27ZsXDbsXHatHHas3Las3LasnXahVafiVajilemkVmskFyvmF20ml+6n2C8oF7GpWXIpmjQrGjRp2nVrmrbrWvYsW3Zs2zZsXHbsnHZtXHas3PatHPatXXatXTaiVWgiFaij1amkFmrlVyvnFy1m2C6oV+8pGHGpmTIq2fRqmjQrmnXsGrasmzZsWzZs3DbtXLauXHatXTat3PaunbauXXauXjaiFWhi1eij1WlklmsmVyunF20nV+6pWC8omDGqmXIqmjQsWjRsWvXsmnasm3YuG/aunHau3HauXXavHPau3fau3baunjau3jailafj1aij1aklVerm1yvnFyyoWC7pGC8qF/Hq2XHr2nRtGjPsWrZtWvZuG3Zu2/bunHau3PavHTavHXavHbavnfavHnavXvai1Sgj1ahkVelmFerm1uvoFyzo2C6pl+7q2LFrGXItGjRsmjRt2vYtmvZum7ZunDbvnLavXPavnXavXjavXfavHvawXvavnjajVWekFahklakmFaqnFyvoVyypWC7qF+8qWHFsmXJsGjRtmnRuGrZuG3ZvG7bvnLavHLawHXavXbawXfavnvawnrawHrawYDakFSgkFeinFWlmVesoFuuoVy1qF+6qF+7r2HFsmXItGjSu2rRuWvZvGvZvXLavXDav3Tav3Tawnfavnfaw3zawnfaxIDayH3akVWgllejlVWnn1etoFuwqVy3p1+6q17Ar2LCsWXNt2jQumnRuWrZvmzZvm/av3PawnHawnjawnTaxX7awnfayIHaxn7axH7a`},"waves-violet":{w:12,h:12,d:`VQCZWACaWgCZVQGaVwCZVQGWWgCcWACZWgCaVgCZVwCbVgCVVQCbVgCbVwCaVACcVgCYVQCZWACaVwCbWACaVQCcVgCYVgCZVAGgWwCgXgCgVQGgWAGfVQGbWwCiWACgWgCgVgGhVwGhVgGbXgGpXQCpXACpXgCqXgCnXgCqXAGlXQGnXACsXgClXQCnXgCpZwCxYQKyYwKxYQGxYgGyZwCyYAKvYwGwYQKyZQCvZQCwZQCzaQHCagDBawDCaQLCagHBaQDDaQK/aQHAaQHDaQC/aQHBaQHCcQDKcALGcAPFcADLcQDJcQDJcQDKcQDKcQDIcQDKcQDJcQDJeQHZeQDWeQDVeQHWegDVdgDWfQHVeQHWdwHWeAHVeADWeADWfQDkfQDhfQDhfQDjfQDigADhfwDjgADifwDifwDifwDifwDhhQLnggHsgAHthQHnhAHrhwDtgALpgwHqhgHqhQHphQHqhQDthQDshgDuhADvhwLtggDthADvgQHsgwDtgwDsgwDsgwDtgwDviQDvhQDuhgDuhALshwHviwDxhQLsiADuiQDtiQDtiQDuiQDx`},"waves-teal":{w:12,h:12,d:`AFVSAFRTAFNVAFVRAFRSAFRSAFRSAFRSAFRSAFRSAFRSAFRSAFRSAFJTAFJVAFRRAFNSAFRSAFRSAFRSAFRSAFRSAFRSAFRSAFlSAFdXAFdXAVVYAFZXAVZYAFZXAFZXAFZXAVZYAFZYAFZXAVpfAVtcAVtcAF1cAFxcAFxcAFxcAFxcAFxgAFxaAFxcAFxgAWBkAV9gAV9gAGFgAWBgAWBgAGBgAWFfAWBhAGJeAWFfAGBhAmlnAmlnAmlkAmhtAmlpAmltAmllAmhoAmlqAmhmAmhnAmlqAW5uAW5uAW5uAW9tAW5uAm5tAG9vAW5uAW5tAW9uAW9uAW5tAXN1AHN1AXN1AHN2AXN1A3J2AHR1AXN1AHN2AXN1AHN2AXN2AHt6AHt7AHt7AHx6AHt6Anl6AHx7AXt7AHx6AHt6AHx6AHt6AH+BAX+BAX+BAX+BAX+BAICBAX+BAX+BAX+BAX+BAX+BAX+BAIOBAIOBAIOBAIOBAIOBAIKBAIOBAIOBAIOBAIOBAIOBAIOBAIKBAIKBAIKBAIKBAIKBAIKBAIKBAIKBAIKBAIKBAIKBAIKB`},"waves-emerald":{w:12,h:12,d:`G1Q0GlQzG1QzGlQ2HFQ1H1M2GVQ2HFM2H1A5GVU1HFM2HlM2GVUzGVQzGFQyGlQ3GVQzGlIzGFYzGVQ0GlM2GFUyGVQzGVMzHlU1HlU1H1U1Glg0HFc0Hlg0GlY0HFc0HlY4GlczHFc1HVc0HF06HFw6G106H1s6HVw6HVo9HV42HVw6HVo8HV44HV04HVw4H2E8H2E7H2E7H2E8H2A7H2E9H186H2A7H2E9H186H2A6H2A6IWZDIWZEIWZFIWc9IWdBIGdCIWk9IWhAIWZCIWk+IWg+IWk+JW9FJW9DJW9BJW9HJW5EJW5FJW5FJW5EJW5FJW5EJW5FJW5EJnNMJnRKJnVIJ3NLJ3VIJnVHJ3VIJ3VIJnVHJ3VIJ3VIJnVIKHtPKHtMKHtMJ3xMJ3tMKHtNJ3tMJ3tMKHtNJ3tMJ3tNKHtNKn1PKn5QK31QKH9RKn5RK31SKIBSKn5SK3xSKIBSKn5SK31SLYNVLINTLYNVK4RQLINTLYJTK4RTLINTLoJTK4RTLINTLYJTK4NSKoRTK4NTKYVQKoRRK4NQKYVRKoRQK4JQKYVRKoRQK4NR`},"waves-pink-day":{w:16,h:16,d:`50l850t850t951F95VOA5Vd/5FiC5F6A4WOE4WCA4GaE32eC3m+H3W6D3XKH3HGE6Ep75kx+6VB75U+B51d+41iE5V5/4V+F4mOD32WF4GiG3myH32yE3HKK3nWF3HiG5kt86VB95VGA51eB5FaC5lp/4l+I4mWE4WSG4GmG32yG3nCJ3nSN3XeN3XeM23qQ6VCA5VF+51aB5VSB5VuD5F6H4mOC4mSI4W2H4G6K33KO3naP3nmQ3X6T3YGT24WT5VR/6FaD5VaC5luF5GCH4mSF4mSK4WuL4W2M4HKQ33qR3nqS3YSY3YaW3IqY3Imb51iH5FeC5lqG5F+G4mKH4mSL4myM4G2Q4HOQ4HmS3nyW3oaa3Yee3oye3JCg3JSe5VuF52CJ42GG42SK4maO426O4W6T4HWR4HiU33yZ3oia3oie3ZKf3ZOh25Wi3Jil5WKL4mGG5GOM4mmM4m6P4HCT4naS4HuW4Hya3oiY3oei3ZSf3pKk25qm3Jyn3KGo4mSK5GaN4muO42yO4XCU4naS33uX4HmZ34aY3oWi35Gc3JGl3Zym3Jyo3J+o3Zyp5GmN4GyO422O4XCR4neT33qW4Xub34WZ34Wh3o6d3ZGi3Zqm3Zqp25+q3Z+t2aWt4W6Q5G+N4HCS4nWT33iT4XqW3oKY4IWb3Ymf3o+f3JSk3pmm2p+r3qCr2qWt2aWt42+N33KS4nWT4HeR4XyW34Ca4Ied3omf34yd3ZGh3pah3J2s3KCn3KSv2aOs3KOy4HOS43aS33iS4HuY4X6W3oec4IWc3Yqd35Gg3JKi3pmm252n3aCr2qCq3aKu2KWt4XaS33qT4HmW4X2V3Yac4YWb3Yqf35Cf3JCg3paj3Jul3J+o3J+o26Or26Cp26Ow4HqT4HiS4XyW3oKY4Iac3oee3o+f3pKh3Zak3pak252n3Z2n26Gq26Cp256r26Cq4HqR4H+Y33yV34Wa34ed3Ymd35Of3JGi3pWi3Jmp3J2j3Z+r26Co256p26Cn25yr`},"waves-red-day":{w:16,h:9,d:`0T4r1UAs1D8p3EAr2j8q30Eq3j8q5UEq40Iu5kIr5UIs50Is5UIs50Is5UIt5UEt0z8r1D8s2T8p2EAr3j8r3EIq4T0p5EIs5EIu5kIr5UIs50Is5kIs5kIs5EMt5kQt1D8r1T8s1j8r2T8q3UEs3j8p4kAs40Is5EIt5UIt5UIr5kIs5kIs5kIs50Qt5kIt0z8r10Ar1j4q3UEr3T8s4D8p4kAs40Is40Iu5kMs5EEt5kIs5kIs5UIs5kMt5kMt10Ar1T8s1z8p3D8t3EEp4T4r4UUu4j4p40Mu5UEr5UQu5kIs5UIs6EIs5kMt5kMt10Er1D8s2z4q3EMs4D0p4kMt4kIt5EIt5UMt5kQt50Mu5kIs6EIs50Is5kMt5kMt1UAs2EAq20Et3T8q4EQt4UQv4kEs40Iu5UMs5kIt5kQt50Is50Is50Is5kMt5kMt1UAr2EAr2kEs30Qt4T8r40cw5EIu5EEs5UMu5kQs5kMu5kIs50Is50Is5kMt5kMt10Eu2D8q3EIt3z8q4kky40Iu40Mt5kQv5UQt5kMu5kMt50Mt50Is50Is5kMt5kMt`},"waves-amber":{w:12,h:12,d:`imUAi2QAiWUAjmMAi2UAimYAimUBimUAjmMAiWYAi2UAimYAimIAimMAiWMAjGEAimMAiWUBimIAimMAjGEAiWMAimIAiWUBjWsBjmkBjGoClGgBjmkAjmkAjWoCjmoBlGcAjGsCjmoBjWkAmGwBmG8BmW8AlWwFl24Bl24CmW0AmG0BlW4FmW0AmG0Bl24CoXQCoXQAoXQBn3cAoHUAnnYAonUAoHYAnnYAonYBoXYAn3YArXwFrHwArXwBqnwCq3wBqnwArXsArHwAq34DrHoArHsAqn0BtYQAtYQAtIMAuIcAtoUAuIYEtIMAtoUBtYMAt4cDt4UDt4UCwIwBwIwBwIwCwIwAwIwBwIwAwIwBwIwBv4wAwIwBwIwAwIwBy5YBy5YBy5YBy5YAy5YAy5YBy5YBy5YBy5YAzJUBy5YBy5YB0ZkA0ZkA0ZkA0ZgA0ZkA0ZkA0ZgA0JkA0ZgAzpsAz5oA0pgA2J0B2J0B2J0B150C2J0B150B2J0B150B2JwC1p4B150C2JwB2pwA2pwA2pwA2pwA2pwA2pwA2pwA2ZwA25wA1psA2JwA25wA`},"waves-black":{w:2,h:2,d:`AAAAAAAAAAAAAAAA`}};function r(e){let{w:t,h:r,d:i}=n[e],a=atob(i),o=document.createElement(`canvas`);o.width=t,o.height=r;let s=o.getContext(`2d`),c=s.createImageData(t,r);for(let e=0;e<t*r;e++)c.data[e*4]=a.charCodeAt(e*3),c.data[e*4+1]=a.charCodeAt(e*3+1),c.data[e*4+2]=a.charCodeAt(e*3+2),c.data[e*4+3]=255;return s.putImageData(c,0,0),o}function i(){let e=document.createElement(`canvas`);e.width=192,e.height=108;let t=e.getContext(`2d`),n,i,a,o;return(s,c,l)=>{if(n!==s){let u=i&&l>0;if(u&&o===void 0&&t.drawImage(i,0,0,e.width,e.height),o=u?0:void 0,a=c,i=r(s),n=s,!u)return i}if(o===void 0)return;let u=l?Math.max(0,(c-a)/l):1;if(u>=1)return o=void 0,i;let d=u*u*(3-2*u);return t.globalAlpha=(d-o)/(1-o),t.drawImage(i,0,0,e.width,e.height),t.globalAlpha=1,o=d,e}}function a(e){let n=[],r=()=>n.reverse().forEach(e=>e());function a(t,r){let i=e.createShader(t);if(n.push(()=>e.deleteShader(i)),e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i));return i}function o(t){let r=e.createTexture();n.push(()=>e.deleteTexture(r)),e.bindTexture(e.TEXTURE_2D,r);for(let n of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,n,t?e.LINEAR:e.NEAREST);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);return r}function s(t=!1){let r=o(t),i=e.createFramebuffer();return n.push(()=>e.deleteFramebuffer(i)),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),{tex:r,fb:i,resize(n,a){if(e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,t?e.RGBA16F:e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,i),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`Incomplete wave framebuffer`)}}}try{let c=a(e.VERTEX_SHADER,`#version 300 es
      void main() {
        gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.);
      }`),l=Array.from({length:5},(r,i)=>{let o=e.createProgram();if(n.push(()=>e.deleteProgram(o)),e.attachShader(o,c),e.attachShader(o,a(e.FRAGMENT_SHADER,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec3 iResolution;
uniform float iTimeDelta;
uniform int iFrame;
uniform vec4 iDate;
uniform sampler2D iChannel0, iChannel1, iChannel2, iChannel3, background;
out vec4 pixel;
#define WAVE_PASS ${i}
#define GLITTER_ENABLED 1
${t}
void main() {
  mainImage(pixel, gl_FragCoord.xy);
#if WAVE_PASS == 4
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  pixel = vec4(pixel.rgb + texture(background, vec2(uv.x, 1.0-uv.y)).rgb * (1.0-pixel.a), 1.);
#endif
}`)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getProgramInfoLog(o));e.useProgram(o);let s=t=>e.getUniformLocation(o,t);[`iChannel0`,`iChannel1`,`iChannel2`,`iChannel3`,`background`].forEach((t,n)=>e.uniform1i(s(t),n));let l=s(`iResolution`),u=s(`iTimeDelta`),d=s(`iFrame`),f=s(`iDate`);return(t,n,r=_,i=v)=>{e.useProgram(o),e.uniform3f(l,_,v,1),e.uniform1f(u,x),e.uniform1i(d,y),e.uniform4f(f,0,0,0,S),e.bindFramebuffer(e.FRAMEBUFFER,t?.fb??null),n.forEach(({tex:t},n)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,t)}),e.viewport(0,0,r,i),e.drawArrays(e.TRIANGLES,0,3)}}),u=s(),d=s(),f=s(!0),p=s(!0),m=s(),h=s();u.resize(64,173),d.resize(64,173),m.resize(192,192),e.activeTexture(e.TEXTURE4),o(!0),e.pixelStorei(e.UNPACK_ALIGNMENT,1);let g=i(),_,v,y=0,b,x,S;return{dispose:r,draw(t,n,r){e.activeTexture(e.TEXTURE0),(_!==e.canvas.width||v!==e.canvas.height)&&(_=e.canvas.width,v=e.canvas.height,h.resize(_+12,320),f.resize(_,v),p.resize(_,v));let i=g(t,n,r);i&&(e.activeTexture(e.TEXTURE4),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,i));let a=new Date;S=a.getHours()*3600+a.getMinutes()*60+a.getSeconds(),x=b==null?1/60:Math.min(.05,Math.max(0,n-b)),b=n,l[0](u,[d],64,173),l[1](m,[u],192,192),l[2](h,[m],_+12,320),l[3](f,[h,p,u]),l[4](null,[u,m,h,f]),[u,d]=[d,u],[f,p]=[p,f],y++}}}catch(e){throw r(),e}}var o=[{id:`waves-blue-day`,name:`晴空`,top:`#3ca1d4`,bottom:`#074da9`},{id:`waves-blue-higure`,name:`薄暮`,top:`#145187`,bottom:`#2b6c9f`},{id:`waves-blue-night`,name:`夜蓝`,top:`#002458`,bottom:`#448095`},{id:`waves-blue-yoake`,name:`黎明`,top:`#246fa6`,bottom:`#1962a4`},{id:`waves-lavender-day`,name:`薰衣草`,top:`#6d56a6`,bottom:`#c47eda`},{id:`waves-violet`,name:`紫罗兰`,top:`#550099`,bottom:`#8900f1`},{id:`waves-teal`,name:`青碧`,top:`#005552`,bottom:`#008281`},{id:`waves-emerald`,name:`翡翠`,top:`#1b5434`,bottom:`#2b8351`},{id:`waves-pink-day`,name:`蔷薇`,top:`#e7497c`,bottom:`#db9cab`},{id:`waves-red-day`,name:`朱红`,top:`#d13e2b`,bottom:`#e6432d`},{id:`waves-amber`,name:`琥珀`,top:`#8a6500`,bottom:`#db9c00`},{id:`waves-black`,name:`黑色`,top:`#000000`,bottom:`#000000`}],s=1e3/30;function c(e){let t,n=e.getContext(`webgl2`,{antialias:!1,depth:!1});if(n?.getExtension(`EXT_color_buffer_float`))try{t=a(n)}catch(e){console.warn(`Wave renderer unavailable`,e)}let r=matchMedia(`(prefers-reduced-motion: reduce)`),i,c=0,l=0,u=0;function d(n){if(l&&u){let i=r.matches?0:n/1e3;t?.draw(e.dataset.theme,i,r.matches?0:.75)}}function f(e){e-c>=s&&(d(e),c=e-(e-c)%s),i=requestAnimationFrame(f)}function p(){cancelAnimationFrame(i),document.hidden||(d(performance.now()),r.matches||(i=requestAnimationFrame(f)))}function m(){if(l=e.clientWidth,u=e.clientHeight,!l||!u)return;let t=Math.min(devicePixelRatio||1,1.5,1440/l,900/u),n=Math.round(l*t),r=Math.round(u*t);e.width!==n&&(e.width=n),e.height!==r&&(e.height=r),document.hidden||d(performance.now())}let h=new ResizeObserver(m);t&&(h.observe(e),document.addEventListener(`visibilitychange`,p),r.addEventListener(`change`,p));function g(n){let r=o.find(e=>e.id===n)??o[0];e.dataset.theme!==r.id&&(e.dataset.theme=r.id,document.dispatchEvent(new CustomEvent(`xmb:wallpaper`,{detail:r.id})),e.style.setProperty(`--wave-top`,r.top),e.style.setProperty(`--wave-bottom`,r.bottom),t&&p())}let _=null;try{_=localStorage.getItem(`nowhere.wallpaper`)}catch{}return g(_),e=>{g(e);try{localStorage.setItem(`nowhere.wallpaper`,e)}catch{}}}function l(e,t){let n=e.find(e=>e.id===t.category)??e[0],r=t.paths.get(n?.id)??[],i=[],a=n?.items??[];for(let e of r.slice(0,-1)){let t=a.find(t=>t.id===e);if(!t?.items)break;i.push(t),a=t.items}let o=Math.max(0,a.findIndex(e=>e.id===r[i.length]));return{category:n,parents:i,items:a,index:o,item:a[o]}}function u(e,t,n){let{category:r,parents:i,items:a,index:o,item:s}=l(e,t);if(!r)return t;let c=i.map(e=>e.id);switch(n.type){case`category`:case`horizontal`:{let i=e.indexOf(r),a=n.type===`category`?e.findIndex(e=>e.id===n.id):i+n.delta;return!e[a]||a===i?t:{...t,category:e[a].id,entryDirection:Math.sign(a-i)}}case`vertical`:{let e=a[o+n.delta];if(!e)return t;c.push(e.id);break}case`select`:if(!a.some(e=>e.id===n.id))return t;c.push(n.id);break;case`enter`:if(!s?.items||s.disabled)return t;c.push(s.id,s.items[0]?.id);break;case`back`:if(!i.length)return t;break;default:return t}let u=n.type===`enter`||n.type===`back`;return{category:r.id,paths:new Map(t.paths).set(r.id,c),entryDirection:u?0:t.entryDirection}}function d(t,n){let r=document.querySelector(`.xmb`),i=r.querySelector(`.xmb-axis`),a=i.querySelector(`.xmb-parent`),o=r.querySelector(`.xmb-live`),s=document.querySelector(`#rows`),c=new Map(Array.from(s.content.querySelectorAll(`button`),e=>[e.dataset.id,e]));function d(e){let{id:t,items:n}=e.dataset;return{id:t,label:e.getAttribute(`aria-label`),button:e,items:n&&JSON.parse(n).map(e=>d(c.get(e)))}}let f=Array.from(i.querySelectorAll(`.xmb-category`),d),p={category:f[0].id,paths:new Map,entryDirection:0};history.state?.xmb?.paths instanceof Map&&(p=history.state.xmb);let m=new URLSearchParams(location.search);if(m.has(`post`)){let e=m.get(`post`),t=f.find(e=>e.id===m.get(`from`)),n=f.find(e=>e.id===`all`).items.find(t=>t.items?.some(t=>t.id===e));t?.items?.some(t=>t.id===e)?(p.category=t.id,p.paths.set(t.id,[e])):n&&(p.category=`all`,p.paths.set(`all`,[n.id,e])),history.replaceState({...history.state,xmb:p},``,location.pathname)}let h=l(f,p),g=document.createElement(`div`);function _(){let{category:e,parents:n,items:r,index:s,item:c}=h,l=n.at(-1);a.hidden=!l,i.dataset.nested=String(!!l),f.forEach(({button:t,label:n,id:r},i)=>{let a=e.id===r;t.style.setProperty(`--offset`,String(i-f.indexOf(e))),t.setAttribute(`aria-current`,String(a)),t.querySelector(`.xmb-caption`).textContent=a&&l?l.label:n});let u=Math.max(0,s-8),d=r.slice(u,s+12),m=new Set(d.map(e=>e.button));for(let e of Array.from(g.children))m.has(e)||e.remove();if(d.forEach(({button:n},r)=>{let i=u+r-s;n.style.setProperty(`--offset`,String(i)),n.style.setProperty(`--gap`,i<0?`var(--xmb-above)`:i>0?`var(--xmb-below)`:`0`),n.setAttribute(`aria-current`,String(i===0)),e.id===`settings`&&n.setAttribute(`aria-pressed`,String(n.dataset.id===t.dataset.theme)),g.children[r]!==n&&g.insertBefore(n,g.children[r]??null)}),g.className=`xmb-list`,g.style.setProperty(`--entry-direction`,String(p.entryDirection)),!c){let e=document.createElement(`div`);e.className=`xmb-empty`,e.textContent=`暂无文章`,g.append(e)}g.isConnected||i.append(g);let _=[e,...n,c].filter(Boolean).map(e=>e.label).join(` / `),v=c?.button.querySelector(`small`)?.textContent??``;o.textContent=c?`${_} ${s+1} / ${r.length}。 ${v}`:_+` 暂无文章`}function v(e,t=0,n){let r=u(f,p,{type:e,delta:t,id:n});if(r===p)return;p=r;let i=h;h=l(f,p),i.items!==h.items&&(g.remove(),g=document.createElement(`div`)),_()}function y(){let{item:t,category:r}=h;t&&(t.items?v(`enter`):r.id===`settings`?(n(t.id),_()):(history.replaceState({...history.state,xmb:p},``),e(`/xmb${t.id}?from=${encodeURIComponent(r.id)}`,{state:{fromMenu:!0}})))}function b(){h.parents.length?v(`back`):location.assign(`/`)}r.addEventListener(`keydown`,e=>{if(!(e.altKey||e.metaKey||e.ctrlKey)){switch(e.key){case`ArrowLeft`:v(`horizontal`,-1);break;case`ArrowRight`:v(`horizontal`,1);break;case`ArrowUp`:v(`vertical`,-1);break;case`ArrowDown`:v(`vertical`,1);break;case`Enter`:case` `:e.repeat||y();break;case`Escape`:case`Backspace`:e.repeat||b();break;default:return}e.preventDefault()}});function x(e,t){Math.abs(e)>Math.abs(t)?v(`horizontal`,Math.sign(e)):v(`vertical`,Math.sign(t))}let S=-1/0;r.addEventListener(`wheel`,e=>{e.ctrlKey||Math.max(Math.abs(e.deltaX),Math.abs(e.deltaY))<4||e.timeStamp-S<150||(S=e.timeStamp,x(e.deltaX,e.deltaY))},{passive:!0});let C=null,w=!1;r.addEventListener(`pointerdown`,e=>{C=e,w=!1,r.focus({preventScroll:!0})}),r.addEventListener(`pointerup`,e=>{if(!C||C.pointerId!==e.pointerId)return;let t=C.clientX-e.clientX,n=C.clientY-e.clientY;C=null,w=Math.hypot(t,n)>=32,w&&x(t,n)}),r.addEventListener(`click`,e=>{if(r.focus({preventScroll:!0}),w&&e.detail)return;let t=e.target instanceof Element&&e.target.closest(`button`);t&&(t===a?b():t.classList.contains(`xmb-category`)?v(`category`,0,t.dataset.id):t===h.item?.button?y():v(`select`,0,t.dataset.id))}),_(),r.focus({preventScroll:!0});let T=document.querySelector(`time`);function E(){let e=new Date;T.textContent=`${e.getMonth()+1}/${e.getDate()}　${e.getHours()}:${String(e.getMinutes()).padStart(2,`0`)}`}E();let D=setInterval(E,1e3);return()=>clearInterval(D)}function f(){let t=document.querySelector(`main`),n=document.querySelector(`progress`),r=document.querySelector(`.reader-progress span`),i=location.pathname.slice(4),a=new URLSearchParams(location.search).get(`from`)??t.dataset.category,o=`/xmb/?`+new URLSearchParams({from:a,post:i});function s(){history.state?.fromMenu&&!location.hash?history.back():e(o,{history:`replace`})}let c=document.querySelector(`a[data-return]`);c.href=o,c.addEventListener(`click`,e=>{e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0||(e.preventDefault(),s())});function l(){let e=t.scrollHeight-t.clientHeight,i=e>0?Math.round(100*t.scrollTop/e):100;n.value=Math.max(0,Math.min(100,i)),r.textContent=n.value+`%`}t.addEventListener(`scroll`,l,{passive:!0});let u=new ResizeObserver(l);u.observe(t),u.observe(t.querySelector(`article`));function d(e){if(!(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||document.querySelector(`.glightbox-open`))&&!(e.target instanceof Element&&e.target.closest(`input, textarea, select, [contenteditable], pre`))){if(e.key===`Escape`||e.key===`Backspace`)e.preventDefault(),e.repeat||s();else if(e.key===`ArrowLeft`||e.key===`ArrowRight`){e.preventDefault();let n=e.key===`ArrowLeft`?-1:1;t.scrollBy({top:n*(t.clientHeight-72)})}}}return document.addEventListener(`keydown`,d),t.focus({preventScroll:!0}),()=>{u.disconnect(),document.removeEventListener(`keydown`,d)}}var p=document.querySelector(`.xmb-background`),m=c(p);function h(){let e=document.querySelector(`.xmb`)?d(p,m):f();document.addEventListener(`astro:before-swap`,e,{once:!0})}h(),document.addEventListener(`astro:after-swap`,h);
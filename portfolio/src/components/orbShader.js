export const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

export const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r, m, h;   // size, globe centre, pointer (pixels)
uniform vec2 q;         // eased pointer, -1..1
uniform float t, l, a, k; // spin angle, light theme, pointer strength, seconds
uniform sampler2D land;
const float PI = 3.14159265;
const float ROWS = 130.0;

vec3 geo(float latDeg, float lonDeg) {
  float a = radians(latDeg), o = radians(lonDeg);
  return vec3(cos(a) * sin(o), sin(a), cos(a) * cos(o));
}

// city marker with an expanding ping
float city(vec3 w, vec3 c, float phase) {
  float x = distance(w, c), f = fract(k * 0.5 + phase);
  return (1.0 - smoothstep(0.012, 0.022, x))
    + (1.0 - smoothstep(0.0, 0.008, abs(x - f * 0.11))) * (1.0 - f);
}

// great-circle link with a signal travelling from A to B
float arc(vec3 w, vec3 A, vec3 B, float phase) {
  vec3 mid = normalize(A + B);
  if (dot(w, mid) < dot(A, mid)) return 0.0;
  float line = 1.0 - smoothstep(0.002, 0.007, abs(dot(w, normalize(cross(A, B)))));
  float at = acos(clamp(dot(w, A), -1.0, 1.0)) / acos(dot(A, B));
  float gap = fract(k * 0.25 + phase) - at;
  return line * (0.3 + step(0.0, gap) * exp(-gap * 12.0));
}

// tilted orbit with a satellite, hidden where it passes behind the globe
float orbit(vec2 uv, vec3 N, float radius, float speed, float px) {
  N = normalize(N);
  vec3 P = vec3(uv, -dot(N.xy, uv) / N.z);
  float d = length(uv);
  if (d < 1.0 && P.z < sqrt(1.0 - d * d)) return 0.0;
  vec3 X = normalize(cross(vec3(0.0, 1.0, 0.0), N)), Y = cross(N, X);
  float ang = atan(dot(P, Y), dot(P, X));
  float line = 1.0 - smoothstep(0.0, 2.5 * px, abs(length(P) - radius));
  float tail = fract((k * speed - ang) / (2.0 * PI));
  vec3 sat = radius * (X * cos(k * speed) + Y * sin(k * speed));
  float body = 1.0 - smoothstep(0.02, 0.035, distance(uv, sat.xy));
  return max(body, line * (0.18 + 0.8 * exp(-tail * 9.0)));
}

void main() {
  float R = 0.3 * min(r.x, r.y);
  vec2 uv = (gl_FragCoord.xy - m) / R;
  float d = length(uv);
  vec3 ink = mix(vec3(0.25, 0.85, 1.0), vec3(0.02, 0.28, 0.65), l);

  // atmosphere
  float px = 1.0 / R;
  float alpha = d > 1.0 ? exp(-(d - 1.0) * 14.0) * 0.45 : 0.0;
  vec3 col = ink;

  if (d < 1.0) {
    vec3 n = vec3(uv, sqrt(1.0 - d * d));
    float tilt = 0.35 - q.y * 0.5;
    float c = cos(tilt), s = sin(tilt);
    vec3 v = vec3(n.x, c * n.y + s * n.z, c * n.z - s * n.y);
    float lat = asin(clamp(v.y, -1.0, 1.0));
    float lon = atan(v.x, v.z) + t + q.x * 0.9;

    // evenly spaced dots: fewer per row toward the poles
    float row = floor((lat / PI + 0.5) * ROWS);
    float rowLat = ((row + 0.5) / ROWS - 0.5) * PI;
    float count = max(1.0, floor(2.0 * ROWS * cos(rowLat)));
    float x = fract(lon / (2.0 * PI)) * count;
    float dotU = (floor(x) + 0.5) / count;
    float isLand = step(0.5, texture2D(land, vec2(dotU + 0.5, 0.5 - rowLat / PI)).r);
    vec2 off = vec2((fract(x) - 0.5) * 2.0 * PI / count * cos(lat), lat - rowLat);
    float dotA = (1.0 - smoothstep(0.008 - px, 0.008 + px, length(off))) * isLand;

    float grid = 1.0 - smoothstep(0.0, 1.5 * px / n.z, abs(fract(lat / PI * 12.0 + 0.5) - 0.5) * PI / 12.0);
    float rim = pow(1.0 - n.z, 2.5);
    float hover = a * exp(-dot(gl_FragCoord.xy - h, gl_FragCoord.xy - h) / (R * R * 0.09));

    alpha = 0.12 + rim * 0.55 + grid * 0.12 + hover * 0.18;
    alpha = mix(alpha, 1.0, dotA * (0.35 + 0.65 * n.z));
    col = mix(ink, mix(vec3(1.0), vec3(0.45, 0.1, 0.8), l), hover * dotA);

    // radar sweep from pole to pole
    float scan = exp(-abs(v.y - sin(k * 0.6)) * 22.0);
    alpha += scan * (0.12 + 0.5 * dotA);

    vec3 w = vec3(cos(lat) * sin(lon), v.y, cos(lat) * cos(lon));
    vec3 chennai = geo(13.1, 80.3), london = geo(51.5, -0.1), newYork = geo(40.7, -74.0);
    vec3 tokyo = geo(35.7, 139.7), sydney = geo(-33.9, 151.2), dubai = geo(25.2, 55.3);
    vec3 saoPaulo = geo(-23.5, -46.6), sanFran = geo(37.8, -122.4), capeTown = geo(-33.9, 18.4);
    float net = arc(w, chennai, dubai, 0.0) + arc(w, dubai, london, 0.3)
      + arc(w, london, newYork, 0.6) + arc(w, newYork, sanFran, 0.1)
      + arc(w, chennai, tokyo, 0.5) + arc(w, chennai, sydney, 0.8)
      + arc(w, newYork, saoPaulo, 0.4) + arc(w, dubai, capeTown, 0.7)
      + arc(w, tokyo, sanFran, 0.2);
    net += city(w, chennai, 0.0) + city(w, london, 0.2) + city(w, newYork, 0.4)
      + city(w, tokyo, 0.6) + city(w, sydney, 0.8) + city(w, dubai, 0.1)
      + city(w, saoPaulo, 0.3) + city(w, sanFran, 0.5) + city(w, capeTown, 0.7);
    net = clamp(net, 0.0, 1.0) * smoothstep(0.0, 0.25, n.z);
    col = mix(col, mix(vec3(1.0, 0.75, 0.3), vec3(0.85, 0.25, 0.05), l), net);
    alpha = mix(alpha, 1.0, net);

  }

  float rings = max(orbit(uv, vec3(0.25, 0.9, 0.36), 1.28, 0.7, px),
                    orbit(uv, vec3(-0.55, 0.7, 0.45), 1.45, -0.45, px));
  // slowly turning instrument ticks
  float turn = atan(uv.y, uv.x) + k * 0.05;
  float ticks = step(abs(d - 1.58), 0.018) * step(0.8, fract(turn * 120.0 / (2.0 * PI)));
  float bezel = (1.0 - smoothstep(0.0, 2.0 * px, abs(d - 1.62))) * step(0.35, fract(turn * 3.0 / (2.0 * PI)));
  float hud = max(rings, max(ticks, bezel) * 0.45);
  col = mix(col, ink, hud);
  alpha = alpha + hud * (1.0 - alpha);
  alpha = clamp(alpha, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

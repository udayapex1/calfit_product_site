/**
 * The Calfit mark as a solid object: an open ring and the ball that completes it, ray-marched in one fragment shader.
 * Plain WebGL, no library. The canvas is square and shows EXTENT units each way from the ring's centre.
 */
const EXTENT = 1.6
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 uRes; uniform vec3 uRot; uniform float uCharge, uIn, uBob;
const vec3 INK = vec3(.106,.094,.149), LAV = vec3(.718,.627,.984);
mat3 R;
// distance, and in m how much of this point is ball (0 ring, 1 ball)
float map(vec3 p, out float m) {
  vec3 q = R * p;
  // the capped torus is symmetric about +y, so turn it until its back faces away from the gap
  vec3 r = vec3(abs(dot(q.xy, vec2(.707, -.707))), dot(q.xy, vec2(-.707, -.707)), q.z);
  float an = mix(2.4, 3.14159, smoothstep(.15, 1., uCharge));
  vec2 sc = vec2(sin(an), cos(an));
  float k = sc.y * r.x > sc.x * r.y ? dot(r.xy, sc) : length(r.xy);
  float ring = sqrt(max(dot(r, r) + .4096 - 1.28 * k, 0.)) - .175;
  float c = smoothstep(0., .9, uCharge);
  float ball = length(q - vec3(vec2(.69, .724) * mix(.8 + uBob * .05, .64, c), uBob * .06 * (1. - c))) - mix(.25, .19, c);
  float s = mix(.001, .16, smoothstep(.35, .9, uCharge));
  float h = clamp(.5 + .5 * (ring - ball) / s, 0., 1.);
  m = h;
  return mix(ring, ball, h) - s * h * (1. - h);
}
vec3 env(vec3 r) {
  vec3 c = mix(vec3(.2,.13,.42), vec3(.8,.73,1.), smoothstep(-.7, .9, r.y));
  c += 1.1 * smoothstep(.86, .93, dot(r, normalize(vec3(-.55, .7, .5))));          // big soft lamp
  c += .5 * smoothstep(.05, .0, abs(r.x - .62)) * smoothstep(-.3, .1, r.y);          // strip light
  return c;
}
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - uRes) / uRes.y * ${EXTENT.toFixed(1)};
  float px = 2. * ${EXTENT.toFixed(1)} / uRes.y, m;
  vec3 s = sin(uRot), c = cos(uRot);
  R = mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.) * mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y) * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x);
  // shadow on the wall behind
  float sh = .34 * (1. - smoothstep(-.16, .4, map(vec3(uv + vec2(-.14, .24), 0.), m)));
  vec4 o = vec4(INK * sh, sh);
  if (length(uv) < 1.3) {
    vec3 ro = vec3(0., 0., 5.), rd = normalize(vec3(uv, -5.));
    float t = 3.6, best = 1e3, bt = t, d;
    for (int i = 0; i < 72; i++) {
      d = map(ro + rd * t, m);
      if (d < best) { best = d; bt = t; }
      if (d < .0001 || t > 6.4) break;
      t += d * .95;
    }
    float cover = 1. - smoothstep(0., px * 1.4, best);
    if (cover > 0.) {
      vec3 p = ro + rd * bt; vec2 e = vec2(.006, 0.); float mm;
      d = map(p, m);
      vec3 n = normalize(vec3(map(p + e.xyy, mm), map(p + e.yxy, mm), map(p + e.yyx, mm)) - d);
      vec3 base = mix(mix(INK, LAV, uIn), vec3(.97, .96, 1.), m);
      float light = max(dot(n, normalize(vec3(-.5, .75, .6))), 0.), wrap = .5 + .5 * n.y;
      float fr = .07 + .75 * pow(1. - max(dot(n, -rd), 0.), 3.2);
      vec3 lit = base * (.42 + .5 * light + .26 * wrap) + env(reflect(rd, n)) * fr * mix(.95, .4, max(m, uIn));
      o = mix(o, vec4(min(lit, 1.), 1.), cover);
    }
  }
  gl_FragColor = o;
}`

export interface RingFrame { rot: [number, number, number]; charge: number; inside: number; bob: number }

/** Returns a draw function, or null where WebGL is not available. */
export function ringGl(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null }
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a')
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const res = u('uRes'), rot = u('uRot'), charge = u('uCharge'), inside = u('uIn'), bob = u('uBob')
  let sharp = 1, slow = 0, last = 0 // drops the resolution on devices that cannot keep up
  return (f: RingFrame) => {
    const now = performance.now(), gap = now - last
    last = now
    if (gap < 400) slow = gap > 30 ? slow + 1 : Math.max(0, slow - 1)
    if (slow > 10 && sharp > 0.4) { sharp *= 0.7; slow = 0 }
    const size = Math.round(Math.min(1100, canvas.clientWidth * Math.min(1.5, devicePixelRatio)) * sharp)
    if (!size) return
    if (canvas.width !== size) { canvas.width = canvas.height = size; gl.viewport(0, 0, size, size) }
    gl.uniform2f(res, size, size); gl.uniform3f(rot, ...f.rot)
    gl.uniform1f(charge, f.charge); gl.uniform1f(inside, f.inside); gl.uniform1f(bob, f.bob)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}

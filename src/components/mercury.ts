// The three Blender studies share a closed tube. Interpolate its spine, twist and
// cross section before projection, so the specular highlights follow the surface.
const vertex = `#version 300 es
precision highp float;
uniform float phase;
uniform vec3 weight;
uniform vec3 camera;
uniform ivec2 grid;
out vec3 normal;
out vec3 position;
const float TAU = 6.28318530718;

mat2 rotate2d(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

vec3 surface(float t, float a) {
  float c = cos(t), s = sin(t);
  float r = 1.48 + .33*cos(2.*t);
  vec3 loop = vec3(r*c, r*s, .89*sin(2.*t));
  r = 1.42 + .23*sin(3.*t+.45) + .12*sin(2.*t+1.);
  vec3 crest = vec3(1.21*r*c, .77*r*s, 1.04*sin(2.*t-.3)+.25*cos(3.*t+.3));
  r = 1.28 + .33*sin(3.*t+1.);
  vec3 fold = vec3(r*c, r*s, .86*sin(3.*t));
  vec3 spine = mat3(loop, crest, fold)*weight;

  // Keep the same winding number through all three poses to avoid a seam.
  float drift = sin(3.*phase);
  float twist = 2.*t + dot(weight, vec3(
    .65*sin(3.*t),
    -1.57+.79*s+.24*sin(2.*t)+.43*sin(3.*t+.4),
    .36*sin(4.*t)
  )) + .12*drift*cos(2.*t-phase);
  float radius = .68 + .06*weight.z + .13*cos(3.*t+.6)
    + .048*sin(4.*a+4.*t+.3+.55*drift)
    + (.047+.025*weight.z)*sin(3.*a-2.*t-.7*drift)
    + .022*cos(8.*a+4.*t+.5*sin(5.*t))
    + .028*sin(2.*a+3.*t-3.*phase);
  vec2 section = rotate2d(twist) * (radius * vec2(1.26*cos(a), (.61-.19*weight.z)*sin(a)));
  return spine + vec3(section.x*c,section.x*s,section.y);
}

void main() {
  float t = TAU * float(gl_VertexID / grid.y) / float(grid.x);
  float a = TAU * float(gl_VertexID % grid.y) / float(grid.y);
  vec3 angles = mat3(vec3(-.27,.61,.75),vec3(.96,.19,.62),vec3(-.25,.95,1.75))*weight;
  angles += .09*sin(3.*phase)*vec3(cos(phase),sin(phase),1.);
  mat2 rx = rotate2d(angles.x), ry = rotate2d(angles.y), rz = rotate2d(angles.z);
  vec3 p = surface(t,a);
  const float d = .002;
  vec3 n = cross(surface(t+d,a)-surface(t-d,a), surface(t,a+d)-surface(t,a-d));
  p.yz = rx*p.yz; p.zx = ry*p.zx; p.xy = rz*p.xy;
  n.yz = rx*n.yz; n.zx = ry*n.zx; n.xy = rz*n.xy;
  normal = normalize(n);
  position = p;
  gl_Position = vec4((p.xy-camera.xy)/camera.z, -p.z*.25, 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 position;
uniform sampler2D studio;
out vec4 color;
void main() {
  vec3 n = normalize(normal);
  if (n.z < 0.) n = -n;
  // A sphere rendered under the original studio lights encodes reflection by normal.
  vec2 uv = n.xy * vec2(.498, -.498) + .5;
  vec3 silver = texture(studio, uv).rgb;
  float inside = smoothstep(.1, .95, -dot(n, normalize(position)));
  color = vec4(silver * (1. - inside*.38), 1.);
}`;

// Orthographic center and half-width sampled every two seconds. A closed
// Catmull-Rom curve keeps the tips in frame without chasing each ripple.
const framing = [
  [-.26, .345, 2.34], [-.31, .17, 2.37], [-.30, -.19, 2.52],
  [-.08, -.40, 2.69], [-.08, -.33, 2.67], [-.19, -.11, 2.65],
  [-.09, .25, 2.61], [-.01, .35, 2.54], [.16, .16, 2.26],
  [.12, .23, 2.24], [-.09, .43, 2.38], [-.22, .42, 2.24],
];

function frame(progress: number, axis: number) {
  const count = framing.length;
  const x = progress * count;
  const t = x - Math.floor(x);
  const at = (offset: number) => framing[(Math.floor(x) + offset + count) % count][axis];
  const a = at(-1), b = at(0), c = at(1), d = at(2);
  return b + .5*t*(c-a + t*(2*a-5*b+4*c-d + t*(3*(b-c)+d-a)));
}

export function createMercury(canvas: HTMLCanvasElement, light: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const dispose = () => {
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  };
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) || !buffer || !texture) {
    dispose();
    return;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, light);
  gl.generateMipmap(gl.TEXTURE_2D);

  const rows = 288, columns = 128;
  const indices = new Uint16Array(rows * columns * 6);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      const a = i * columns + j, b = ((i + 1) % rows) * columns + j;
      const next = (j + 1) % columns - j;
      indices.set([a, b, a + next, a + next, b, b + next], a * 6);
    }
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.uniform2i(gl.getUniformLocation(program, "grid"), rows, columns);
  const phase = gl.getUniformLocation(program, "phase");
  const weight = gl.getUniformLocation(program, "weight");
  const camera = gl.getUniformLocation(program, "camera");
  const blend = new Float32Array(3);
  const cycle = 24000;
  return {
    dispose,
    draw(ms: number) {
      const progress = (ms % cycle) / cycle;
      const segment = progress * 3;
      const i = Math.floor(segment);
      const mix = .5 - .5 * Math.cos(Math.PI * (segment - i));
      blend.fill(0);
      blend[i] = 1 - mix;
      blend[(i + 1) % 3] = mix;
      gl.uniform3fv(weight, blend);
      gl.uniform3f(camera, frame(progress, 0), frame(progress, 1), frame(progress, 2));
      gl.uniform1f(phase, progress * Math.PI * 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}

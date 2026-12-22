type GlassInstance = {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  scene: WebGLTexture;
  sceneImage: HTMLImageElement;
  resolution: WebGLUniformLocation | null;
  sceneRect: WebGLUniformLocation | null;
  pointer: WebGLUniformLocation | null;
  resize: ResizeObserver;
};

const mounted = new Set<GlassInstance>();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pointer = [0, 0];
let frame = 0;

const vertexSource = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform vec4 u_sceneRect;
  uniform vec2 u_pointer;
  uniform sampler2D u_scene;
  void main() {
    vec2 p = (v_uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
    float edgeDistance = min(0.5 - abs(v_uv.x), 0.5 - abs(v_uv.y));
    float edge = 1.0 - smoothstep(0.0, 0.12, edgeDistance);
    float lens = smoothstep(0.02, 0.22, edgeDistance);
    vec2 normal = normalize(vec2(p.x * 0.8, p.y) + vec2(0.0001));
    vec2 sourceUV = vec2(u_sceneRect.x + v_uv.x * u_sceneRect.z,
      1.0 - (u_sceneRect.y + (1.0 - v_uv.y) * u_sceneRect.w));
    vec2 warp = normal * (0.006 + 0.018 * lens) + u_pointer * 0.003;
    vec2 uv = clamp(sourceUV + warp, 0.002, 0.998);
    vec3 refracted = vec3(
      texture2D(u_scene, uv + warp * 0.12).r,
      texture2D(u_scene, uv).g,
      texture2D(u_scene, uv - warp * 0.12).b
    );
    float fresnel = pow(1.0 - lens, 2.0);
    float topReflection = exp(-pow((v_uv.y - 0.94) * 17.0, 2.0));
    float sideReflection = exp(-pow((v_uv.x - 0.03) * 24.0, 2.0));
    vec3 reflection = vec3(0.76, 0.86, 0.95) * (topReflection * 0.25 + sideReflection * 0.1 + fresnel * 0.12);
    vec3 color = mix(refracted, reflection + refracted * 0.28, 0.52);
    float alpha = 0.24 + fresnel * 0.1 + edge * (topReflection * 0.15 + 0.035);
    gl_FragColor = vec4(color, alpha);
  }
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function draw(instance: GlassInstance) {
  const { canvas, gl, program, sceneImage } = instance;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height || !sceneImage.complete || !sceneImage.naturalWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const sceneRect = document.querySelector<HTMLElement>('.stage-image')?.getBoundingClientRect();
  if (!sceneRect || !sceneRect.width || !sceneRect.height) return;
  const left = (rect.left - sceneRect.left) / sceneRect.width;
  const top = (rect.top - sceneRect.top) / sceneRect.height;
  gl.viewport(0, 0, width, height);
  gl.useProgram(program);
  gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), width, height);
  gl.uniform4f(gl.getUniformLocation(program, 'u_sceneRect'), left, top, rect.width / sceneRect.width, rect.height / sceneRect.height);
  gl.uniform2f(instance.pointer, reducedMotion.matches ? 0 : pointer[0], reducedMotion.matches ? 0 : pointer[1]);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, instance.scene);
  gl.uniform1i(gl.getUniformLocation(program, 'u_scene'), 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

function mount(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return;
  const program = gl.createProgram();
  const scene = gl.createTexture();
  if (!program || !scene) return;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  const buffer = gl.createBuffer();
  if (!buffer) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, scene);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  const sceneImage = new Image();
  sceneImage.src = canvas.dataset.scene || '/assets/portfolio/luxury-facade.webp';
  const instance: GlassInstance = {
    canvas, gl, program, scene, sceneImage,
    resolution: gl.getUniformLocation(program, 'u_resolution'),
    sceneRect: gl.getUniformLocation(program, 'u_sceneRect'),
    pointer: gl.getUniformLocation(program, 'u_pointer'),
    resize: new ResizeObserver(() => draw(instance)),
  };
  mounted.add(instance);
  instance.resize.observe(canvas.parentElement || canvas);
  sceneImage.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, scene);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sceneImage);
    draw(instance);
  };
}

export function mountGlass() {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-glass]').forEach(mount);
  window.addEventListener('pointermove', (event) => {
    pointer = [event.clientX / Math.max(window.innerWidth, 1) - 0.5, 0.5 - event.clientY / Math.max(window.innerHeight, 1)];
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => mounted.forEach(draw));
  }, { passive: true });
  window.addEventListener('resize', () => mounted.forEach(draw), { passive: true });
}

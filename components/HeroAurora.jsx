"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

/*
 * Each curtain is a line of light that wanders across the sky. Its lower
 * edge is the brightest part, and rays stretch up from it and thin out,
 * which is what makes it read as an aurora and not as fog.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y);
}

// x: how bright, y: how far up the ray this point sits
vec2 curtain(vec2 uv, float seed, float base, float sway, float tall, float t) {
  // Rays lean a little, more so the higher they reach
  float x = uv.x + (uv.y - base) * 0.16 * sin(seed * 2.1 + t * 0.21);
  // The sheet folds back on itself, bunching the rays together
  float fold = x + 0.2 * (noise(vec2(x * 1.7 + seed, t * 0.16)) - 0.5);

  float edge = base
    + sway * (noise(vec2(fold * 1.3 + seed * 3.7, t * 0.13)) - 0.5)
    + sway * 0.3 * (noise(vec2(fold * 3.6 - seed, t * 0.2)) - 0.5);

  float rays = 0.5 * noise(vec2(fold * 9.0 + seed * 9.0, t * 0.34))
             + 0.32 * noise(vec2(fold * 24.0 - seed * 5.0, t * 0.5))
             + 0.18 * noise(vec2(fold * 58.0 + seed, t * 0.6));
  float height = tall * (0.45 + 0.95 * rays);

  float up = uv.y - edge;
  float body = smoothstep(-0.055, 0.025, up) * exp(-max(up, 0.0) / height);
  // Whole stretches of the curtain dim and return
  float drift = smoothstep(0.2, 0.75, noise(vec2(x * 1.15 + seed * 6.0, t * 0.11)));

  return vec2(body * (0.12 + 1.5 * rays * rays + 0.3 * rays) * (0.12 + 0.88 * drift), clamp(up / (height * 2.4), 0.0, 1.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  // Keep the folds one size on any screen, so phones see fewer of them
  vec2 sky = vec2((uv.x - 0.5) * clamp(size.x / size.y, 0.62, 2.0) + 3.0, uv.y);

  vec3 low = vec3(0.36, 0.86, 0.24);
  vec3 high = vec3(0.05, 0.46, 0.27);

  // A phone's hero is a tall stack, so the curtains hang higher in it
  float tower = smoothstep(1.0, 0.5, size.x / size.y);

  vec2 a = curtain(sky, 1.3, 0.28 + 0.16 * tower, 0.32, 0.20, time);
  vec2 b = curtain(sky, 4.7, 0.13 + 0.04 * tower, 0.22, 0.17, time * 1.15 + 20.0);
  vec2 c = curtain(sky, 8.2, 0.46 + 0.10 * tower, 0.36, 0.15, time * 0.85 + 50.0);

  vec3 light = mix(low, high, a.y) * a.x * (0.62 + 0.25 * tower)
             + mix(low, high, b.y) * b.x * 0.44
             + mix(low, high, c.y) * c.x * (0.26 + 0.3 * tower);

  // The light the curtains throw along the horizon
  light += vec3(0.10, 0.34, 0.09) * exp(-uv.y * 5.5) * 0.28;

  light *= 1.0 - smoothstep(0.66, 1.0, uv.y);
  light = 1.0 - exp(-light * 1.25);
  // A grain finer than one colour step, so the dark falloff never bands
  light += (hash(gl_FragCoord.xy) - 0.5) / 255.0;

  gl_FragColor = vec4(light, clamp(max(light.g, 0.0), 0.0, 1.0));
}
`;

const FRAME = 1000 / 30;
const MAX_WIDTH = 720;

function build(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  // One triangle that covers the whole canvas
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  return {
    size: gl.getUniformLocation(program, "size"),
    time: gl.getUniformLocation(program, "time"),
  };
}

/**
 * Northern lights behind the hero.
 *
 * Drawn small and stretched up by CSS: the light is soft anyway, and it
 * keeps the cost low. It only runs while the hero is on screen, and holds
 * a single still frame for reduced motion or a machine without a real GPU.
 * Without WebGL the CSS glow underneath carries the hero on its own.
 */
export default function HeroAurora() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const options = { alpha: true, antialias: false, depth: false, powerPreference: "low-power" };
    let still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let gl = canvas.getContext("webgl", { ...options, failIfMajorPerformanceCaveat: true });
    if (!gl) {
      still = true;
      gl = canvas.getContext("webgl", options);
    }
    const uniforms = gl && build(gl);
    if (!uniforms) return;

    let frame = 0;
    let last = 0;
    let clock = 12;

    const draw = () => {
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, clock);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const passed = now - last;
      if (passed < FRAME - 2) return;
      last = now;
      // Capped, so coming back to the tab never jumps the sky forward
      clock += Math.min(passed, 100) / 1000;
      draw();
    };

    const play = () => {
      if (still || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const scale = Math.min(1, MAX_WIDTH / Math.max(width, height));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
      canvas.classList.add("is-lit");
    });
    resize.observe(canvas);

    const seen = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? play() : pause()
    );
    seen.observe(canvas);

    const onLost = () => {
      pause();
      still = true;
      canvas.classList.remove("is-lit");
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      pause();
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);

  return <canvas className="hero-aurora" ref={ref} aria-hidden="true" />;
}

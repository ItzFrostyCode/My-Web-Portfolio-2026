"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";

/**
 * Slow, flowing green "liquid" gradient (macOS-wallpaper style), drawn with a tiny
 * WebGL shader. Renders at half resolution (it's all soft color, so nobody can tell)
 * and only animates while on screen. Moving the cursor over it pushes the liquid aside
 * and sends soft "impact" shockwaves outward (a click makes a bigger one).
 * Reduced-motion users get a single still frame with no interaction.
 * If WebGL isn't available, the CSS gradient on the wrapper shows instead.
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_fade;
uniform float u_ribbon; // highlight strength (softer in dark mode)
uniform float u_clock;
uniform vec3 u_pale;
uniform vec3 u_mint;
uniform vec3 u_green;
uniform vec3 u_deep;
uniform vec3 u_aqua;
uniform vec3 u_mouse;   // xy = cursor in uv, z = hover strength 0..1
uniform vec4 u_imp[6];  // xy = impact point, z = start clock, w = strength

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  // 3 octaves = big, silky shapes (more octaves look marbled/noisy)
  for (int i = 0; i < 3; i++) { v += a * noise(p); p = r * p * 1.9; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 asp = vec2(u_res.x / u_res.y, 1.0);

  // Cursor interaction: the liquid gets pushed away from the pointer,
  // and every "impact" sends a soft shockwave rolling outward.
  vec2 disp = vec2(0.0);
  vec2 dm = (uv - u_mouse.xy) * asp;
  float dl = length(dm);
  disp += (dm / (dl + 1e-4)) * u_mouse.z * 0.09 * exp(-dl * dl * 14.0);
  float glow = u_mouse.z * exp(-dl * dl * 22.0) * 0.06;
  for (int i = 0; i < 6; i++) {
    vec4 im = u_imp[i];
    float age = u_clock - im.z;
    if (im.w > 0.0 && age > 0.0 && age < 2.6) {
      vec2 dv = (uv - im.xy) * asp;
      float d = length(dv);
      float front = age * 0.42;
      float ring = exp(-pow((d - front) * 7.0, 2.0)) * exp(-age * 1.7) * im.w;
      disp += (dv / (d + 1e-4)) * ring * 0.16;
      glow += ring * 0.09;
    }
  }

  // Size the pattern to the card's shorter side, so tall phone cards still show folds & highlights.
  vec2 p = (uv * asp + disp) * 0.78 * max(1.0, 1.0 / asp.x);
  float t = u_time * 0.06;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 1.9 * q + vec2(1.7, 9.2) + t * 1.6),
                fbm(p + 1.9 * q + vec2(8.3, 2.8) - t * 1.2));
  float f = fbm(p + 1.8 * r);

  vec3 pale  = u_pale;
  vec3 mint  = u_mint;
  vec3 green = u_green;
  vec3 deep  = u_deep;
  vec3 aqua  = u_aqua;

  // Smooth fbm has a narrow range, so the colour steps are tighter for clear contrast.
  vec3 col = mix(pale, mint, smoothstep(0.22, 0.52, f));
  col = mix(col, green, smoothstep(0.52, 0.80, length(q) * 0.95));
  col = mix(col, deep, smoothstep(0.30, 0.52, r.x * f * 1.7));
  col = mix(col, aqua, smoothstep(0.55, 0.85, r.y) * 0.3);

  // Silky light ribbons along the folds — thin bright core with a soft glow around it.
  float band = abs(sin((f + r.x * 0.55) * 3.4));
  col += (pow(1.0 - band, 14.0) * 0.32 + pow(1.0 - band, 4.0) * 0.08) * u_ribbon;
  col += glow;

  // Light toward the left so text stays readable — a pale, solid tint (not see-through),
  // deepening into full colour on the right, like the reference.
  float m = mix(0.12, 1.0, smoothstep(0.08, 0.78, uv.x));
  vec3 tint = mix(pale, mint, 0.22);
  col = mix(tint, col, mix(1.0, m, u_fade));

  gl_FragColor = vec4(col, 1.0);
}`;

/** Color sets: [pale, soft, main, deep, accent] as 0–1 RGB. */
const PALETTES = {
  green: [
    [0.93, 0.98, 0.95],
    [0.6, 0.905, 0.725],
    [0.18, 0.76, 0.43],
    [0.02, 0.52, 0.29],
    [0.42, 0.85, 0.79],
  ],
  // Soft, full-coverage greens: light enough for dark text on top, no fade needed.
  mint: [
    [0.88, 0.965, 0.91],
    [0.74, 0.925, 0.8],
    [0.56, 0.86, 0.67],
    [0.4, 0.79, 0.56],
    [0.68, 0.91, 0.86],
  ],
  // Dark mode versions: deep, rich colours so light text on top stays readable.
  greenDark: [
    [0.05, 0.1, 0.075],
    [0.07, 0.2, 0.13],
    [0.08, 0.36, 0.2],
    [0.13, 0.55, 0.31],
    [0.05, 0.3, 0.28],
  ],
  mintDark: [
    [0.05, 0.1, 0.075],
    [0.07, 0.2, 0.13],
    [0.08, 0.36, 0.2],
    [0.13, 0.55, 0.31],
    [0.05, 0.3, 0.28],
  ],
  pastelDark: [
    [0.045, 0.06, 0.07],
    [0.07, 0.17, 0.12],
    [0.07, 0.15, 0.27],
    [0.27, 0.22, 0.07],
    [0.16, 0.12, 0.28],
  ],
  // Light & airy: mint, sky blue and butter yellow.
  pastel: [
    [0.975, 0.985, 0.965],
    [0.8, 0.94, 0.85],
    [0.74, 0.87, 0.98],
    [0.99, 0.93, 0.7],
    [0.86, 0.84, 0.98],
  ],
} as const;

type Props = {
  /** "green" (default), "mint" (soft full greens) or "pastel" (light green, blue & yellow). Dark mode picks the dark set. */
  palette?: "green" | "mint" | "pastel";
  className?: string;
  /** Fade to near-white on the left side (for text over the gradient). */
  fadeLeft?: boolean;
  paused?: boolean;
};

export function LiquidGradient({ className = "", fadeLeft = false, paused = false, palette = "green" }: Props) {
  const dark = useTheme() === "dark";
  const colors: keyof typeof PALETTES = dark ? `${palette}Dark` : palette;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Colours live in a ref so switching light/dark only swaps uniforms — the WebGL
  // context is created once. (Re-creating it on the same canvas after loseContext()
  // fails, which used to drop the animation back to the static CSS fallback.)
  const colorsRef = useRef(colors);
  const redrawRef = useRef<() => void>(() => {});
  useEffect(() => {
    colorsRef.current = colors;
    redrawRef.current();
  }, [colors]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    canvas.style.display = "";
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uFade = gl.getUniformLocation(prog, "u_fade");
    const uRibbon = gl.getUniformLocation(prog, "u_ribbon");
    const uClock = gl.getUniformLocation(prog, "u_clock");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uImp = gl.getUniformLocation(prog, "u_imp");
    gl.uniform1f(uFade, fadeLeft ? 1 : 0);
    const colorLocs = (["u_pale", "u_mint", "u_green", "u_deep", "u_aqua"] as const).map((name) =>
      gl.getUniformLocation(prog, name)
    );
    let appliedColors = "";
    const applyColors = () => {
      if (appliedColors === colorsRef.current) return;
      appliedColors = colorsRef.current;
      gl.uniform1f(uRibbon, colorsRef.current.endsWith("Dark") ? 0.45 : 1);
      PALETTES[colorsRef.current].forEach(([r, g, b], i) => gl.uniform3f(colorLocs[i], r, g, b));
    };

    // Pointer state (uv space, y up like gl_FragCoord).
    const t0 = performance.now();
    const clock = () => (performance.now() - t0) / 1000;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, s: 0, ts: 0 };
    const impacts = new Float32Array(6 * 4);
    let nextImpact = 0;
    let lastImpact = { x: -1, y: -1, at: -10 };
    const addImpact = (x: number, y: number, strength: number) => {
      impacts.set([x, y, clock(), strength], nextImpact * 4);
      nextImpact = (nextImpact + 1) % 6;
      lastImpact = { x, y, at: clock() };
    };
    const toUv = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      return { x, y, inside: x >= 0 && x <= 1 && y >= 0 && y <= 1, aspect: r.width / r.height };
    };
    const onMove = (e: PointerEvent) => {
      const { x, y, inside, aspect } = toUv(e);
      mouse.ts = inside ? 1 : 0;
      if (!inside) return;
      mouse.tx = x;
      mouse.ty = y;
      // Moving across the surface drops a gentle impact every so often.
      const moved = Math.hypot((x - lastImpact.x) * aspect, y - lastImpact.y);
      if (moved > 0.16 && clock() - lastImpact.at > 0.12) addImpact(x, y, 0.55);
    };
    const onDown = (e: PointerEvent) => {
      const { x, y, inside } = toUv(e);
      if (inside) addImpact(x, y, 1.1);
    };

    const resize = () => {
      // Half resolution is plenty on big cards; small (phone) cards render sharp at full size.
      const SCALE = canvas.clientWidth < 640 ? 1 : 0.5;
      const w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      // Portrait cards (phones) get a lighter fade — text spans the full width there.
      gl.uniform1f(uFade, fadeLeft ? (w < h ? 0.5 : 1) : 0);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Start somewhere interesting rather than t=0.
    // Random starting point (wide range) so the light highlight lands somewhere different each visit.
    let time = Math.random() * 600;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const draw = () => {
      resize();
      applyColors();
      gl.uniform1f(uTime, time);
      gl.uniform1f(uClock, clock());
      gl.uniform3f(uMouse, mouse.x, mouse.y, mouse.s);
      gl.uniform4fv(uImp, impacts);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pausedRef.current) time += dt;
      const k = 1 - Math.exp(-dt * 6);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      mouse.s += (mouse.ts - mouse.s) * (1 - Math.exp(-dt * 3));
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf || reduced) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    draw();
    // Theme switched while not animating (off-screen / reduced motion) → repaint once.
    redrawRef.current = () => {
      if (!raf) draw();
    };

    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (!raf) draw();
    });
    ro.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      redrawRef.current = () => {};
      // No loseContext() here: a lost context can't be re-acquired on this same canvas
      // if the component re-mounts; the browser frees it when the canvas goes away.
    };
  }, [fadeLeft]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background:
          dark
            ? "radial-gradient(60% 80% at 70% 40%, #155c33 0%, transparent 60%), linear-gradient(100deg, #0c1612 20%, #12301f 60%, #0f3a35 100%)"
            : palette === "mint"
            ? "radial-gradient(60% 80% at 70% 40%, #8fdcab 0%, transparent 60%), radial-gradient(50% 70% at 20% 80%, #b9eccb 0%, transparent 60%), linear-gradient(100deg, #dff6e7 10%, #bdecce 60%, #ade8db 100%)"
            : palette === "pastel"
            ? "radial-gradient(60% 80% at 25% 30%, #cdf0d9 0%, transparent 60%), radial-gradient(50% 70% at 80% 70%, #fdeeb3 0%, transparent 60%), linear-gradient(100deg, #f6faf5 10%, #bddef9 60%, #dcd6fa 100%)"
            : "radial-gradient(60% 80% at 75% 40%, #4ad581 0%, transparent 60%), radial-gradient(50% 70% at 95% 90%, #0a9952 0%, transparent 60%), linear-gradient(100deg, #f3fbf6 20%, #b8eecb 60%, #8be3d5 100%)",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

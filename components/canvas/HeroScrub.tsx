"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media } from "@/content/media";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 96;
/** How long to wait for metadata before handing the file to the real <video> element. */
const PROBE_TIMEOUT_MS = 20000;
/** A single seek that takes longer than this means the network can't feed frame extraction. */
const SEEK_TIMEOUT_MS = 5000;
/** If the first few frames average slower than this, extraction would take too long. */
const MAX_AVG_FRAME_MS = 250;
/** Fetching just the (faststart) metadata taking longer than this means high latency:
 *  96 sequential seeks would each pay it, so skip extraction entirely. */
const MAX_PROBE_MS = 800;

type Mode = "loading" | "frames" | "video" | "fallback";

interface HeroScrubProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Scroll-scrubbed hero orbit.
 * Source priority: local /media/hero-orbit.mp4 → hosted CDN URL.
 * Render priority:
 *  1. "frames"  — extract 96 frames to ImageBitmaps, scrub with cross-fade
 *                 interpolation (requires CORS-readable video).
 *  2. "video"   — seek-scrubbed <video> element (works without CORS).
 *  3. "fallback" — nothing to do: the server-rendered poster frame (in Hero) stays visible.
 *
 * Slow / high-latency networks: nothing here gives up on the video. A stalled probe or
 * extraction degrades to seek-scrub <video> mode (which keeps downloading and fades in
 * once it has a frame), and abandoned probe downloads are aborted so they don't compete
 * with the rest of the page for bandwidth.
 */
export function HeroScrub({ triggerRef }: HeroScrubProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const framesRef = useRef<ImageBitmap[]>([]);
  const progress = useRef({ value: 0, smoothed: 0 });
  const [mode, setMode] = useState<Mode>("loading");
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  // 1) Resolve a playable source, then try frame extraction.
  // On mobile / iOS we skip straight to video-seek mode because:
  //  • iOS ignores preload="auto" (needs user gesture)
  //  • crossOrigin on same-origin video taints the canvas
  //  • createImageBitmap is unreliable on older WebKit
  useEffect(() => {
    let cancelled = false;
    const probes = new Set<HTMLVideoElement>();
    const sources = [media.heroOrbit.local, media.heroOrbit.remote].filter(Boolean);

    /** Returns true if we should skip the canvas/frame path and go straight to video. */
    const isMobileOrIOS = () => {
      if (typeof navigator === "undefined") return false;
      return (
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) // iPadOS
      );
    };

    /** Stop a probe element's download and free its decoder. */
    const release = (v: HTMLVideoElement) => {
      probes.delete(v);
      v.onloadedmetadata = null;
      v.onerror = null;
      v.removeAttribute("src");
      v.load();
    };

    /** True on 2g/3g or Data Saver, where 96 sequential seeks would crawl. */
    const isSlowConnection = () => {
      const c = (navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }).connection;
      return Boolean(c?.saveData) || ["slow-2g", "2g", "3g"].includes(c?.effectiveType ?? "");
    };

    const probe = (src: string, withCors: boolean) =>
      new Promise<HTMLVideoElement>((resolve, reject) => {
        const v = document.createElement("video");
        probes.add(v);
        if (withCors) v.crossOrigin = "anonymous";
        v.muted = true;
        v.playsInline = true;
        v.preload = "metadata"; // "metadata" is respected by iOS; "auto" is not
        // Metadata can be slow (high latency) or, on iOS, never fire. Reject with "timeout"
        // so the caller can fall back to the real <video> element instead of giving up.
        const timer = setTimeout(() => { release(v); reject(new Error("timeout")); }, PROBE_TIMEOUT_MS);
        v.onloadedmetadata = () => { clearTimeout(timer); resolve(v); };
        v.onerror = () => { clearTimeout(timer); release(v); reject(new Error("unreachable")); };
        v.src = src;
      });

    const extract = async (video: HTMLVideoElement) => {
      const duration = video.duration;
      const off = document.createElement("canvas");
      const targetW = Math.min(1600, video.videoWidth || 1600);
      const scale = targetW / (video.videoWidth || targetW);
      off.width = targetW;
      off.height = Math.round((video.videoHeight || 900) * scale);
      const octx = off.getContext("2d")!;
      const frames: ImageBitmap[] = [];
      const started = performance.now();
      try {
        for (let i = 0; i < FRAME_COUNT; i++) {
          if (cancelled) { frames.forEach((f) => f.close()); return null; }
          const t = (i / (FRAME_COUNT - 1)) * Math.max(duration - 0.05, 0);
          await seek(video, t, SEEK_TIMEOUT_MS); // rejects if the network stalls
          octx.drawImage(video, 0, 0, off.width, off.height);
          frames.push(await createImageBitmap(off)); // throws if canvas is tainted
          // High latency: each seek is a round trip. If the first frames are slow, bail
          // to seek-scrub video mode rather than spending a minute extracting.
          if (i === 2 && (performance.now() - started) / 3 > MAX_AVG_FRAME_MS) {
            throw new Error("slow-extraction");
          }
        }
      } catch (err) {
        frames.forEach((f) => f.close());
        throw err;
      }
      return frames;
    };

    (async () => {
      // Mobile/iOS and slow connections skip frame extraction and scrub the <video> directly.
      const mobile = isMobileOrIOS() || isSlowConnection();

      for (const src of sources) {
        // On mobile: skip canvas/frame extraction entirely — go straight to video seek.
        if (mobile) {
          try {
            await probe(src, false); // no crossOrigin needed for video element
            if (!cancelled) {
              setVideoSrc(src);
              setMode("video");
              return;
            }
          } catch (err) {
            // Slow, not broken: let the real <video> element keep loading it.
            if (!cancelled && (err as Error).message === "timeout") {
              setVideoSrc(src);
              setMode("video");
              return;
            }
            // unreachable → try next source
          }
          continue;
        }

        // Desktop: try full frame extraction first.
        try {
          const probeStart = performance.now();
          const video = await probe(src, true);
          if (performance.now() - probeStart > MAX_PROBE_MS) {
            // High latency: go straight to seek-scrub <video> (no wasted extraction traffic).
            release(video);
            if (!cancelled) {
              setVideoSrc(src);
              setMode("video");
              return;
            }
            continue;
          }
          try {
            const frames = await extract(video);
            if (frames && !cancelled) {
              framesRef.current = frames;
              setMode("frames");
              return;
            }
          } catch {
            // CORS-tainted, bitmap failure, stalled seek or slow network → seek-scrub video
            if (!cancelled) {
              setVideoSrc(src);
              setMode("video");
              return;
            }
          } finally {
            release(video);
          }
        } catch (err) {
          // Metadata too slow → hand over to the real <video>; unreachable → try next source
          if (!cancelled && (err as Error).message === "timeout") {
            setVideoSrc(src);
            setMode("video");
            return;
          }
        }
      }
      if (!cancelled) setMode("fallback");
    })();

    return () => {
      cancelled = true;
      probes.forEach(release);
      framesRef.current.forEach((f) => f.close());
      framesRef.current = [];
    };
  }, []);

  // 2) Scroll progress binding.
  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const st = ScrollTrigger.create({
      trigger,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current.value = self.progress;
      },
    });
    return () => st.kill();
  }, [triggerRef]);

  // 3) Draw loop for frames mode. The ambient CSS layer covers loading/fallback,
  // so this only ever needs to paint once real frames exist.
  useEffect(() => {
    if (mode !== "frames") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    const draw = () => {
      progress.current.smoothed +=
        (progress.current.value - progress.current.smoothed) * 0.14;
      const frames = framesRef.current;
      const { width: w, height: h } = canvas;

      if (frames.length > 1) {
        const exact = progress.current.smoothed * (frames.length - 1);
        const i = Math.floor(exact);
        const frac = exact - i;
        const a = frames[Math.min(i, frames.length - 1)];
        const b = frames[Math.min(i + 1, frames.length - 1)];
        const scale = Math.max(w / a.width, h / a.height);
        const dw = a.width * scale;
        const dh = a.height * scale;
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.drawImage(a, dx, dy, dw, dh);
        if (frac > 0.01 && b !== a) {
          ctx.globalAlpha = frac;
          ctx.drawImage(b, dx, dy, dw, dh);
          ctx.globalAlpha = 1;
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [mode]);

  // 3b) Fade the real content in smoothly once it's ready, instead of popping in.
  // Frames are decoded already; a <video> only reveals once it has a frame to show
  // (onLoadedData below), so slow networks keep the poster instead of a black box.
  useEffect(() => {
    if (mode === "frames") {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }
    if (mode === "video") {
      const v = videoElRef.current;
      if (v && v.readyState >= 2) setRevealed(true); // already loaded (e.g. from cache)
    }
  }, [mode]);

  // 4) Seek loop for video mode (no CORS needed).
  useEffect(() => {
    if (mode !== "video") return;
    const v = videoElRef.current;
    if (!v) return;
    let rafId = 0;

    const startLoop = () => {
      const tick = () => {
        progress.current.smoothed +=
          (progress.current.value - progress.current.smoothed) * 0.14;
        if (v.duration && Number.isFinite(v.duration)) {
          const t = progress.current.smoothed * Math.max(v.duration - 0.05, 0);
          if (Math.abs(v.currentTime - t) > 0.033) v.currentTime = t;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    // On iOS the video element may not have metadata yet when this effect runs.
    // Wait for it if needed, otherwise start immediately.
    if (v.readyState >= 1 && Number.isFinite(v.duration)) {
      startLoop();
    } else {
      v.addEventListener("loadedmetadata", startLoop, { once: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      v.removeEventListener("loadedmetadata", startLoop);
    };
  }, [mode]);

  return (
    <div className="absolute inset-0">
      {/* Poster + ambient backdrop live in <Hero> so they're server-rendered; this layer
          only holds the video/canvas that fades in over them. */}
      {mode === "video" && videoSrc ? (
        <video
          ref={videoElRef}
          src={videoSrc}
          muted
          playsInline
          // webkit-playsinline is needed for older iOS (pre-10) in-browser playback
          {...({ "webkit-playsinline": "true" } as Record<string, string>)}
          // "auto" lets the browser keep downloading the whole file, so seeks while scrubbing
          // hit the buffer instead of making a network round trip each time.
          preload="auto"
          onLoadedData={() => setRevealed(true)}
          aria-hidden
          tabIndex={-1}
          className={cn(
            "will-transform absolute inset-0 h-full w-full object-cover object-[center_20%] sm:object-center opacity-0 transition-opacity duration-[1400ms] ease-out",
            revealed && "opacity-100"
          )}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden
          tabIndex={-1}
          className={cn(
            "will-transform absolute inset-0 h-full w-full object-cover object-[center_20%] sm:object-center opacity-0 transition-opacity duration-[1400ms] ease-out",
            revealed && "opacity-100"
          )}
        />
      )}
    </div>
  );
}

function seek(video: HTMLVideoElement, time: number, timeoutMs: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      clearTimeout(timer);
      video.removeEventListener("seeked", onSeeked);
    };
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("seek-timeout"));
    }, timeoutMs);
    video.addEventListener("seeked", onSeeked);
    video.currentTime = time;
  });
}

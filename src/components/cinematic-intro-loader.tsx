import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { REAL_PHOTOS } from "../lib/bakery-data";

// Finished guard so SPA route returns don't replay after full completion or Skip
let globalIntroHasFinished = false;

interface CinematicIntroLoaderProps {
  onComplete: () => void;
}

export function CinematicIntroLoader({ onComplete }: CinematicIntroLoaderProps) {
  const [isFinished, setIsFinished] = useState(() => {
    if (globalIntroHasFinished) return true;
    if (typeof window !== "undefined" && (window as any).__KARSHNI_INTRO_DONE__) {
      return true;
    }
    return false;
  });

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const hasTriggeredDismissRef = useRef(false);
  const originalOverflowRef = useRef<string>("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropPhotoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const haloGlowRef = useRef<HTMLDivElement>(null);
  const orbitalRingRef = useRef<HTMLDivElement>(null);
  const outerFrameRef = useRef<HTMLDivElement>(null);
  const topEyebrowRef = useRef<HTMLDivElement>(null);
  const bottomFooterRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const crestLinerRef = useRef<SVGGElement>(null);
  const crestSwirlRef = useRef<SVGGElement>(null);
  const crestCrownRef = useRef<SVGGElement>(null);
  const karshniRef = useRef<HTMLSpanElement>(null);
  const bakersRef = useRef<HTMLSpanElement>(null);
  const taglineLineLeftRef = useRef<HTMLSpanElement>(null);
  const taglineTextRef = useRef<HTMLSpanElement>(null);
  const taglineLineRightRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const finalizeAndUnmount = () => {
    if (hasTriggeredDismissRef.current) return;
    hasTriggeredDismissRef.current = true;
    globalIntroHasFinished = true;

    if (typeof window !== "undefined") {
      (window as any).__KARSHNI_INTRO_DONE__ = true;
    }

    const targetEl = document.getElementById("header-brand-logo");
    if (targetEl) {
      targetEl.style.opacity = "1";
    }

    document.body.style.overflow = originalOverflowRef.current || "";
    if (overlayRef.current) {
      overlayRef.current.style.display = "none";
    }
    setIsFinished(true);
    onCompleteRef.current?.();
  };

  // High-DPI Floating 24K Gold Bokeh Canvas Particles
  useEffect(() => {
    if (typeof window === "undefined" || isFinished || globalIntroHasFinished) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupCanvas();
    window.addEventListener("resize", setupCanvas);

    const count = width < 768 ? 36 : 58;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.4 + 0.7,
      vy: -(Math.random() * 0.42 + 0.14),
      vx: (Math.random() - 0.5) * 0.22,
      baseAlpha: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.024 + 0.012,
    }));

    let tick = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.72 + Math.sin(tick * p.pulseSpeed + p.phase) * 0.28;
        const alpha = Math.max(0.08, Math.min(0.92, p.baseAlpha * twinkle));

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
        grad.addColorStop(0, `rgba(255, 240, 194, ${alpha})`);
        grad.addColorStop(0.45, `rgba(223, 192, 133, ${alpha * 0.72})`);
        grad.addColorStop(1, "rgba(223, 192, 133, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", setupCanvas);
    };
  }, [isFinished]);

  // Master Choreography Timeline (~6.8 seconds total, unhurried & StrictMode-safe)
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (
      globalIntroHasFinished ||
      (window as any).__KARSHNI_INTRO_DONE__ ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finalizeAndUnmount();
      return;
    }

    let isCancelled = false;
    let activeFlightTween: gsap.core.Tween | null = null;
    let fadeChromeTween: gsap.core.Tween | null = null;
    let fadeOverlayTween: gsap.core.Tween | null = null;
    let timeline: gsap.core.Timeline | null = null;

    originalOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        timeline?.kill();
        activeFlightTween?.kill();
        fadeChromeTween?.kill();
        fadeOverlayTween?.kill();
        finalizeAndUnmount();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const ctx = gsap.context(() => {
      // Set crisp initial states before first visible frame
      gsap.set(backdropPhotoRef.current, { scale: 1.08, opacity: 0 });
      gsap.set(haloGlowRef.current, { scale: 0.45, opacity: 0 });
      gsap.set(orbitalRingRef.current, { scale: 0.72, opacity: 0, rotation: -35 });
      gsap.set(outerFrameRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(topEyebrowRef.current, { opacity: 0, y: -14, letterSpacing: "0.42em" });
      gsap.set(bottomFooterRef.current, { opacity: 0, y: 14 });
      gsap.set(progressFillRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(skipBtnRef.current, { opacity: 0, y: 10 });

      gsap.set(crestRef.current, { scale: 0.82, opacity: 0 });
      gsap.set(crestLinerRef.current, { y: 10, opacity: 0 });
      gsap.set(crestSwirlRef.current, { y: -8, scale: 0.85, opacity: 0, transformOrigin: "center bottom" });
      gsap.set(crestCrownRef.current, { scale: 0, opacity: 0, rotation: -20, transformOrigin: "27px 13.5px" });

      gsap.set(karshniRef.current, {
        opacity: 0,
        y: 10,
        clipPath: "inset(-18% 100% -18% 0%)",
      });
      gsap.set(bakersRef.current, {
        opacity: 0,
        x: -10,
        letterSpacing: "0.44em",
      });
      gsap.set(taglineTextRef.current, { opacity: 0, letterSpacing: "0.34em" });
      gsap.set([taglineLineLeftRef.current, taglineLineRightRef.current], {
        scaleX: 0,
        opacity: 0,
      });
      gsap.set(sheenRef.current, { xPercent: -140, opacity: 0 });

      // Ignite ambient backdrop & halo at t=0 immediately (no black pause while fonts settle)
      gsap.to(backdropPhotoRef.current, { opacity: 0.16, scale: 1.0, duration: 2.8, ease: "power2.out" });
      gsap.to(haloGlowRef.current, { scale: 1.15, opacity: 0.92, duration: 1.6, ease: "power2.out" });

      const startSequence = () => {
        if (isCancelled || hasTriggeredDismissRef.current) return;

        const tl = gsap.timeline();
        timeline = tl;

        // -------------------------------------------------------------
        // BEAT 1 (0.0s – 1.3s): Framing Chrome & Progress Bar
        // -------------------------------------------------------------
        tl.to(
          orbitalRingRef.current,
          { scale: 1, opacity: 0.55, rotation: 0, duration: 1.7, ease: "power2.out" },
          0
        )
          .to(
            outerFrameRef.current,
            { opacity: 1, scale: 1, duration: 1.15, ease: "power2.out" },
            0.1
          )
          .to(
            topEyebrowRef.current,
            { opacity: 1, y: 0, letterSpacing: "0.28em", duration: 1.05, ease: "power2.out" },
            0.25
          )
          .to(
            [bottomFooterRef.current, skipBtnRef.current],
            { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" },
            0.35
          )
          .to(
            progressFillRef.current,
            { scaleX: 1, duration: 5.2, ease: "none" },
            0.1
          );

        // -------------------------------------------------------------
        // BEAT 2 (0.45s – 2.0s): Layered Sculpted Crest Assembly
        // -------------------------------------------------------------
        tl.to(
          crestRef.current,
          { opacity: 1, scale: 1, duration: 0.85, ease: "power2.out" },
          0.45
        )
          .to(
            crestLinerRef.current,
            { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
            0.5
          )
          .to(
            crestSwirlRef.current,
            { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.4)" },
            0.85
          )
          .to(
            crestCrownRef.current,
            { scale: 1, opacity: 1, rotation: 0, duration: 0.75, ease: "back.out(1.9)" },
            1.2
          );

        // -------------------------------------------------------------
        // BEAT 3 (1.4s – 3.4s): Calligraphy Script & Tracking Reveal
        // -------------------------------------------------------------
        tl.to(
          karshniRef.current,
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(-18% 0% -18% 0%)",
            duration: 1.35,
            ease: "power2.inOut",
          },
          1.4
        )
          .to(
            bakersRef.current,
            {
              opacity: 1,
              x: 0,
              letterSpacing: "0.22em",
              duration: 1.15,
              ease: "power3.out",
            },
            2.0
          )
          .to(
            taglineTextRef.current,
            { opacity: 1, letterSpacing: "0.24em", duration: 1.0, ease: "power2.out" },
            2.5
          )
          .to(
            [taglineLineLeftRef.current, taglineLineRightRef.current],
            { scaleX: 1, opacity: 0.75, duration: 0.9, ease: "power2.out" },
            2.55
          );

        // -------------------------------------------------------------
        // BEAT 4 (3.4s – 5.35s): 2s Royal Showcase Hold & Gold Sheen Sweep
        // -------------------------------------------------------------
        tl.to(
          sheenRef.current,
          { opacity: 1, xPercent: 180, duration: 1.35, ease: "power2.inOut" },
          3.55
        );

        // -------------------------------------------------------------
        // BEAT 5 (5.35s – 6.75s): Smooth Dissolve & Zero-Warp Flight to Navbar
        // -------------------------------------------------------------
        tl.add(() => {
          if (isCancelled || hasTriggeredDismissRef.current) return;

          const targetEl = document.getElementById("header-brand-logo");
          const logoEl = logoWrapperRef.current;

          fadeChromeTween = gsap.to(
            [
              outerFrameRef.current,
              topEyebrowRef.current,
              bottomFooterRef.current,
              skipBtnRef.current,
              orbitalRingRef.current,
              haloGlowRef.current,
            ],
            {
              opacity: 0,
              duration: 0.45,
              ease: "power2.in",
            }
          );

          if (targetEl && logoEl) {
            const targetRect = targetEl.getBoundingClientRect();
            const currentRect = logoEl.getBoundingClientRect();

            const targetCenterX = targetRect.left + targetRect.width / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;
            const currentCenterX = currentRect.left + currentRect.width / 2;
            const currentCenterY = currentRect.top + currentRect.height / 2;

            const deltaX = targetCenterX - currentCenterX;
            const deltaY = targetCenterY - currentCenterY;

            const uniformScale = Math.min(
              targetRect.width / Math.max(currentRect.width, 1),
              targetRect.height / Math.max(currentRect.height, 1)
            );

            activeFlightTween = gsap.to(logoEl, {
              x: deltaX,
              y: deltaY,
              scale: uniformScale,
              duration: 1.35,
              ease: "power3.inOut",
              onComplete: () => {
                finalizeAndUnmount();
              },
            });

            fadeOverlayTween = gsap.to(overlayRef.current, {
              opacity: 0,
              duration: 1.05,
              ease: "power2.inOut",
              delay: 0.35,
            });
          } else {
            fadeOverlayTween = gsap.to(overlayRef.current, {
              opacity: 0,
              duration: 0.8,
              ease: "power2.inOut",
              onComplete: () => {
                finalizeAndUnmount();
              },
            });
          }
        }, 5.35);
      };

      const fontWait = document.fonts?.ready ?? Promise.resolve();
      const maxWait = new Promise<void>((resolve) => setTimeout(resolve, 400));
      void Promise.race([fontWait, maxWait]).then(startSequence);
    });

    return () => {
      isCancelled = true;
      window.removeEventListener("keydown", handleKeyDown);
      timeline?.kill();
      activeFlightTween?.kill();
      fadeChromeTween?.kill();
      fadeOverlayTween?.kill();
      ctx.revert();
      document.body.style.overflow = originalOverflowRef.current || "";
    };
  }, []);

  const handleSkip = () => {
    finalizeAndUnmount();
  };

  if (isFinished || globalIntroHasFinished) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] bg-[#0B0402] flex flex-col items-center justify-between overflow-hidden select-none pointer-events-auto"
      style={{
        background: "radial-gradient(circle at center, #261209 0%, #120703 62%, #070201 100%)",
      }}
      role="dialog"
      aria-label="Karshni Baker's Opening Presentation"
      aria-modal="true"
    >
      {/* 1. Soft Atelier Hero Texture Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={backdropPhotoRef}
          src={REAL_PHOTOS.hero}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover blur-[6px] opacity-0 will-change-transform"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(24,11,5,0.45) 0%, rgba(12,5,2,0.86) 65%, rgba(6,2,1,0.97) 100%)",
          }}
        />
      </div>

      {/* 2. Live 24K Gold Dust Canvas Layer */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full z-[2]" />

      {/* 3. Ambient Spotlight Halo & Orbital Hairline Ring */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-[3]">
        <div
          ref={haloGlowRef}
          className="w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] rounded-full bg-gradient-radial from-[#DFC085]/28 via-[#5E3822]/15 to-transparent blur-3xl will-change-transform"
        />
        <div
          ref={orbitalRingRef}
          className="absolute w-[290px] h-[290px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#DFC085]/18 shadow-[inset_0_0_50px_rgba(223,192,133,0.06)] will-change-transform"
        />
      </div>

      {/* 4. Subtle Architectural Gold Corner Frame */}
      <div
        ref={outerFrameRef}
        className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 z-[4] border border-[#C69A52]/20 rounded-2xl sm:rounded-3xl"
      >
        <span className="absolute -top-[1px] -left-[1px] w-5 h-5 border-t-2 border-l-2 border-[#DFC085] rounded-tl-xl" />
        <span className="absolute -top-[1px] -right-[1px] w-5 h-5 border-t-2 border-r-2 border-[#DFC085] rounded-tr-xl" />
        <span className="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b-2 border-l-2 border-[#DFC085] rounded-bl-xl" />
        <span className="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b-2 border-r-2 border-[#DFC085] rounded-br-xl" />
      </div>

      {/* 5. Top Eyebrow Location Crest */}
      <div
        ref={topEyebrowRef}
        className="relative z-10 pt-10 sm:pt-14 px-6 text-center pointer-events-none"
      >
        <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-serif uppercase text-[#DFC085]/85 tracking-[0.28em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFC085]" />
          <span>Baked With Love • Dinanagar</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFC085]" />
        </span>
      </div>

      {/* 6. Centered Morphable Brand Showcase (Matches Header BrandLogo Proportions 2:1) */}
      <div
        ref={logoWrapperRef}
        className="relative z-20 flex flex-col items-center justify-center px-4 will-change-transform pointer-events-none"
      >
        {/* Specular Light Sheen Sweeping Across Emblem */}
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
          <div
            ref={sheenRef}
            className="w-24 h-full bg-gradient-to-r from-transparent via-[#FFF7DF]/22 to-transparent -skew-x-12 will-change-transform"
          />
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Royal Artisan Cupcake Crest Emblem (3 Animated Layers) */}
          <div ref={crestRef} className="relative flex-shrink-0">
            <svg
              viewBox="0 0 54 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-14 h-14 xs:w-16 xs:h-16 sm:w-20 sm:h-20 drop-shadow-[0_4px_26px_rgba(223,192,133,0.58)]"
            >
              <circle cx="27" cy="27" r="22" fill="url(#introAmbientGlow)" opacity="0.65" />

              {/* Crown Sparkle Finial */}
              <g ref={crestCrownRef}>
                <path
                  d="M27 5L28.2 10.5C28.4 11.4 29.1 12.1 30 12.3L34.5 13.5L30 14.7C29.1 14.9 28.4 15.6 28.2 16.5L27 21L25.8 16.5C25.6 15.6 24.9 14.9 24 14.7L19.5 13.5L24 12.3C24.9 12.1 25.6 11.4 25.8 10.5L27 5Z"
                  fill="url(#introSparkleGradient)"
                />
                <circle cx="27" cy="13.5" r="1.5" fill="#FFFFFF" />
              </g>

              {/* Sculpted Buttercream Swirl Layers */}
              <g ref={crestSwirlRef}>
                <path
                  d="M20 18C22.5 15.5 31.5 15.5 34 18C37 20 38 23.5 36.5 26.5C33 27.5 21 27.5 17.5 26.5C16 23.5 17 20 20 18Z"
                  fill="url(#introGoldSwirlTop)"
                  filter="drop-shadow(0 2px 4px rgba(0,0,0,0.6))"
                />
                <path
                  d="M14.5 26.5C13 28.5 13.5 31.5 16 32.5C19.5 33.5 34.5 33.5 38 32.5C40.5 31.5 41 28.5 39.5 26.5C36.5 27.8 17.5 27.8 14.5 26.5Z"
                  fill="url(#introGoldSwirlMid)"
                />
                <path
                  d="M18 21.5C22.5 19.5 31.5 19.5 36 21.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <path
                  d="M20 25C24 23.5 30 23.5 34 25"
                  stroke="#FFF4DB"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </g>

              {/* Fluted Patisserie Cup Liner & Pleats */}
              <g ref={crestLinerRef}>
                <path
                  d="M15 32.5L18.5 47.5C18.8 48.5 19.8 49 21 49H33C34.2 49 35.2 48.5 35.5 47.5L39 32.5H15Z"
                  fill="url(#introCupLinerGradient)"
                  stroke="url(#introLinerBorderGradient)"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M19.5 33L21.5 48" stroke="url(#introRibGradient)" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M24.5 33L25.5 48.5" stroke="url(#introRibGradient)" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M29.5 33L28.5 48.5" stroke="url(#introRibGradient)" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M34.5 33L32.5 48" stroke="url(#introRibGradient)" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              <defs>
                <radialGradient id="introAmbientGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#DFC085" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#DFC085" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="introSparkleGradient" x1="19.5" y1="5" x2="34.5" y2="21" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="0.5" stopColor="#F5DFB0" />
                  <stop offset="1" stopColor="#DFC085" />
                </linearGradient>
                <linearGradient id="introGoldSwirlTop" x1="16" y1="15" x2="38" y2="27" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFF4DB" />
                  <stop offset="0.35" stopColor="#E6C280" />
                  <stop offset="0.75" stopColor="#DFC085" />
                  <stop offset="1" stopColor="#8A5324" />
                </linearGradient>
                <linearGradient id="introGoldSwirlMid" x1="14" y1="26" x2="40" y2="33" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F5DFB0" />
                  <stop offset="0.5" stopColor="#DFC085" />
                  <stop offset="1" stopColor="#7A451C" />
                </linearGradient>
                <linearGradient id="introCupLinerGradient" x1="15" y1="32" x2="39" y2="49" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2A1408" />
                  <stop offset="0.5" stopColor="#1B0C04" />
                  <stop offset="1" stopColor="#0F0502" />
                </linearGradient>
                <linearGradient id="introLinerBorderGradient" x1="15" y1="32" x2="39" y2="49" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFF0D0" />
                  <stop offset="0.5" stopColor="#DFC085" />
                  <stop offset="1" stopColor="#B97942" />
                </linearGradient>
                <linearGradient id="introRibGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#FFF3D4" />
                  <stop offset="0.7" stopColor="#DFC085" />
                  <stop offset="1" stopColor="#9B6636" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Brand Wordmark */}
          <div className="flex flex-col text-left justify-center">
            <div className="flex items-baseline gap-2 sm:gap-3 leading-none">
              <span
                ref={karshniRef}
                className="text-white text-[40px] xs:text-[48px] sm:text-[64px] md:text-[68px] font-normal tracking-wide whitespace-nowrap will-change-transform pr-2"
                style={{
                  fontFamily: "'Great Vibes', cursive, serif",
                  textShadow: "0 4px 24px rgba(0,0,0,0.95), 0 0 22px rgba(223,192,133,0.45)",
                }}
              >
                Karshni
              </span>
              <span
                ref={bakersRef}
                className="font-serif font-bold text-[22px] xs:text-[26px] sm:text-[36px] md:text-[40px] uppercase whitespace-nowrap animate-gold-shimmer-text will-change-transform"
                style={{
                  textShadow: "0 4px 16px rgba(0,0,0,0.85)",
                }}
              >
                Bakers
              </span>
            </div>

            <div className="mt-0.5 sm:mt-1 flex items-center gap-2 sm:gap-2.5 text-[13px] xs:text-[15px] sm:text-[18px] uppercase font-serif text-[#DFC085]/95 font-light drop-shadow">
              <span
                ref={taglineLineLeftRef}
                className="w-5 sm:w-8 h-[1px] bg-[#DFC085] inline-block origin-right"
              />
              <span ref={taglineTextRef} className="font-medium whitespace-nowrap">
                Haute Pâtisserie
              </span>
              <span
                ref={taglineLineRightRef}
                className="w-5 sm:w-8 h-[1px] bg-[#DFC085] inline-block origin-left"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 7. Bottom Artisanal Pacing Meter + Skip Button */}
      <div
        className="relative z-20 w-full max-w-md mx-auto px-7 sm:px-10 flex flex-col items-center gap-3.5"
        style={{ paddingBottom: "max(1.85rem, env(safe-area-inset-bottom))" }}
      >
        <div ref={bottomFooterRef} className="w-full flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-48 sm:w-64 h-[2px] rounded-full bg-white/15 overflow-hidden">
            <div
              ref={progressFillRef}
              className="w-full h-full bg-gradient-to-r from-[#A6783F] via-[#F7E3B4] to-[#DFC085] shadow-[0_0_10px_#DFC085] will-change-transform"
            />
          </div>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E6D2B8]/70 font-sans">
            Shree Ram Market • 100% Pure Butter Craft
          </span>
        </div>

        <button
          ref={skipBtnRef}
          type="button"
          onClick={handleSkip}
          className="text-[11px] uppercase tracking-[0.22em] font-serif text-[#DFC085]/85 hover:text-white transition-all px-4 sm:px-5 py-1.5 rounded-full border border-[#DFC085]/35 hover:border-[#DFC085]/85 bg-black/50 backdrop-blur-md cursor-pointer hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.7)]"
        >
          Skip Intro &rarr;
        </button>
      </div>
    </div>
  );
}

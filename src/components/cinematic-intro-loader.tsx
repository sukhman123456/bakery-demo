import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { REAL_PHOTOS } from "../lib/bakery-data";

const SESSION_STORAGE_KEY = "karshni_bakers_intro_seen_v2";

// In-memory lock within a single client session lifecycle
let hasIntroCompletedInMemory = false;

interface CinematicIntroLoaderProps {
  onComplete: () => void;
}

const BRAND_WORDS = ["KARSHNI", "BAKERS"] as const;
const TAGLINE_WORDS = ["BAKED", "WITH", "LOVE,", "MADE", "TO", "DELIGHT"] as const;

export function CinematicIntroLoader({ onComplete }: CinematicIntroLoaderProps) {
  const [isFinished, setIsFinished] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const hasDismissedRef = useRef(false);
  const originalOverflowRef = useRef<string>("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const roseGlowRef = useRef<HTMLDivElement>(null);
  const sunbeamRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stageContentRef = useRef<HTMLDivElement>(null);
  const topSealRef = useRef<HTMLDivElement>(null);

  const ringOuterRef = useRef<SVGSVGElement>(null);
  const ringInnerRef = useRef<SVGSVGElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const logoSheenRef = useRef<HTMLDivElement>(null);

  const dividerWrapRef = useRef<HTMLDivElement>(null);
  const ruleLeftRef = useRef<HTMLSpanElement>(null);
  const ruleRightRef = useRef<HTMLSpanElement>(null);
  const diamondRef = useRef<HTMLSpanElement>(null);

  const titleWrapRef = useRef<HTMLHeadingElement>(null);
  const subtitleRuleRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  const footerWrapRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const dismissIntro = () => {
    if (hasDismissedRef.current) return;
    hasDismissedRef.current = true;
    hasIntroCompletedInMemory = true;

    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
    } catch {
      // Ignore storage quota or private browsing errors
    }

    if (typeof window !== "undefined") {
      (window as any).__KARSHNI_INTRO_DONE__ = true;
    }

    const headerLogo = document.getElementById("header-brand-logo");
    if (headerLogo) {
      headerLogo.style.opacity = "1";
    }

    document.body.style.overflow = originalOverflowRef.current || "";
    setIsFinished(true);
    onCompleteRef.current?.();
  };

  // Subtle Sifted Flour & Champagne Gold Dust Particle Canvas (60 FPS)
  useEffect(() => {
    if (typeof window === "undefined" || isFinished) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const particleCount = width < 640 ? 34 : width < 1024 ? 46 : 60;

    interface FlourGoldParticle {
      x: number;
      y: number;
      size: number;
      vy: number;
      vx: number;
      driftPhase: number;
      driftSpeed: number;
      alpha: number;
      kind: "flour" | "gold" | "rose";
    }

    const particles: FlourGoldParticle[] = Array.from({ length: particleCount }, (_, idx) => {
      const mod = idx % 5;
      const kind: FlourGoldParticle["kind"] = mod === 0 || mod === 2 ? "gold" : mod === 4 ? "rose" : "flour";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: kind === "gold" ? Math.random() * 2.1 + 0.9 : kind === "rose" ? Math.random() * 1.8 + 0.8 : Math.random() * 3.4 + 1.5,
        vy: kind === "gold" ? -(Math.random() * 0.34 + 0.12) : Math.random() * 0.28 + 0.08,
        vx: (Math.random() - 0.5) * 0.22,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.018 + 0.009,
        alpha: kind === "gold" ? Math.random() * 0.55 + 0.25 : kind === "rose" ? Math.random() * 0.35 + 0.15 : Math.random() * 0.48 + 0.16,
        kind,
      };
    });

    let tick = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick * p.driftSpeed + p.driftPhase) * 0.16;

        if (p.y < -16) {
          p.y = height + 16;
          p.x = Math.random() * width;
        } else if (p.y > height + 16) {
          p.y = -16;
          p.x = Math.random() * width;
        }
        if (p.x < -16) p.x = width + 16;
        if (p.x > width + 16) p.x = -16;

        const pulse = 0.72 + Math.sin(tick * p.driftSpeed * 1.35 + p.driftPhase) * 0.28;
        const opacity = Math.max(0.08, Math.min(0.85, p.alpha * pulse));

        if (p.kind === "gold") {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
          g.addColorStop(0, `rgba(197, 164, 119, ${opacity})`);
          g.addColorStop(0.5, `rgba(216, 198, 178, ${opacity * 0.58})`);
          g.addColorStop(1, "rgba(197, 164, 119, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "rose") {
          const r = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.2);
          r.addColorStop(0, `rgba(201, 157, 145, ${opacity})`);
          r.addColorStop(0.6, `rgba(201, 157, 145, ${opacity * 0.35})`);
          r.addColorStop(1, "rgba(201, 157, 145, 0)");
          ctx.fillStyle = r;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const f = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.0);
          f.addColorStop(0, `rgba(255, 252, 246, ${opacity})`);
          f.addColorStop(0.6, `rgba(233, 223, 209, ${opacity * 0.55})`);
          f.addColorStop(1, "rgba(245, 239, 229, 0)");
          ctx.fillStyle = f;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isFinished]);

  // Single-Pass Atomic GSAP Choreography (Zero SSR Double-Flash)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || hasIntroCompletedInMemory || (window as any).__KARSHNI_INTRO_DONE__) {
      dismissIntro();
      return;
    }

    // Play once per browser session during navigation between pages;
    // still allows explicit reload (F5 / Ctrl+R) or ?intro=1 preview
    let skipBecauseSeen = false;
    try {
      const params = new URLSearchParams(window.location.search);
      const forceReplay = params.has("intro") || params.has("replay");
      const navEntries = performance.getEntriesByType?.("navigation") as PerformanceNavigationTiming[] | undefined;
      const navType = navEntries?.[0]?.type;
      const seenInSession = sessionStorage.getItem(SESSION_STORAGE_KEY) === "1";

      if (!forceReplay && seenInSession && navType !== "reload") {
        skipBecauseSeen = true;
      }
    } catch {
      skipBecauseSeen = false;
    }

    if (skipBecauseSeen) {
      dismissIntro();
      return;
    }

    let isCancelled = false;
    let mainTimeline: gsap.core.Timeline | null = null;

    originalOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Failsafe unlock timer so user can never be stuck on intro
    const failsafeTimer = window.setTimeout(() => {
      if (!hasDismissedRef.current) {
        mainTimeline?.kill();
        dismissIntro();
      }
    }, 8200);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        mainTimeline?.kill();
        dismissIntro();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const ctx = gsap.context(() => {
      const letterNodes = titleWrapRef.current?.querySelectorAll(".intro-brand-char") ?? [];
      const taglineWords = taglineRef.current?.querySelectorAll(".intro-tagline-word") ?? [];

      // Prepare crisp starting transforms while everything stays cleanly hidden (no flash)
      gsap.set(ambientGlowRef.current, { scale: 0.55, opacity: 0 });
      gsap.set(roseGlowRef.current, { scale: 0.65, opacity: 0 });
      gsap.set(sunbeamRef.current, { opacity: 0, scaleY: 0.6 });
      gsap.set(frameRef.current, { opacity: 0, scale: 0.985 });
      gsap.set(topSealRef.current, { opacity: 0, y: -10 });

      gsap.set(ringOuterRef.current, { opacity: 0, scale: 0.8, rotation: -30 });
      gsap.set(ringInnerRef.current, { opacity: 0, scale: 0.84, rotation: 25 });
      gsap.set(logoWrapRef.current, {
        opacity: 0,
        scale: 0.88,
        clipPath: "circle(12% at 50% 50%)",
      });
      gsap.set(logoSheenRef.current, { xPercent: -155, opacity: 0 });

      gsap.set([ruleLeftRef.current, ruleRightRef.current], { scaleX: 0, opacity: 0 });
      gsap.set(diamondRef.current, { scale: 0, opacity: 0, rotation: 45 });

      gsap.set(letterNodes, { opacity: 0, y: "105%" });
      gsap.set(subtitleRuleRef.current, { scaleX: 0, opacity: 0 });
      gsap.set(taglineWords, { opacity: 0, y: 8 });

      gsap.set(footerWrapRef.current, { opacity: 0, y: 10 });
      gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left center" });

      const beginChoreography = () => {
        if (isCancelled || hasDismissedRef.current) return;

        // Mark session seen once choreography genuinely launches so SPA returns won't replay
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
        } catch {
          // Ignore
        }

        const tl = gsap.timeline();
        mainTimeline = tl;

        // -----------------------------------------------------------
        // BEAT 1 (0.0s – 1.4s): Sunlit Ivory Center Light & Architectural Chrome
        // -----------------------------------------------------------
        tl.to(
          ambientGlowRef.current,
          { scale: 1.08, opacity: 1, duration: 1.65, ease: "power2.out" },
          0
        )
          .to(
            roseGlowRef.current,
            { scale: 1.02, opacity: 0.88, duration: 1.8, ease: "power2.out" },
            0.1
          )
          .to(
            sunbeamRef.current,
            { opacity: 0.55, scaleY: 1, duration: 1.7, ease: "power2.out" },
            0.15
          )
          .to(
            frameRef.current,
            { opacity: 1, scale: 1, duration: 1.15, ease: "power2.out" },
            0.15
          )
          .to(
            topSealRef.current,
            { opacity: 1, y: 0, duration: 0.95, ease: "power2.out" },
            0.35
          )
          .to(
            footerWrapRef.current,
            { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" },
            0.4
          )
          .to(
            progressBarRef.current,
            { scaleX: 1, duration: 4.85, ease: "power1.inOut" },
            0.25
          );

        // -----------------------------------------------------------
        // BEAT 2 (0.35s – 2.1s): Orbiting Filigree Rings & Seamless Iris Logo Reveal
        // -----------------------------------------------------------
        tl.to(
          ringOuterRef.current,
          { opacity: 0.72, scale: 1, rotation: 18, duration: 5.5, ease: "none" },
          0.3
        )
          .to(
            ringInnerRef.current,
            { opacity: 0.58, scale: 1, rotation: -16, duration: 5.5, ease: "none" },
            0.35
          )
          .to(
            logoWrapRef.current,
            {
              opacity: 1,
              scale: 1,
              clipPath: "circle(78% at 50% 50%)",
              duration: 1.55,
              ease: "power3.out",
            },
            0.4
          );

        // -----------------------------------------------------------
        // BEAT 3 (1.45s – 2.85s): Gold Filigree Divider & Hot-Foil Masked Letters
        // -----------------------------------------------------------
        tl.to(
          diamondRef.current,
          { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.7)" },
          1.35
        )
          .to(
            [ruleLeftRef.current, ruleRightRef.current],
            { scaleX: 1, opacity: 1, duration: 0.95, ease: "power2.out" },
            1.4
          )
          .to(
            letterNodes,
            {
              opacity: 1,
              y: "0%",
              duration: 0.68,
              stagger: 0.04,
              ease: "power3.out",
            },
            1.55
          );

        // -----------------------------------------------------------
        // BEAT 4 (2.3s – 4.7s): Champagne Gold Light Sweep & Word-by-Word Tagline
        // -----------------------------------------------------------
        tl.to(
          logoSheenRef.current,
          {
            opacity: 1,
            xPercent: 185,
            duration: 1.55,
            ease: "power2.inOut",
          },
          2.2
        )
          .to(
            subtitleRuleRef.current,
            { scaleX: 1, opacity: 0.85, duration: 0.75, ease: "power2.out" },
            2.35
          )
          .to(
            taglineWords,
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.09,
              ease: "power2.out",
            },
            2.45
          );

        // -----------------------------------------------------------
        // BEAT 5 (4.75s – 6.1s): Centerpiece Lift + Two-Panel Silk Curtain Unveil
        // -----------------------------------------------------------
        tl.to(
          stageContentRef.current,
          {
            opacity: 0,
            scale: 1.03,
            y: -14,
            duration: 0.75,
            ease: "power2.inOut",
          },
          4.75
        )
          .to(
            [frameRef.current, topSealRef.current, footerWrapRef.current, canvasRef.current],
            {
              opacity: 0,
              duration: 0.55,
              ease: "power2.in",
            },
            4.8
          )
          .to(
            curtainLeftRef.current,
            {
              xPercent: -102,
              duration: 1.05,
              ease: "power3.inOut",
            },
            5.0
          )
          .to(
            curtainRightRef.current,
            {
              xPercent: 102,
              duration: 1.05,
              ease: "power3.inOut",
            },
            5.0
          )
          .to(
            overlayRef.current,
            {
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
              onComplete: () => {
                dismissIntro();
              },
            },
            5.75
          );
      };

      // Synchronize fonts + logo image decode cleanly before firing frame 1
      const fontReady = document.fonts?.ready ?? Promise.resolve();
      const imgReady =
        logoImgRef.current && typeof logoImgRef.current.decode === "function"
          ? logoImgRef.current.decode().catch(() => undefined)
          : Promise.resolve();
      const timeoutGuard = new Promise<void>((resolve) => setTimeout(resolve, 420));

      void Promise.race([Promise.all([fontReady, imgReady]), timeoutGuard]).then(
        beginChoreography
      );
    });

    return () => {
      isCancelled = true;
      window.clearTimeout(failsafeTimer);
      window.removeEventListener("keydown", handleKeyDown);
      mainTimeline?.kill();
      ctx.revert();
      document.body.style.overflow = originalOverflowRef.current || "";
    };
  }, []);

  if (isFinished) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden select-none pointer-events-auto"
      role="dialog"
      aria-label="Welcome to Karshni Bakers"
      aria-modal="true"
    >
      {/* Split Warm Ivory Silk Curtain Backdrop Panels (part gracefully on exit) */}
      <div
        ref={curtainLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 140% 90% at 100% 44%, #FBF7F0 0%, #F5EFE5 52%, #E9DFD1 100%)",
        }}
      />
      <div
        ref={curtainRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 140% 90% at 0% 44%, #FBF7F0 0%, #F5EFE5 52%, #E9DFD1 100%)",
        }}
      />

      {/* Fine Patisserie Linen Weave Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(216,198,178,0.24) 3px, rgba(216,198,178,0.24) 4px), repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(216,198,178,0.2) 3px, rgba(216,198,178,0.2) 4px)",
        }}
      />

      {/* Luxury Fine Cotton Paper Grain Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.048] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperGrain)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Gradual Center Golden Sunlight, Beam & Dusty Rose Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          ref={sunbeamRef}
          className="opacity-0 absolute w-[260px] sm:w-[460px] h-[90vh] -skew-x-12 blur-3xl will-change-transform"
          style={{
            background:
              "linear-gradient(180deg, rgba(197,164,119,0.16) 0%, rgba(255,248,238,0.28) 45%, rgba(201,157,145,0.12) 100%)",
          }}
        />
        <div
          ref={ambientGlowRef}
          className="opacity-0 w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] rounded-full blur-3xl will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(197,164,119,0.3) 0%, rgba(216,198,178,0.18) 48%, rgba(245,239,229,0) 76%)",
          }}
        />
        <div
          ref={roseGlowRef}
          className="opacity-0 absolute w-[240px] h-[240px] sm:w-[410px] sm:h-[410px] rounded-full blur-3xl will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(201,157,145,0.22) 0%, rgba(233,223,209,0.08) 54%, transparent 78%)",
          }}
        />
      </div>

      {/* Hardware-Accelerated Flour & Champagne Gold Dust Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
      />

      {/* Architectural Filigree Perimeter Frame */}
      <div
        ref={frameRef}
        aria-hidden="true"
        className="opacity-0 pointer-events-none absolute inset-3.5 sm:inset-7 md:inset-10 z-[3] rounded-2xl sm:rounded-3xl border border-[#D8C6B2]/80 shadow-[inset_0_0_55px_rgba(197,164,119,0.09)]"
      >
        <div className="hidden sm:block absolute inset-2 rounded-2xl border border-[#C5A477]/20" />
        <span className="absolute -top-[1px] -left-[1px] w-5 h-5 sm:w-7 sm:h-7 border-t-2 border-l-2 border-[#C5A477] rounded-tl-xl sm:rounded-tl-2xl" />
        <span className="absolute -top-[1px] -right-[1px] w-5 h-5 sm:w-7 sm:h-7 border-t-2 border-r-2 border-[#C5A477] rounded-tr-xl sm:rounded-tr-2xl" />
        <span className="absolute -bottom-[1px] -left-[1px] w-5 h-5 sm:w-7 sm:h-7 border-b-2 border-l-2 border-[#C5A477] rounded-bl-xl sm:rounded-bl-2xl" />
        <span className="absolute -bottom-[1px] -right-[1px] w-5 h-5 sm:w-7 sm:h-7 border-b-2 border-r-2 border-[#C5A477] rounded-br-xl sm:rounded-br-2xl" />
      </div>

      {/* Top Subtle Maison Seal */}
      <div ref={topSealRef} className="opacity-0 relative z-10 pt-8 sm:pt-12 px-6 text-center pointer-events-none">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-[#E9DFD1]/65 border border-[#C5A477]/45 backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A477]" />
          <span className="text-[9.5px] sm:text-[10.5px] font-serif uppercase tracking-[0.26em] text-[#382820]/85 font-medium">
            Maison Pâtisserie • Dinanagar
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C99D91]" />
        </div>
      </div>

      {/* Centerpiece: Gilded Cameo Medallion Logo + Hot-Foil Stamped Typography */}
      <div
        ref={stageContentRef}
        className="relative z-10 w-full max-w-2xl mx-auto px-5 sm:px-8 flex flex-col items-center justify-center text-center will-change-transform"
      >
        {/* Logo Cameo Stage with Orbiting Concentric Gold Rings */}
        <div className="relative flex items-center justify-center py-2">
          {/* Outer Fine Dotted Orbital Gold Ring */}
          <svg
            ref={ringOuterRef}
            viewBox="0 0 420 420"
            className="opacity-0 pointer-events-none absolute w-[290px] h-[290px] xs:w-[330px] xs:h-[330px] sm:w-[410px] sm:h-[410px] md:w-[455px] md:h-[455px] will-change-transform"
            fill="none"
          >
            <circle
              cx="210"
              cy="210"
              r="204"
              stroke="#C5A477"
              strokeWidth="0.9"
              strokeDasharray="2 7"
              opacity="0.7"
            />
            <circle cx="210" cy="6" r="2.8" fill="#C5A477" />
            <circle cx="210" cy="414" r="2.8" fill="#C99D91" />
          </svg>

          {/* Inner Fine Solid Filigree Ring */}
          <svg
            ref={ringInnerRef}
            viewBox="0 0 380 380"
            className="opacity-0 pointer-events-none absolute w-[262px] h-[262px] xs:w-[298px] xs:h-[298px] sm:w-[372px] sm:h-[372px] md:w-[414px] md:h-[414px] will-change-transform"
            fill="none"
          >
            <circle
              cx="190"
              cy="190"
              r="184"
              stroke="url(#cameoRingGrad)"
              strokeWidth="1"
              opacity="0.6"
            />
            <defs>
              <linearGradient id="cameoRingGrad" x1="0" y1="0" x2="380" y2="380" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C5A477" />
                <stop offset="0.5" stopColor="#C99D91" />
                <stop offset="1" stopColor="#C5A477" />
              </linearGradient>
            </defs>
          </svg>

          {/* Existing Official Karshni Bakers Logo — Melted Edges (ZERO Box Corners!) */}
          <div
            ref={logoWrapRef}
            className="opacity-0 relative w-[235px] xs:w-[275px] sm:w-[345px] md:w-[390px] aspect-[3/2] flex items-center justify-center will-change-transform"
          >
            <img
              ref={logoImgRef}
              src={REAL_PHOTOS.logo}
              alt="Karshni Baker's Official Crest Logo"
              className="w-full h-full object-contain select-none drop-shadow-[0_14px_28px_rgba(56,40,32,0.12)]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 48.5% 49% at 50% 50%, #000 78%, rgba(0,0,0,0.72) 89%, transparent 99%)",
                maskImage:
                  "radial-gradient(ellipse 48.5% 49% at 50% 50%, #000 78%, rgba(0,0,0,0.72) 89%, transparent 99%)",
              }}
            />

            {/* Champagne-Gold Foil Sheen Sweeping Smoothly Across Logo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 47% 47.5% at 50% 50%, #000 74%, transparent 96%)",
                maskImage:
                  "radial-gradient(ellipse 47% 47.5% at 50% 50%, #000 74%, transparent 96%)",
              }}
            >
              <div
                ref={logoSheenRef}
                className="w-24 sm:w-32 h-full -skew-x-12 will-change-transform"
                style={{
                  background:
                    "linear-gradient(106deg, transparent 15%, rgba(255,250,242,0.58) 46%, rgba(197,164,119,0.42) 55%, transparent 85%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Widening Gold Hairline & Diamond Ornament */}
        <div
          ref={dividerWrapRef}
          className="mt-2 sm:mt-4 mb-2.5 sm:mb-3.5 flex items-center justify-center gap-3 w-48 sm:w-64"
        >
          <span
            ref={ruleLeftRef}
            className="opacity-0 flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#C5A477] origin-right"
          />
          <span
            ref={diamondRef}
            className="opacity-0 w-2 h-2 bg-[#C5A477] rotate-45 shadow-[0_0_10px_rgba(197,164,119,0.55)]"
          />
          <span
            ref={ruleRightRef}
            className="opacity-0 flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#C5A477] origin-left"
          />
        </div>

        {/* Main Brand Name: "KARSHNI BAKERS" (Masked Hot-Foil Letter Rise) */}
        <h1
          ref={titleWrapRef}
          className="font-serif font-semibold text-[#382820] text-[25px] xs:text-[29px] sm:text-[38px] md:text-[44px] tracking-[0.18em] sm:tracking-[0.26em] pl-[0.18em] sm:pl-[0.26em] uppercase leading-tight flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1"
          style={{
            textShadow: "0 1px 0 rgba(255,255,255,0.7)",
          }}
        >
          {BRAND_WORDS.map((word) => (
            <span key={word} className="inline-flex whitespace-nowrap">
              {word.split("").map((char, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
                  <span className="intro-brand-char opacity-0 inline-block will-change-transform">
                    {char}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Warm Dusty Rose & Champagne Hairline */}
        <span
          ref={subtitleRuleRef}
          className="opacity-0 mt-2.5 mb-2.5 w-16 sm:w-24 h-[1px] bg-gradient-to-r from-[#D8C6B2] via-[#C99D91] to-[#D8C6B2] block origin-center"
        />

        {/* Word-by-Word Tagline: "BAKED WITH LOVE, MADE TO DELIGHT" */}
        <p
          ref={taglineRef}
          className="font-sans text-[10px] xs:text-[11px] sm:text-[12.5px] font-medium uppercase text-[#382820]/80 tracking-[0.22em] sm:tracking-[0.28em] leading-relaxed max-w-md px-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5"
        >
          {TAGLINE_WORDS.map((word, i) => (
            <span
              key={i}
              className="intro-tagline-word opacity-0 inline-block will-change-transform"
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Bottom Progress Bar & Discreet Skip Control */}
      <div
        ref={footerWrapRef}
        className="opacity-0 relative z-10 w-full max-w-md mx-auto px-6 flex flex-col items-center gap-3"
        style={{ paddingBottom: "max(1.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="w-36 sm:w-48 h-[2px] rounded-full bg-[#D8C6B2]/70 overflow-hidden">
          <div
            ref={progressBarRef}
            className="w-full h-full bg-gradient-to-r from-[#C5A477] via-[#C99D91] to-[#C5A477] will-change-transform"
          />
        </div>

        <button
          ref={skipBtnRef}
          type="button"
          onClick={dismissIntro}
          className="px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-serif font-medium uppercase tracking-[0.22em] text-[#382820]/85 hover:text-[#382820] bg-[#E9DFD1]/75 hover:bg-[#D8C6B2]/80 border border-[#C5A477]/65 hover:border-[#C5A477] backdrop-blur-sm transition-all cursor-pointer shadow-xs"
        >
          Skip Intro &rarr;
        </button>
      </div>
    </div>
  );
}

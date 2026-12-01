import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion, easeInOut, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Mic, MapPin, ShieldAlert, ScanText, Coins, WifiOff, UserCheck, Compass,
  Play, Sparkles, Handshake, ArrowRight, Github, Linkedin, Mail, Phone,
  Cpu, Cloud, Camera, Brain, Radio, Trophy, Award, Newspaper, Building2, FlaskConical,
  Accessibility, Volume2, Footprints, ChevronRight, Eye, EyeOff, Palette, Moon,
} from "lucide-react";
import heroDevice from "@/assets/hero-device.png";
import bgNebula from "@/assets/bg-nebula.jpg";
import thirdeyelogo from "@/assets/thirdeyelogo.png";
import gardenGif from "@/assets/garden.gif"; // 🌸 NEW: Garden image for blur simulation
import { Particles } from "@/components/Particles";
import { TiltCard } from "@/components/TiltCard";
import { Counter } from "@/components/Counter";
import profilePic from "@/assets/profile.jpg";
import catalystPic from "@/assets/catalyst.jpg";
import indiiaiPic from "@/assets/indiiai.jpg";
import YUVAipic from "@/assets/yuvai-global.jpg";
import eyeBg from "@/assets/eye.gif";


// --- GLOBAL STYLES ---
const globalStyles = `
  :root {
    --primary: oklch(0.45 0.15 180);
    --primary-foreground: #ffffff;
    --accent: oklch(0.7 0.2 140);
    --accent-foreground: #000000;
    --gradient-neon: linear-gradient(135deg, oklch(0.7 0.2 140), oklch(0.6 0.18 180));
    --gradient-hero: linear-gradient(180deg, oklch(0.15 0.05 180), oklch(0.1 0.03 160));
    --color-background: oklch(0.05 0.02 180);
    --color-surface: oklch(0.1 0.04 180 / 0.8);
    --foreground: oklch(0.95 0.03 180);
    --muted-foreground: oklch(0.6 0.02 180);
    --border: oklch(0.3 0.02 180);
    --glass: rgba(10, 30, 20, 0.6);
    --glass-strong: rgba(15, 40, 25, 0.8);
    --cyan: oklch(0.7 0.2 180);
    --emerald: oklch(0.7 0.2 140);
  }

  @keyframes hue-drift {
    0%, 100% { filter: hue-rotate(0deg) brightness(1); }
    25% { filter: hue-rotate(10deg) brightness(1.05); }
    50% { filter: hue-rotate(20deg) brightness(1); }
    75% { filter: hue-rotate(10deg) brightness(0.95); }
  }
  @keyframes hue-drift-reverse {
    0%, 100% { filter: hue-rotate(0deg); }
    50% { filter: hue-rotate(-15deg); }
  }
  @keyframes sound-bar {
    0%, 100% { transform: scaleY(0.2); }
    50% { transform: scaleY(1); }
  }
  @keyframes light-beam {
    0%, 100% { opacity: 0.12; transform: rotate(var(--angle)) scaleY(0.9); }
    50% { opacity: 0.4; transform: rotate(var(--angle)) scaleY(1.1); }
  }
  @keyframes blue-pulse {
    0%, 100% { opacity: 0.4; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
  }
  @keyframes blue-pulse-shadow {
    0%, 100% { box-shadow: 0 0 20px oklch(0.4 0.15 180 / 0.2), inset 0 0 20px oklch(0.3 0.1 180 / 0.05); }
    50% { box-shadow: 0 0 40px oklch(0.5 0.18 180 / 0.4), inset 0 0 30px oklch(0.35 0.12 180 / 0.1); }
  }
  @keyframes dot-float {
    0%, 100% { transform: translateY(0) scale(1); opacity: 0.15; }
    50% { transform: translateY(-8px) scale(1.2); opacity: 0.3; }
  }
  @keyframes shimmer-line {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(200%); }
  }
  @keyframes glow-breathe {
    0%, 100% { box-shadow: 0 0 15px oklch(0.6 0.2 180 / 0.2); }
    50% { box-shadow: 0 0 35px oklch(0.6 0.2 180 / 0.5), 0 0 60px oklch(0.6 0.2 160 / 0.2); }
  }
  @keyframes text-glow-pulse {
    0%, 100% { text-shadow: 0 0 10px oklch(0.6 0.2 180 / 0.3); }
    50% { text-shadow: 0 0 25px oklch(0.6 0.2 180 / 0.6), 0 0 50px oklch(0.5 0.15 180 / 0.3); }
  }
  @keyframes scanline-scroll {
    0% { background-position: 0 0; }
    100% { background-position: 0 4px; }
  }
  @keyframes color-dot-pulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 8px var(--dot-color); }
    50% { transform: scale(1.08); box-shadow: 0 0 16px var(--dot-color); }
  }
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px var(--cyan), inset 0 0 20px var(--cyan); }
    50% { box-shadow: 0 0 40px var(--cyan), inset 0 0 40px var(--cyan); }
  }
  @keyframes animate-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
    
`;

// --- DATA ---
const features = [
  { icon: Volume2, title: "SENSOR FUSION", desc: "Combines LiDAR, ultrasonic, and IR sensors for 360° spatial awareness.", voice: true },
  { icon: Brain, title: "NEURALSYNC ENGINE", desc: "Hybrid edge-cloud AI for real-time, low-latency object detection and navigation.", voice: false },
  { icon: MapPin, title: "PATHPULSE INTELLIGENCE", desc: "Offline navigation using SLAM and dead reckoning. No GPS or internet required.", voice: false },
  { icon: ShieldAlert, title: "GUARDIAN CONNECT", desc: "Real-time monitoring and emergency alerts for caregivers and family.", voice: true },
  { icon: ScanText, title: "OCR TEXT READING", desc: "Reads signs, menus, and documents aloud in 12+ languages.", voice: true },
  { icon: Coins, title: "CURRENCY DETECTION", desc: "Identifies bills and coins with 99% accuracy.", voice: true },
  { icon: WifiOff, title: "HYBRID PROCESSING", desc: "Edge AI for privacy, cloud AI for accuracy. Works online and offline.", voice: false },
  { icon: UserCheck, title: "FACE RECOGNITION", desc: "Announces familiar faces and expressions gently.", voice: true },
  { icon: Compass, title: "SMART ENVIRONMENT", desc: "Depth perception and spatial audio for indoor/outdoor navigation.", voice: false },
];

const steps = [
  { icon: Accessibility, title: "Sense Environment", desc: "LiDAR, ultrasonic, and IR sensors scan for obstacles, drops, and movement." },
  { icon: Camera, title: "Capture Spatial Data", desc: "Depth cameras and AI build a 3D map of the surroundings in real time." },
  { icon: Brain, title: "Hybrid AI Processing", desc: "Edge AI (ESP32) and cloud AI (YOLOv8) analyze objects, paths, and risks instantly." },
  { icon: Volume2, title: "Intelligent Guidance", desc: "Voice feedback, haptic vibrations, and spatial audio guide the user safely." },
  { icon: Footprints, title: "Safe Independent Movement", desc: "Users navigate with confidence, awareness, and dignity in any environment." },
];

const stats = [
  { value: 6, suffix: "+ years", label: "R&D" },
  { value: 78, suffix: "%", label: "Detection accuracy" },
  { value: 120, suffix: "ms", label: "Response time" },
  { value: 87, suffix: "%", label: "Safety improvement" },
];

const achievements = [
  { icon: Trophy, title: "CATALYST (Quark 2026) — 1st Place Winner", year: "2026" },
  { icon: Award, title: "YUVAi Global Youth Challenge — Global Top 20 Finalist", year: "2026" },
  { icon: Building2, title: "IndiaAI Impact Summit — Finalist & Exhibitor", year: "2026" },
  { icon: FlaskConical, title: "James Dyson Award India — National Second Runner-Up", year: "2025" },
];

const stack = ["ESP32", "OpenCV", "YOLO", "Python", "TensorFlow", "Speech AI", "GPS", "IoT", "Cloud"];

const team = [
  { name: "Soham Sawant", role: "Co-Founder · Project Director", skills: "3D Modeling • Hardware Integration", initials: "SS" },
  { name: "Rishi Sawant", role: "Co-Founder · Chief AI Architect", skills: "AI • Computer Vision • Embedded Systems", initials: "RS" },
];

const roadmap = [
  { q: "Q1", title: "Smart Cane v2", desc: "Lighter shaft, longer battery, haptic grip." },
  { q: "Q2", title: "Scene Summarization", desc: "LLM-powered narrative descriptions." },
  { q: "Q3", title: "Indoor Navigation", desc: "Beacon-free wayfinding using SLAM." },
  { q: "Q4", title: "Multilingual Voice", desc: "12 languages with regional dialect support." },
];

const blindnessTypes = [
  {
    title: "Total Blindness",
    desc: "No light perception. Users rely entirely on sound, touch, and spatial awareness.",
    icon: EyeOff,
    simulation: "brightness(0)",
    stat: "36M",
    braille: "⠠⠹⠕⠞⠁⠇ ⠠⠃⠇⠊⠝⠙⠝⠑⠎⠎",
  },
  {
    title: "Low Vision",
    desc: "Severe impairment not correctable by glasses. Includes blurred vision, tunnel vision, or blind spots.",
    icon: Eye,
    simulation: "blur(8px) brightness(0.6)",
    stat: "285M",
    braille: "⠠⠇⠕⠺ ⠠⠧⠊⠎⠊⠕⠝",
  },
  {
    title: "Color Blindness",
    desc: "Difficulty distinguishing colors. Most common in men (1 in 12).",
    icon: Palette,
    simulation: "saturate(0.2) sepia(0.8)",
    stat: "300M",
    braille: "⠠⠉⠕⠇⠕⠗ ⠠⠃⠇⠊⠝⠙⠝⠑⠎⠎",
  },
  {
    title: "Night Blindness",
    desc: "Difficulty seeing in low light. Often linked to retinitis pigmentosa.",
    icon: Moon,
    simulation: "brightness(0.3) contrast(1.5)",
    stat: "10M",
    braille: "⠠⠝⠊⠛⠊⠹ ⠠⠃⠇⠊⠝⠙⠝⠑⠎⠎",
  },
];

const partners = ["NGOs", "Hospitals", "Accessibility Orgs", "Government", "Investors", "Research Labs"];

// --- UTILITY COMPONENTS ---
function SoundWaves({ count = 7, className = "", color = "var(--cyan)" }: { count?: number; className?: string; color?: string }) {
  return (
    <div className={`flex items-end gap-[2px] ${className}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="w-[2.5px] rounded-full"
          style={{
            height: `${6 + ((i * 7 + 3) % 14)}px`,
            background: color,
            opacity: 0.6,
            animation: `sound-bar ${0.35 + (i % 4) * 0.15}s ease-in-out ${i * 0.07}s infinite alternate`,
            transformOrigin: "bottom",
          }}
        />
      ))}
    </div>
  );
}

function LightRays() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 360;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-[350px] w-[1.5px] origin-bottom"
            style={{
              transform: `translate(-50%, -100%) rotate(${angle}deg)`,
              background: `linear-gradient(to top, transparent, oklch(0.7 0.2 180 / 0.25), transparent)`,
              animation: `light-beam ${3 + (i % 3)}s ease-in-out ${i * 0.25}s infinite alternate`,
              "--angle": `${angle}deg`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}

function BrailleDots({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div
        className="h-full w-full opacity-[0.025]"
        style={{
          backgroundImage: [
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "8px 12px",
          backgroundPosition: "0 0, 4px 6px",
        }}
      />
    </div>
  );
}

function ClarityShimmer({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none ${className}`} aria-hidden>
      <div
        className="absolute inset-0 h-full w-1/3"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.9 0.05 180 / 0.12), transparent)",
          animation: "shimmer-line 3s ease-in-out infinite",
        }}
      />
    </div>
  );
}

function BlueGlowOrb({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        background: "radial-gradient(circle, oklch(0.45 0.18 180 / 0.5), transparent 70%)",
        animation: "blue-pulse 4s ease-in-out infinite",
        ...style,
      }}
    />
  );
}

function FloatingChip({ icon: Icon, label, className = "", delay = 0, hasSound = false }: {
  icon: React.ElementType;
  label: string;
  className?: string;
  delay?: number;
  hasSound?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <div
      className={`absolute glass rounded-xl px-3 py-2 text-[10px] font-mono tracking-wider text-foreground/90 ${
        !reducedMotion ? "animate-float" : ""
      } ${className}`}
      style={!reducedMotion ? { animationDelay: `${delay}s` } : {}}
    >
      <span className="flex items-center gap-1.5">
        <Icon className="h-3 w-3 text-accent" />
        {label}
        {hasSound && <SoundWaves count={4} className="ml-1" color="var(--accent)" />}
      </span>
    </div>
  );
}

// --- SECTION COMPONENTS ---

function SkipNavLink() {
  return (
    <a
      href="#main-content"
      className="fixed -left-96 top-4 z-50 rounded-md px-4 py-2 text-sm font-semibold text-white bg-accent focus:left-4 focus:transition-all focus:duration-300"
    >
      Skip to main content
    </a>
  );
}

function Nav() {
  return (
    <nav
      className="fixed inset-x-0 top-4 z-50 mx-auto flex max-w-6xl items-center justify-between rounded-full glass px-5 py-2.5 sm:px-6"
      style={{ animation: "glow-breathe 4s ease-in-out infinite" }}
    >
      <a href="#" className="flex items-center gap-2 font-display text-xl font-bold tracking-wider group">
        <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: "var(--gradient-neon)" }}>
          <img src={thirdeyelogo} alt="ThirdEye Logo" className="h-7 w-7 object-contain" />
        </span>
        <span className="text-foreground group-hover:text-accent transition-colors duration-300">
          THIRDEYE
        </span>
      </a>
      <div className="hidden items-center gap-6 text-xs text-muted-foreground md:flex">
        {["About", "Features", "Demo", "Roadmap", "Team", "Contact"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="relative transition-colors hover:text-foreground group">
            {l}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="rounded-full px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:glow transition-all"
        style={{ background: "var(--gradient-neon)" }}
      >
        Collaborate
      </a>
    </nav>
  );
}

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <div className="mb-4 flex items-center justify-center gap-3">
        <div className="h-px w-8" style={{ background: "var(--gradient-neon)" }} />
        <div className="text-xs uppercase tracking-[0.4em] text-accent">{kicker}</div>
        <div className="h-px w-8" style={{ background: "var(--gradient-neon)" }} />
      </div>
      <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-base text-muted-foreground sm:text-lg">{sub}</p>}
    </motion.div>
  );
}

// ============================================
// 🌸 NEW: VISUAL IMPAIRMENT SIMULATION (GARDEN BLUR)
// ============================================
function VisualImpairmentSimulation() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const reducedMotion = useReducedMotion();

  // ===== MAIN EFFECT: GARDEN BLUR =====
  const gardenBlur = useTransform(p,
    [0, 0.12, 0.30, 0.55, 0.78, 1],
    [0, 0, 18, 38, 58, 0]
  );

  // ===== SUPPORTING EFFECTS =====
  const darkness = useTransform(p,
    [0, 0.12, 0.30, 0.55, 0.78, 0.88, 1],
    [0, 0, 0.25, 0.50, 0.72, 0.30, 0]
  );

  const vignetteOpacity = useTransform(p,
    [0, 0.12, 0.30, 0.55, 0.78, 0.88, 1],
    [0, 0, 0.20, 0.60, 0.88, 0.30, 0]
  );

  const floatersOpacity = useTransform(p,
    [0, 0.30, 0.55, 0.78, 0.88, 1],
    [0, 0.8, 1, 1, 0.3, 0]
  );

  // ===== CONTENT OPACITY STATES =====
  const introOpacity = useTransform(p, [0, 0.10, 0.15], [1, 1, 0]);
  const mildBlurOpacity = useTransform(p, [0.18, 0.28, 0.32], [0, 1, 0]);
  const moderateBlurOpacity = useTransform(p, [0.33, 0.50, 0.54], [0, 1, 0]);
  const severeBlurOpacity = useTransform(p, [0.56, 0.72, 0.76], [0, 1, 0]);
  const revealOpacity = useTransform(p, [0.84, 0.92], [0, 1]);

  // ===== INDICATOR =====
  const clarityPercent = useTransform(p,
    [0, 0.12, 0.30, 0.55, 0.78, 0.92, 1],
    [100, 100, 65, 42, 12, 75, 100]
  );
  const indicatorOpacity = useTransform(p, [0.10, 0.18, 0.80, 0.90], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* ===== LAYER 1: GARDEN WITH BLUR ===== */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${gardenGif})`,
            filter: gardenBlur,
            transform: "scale(1.05)",
          }}
        />

        {/* ===== LAYER 2: DARKNESS OVERLAY ===== */}
        <motion.div
          className="absolute inset-0 z-[2]"
          style={{
            background: "oklch(0.02 0.01 180)",
            opacity: darkness,
          }}
        />

        {/* ===== LAYER 3: VIGNETTE (TUNNEL VISION) ===== */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-[3]"
          style={{
            background: "radial-gradient(circle at center, transparent 20%, oklch(0.02 0.01 180 / 0.98) 100%)",
            opacity: vignetteOpacity,
          }}
        />

        {/* ===== LAYER 4: EYE FLOATERS ===== */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-[4]"
          style={{ opacity: floatersOpacity }}
        >
          {!reducedMotion && Array.from({ length: 35 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${(i * 37 + 13) % 100}%`,
                top: `${(i * 53 + 7) % 100}%`,
                width: `${2 + (i % 5) * 2}px`,
                height: `${2 + (i % 5) * 2}px`,
                background: i % 3 === 0 ? "oklch(0.8 0.15 70 / 0.5)" : "oklch(0.7 0.1 200 / 0.4)",
                filter: "blur(0.5px)",
                animation: `dot-float ${3 + (i % 4)}s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </motion.div>

        {/* ===== PHASE 1: INTRO - Clear Garden ===== */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center px-6 z-10"
          style={{ opacity: introOpacity }}
        >
          <div className="text-center max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Visual Impairment Awareness
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Now imagine if<br/>
              <span className="text-gradient">you're visually impaired.</span>
            </h2>
            
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              285 million people worldwide live with low vision or blindness.
              <br className="hidden sm:block"/>
              Scroll down to experience how they see the world.
            </p>

            <div className="mt-8 flex justify-center">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-accent"
              >
                <ChevronRight className="h-6 w-6 rotate-90" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ===== PHASE 2-4: PROGRESSIVE BLUR STATES ===== */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center px-6 z-10"
          style={{ 
            opacity: mildBlurOpacity.get() > 0.5 ? mildBlurOpacity : 
                   moderateBlurOpacity.get() > 0.5 ? moderateBlurOpacity : 
                   severeBlurOpacity 
          }}
        >
          <div className="text-center max-w-4xl">
            <div className="mb-6 flex justify-center">
              <div 
                className="grid h-16 w-16 place-items-center rounded-full glass-strong neon-border"
                style={{ animation: !reducedMotion ? "glow-breathe 3s ease-in-out infinite" : undefined }}
              >
                <EyeOff className="h-7 w-7 text-accent/70" />
              </div>
            </div>

            <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white/90 tracking-tight leading-none mb-4">
              Everything becomes unclear
            </h3>
            
            <p className="mt-4 text-base sm:text-lg text-white/50 max-w-lg mx-auto leading-relaxed">
              Text blurs, faces become unrecognizable,<br/>
              and simple tasks require immense effort.
            </p>

            {/* Snellen Chart Example */}
            <div className="mt-8 font-mono text-white/40 text-sm sm:text-base md:text-lg tracking-widest select-none"
                 style={{ lineHeight: '1.4', letterSpacing: '0.15em' }}>
              <div className="text-xs mb-1 opacity-30">E F P T O Z</div>
              <div className="text-sm sm:text-base mb-1 opacity-40">P E D F C D</div>
              <div className="text-base sm:text-lg mb-1 opacity-70">E D F C Z P</div>
              <div className="text-lg sm:text-xl opacity-90">F E L O P Z D</div>
            </div>
          </div>
        </motion.div>

        {/* ===== PHASE 5: REVEAL - ThirdEye Solution ===== */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center px-6 z-10"
          style={{ opacity: revealOpacity }}
        >
          <div className="text-center max-w-4xl">
            <div className="mb-6 flex justify-center gap-2">
              {['bg-red-500', 'bg-orange-500', 'bg-yellow-500'].map((color, i) => (
                <div 
                  key={i}
                  className={`h-3 w-3 rounded-full ${color} animate-pulse`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight mb-6">
              ThirdEye restores clarity
            </h2>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              AI-powered depth perception, spatial audio, and intelligent guidance
              <br className="hidden sm-block"/>
              help users navigate with confidence and independence.
            </p>

            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <a href="#features" 
                 className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground hover:glow transition-all"
                 style={{ background: "var(--gradient-neon)" }}>
                <Sparkles className="h-4 w-4" /> Explore Features
              </a>
            </div>
          </div>
        </motion.div>

        {/* ===== CLARITY INDICATOR (Fixed Bottom) ===== */}
        <motion.div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[10001] pointer-events-none"
          style={{ opacity: indicatorOpacity }}
        >
          <div className="glass rounded-2xl px-6 py-4 backdrop-blur-md min-w-[340px]"
               style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
            
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                Vision Clarity
              </span>
              <motion.span 
                className="font-mono text-sm text-accent font-bold"
              >
                {useTransform(clarityPercent, (v) => `${Math.round(v)}%`)}
              </motion.span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 overflow-hidden rounded-full bg-white/10 mb-4">
              <motion.div 
                className="h-full rounded-full"
                style={{ 
                  width: clarityPercent,
                  background: "var(--gradient-neon)",
                  boxShadow: "0 0 16px var(--cyan)",
                }}
              />
            </div>

            {/* Test Cards */}
            <div className="flex justify-center gap-3">
              {[
                { color: '#ef4444', label: 'RED' },
                { color: '#22c55e', label: 'GREEN' },
                { color: '#3b82f6', label: 'BLUE' },
                { type: 'text', label: 'TEXT' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div 
                    className="w-11 h-11 rounded-xl border border-white/20 flex items-center justify-center"
                    style={{ background: item.color ? `${item.color}40` : 'rgba(255,255,255,0.1)' }}
                  >
                    {item.type === 'text' 
                      ? <span className="text-base font-bold text-white/70">Aa</span>
                      : <div className="w-6 h-6 rounded-full" style={{ background: item.color }} />
                    }
                  </div>
                  <span className="text-[7px] font-mono text-white/30 tracking-wider">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function VisionSimulation() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const reducedMotion = useReducedMotion();

  const blur = useTransform(p, [0.42, 0.55, 0.68, 0.82, 0.95], [25, 15, 6, 1, 0]);
  const tunnelRadius = useTransform(p, [0.42, 0.55, 0.70, 0.90], ["0%", "30%", "70%", "100%"]);
  const scotomaOpacity = useTransform(p, [0.42, 0.55, 0.70, 0.88], [1, 0.8, 0.2, 0]);
  const scotomaSize = useTransform(p, [0.42, 0.55, 0.70, 0.88], ["40%", "30%", "10%", "0%"]);
  const darkOverlay = useTransform(p, [0.42, 0.55, 0.72, 0.92], [0.85, 0.65, 0.3, 0.1]);
  const bgScale = useTransform(p, [0.42, 0.62, 0.92], [1.15, 1.05, 1]);

  const text1Opacity = useTransform(p, [0.42, 0.52, 0.68], [0, 1, 0]);
  const text2Opacity = useTransform(p, [0.62, 0.72, 0.95], [0, 1, 1]);
  const text2Scale = useTransform(p, [0.62, 0.72, 0.95], [0.9, 1, 1]);

  // Iris glow pulse
  const irisGlow = useTransform(p, [0.42, 0.55, 0.70, 0.90], [0, 0.6, 0.3, 0]);

  return (
    <section ref={ref} className="relative h-[120vh] overflow-hidden">
      {/* Eye background image */}
      <motion.div
        className="absolute inset-[-10%] bg-cover bg-center"
        style={{
          backgroundImage: `url(${eyeBg})`,
          filter: `blur(${blur}px) brightness(0.7) saturate(1.2)`,
          scale: bgScale,
        }}
      />

      {/* Dark overlay - simulates vision loss */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "oklch(0.05 0.02 180)",
          opacity: darkOverlay,
        }}
      />

      {/* Warm/amber tint - simulates damaged retina */}
      <motion.div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.4 0.1 60 / 0.3), transparent 70%)",
          opacity: irisGlow,
        }}
      />

      {/* Tunnel vision effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, transparent ${tunnelRadius}, oklch(0.05 0.02 180 / 0.95) ${tunnelRadius})`,
        }}
      />

      {/* Central blind spot / scotoma
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: scotomaSize,
          height: scotomaSize,
          background: "oklch(0.05 0.02 180)",
          opacity: scotomaOpacity,
          boxShadow: "0 0 80px oklch(0.05 0.02 180 / 0.9), inset 0 0 40px oklch(0.05 0.02 180 / 0.5)",
        }}
      /> */}

      {/* Vignette edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, oklch(0.02 0.01 180 / 0.8) 100%)",
        }}
      />

      {/* Floating particles - simulate floaters in the eye */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              width: `${2 + (i % 5) * 2}px`,
              height: `${2 + (i % 5) * 2}px`,
              background: i % 3 === 0
                ? "oklch(0.7 0.15 60 / 0.3)"
                : "oklch(0.5 0.1 140 / 0.3)",
              filter: "blur(1px)",
              animation: !reducedMotion
                ? `dot-float ${3 + (i % 4)}s ease-in-out ${i * 0.2}s infinite`
                : undefined,
            }}
          />
        ))}
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-[0.05]" aria-hidden />

      {/* === TEXT 1: Blurred vision === */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-10 px-6"
        style={{ opacity: text1Opacity }}
      >
        <div className="text-center">
          {/* Floating dots row */}
          <div className="mb-6 flex justify-center gap-1.5">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={i}
                className="h-1 w-1 rounded-full bg-white/20"
                style={{
                  animation: !reducedMotion
                    ? `dot-float ${2 + (i % 3)}s ease-in-out ${i * 0.1}s infinite`
                    : undefined,
                }}
              />
            ))}
          </div>

          <p className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white/90 leading-tight">
            This is how{" "}
            <span
              style={{
                color: "oklch(0.8 0.2 140)",
                animation: !reducedMotion
                  ? "text-glow-pulse 3s ease-in-out infinite"
                  : undefined,
              }}
            >
              285 million people
            </span>
            <br />
            see the world.
          </p>

          <p className="mt-6 text-base sm:text-lg text-white/40 font-light tracking-wide">
            Blurred. Dim. With gaps in their vision.
          </p>

          {/* Simulation indicators */}
          <div className="mt-8 flex justify-center gap-4">
            {[
              { label: "Blur", value: "20px" },
              { label: "Tunnel", value: "Active" },
              { label: "Scotoma", value: "40%" },
            ].map((item, i) => (
              <div
                key={item.label}
                className="glass rounded-full px-3 py-1 flex items-center gap-1.5"
              >
                <div
                  className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
                <span className="text-[9px] font-mono uppercase tracking-wider text-white/50">
                  {item.label}
                </span>
                <span className="text-[9px] font-mono text-accent/70">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* === TEXT 2: ThirdEye restores clarity === */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-15 px-6"
        style={{ opacity: text2Opacity, scale: text2Scale }}
      >
        <div className="text-center">
          <p className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gradient leading-tight">
            ThirdEye{" "}
            <span className="text-white/80">restores clarity.</span>
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="h-px w-40"
              style={{
                background: "var(--gradient-neon)",
                boxShadow: "0 0 40px oklch(0.7 0.2 140)",
              }}
            />
          </div>

          <p className="mt-6 text-sm text-muted-foreground/70 font-light tracking-wide max-w-md mx-auto">
            Real-time depth perception, spatial audio, and AI guidance
            <br />
            help users navigate with confidence.
          </p>
        </div>
      </motion.div>

      {/* Bottom shimmer line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden z-20"
      >
        <motion.div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.7 0.2 140), transparent)",
            animation: !reducedMotion
              ? "shimmer-line 2s linear infinite"
              : undefined,
          }}
        />
      </div>

      {/* Bottom fade to background */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--color-background))",
        }}
      />
    </section>
  );
}

function BlindnessTypes() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative px-6 py-32">
      <BrailleDots className="opacity-[0.015]" />
      <SectionHeader
        kicker="Awareness"
        title="Understanding Vision Loss"
        sub="Different types of blindness and low vision, and how ThirdEye adapts."
      />
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4">
        {blindnessTypes.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <TiltCard className="group h-full rounded-2xl glass p-6 relative overflow-hidden">
              <ClarityShimmer />
              <div className="relative z-10">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl neon-border">
                    <t.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{t.stat} Affected</div>
                </div>
                <h3 className="mb-2 text-xl font-bold">{t.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
              <div
                className="absolute inset-0 -z-10 opacity-20 group-hover:opacity-40 transition-opacity"
                style={{
                  background: "oklch(0.1 0.02 180)",
                  filter: t.simulation,
                }}
              />
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const items = [
    { title: "Problem", desc: "Millions struggle with safe mobility daily. For visually impaired, elderly, and Alzheimer's patients, simple tasks like crossing roads or identifying obstacles can be dangerous.", icon: EyeOff },
    { title: "Vision", desc: "A world where independence is never limited by physical or cognitive challenges. AI as a trusted companion for safe, confident mobility.", icon: Eye },
    { title: "Solution", desc: "ThirdEye combines computer vision, spatial intelligence, voice guidance, and real-time environmental awareness into one assistive system.", icon: Brain },
    { title: "Impact", desc: "Empowers users with greater confidence, safer mobility, and renewed independence. A step toward dignity and inclusion.", icon: Award },
  ];
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative px-6 py-32">
      <BrailleDots />
      <SectionHeader kicker="Story" title="Beyond Sight. Beyond Limits." sub="Four pillars that define why ThirdEye exists." />
      <div className="relative mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
          >
            <TiltCard className="group h-full rounded-2xl glass p-8 relative overflow-hidden">
              <ClarityShimmer />
              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-3">
                  <div className="grid h-8 w-8 place-items-center rounded-lg neon-border"><it.icon className="h-4 w-4 text-accent" /></div>
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent">0{i + 1} · {it.title}</div>
                </div>
                <p className="text-lg leading-relaxed text-foreground/90">{it.desc}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Fixed FeatureModal - remove the early return
function FeatureModal({
  feature,
  isOpen,
  onClose,
}: {
  feature: (typeof features)[0] & { detailedInfo: string[]; specs: { label: string; value: string }[] };
  isOpen: boolean;
  onClose: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  // DON'T return null here - let AnimatePresence handle mounting
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
      onClick={handleBackdropClick}
      style={{ pointerEvents: isOpen ? "auto" : "none" }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={isOpen ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl glass-strong p-0"
        style={{
          boxShadow: "0 25px 80px rgba(0,0,0,0.5), 0 0 60px oklch(0.5 0.2 180 / 0.15)",
          pointerEvents: isOpen ? "auto" : "none",
        }}
      >
        <div
          className="h-1 w-full rounded-t-3xl"
          style={{ background: "var(--gradient-neon)" }}
        />

        <div className="p-6 sm:p-8">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full glass neon-border text-foreground/60 hover:text-foreground transition-colors z-10"
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="mb-6 flex items-start gap-4">
            <div
              className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl neon-border"
              style={{
                background: "linear-gradient(135deg, oklch(0.78 0.18 180 / 0.2), oklch(0.78 0.2 140 / 0.15))",
                animation: !reducedMotion ? "glow-breathe 3s ease-in-out infinite" : undefined,
              }}
            >
              <feature.icon className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          </div>

          {feature.voice && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2">
              <SoundWaves count={5} color="var(--accent)" />
              <span className="text-xs font-mono uppercase tracking-wider text-accent">Voice Output Enabled</span>
            </div>
          )}

          <div className="mb-6 h-px w-full" style={{ background: "linear-gradient(90deg, transparent, var(--border), transparent)" }} />

          <div className="mb-6">
            <h4 className="mb-3 text-xs uppercase tracking-[0.3em] text-accent font-mono">How It Works</h4>
            <ul className="space-y-3">
              {feature.detailedInfo.map((info, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-foreground/90"
                >
                  <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-[10px] font-bold text-accent">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{info}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {feature.specs.length > 0 && (
            <div className="mb-6">
              <h4 className="mb-3 text-xs uppercase tracking-[0.3em] text-accent font-mono">Technical Specs</h4>
              <div className="grid grid-cols-2 gap-3">
                {feature.specs.map((spec, i) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    className="rounded-xl glass p-3 relative overflow-hidden"
                  >
                    <ClarityShimmer />
                    <div className="relative z-10">
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{spec.label}</div>
                      <div className="text-sm font-semibold text-foreground">{spec.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#demo"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                setTimeout(() => {
                  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                }, 300);
              }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:glow transition-all"
              style={{ background: "var(--gradient-neon)" }}
            >
              <Play className="h-4 w-4" /> See in Demo
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                setTimeout(() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }, 300);
              }}
              className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold neon-border hover:glow transition-all"
            >
              <Mail className="h-4 w-4" /> Ask About This
            </a>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
          style={{
            opacity: 0.015,
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// Fixed Features - move onClick to inner div instead of TiltCard
function Features() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const featuresExtended = features.map((f) => {
    const extendedMap: Record<string, {
      detailedInfo: string[];
      specs: { label: string; value: string }[];
    }> = {
      "SENSOR FUSION": {
        detailedInfo: [
          "LiDAR sensor creates precise 3D point clouds of surroundings up to 12 meters range.",
          "Ultrasonic sensors detect transparent objects (glass doors, windows) that cameras miss.",
          "Infrared sensors work in complete darkness, ensuring 24/7 operation capability.",
          "All sensor data is fused at 30Hz using a custom Kalman filter on the ESP32.",
          "The fusion algorithm weights sensor inputs dynamically based on environmental conditions.",
        ],
        specs: [
          { label: "LiDAR Range", value: "12m" },
          { label: "Ultrasonic", value: "4m" },
          { label: "IR Range", value: "5m" },
          { label: "Fusion Rate", value: "30Hz" },
          { label: "Detection Angle", value: "360°" },
          { label: "Power Draw", value: "<2W" },
        ],
      },
      "NEURALSYNC ENGINE": {
        detailedInfo: [
          "Edge AI runs on ESP32-S3 with TensorFlow Lite Micro for instant local inference.",
          "Cloud AI (YOLOv8) handles complex scenes via WiFi when available for higher accuracy.",
          "Automatic fallback: if cloud latency exceeds 200ms, edge AI takes over seamlessly.",
          "Model quantization (INT8) reduces memory usage by 75% without accuracy loss.",
          "Continuous learning pipeline improves detection based on user feedback.",
        ],
        specs: [
          { label: "Edge Model", value: "TF Lite Micro" },
          { label: "Cloud Model", value: "YOLOv8" },
          { label: "Edge Latency", value: "<50ms" },
          { label: "Cloud Latency", value: "<150ms" },
          { label: "Classes", value: "80+ objects" },
          { label: "Accuracy", value: "94.2%" },
        ],
      },
      "PATHPULSE INTELLIGENCE": {
        detailedInfo: [
          "SLAM (Simultaneous Localization and Mapping) builds maps in real-time without GPS.",
          "Dead reckoning uses IMU data to estimate position when other sensors are unreliable.",
          "Path planning algorithm considers obstacle density, width, and surface type.",
          "Stores up to 50 frequently visited locations for quick 'go to' commands.",
          "Indoor wayfinding uses beacon-free technology—no infrastructure required.",
        ],
        specs: [
          { label: "Mapping", value: "SLAM 2D/3D" },
          { label: "Position Error", value: "<0.5m" },
          { label: "Saved Routes", value: "50" },
          { label: "Update Rate", value: "10Hz" },
          { label: "Offline", value: "Full support" },
          { label: "Range", value: "Unlimited" },
        ],
      },
      "GUARDIAN CONNECT": {
        detailedInfo: [
          "Real-time location sharing with authorized caregivers via encrypted MQTT channel.",
          "Automatic SOS trigger when fall, sudden stop, or prolonged immobility is detected.",
          "Caregivers receive push notifications with location, context, and audio snapshot.",
          "Geofencing alerts when user enters/exits predefined safe zones.",
          "Battery level and device status monitoring for proactive maintenance.",
        ],
        specs: [
          { label: "Protocol", value: "MQTT/WS" },
          { label: "Encryption", value: "AES-256" },
          { label: "SOS Trigger", value: "<3s" },
          { label: "Geofences", value: "10 zones" },
          { label: "Alert Types", value: "5 categories" },
          { label: "Battery Alert", value: "<15%" },
        ],
      },
      "OCR TEXT READING": {
        detailedInfo: [
          "Tesseract OCR engine optimized for low-light and angled text capture scenarios.",
          "Automatic language detection from text content—no manual switching required.",
          "Smart text extraction: prioritizes signs, labels, and important information over noise.",
          "Contextual reading: describes text location (e.g., 'EXIT sign on the left door').",
          "Batch mode can read entire documents or menus with pagination voice feedback.",
        ],
        specs: [
          { label: "Engine", value: "Tesseract v5" },
          { label: "Languages", value: "12+" },
          { label: "Min Font", value: "8pt" },
          { label: "Angle Support", value: "±30°" },
          { label: "Low Light", value: "Enhanced" },
          { label: "Batch Mode", value: "Yes" },
        ],
      },
      "CURRENCY DETECTION": {
        detailedInfo: [
          "Uses color histogram analysis and dimension ratios to identify denominations.",
          "Supports both old and new currency note designs with automatic version detection.",
          "Haptic feedback pattern varies by denomination for discreet identification.",
          "Counts stacked notes and announces total value for bill payments.",
          "Works with crumpled or partially damaged notes using adaptive template matching.",
        ],
        specs: [
          { label: "Accuracy", value: "99.2%" },
          { label: "Currencies", value: "INR, USD, EUR" },
          { label: "Note States", value: "New/Old" },
          { label: "Processing", value: "<200ms" },
          { label: "Haptic", value: "Unique patterns" },
          { label: "Stack Count", value: "Up to 10" },
        ],
      },
      "HYBRID PROCESSING": {
        detailedInfo: [
          "Edge processing on ESP32-S3 dual-core: Core 0 for sensors, Core 1 for AI inference.",
          "Cloud processing via secure WebSocket connection with automatic reconnection.",
          "Privacy-first design: sensitive data (faces, text) processed locally by default.",
          "Intelligent task routing: simple detections on edge, complex scenes to cloud.",
          "Offline mode retains 85% functionality with slightly reduced accuracy.",
        ],
        specs: [
          { label: "Edge Chip", value: "ESP32-S3" },
          { label: "RAM", value: "512KB SRAM" },
          { label: "Storage", value: "8MB Flash" },
          { label: "Cloud Fallback", value: "Auto" },
          { label: "Offline Mode", value: "85% feature" },
          { label: "Privacy", value: "Local-first" },
        ],
      },
      "FACE RECOGNITION": {
        detailedInfo: [
          "Uses FaceNet embeddings for robust recognition across lighting and angle variations.",
          "Stores up to 200 known faces with names and relationship tags.",
          "Expression detection: announces if person looks happy, sad, confused, etc.",
          "Opt-in only: all face data stored locally on device, never uploaded to cloud.",
          "Stranger detection mode alerts when unrecognized person is nearby for 10+ seconds.",
        ],
        specs: [
          { label: "Model", value: "FaceNet" },
          { label: "Known Faces", value: "200" },
          { label: "Recognition", value: "<500ms" },
          { label: "Expressions", value: "7 types" },
          { label: "Storage", value: "Local only" },
          { label: "Stranger Alert", value: "10s threshold" },
        ],
      },
      "SMART ENVIRONMENT": {
        detailedInfo: [
          "Depth estimation creates 3D understanding of room layout and obstacle positions.",
          "Spatial audio guides user: 'doorway on your left at 2 o'clock, 3 meters'.",
          "Surface type detection: alerts for stairs, curbs, wet floors, and uneven terrain.",
          "Crowd density estimation helps navigate busy areas like markets and stations.",
          "Indoor/outdoor auto-detection adjusts sensor sensitivity and AI models accordingly.",
        ],
        specs: [
          { label: "Depth Range", value: "0.3-10m" },
          { label: "Audio Channels", value: "Spatial 3D" },
          { label: "Surface Types", value: "12 detected" },
          { label: "Crowd Density", value: "3 levels" },
          { label: "Mode Switch", value: "Auto" },
          { label: "Update Rate", value: "15Hz" },
        ],
      },
    };

    return {
      ...f,
      detailedInfo: extendedMap[f.title]?.detailedInfo ?? [],
      specs: extendedMap[f.title]?.specs ?? [],
    };
  });

  const selected = selectedFeature !== null ? featuresExtended[selectedFeature] : null;

  return (
    <section id="features" className="relative px-6 py-32">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
      <SectionHeader kicker="Capabilities" title="Nine senses. One device." sub="Every feature engineered for real-world reliability. Click to explore." />
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuresExtended.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
          >
            <TiltCard className="group h-full rounded-2xl glass p-7 transition-shadow hover:glow relative overflow-hidden">
              <ClarityShimmer />
              {/* Clickable inner div - NOT on TiltCard */}
              <div
                className="relative z-10 cursor-pointer"
                onClick={() => setSelectedFeature(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedFeature(i);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Learn more about ${f.title}`}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl neon-border"
                    style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 180 / 0.15), oklch(0.78 0.2 140 / 0.1))" }}
                  >
                    <f.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex items-center gap-2">
                    {f.voice && <SoundWaves count={5} className="mt-2" color="var(--accent)" />}
                    <div className="mt-2 grid h-7 w-7 place-items-center rounded-full bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-accent/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-mono uppercase tracking-wider">Click to explore</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Modal - always rendered, AnimatePresence handles visibility */}
      <AnimatePresence>
        {selectedFeature !== null && (
          <FeatureModal
            key={selectedFeature}
            feature={selected!}
            isOpen={true}
            onClose={() => setSelectedFeature(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function HowItWorks() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative px-6 py-32">
      <SectionHeader kicker="Flow" title="How ThirdEye Navigates" sub="Five intelligent steps — transforming data into safe guidance." />
      <div className="mx-auto max-w-7xl">
        <div className="relative grid gap-6 md:grid-cols-5">
          <div aria-hidden className="absolute left-0 right-0 top-12 hidden h-px md:block overflow-hidden">
            <div className="h-full w-full" style={{ background: "linear-gradient(90deg, transparent, var(--cyan), var(--emerald), transparent)" }} />
            <div className="absolute inset-0 h-full w-1/4" style={{ background: "linear-gradient(90deg, transparent, oklch(0.9 0.1 180 / 0.8), transparent)", animation: !reducedMotion ? "shimmer-line 4s linear infinite" : undefined }} />
          </div>
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative text-center"
            >
              <div
                className="relative z-10 mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full glass-strong neon-border"
                style={{ animation: !reducedMotion ? `glow-breathe 3s ease-in-out ${i * 0.5}s infinite` : undefined }}
              >
                <s.icon className="h-9 w-9 text-accent" />
                <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-background font-mono text-xs font-bold text-accent border border-accent/30">
                  {i + 1}
                </span>
              </div>
              {i === 3 && <SoundWaves count={9} className="mx-auto -mt-2 mb-3" color="var(--accent)" />}
              <h4 className="mb-2 font-display text-lg font-bold">{s.title}</h4>
              <p className="text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative px-6 py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(ellipse, oklch(0.5 0.2 180 / 0.3), transparent 70%)",
          animation: !reducedMotion ? "hue-drift 20s ease-in-out infinite" : undefined,
        }}
      />
      <SectionHeader kicker="Impact" title="Measured in moments of freedom." />
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="rounded-2xl glass p-8 text-center relative overflow-hidden"
            style={{ animation: !reducedMotion ? `glow-breathe 4s ease-in-out ${i * 1}s infinite` : undefined }}
          >
            <ClarityShimmer />
            <div className="relative z-10">
              <div className="text-5xl font-bold text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-12 max-w-6xl rounded-2xl glass p-8 relative overflow-hidden">
        <ClarityShimmer />
        <div className="relative z-10">
          <div className="mb-6 flex items-center justify-between">
            <h4 className="font-display text-lg font-bold">Real-world accessibility uplift</h4>
            <div className="flex items-center gap-2">
              <SoundWaves count={5} color="var(--accent)" />
              <span className="font-mono text-xs text-muted-foreground">LIVE · 2025</span>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: "Independent commute", v: 87 },
              { label: "Reading printed text", v: 76 },
              { label: "Navigation confidence", v: 62 },
              { label: "Social recognition", v: 77 },
            ].map((b, i) => (
              <div key={b.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-foreground/80">{b.label}</span>
                  <span className="font-mono text-accent">{b.v}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${b.v}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
                    className="h-full rounded-full relative overflow-hidden"
                    style={{ background: "var(--gradient-neon)", boxShadow: "0 0 20px var(--cyan)" }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.3), transparent)",
                        animation: !reducedMotion ? "shimmer-line 2s ease-in-out infinite" : undefined,
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Research() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const blueGlow = useTransform(p, [0, 0.3, 0.5], [0.6, 0.3, 0]);
  const reducedMotion = useReducedMotion();

  const researchData = [
    { stat: "2.2B", label: "people globally with vision impairment", source: "WHO 2023", primary: true },
    { stat: "61%", label: "report unsafe outdoor navigation daily", source: "RNIB Study", primary: false },
    { stat: "<10%", label: "have access to assistive smart-tech", source: "Accessibility Index", primary: false },
  ];

  return (
    <section id="research" ref={sectionRef} className="relative px-6 py-32 overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.35 0.18 180 / 0.4), transparent 70%)",
          opacity: blueGlow,
        }}
      />
      <BlueGlowOrb className="-left-20 top-1/4 h-[300px] w-[300px]" />
      <BlueGlowOrb className="-right-20 bottom-1/4 h-[250px] w-[250px]" style={{ animationDelay: "2s" }} />

      <SectionHeader kicker="Research" title="The accessibility gap is real." />
      <div className="relative mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {researchData.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
            className="rounded-2xl glass p-8 relative overflow-hidden"
            style={{ animation: !reducedMotion ? `blue-pulse-shadow ${r.primary ? 3 : 5}s ease-in-out ${i * 0.8}s infinite` : undefined }}
          >
            {r.primary && (
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 30%, oklch(0.45 0.2 180 / 0.2), transparent 60%)",
                  animation: !reducedMotion ? "blue-pulse 3s ease-in-out infinite" : undefined,
                }}
              />
            )}
            <ClarityShimmer />
            <div className="relative z-10">
              <div
                className="text-5xl font-bold"
                style={
                  r.primary
                    ? {
                        background: "linear-gradient(135deg, oklch(0.75 0.18 180), oklch(0.8 0.15 140))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        animation: !reducedMotion ? "text-glow-pulse 3s ease-in-out infinite" : undefined,
                      }
                    : {}
                }
              >
                {r.stat}
              </div>
              <p className="mt-3 text-sm text-foreground/80">{r.label}</p>
              <div className="mt-4 flex items-center gap-2">
                <div
                  className="h-px flex-1"
                  style={{
                    background: r.primary ? "linear-gradient(90deg, oklch(0.5 0.15 180 / 0.5), transparent)" : "var(--border)",
                  }}
                />
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{r.source}</div>
              </div>
            </div>
            {r.primary && (
              <div aria-hidden className="absolute -top-px -right-px h-16 w-16 overflow-hidden rounded-tr-2xl">
                <div className="absolute top-0 right-0 h-[2px] w-16" style={{ background: "linear-gradient(90deg, transparent, oklch(0.6 0.2 180))" }} />
                <div className="absolute top-0 right-0 h-16 w-[2px]" style={{ background: "linear-gradient(180deg, oklch(0.6 0.2 180), transparent)" }} />
              </div>
            )}
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mx-auto mt-12 max-w-2xl rounded-2xl glass p-6 text-center relative overflow-hidden"
      >
        <ClarityShimmer />
        <div className="relative z-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <Eye className="h-4 w-4 text-accent" />
          <span>ThirdEye exists to close this gap — one step, one voice, one life at a time.</span>
          <Eye className="h-4 w-4 text-accent" />
        </div>
      </motion.div>
    </section>
  );
}

function Achievements() {
  const reducedMotion = useReducedMotion();

// Inside the Achievements component

const floatingFrames = [
  {
    src: YUVAipic, // ❌ Wrong: src: "YUVAipic"  ✅ Correct: src: YUVAipic
    label: "YUVAi Global",
    icon: Trophy,
    x: 195,
    y: -20,
    width: 170,
    height: 130,
    rotate: -5,
    floatDelay: 0,
    floatDuration: 5,
  },
  {
    src: catalystPic, // ❌ Wrong: src: "catalystPic"  ✅ Correct: src: catalystPic
    label: "CATALYST Winner",
    icon: Award,
    x: -30,
    y: 240,
    width: 150,
    height: 115,
    rotate: 6,
    floatDelay: 1.5,
    floatDuration: 4.5,
  },
  {
    src: indiiaiPic, // ❌ Wrong: src: "indiiaiPic"  ✅ Correct: src: indiiaiPic
    label: "IndiaAI Summit",
    icon: Building2,
    x: -50,
    y: 60,
    width: 150,
    height: 115,
    rotate: -8,
    floatDelay: 3,
    floatDuration: 4,
  },
];

  return (
    <section className="relative px-6 py-32">
      {/* Desktop floating cluster */}
      <div className="absolute right-0 xl:right-4 top-1/2 -translate-y-1/2 z-20 hidden lg:block" style={{ width: "380px", height: "440px" }}>
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 80 }}
          className="relative w-full h-full"
        >
          {/* Profile - center of cluster */}
          <motion.div
            className="absolute z-10"
            style={{ left: "90px", top: "120px", width: "200px", height: "200px" }}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            <motion.div
              className="relative group cursor-pointer w-full h-full"
              whileHover={{ scale: 1.08, y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div
                className="absolute rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                style={{ inset: "-20px", background: "radial-gradient(circle, oklch(0.6 0.25 180 / 0.5), transparent 70%)" }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  inset: "-8px",
                  background: "conic-gradient(from 0deg, oklch(0.7 0.2 180), oklch(0.7 0.2 140), oklch(0.7 0.2 160), oklch(0.7 0.2 180))",
                  animation: !reducedMotion ? "hue-drift 8s linear infinite" : undefined,
                }}
              />
              <div className="absolute rounded-full bg-background" style={{ inset: "-3px" }} />
              <div
                className="relative w-full h-full rounded-full overflow-hidden border-2 border-border"
                style={{ boxShadow: "0 0 30px oklch(0.5 0.2 180 / 0.2)" }}
              >
                <img src={profilePic} alt="Soham Sawant" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              {/* Name badge */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap z-30">
                <div className="glass-strong rounded-full px-4 py-1.5 neon-border flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                  style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
                  <Sparkles className="h-3 w-3 text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/90">Soham Sawant</span>
                  <Sparkles className="h-3 w-3 text-accent" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating frames */}
          {floatingFrames.map((frame, i) => (
            <motion.div
              key={frame.label}
              className="absolute"
              style={{
                left: `${frame.x}px`,
                top: `${frame.y}px`,
                width: `${frame.width}px`,
                height: `${frame.height}px`,
                zIndex: i === 0 ? 20 : i === 1 ? 5 : 15,
                animation: !reducedMotion ? `animate-float ${frame.floatDuration}s ease-in-out ${frame.floatDelay}s infinite` : undefined,
              }}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.2, type: "spring", stiffness: 100 }}
            >
              <motion.div
                className="relative group/f h-full w-full cursor-pointer"
                whileHover={{ scale: 1.12, y: -6 }}
                transition={{ type: "spring", stiffness: 350, damping: 12 }}
                style={{ transform: `rotate(${frame.rotate}deg)` }}
              >
                <div
                  className="absolute rounded-2xl opacity-0 group-hover/f:opacity-100 transition-opacity duration-500 blur-xl"
                  style={{ inset: "-12px", background: "radial-gradient(circle, oklch(0.6 0.2 180 / 0.4), transparent 70%)" }}
                />
                <div
                  className="absolute rounded-2xl"
                  style={{
                    inset: "-2px",
                    background: "conic-gradient(from 0deg, oklch(0.5 0.15 180), oklch(0.5 0.15 140), oklch(0.5 0.15 160), oklch(0.5 0.15 180))",
                  }}
                />
                <div className="absolute rounded-2xl bg-background" style={{ inset: "-3px" }} />
                <div
                  className="relative h-full w-full overflow-hidden rounded-2xl border border-border/50"
                  style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.5)", background: "oklch(0.12 0.03 180)" }}
                >
                  <img src={frame.src} alt={frame.label} className="w-full h-full object-cover transition-transform duration-700 group-hover/f:scale-110" style={{ display: "block" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-2 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <frame.icon className="h-3 w-3 shrink-0 text-accent" />
                      <span className="font-mono uppercase tracking-wider text-foreground/80 truncate" style={{ fontSize: "9px" }}>{frame.label}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
                      <span className="font-mono text-accent/70" style={{ fontSize: "7px" }}>LIVE</span>
                    </div>
                  </div>
                  <div className="absolute border-l border-t border-accent/30 rounded-tl" style={{ top: "5px", left: "5px", width: "8px", height: "8px" }} />
                  <div className="absolute border-r border-t border-accent/30 rounded-tr" style={{ top: "5px", right: "5px", width: "8px", height: "8px" }} />
                  <div className="absolute border-l border-b border-accent/30 rounded-bl" style={{ bottom: "22px", left: "5px", width: "8px", height: "8px" }} />
                  <div className="absolute border-r border-b border-accent/30 rounded-br" style={{ bottom: "22px", right: "5px", width: "8px", height: "8px" }} />
                </div>
              </motion.div>
            </motion.div>
          ))}

          {/* Dashed connector lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 380 440" fill="none">
            <line x1="190" y1="180" x2="280" y2="50" stroke="oklch(0.6 0.2 180)" strokeWidth="1" strokeDasharray="3 5" opacity="0.2" />
            <line x1="150" y1="280" x2="60" y2="300" stroke="oklch(0.6 0.2 140)" strokeWidth="1" strokeDasharray="3 5" opacity="0.2" />
            <line x1="110" y1="200" x2="40" y2="120" stroke="oklch(0.6 0.2 160)" strokeWidth="1" strokeDasharray="3 5" opacity="0.2" />
          </svg>

          {/* Particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-accent/25"
              style={{
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                left: `${8 + (i * 41) % 84}%`,
                top: `${5 + (i * 53) % 90}%`,
                animation: !reducedMotion ? `dot-float ${2.5 + (i % 3)}s ease-in-out ${(i * 0.4) % 2}s infinite` : undefined,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Glow */}
      <div
        aria-hidden
        className="absolute left-1/4 top-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.5 0.2 180 / 0.4), transparent 70%)",
          animation: !reducedMotion ? "blue-pulse 5s ease-in-out infinite" : undefined,
        }}
      />

      <SectionHeader kicker="Recognition" title="Earning trust, one milestone at a time." />
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <div className="relative space-y-6 border-l border-border pl-8">
          <div
            aria-hidden
            className="absolute left-0 top-0 h-full w-px overflow-hidden"
            style={{ background: "linear-gradient(180deg, var(--cyan), var(--emerald), transparent)" }}
          >
            <div
              className="h-8 w-full"
              style={{
                background: "linear-gradient(90deg, transparent, oklch(0.9 0.1 180 / 0.8), transparent)",
                animation: !reducedMotion ? "shimmer-line 3s linear infinite" : undefined,
              }}
            />
          </div>
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, x: -30, filter: "blur(3px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-2xl glass p-6 group hover:glow transition-shadow"
            >
              <span className="absolute -left-[42px] top-6 grid h-6 w-6 place-items-center rounded-full glass-strong neon-border">
                <a.icon className="h-3 w-3 text-accent" />
              </span>
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-display text-lg font-semibold">{a.title}</h4>
                <span className="shrink-0 font-mono text-xs text-muted-foreground rounded-full px-3 py-1 glass">{a.year}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "var(--gradient-neon)" }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile - simple grid below */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12 lg:hidden"
      >
        <div className="flex justify-center mb-6">
          <div className="relative w-28 h-28">
            <div
              className="absolute rounded-full"
              style={{
                inset: "-6px",
                background: "conic-gradient(from 0deg, oklch(0.7 0.2 180), oklch(0.7 0.2 140), oklch(0.7 0.2 180))",
                animation: !reducedMotion ? "hue-drift 8s linear infinite" : undefined,
              }}
            />
            <div className="absolute rounded-full bg-background" style={{ inset: "-2px" }} />
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-border" style={{ boxShadow: "0 0 20px oklch(0.5 0.2 180 / 0.2)" }}>
              <img src={profilePic} alt="Soham Sawant" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          {floatingFrames.map((frame, i) => (
            <motion.div
              key={frame.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1 }}
            >
              <div
                className="relative overflow-hidden rounded-xl border border-border/50"
                style={{ aspectRatio: "4/3", boxShadow: "0 4px 16px rgba(0,0,0,0.3)", background: "oklch(0.12 0.03 180)" }}
              >
                <img src={frame.src} alt={frame.label} className="w-full h-full object-cover" style={{ display: "block" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-1.5">
                  <div className="flex items-center gap-1">
                    <frame.icon className="h-2.5 w-2.5 text-accent" />
                    <span className="font-mono uppercase tracking-wider text-foreground/80 truncate" style={{ fontSize: "7px" }}>{frame.label}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
} 

function Demo() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="demo" className="relative px-6 py-32">
      <SectionHeader
        kicker="Live"
        title="See ThirdEye in action."
        sub="A glimpse of the AI engine narrating a real scene."
      />

      <div className="mx-auto max-w-6xl">
        {/* Wrapper div for animation */}
        <div
          style={{
            animation: !reducedMotion
              ? "glow-breathe 5s ease-in-out infinite"
              : undefined,
          }}
        >
          <TiltCard className="rounded-3xl glass-strong p-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              <div
                aria-hidden
                className="absolute inset-0 grid-bg opacity-20 z-0"
              />

              <div
                aria-hidden
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(0,255,200,0.15), transparent 70%)",
                }}
              />

              <iframe
                className="absolute inset-0 z-10 h-full w-full rounded-2xl"
                src="https://www.youtube.com/embed/H2pspfl03rA?autoplay=1&mute=1&loop=1&playlist=H2pspfl03rA&controls=1&rel=0"
                title="ThirdEye Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <div className="pointer-events-none absolute inset-x-8 bottom-8 z-20 flex flex-wrap items-end gap-2">
                {[
                  { text: "Person · 0.96", hasSound: false },
                  { text: "Stairs ahead · 3m", hasSound: true },
                  { text: "Sign: EXIT", hasSound: false },
                  { text: "Vehicle · left", hasSound: true },
                ].map((t, i) => (
                  <motion.span
                    key={t.text}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                    className="rounded-full border border-cyan-400/50 bg-black/40 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-cyan-200 backdrop-blur-md flex items-center gap-2"
                  >
                    {t.text}

                    {t.hasSound && (
                      <SoundWaves
                        count={3}
                        color="oklch(0.8 0.15 180)"
                      />
                    )}
                  </motion.span>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function Stack() {
  const icons: Record<string, React.ElementType> = {
    ESP32: Cpu, OpenCV: Camera, YOLO: ScanText, Python: Brain, TensorFlow: Brain,
    "Speech AI": Mic, GPS: MapPin, IoT: Radio, Cloud: Cloud,
  };
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative px-6 py-32">
      <SectionHeader kicker="Stack" title="A glowing ecosystem of intelligence." />
      <div className="mx-auto max-w-5xl">
        <div className="relative aspect-square max-w-xl mx-auto">
          {/* Center logo */}
          <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full glass-strong neon-border glow z-10"
            style={{ animation: !reducedMotion ? "glow-breathe 3s ease-in-out infinite" : undefined }}>
            <img src={thirdeyelogo} alt="ThirdEye Logo" className="h-16 w-16 object-contain" />
          </div>

          {/* Outer orbit ring - spins clockwise */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "80%",
              height: "80%",
              border: "1px solid var(--border)",
              animation: !reducedMotion ? "spin-orbit-cw 30s linear infinite" : undefined,
            }}
          >
            {/* Shimmer pulse on the ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent 0%, oklch(0.6 0.2 180 / 0.3) 5%, transparent 10%)",
                animation: !reducedMotion ? "spin-orbit-cw 30s linear infinite" : undefined,
              }}
            />
          </div>

          {/* Inner orbit ring - spins counter-clockwise */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "55%",
              height: "55%",
              border: "1px solid var(--border)",
              animation: !reducedMotion ? "spin-orbit-ccw 25s linear infinite" : undefined,
            }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 180deg, transparent 0%, oklch(0.6 0.2 140 / 0.3) 5%, transparent 10%)",
                animation: !reducedMotion ? "spin-orbit-ccw 25s linear infinite" : undefined,
              }}
            />
          </div>

          {/* Dotted mid-ring - spins slow opposite direction */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "67%",
              height: "67%",
              border: "1px dashed var(--border)",
              opacity: 0.4,
              animation: !reducedMotion ? "spin-orbit-cw 45s linear infinite" : undefined,
            }}
          />

          {/* Tech nodes */}
          {stack.map((tech, i) => {
            const angle = (i / stack.length) * Math.PI * 2;
            const r = 42;
            const x = 50 + r * Math.cos(angle);
            const y = 50 + r * Math.sin(angle);
            const Icon = icons[tech] ?? Cpu;
            return (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: "spring" }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <div className="flex flex-col items-center gap-2 group">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl glass-strong neon-border transition-all duration-300 hover:scale-110 hover:glow">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">{tech}</span>
                </div>
              </motion.div>
            );
          })}

          {/* Orbiting glow dot - outer ring */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{
              background: "var(--cyan)",
              boxShadow: "0 0 10px var(--cyan), 0 0 20px var(--cyan)",
              animation: !reducedMotion ? "orbit-dot-outer 6s linear infinite" : undefined,
            }}
          />

          {/* Orbiting glow dot - inner ring */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{
              background: "var(--emerald)",
              boxShadow: "0 0 8px var(--emerald), 0 0 16px var(--emerald)",
              animation: !reducedMotion ? "orbit-dot-inner 4s linear infinite" : undefined,
            }}
          />

          {/* Orbiting glow dot - mid ring */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full"
            style={{
              background: "var(--accent)",
              boxShadow: "0 0 6px var(--accent), 0 0 12px var(--accent)",
              animation: !reducedMotion ? "orbit-dot-mid 8s linear infinite" : undefined,
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Team() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="team" className="relative px-6 py-32">
      <BrailleDots className="opacity-[0.015]" />
      <SectionHeader kicker="Team" title="The humans behind the vision." />
      <div className="relative mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <TiltCard className="rounded-2xl glass p-6 text-center group relative overflow-hidden">
              <ClarityShimmer />
              <div className="relative z-10">
                <div className="mx-auto mb-4 grid h-24 w-24 place-items-center rounded-full text-3xl font-bold text-primary-foreground"
                  style={{
                    background: "var(--gradient-neon)",
                    animation: !reducedMotion ? "glow-breathe 3s ease-in-out infinite" : undefined,
                    boxShadow: "0 0 30px oklch(0.6 0.2 180 / 0.3)",
                  }}
                >
                  {m.initials}
                </div>
                <h4 className="font-display text-lg font-bold">{m.name}</h4>
                <div className="text-xs text-accent">{m.role}</div>
                <div className="mt-2 text-xs text-muted-foreground">{m.skills}</div>
                <div className="mt-4 flex justify-center gap-3">
                  <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-accent transition-colors"><Linkedin className="h-4 w-4" /></a>
                  <a href="#" aria-label="GitHub" className="text-muted-foreground hover:text-accent transition-colors"><Github className="h-4 w-4" /></a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Roadmap() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="roadmap" className="relative px-6 py-32">
      <SectionHeader kicker="Future" title="The road ahead." />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-4">
        {roadmap.map((r, i) => (
          <motion.div
            key={r.q}
            initial={{ opacity: 0, y: 30, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <TiltCard className="h-full rounded-2xl glass p-6 group relative overflow-hidden">
              <ClarityShimmer />
              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-2">
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{r.q} · 2026</div>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <h4 className="mb-2 font-display text-xl font-bold">{r.title}</h4>
                <p className="text-sm text-muted-foreground">{r.desc}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "var(--gradient-neon)" }} />
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Collaboration() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative px-6 py-32">
      <SectionHeader kicker="Together" title="Built with serious partners." sub="Open to collaboration with mission-aligned institutions." />
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3">
        {partners.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-full glass px-6 py-3 text-sm font-semibold neon-border hover:glow transition-all duration-300 cursor-default group"
          >
            <span className="group-hover:text-accent transition-colors">{p}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="contact" className="relative px-6 py-32">
      <div aria-hidden className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.4 0.15 180 / 0.2), transparent 70%)", animation: !reducedMotion ? "blue-pulse 6s ease-in-out infinite" : undefined }} />
      <SectionHeader kicker="Contact" title="Let's build sight together." />
      <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div className="rounded-3xl glass-strong p-8 relative overflow-hidden">
          <ClarityShimmer />
          <div className="relative z-10">
            <h3 className="mb-6 font-display text-2xl font-bold">Reach out</h3>
            <div className="space-y-4 text-sm">
              {[
                { icon: Mail, text: "rishisawant.work@gmail.com", href: "mailto:rishisawant.work@gmail.com" },
                { icon: Phone, text: "+91 7219570353", href: "tel:+917219570353" },
                { icon: Github, text: "github.com/sawant-rishi-dev", href: "https://github.com/sawant-rishi-dev/Thirdeye.git" },
                { icon: Linkedin, text: "linkedin.com/in/rishi-sawant-dev", href: "https://www.linkedin.com/in/rishi-sawant-dev/" },
              ].map((item) => (
                <a key={item.text} href={item.href} className="flex items-center gap-3 text-foreground/90 hover:text-accent transition-colors group">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg neon-border">
                    <item.icon className="h-4 w-4 text-accent" />
                  </div>
                  {item.text}
                  <ArrowRight className="h-3 w-3 ml-auto opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <form className="rounded-3xl glass p-8 relative overflow-hidden" onSubmit={(e) => e.preventDefault()}>
          <ClarityShimmer />
          <div className="relative z-10 space-y-4">
            <label className="block group">
              <span className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground group-focus-within:text-accent transition-colors">Name</span>
              <input type="text" required className="w-full rounded-xl bg-input px-4 py-3 text-sm outline-none ring-0 focus:ring-2 focus:ring-accent/50 transition-all focus:shadow-[0_0_20px_oklch(0.6_0.2_180/0.2)]" />
            </label>
            <label className="block group">
              <span className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground group-focus-within:text-accent transition-colors">Email</span>
              <input type="email" required className="w-full rounded-xl bg-input px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all focus:shadow-[0_0_20px_oklch(0.6_0.2_180/0.2)]" />
            </label>
            <label className="block group">
              <span className="mb-2 block text-xs uppercase tracking-wider text-muted-foreground group-focus-within:text-accent transition-colors">Message</span>
              <textarea rows={4} required className="w-full rounded-xl bg-input px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all focus:shadow-[0_0_20px_oklch(0.6_0.2_180/0.2)] resize-none" />
            </label>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground hover:glow transition-all"
              style={{ background: "var(--gradient-neon)" }}>
              Send Message <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <a href="#" className="flex items-center gap-2 font-display font-bold tracking-wider group">
          <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: "var(--gradient-neon)" }}>
            <img src={thirdeyelogo} alt="ThirdEye Logo" className="h-5 w-5 object-contain" />
          </span>
          <span className="text-foreground group-hover:text-accent transition-colors duration-300">THIRDEYE</span>
        </a>
        <div className="flex flex-col items-center gap-1 text-center sm:items-end sm:text-right">
          <div className="flex items-center gap-2">
            <Eye className="h-3 w-3 text-accent/50" />
            <span>© 2026 ThirdEye · AI assistive technology for the visually impaired.</span>
            <Eye className="h-3 w-3 text-accent/50" />
          </div>
          <span className="text-[11px] tracking-wide text-muted-foreground/80">
            thirdeye.<span className="font-semibold text-accent">fun</span> —{" "}
            <strong className="text-foreground/90">F</strong>unctional ·{" "}
            <strong className="text-foreground/90">U</strong>ser ·{" "}
            <strong className="text-foreground/90">N</strong>avigation
          </span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yDevice = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const reducedMotion = useReducedMotion();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      <SkipNavLink />

      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 mix-blend-screen opacity-[0.04]"
        style={{
          background: "conic-gradient(from 0deg at 50% 50%, oklch(0.6 0.2 180), oklch(0.6 0.2 140), oklch(0.6 0.2 160), oklch(0.6 0.2 180))",
          animation: !reducedMotion ? "hue-drift 25s linear infinite" : undefined,
        }} />

      <div className="dark relative min-h-screen text-foreground" style={{ background: "var(--gradient-hero)" }}>
        <Nav />

        <section ref={heroRef} className="relative min-h-screen overflow-hidden perspective-1000">
          <motion.div aria-hidden className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{ backgroundImage: `url(${bgNebula})`, y: yBg }} />
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
          <motion.div className="absolute inset-0" style={{ y: yMid }}>
            <Particles count={60} />
          </motion.div>

          <div aria-hidden className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.6 0.25 180 / 0.5), transparent 70%)", animation: !reducedMotion ? "hue-drift 12s ease-in-out infinite, pulse-glow 4s ease-in-out infinite" : undefined }} />
          <div aria-hidden className="absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.6 0.25 140 / 0.45), transparent 70%)", animation: !reducedMotion ? "hue-drift-reverse 15s ease-in-out infinite, pulse-glow 4s ease-in-out 1.5s infinite" : undefined }} />

          <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Next-Gen Assistive AI
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}
              className="max-w-5xl text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="text-gradient">Empowering Independence</span><br />
              <span className="text-foreground">Through AI Vision Assistance</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 max-w-2xl text-base text-muted-foreground sm:text-lg">
              ThirdEye is an AI-powered assistive system for the visually impaired, Alzheimer's patients, and elderly.
              <br className="hidden sm:block" />
              <strong className="text-foreground">Real-time object detection, navigation, and voice guidance.</strong>
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#demo" className="group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:glow"
                 style={{ background: "var(--gradient-neon)" }}>
                <Play className="h-4 w-4" /> Watch Demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full glass-strong px-7 py-3.5 text-sm font-semibold neon-border hover:glow">
                <Sparkles className="h-4 w-4" /> Explore Features
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground/90 hover:text-foreground hover:glow">
                <Handshake className="h-4 w-4" /> Collaborate
              </a>
            </motion.div>

            <motion.div style={{ y: yDevice }} initial={{ opacity: 0, scale: 0.8, rotateX: 30 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="relative mt-16 w-full max-w-4xl">
              <div className="relative animate-float" style={{ animation: !reducedMotion ? "animate-float 6s ease-in-out infinite" : undefined }}>
                <LightRays />
                <img src={heroDevice} alt="ThirdEye AI smart cane for the visually impaired" width={1536} height={1536}
                  className="relative z-10 mx-auto w-full max-w-2xl drop-shadow-[0_30px_60px_oklch(0.6_0.25_180/0.4)]" />
                <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/30"
                  style={{ animation: !reducedMotion ? "pulse-glow 3s ease-in-out infinite, hue-drift 10s ease-in-out infinite" : undefined }} />
                <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40"
                  style={{ animation: !reducedMotion ? "pulse-glow 3s ease-in-out 1s infinite, hue-drift-reverse 8s ease-in-out infinite" : undefined }} />
                <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
                  style={{ animation: !reducedMotion ? "blue-pulse 5s ease-in-out 0.5s infinite" : undefined }} />
                <FloatingChip icon={Volume2} label="OBJECT · 98%" className="left-[5%] top-[20%]" delay={0} />
                <FloatingChip icon={Volume2} label="VOICE · LIVE" className="right-[6%] top-[10%]" delay={1.2} hasSound />
                <FloatingChip icon={MapPin} label="NAV · 12m" className="left-[10%] bottom-[10%]" delay={2.4} />
                <FloatingChip icon={ScanText} label="OCR · READ" className="right-[8%] bottom-[18%]" delay={0.6} />
              </div>
            </motion.div>
          </motion.div>
        </section>

        <main id="main-content">
          <About />
          <BlindnessTypes />
          <Features />
          <HowItWorks />
          <Impact />
          <VisualImpairmentSimulation /> {/* 🌸 NEW: Garden Blur Simulation */}
          <VisionSimulation />
          <Research />
          <Achievements />
          <Demo />
          <Stack />
          <Team />
          <Roadmap />
          <Collaboration />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ThirdEye — Functional User Navigation (thirdeye.fun) | AI Vision Assistance" },
      {
        name: "description",
        content:
          "ThirdEye (thirdeye.fun) — Functional User Navigation: an AI-powered smart cane that empowers the visually impaired with real-time scene understanding, offline SLAM navigation, OCR text reading, currency detection, and voice guidance.",
      },
      {
        name: "keywords",
        content:
          "ThirdEye, thirdeye.fun, Functional User Navigation, AI smart cane, assistive technology, visually impaired, blind navigation, AI vision assistance, LiDAR cane, OCR text reader, currency detection, Guardian Connect",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://thirdeye.fun/" },
      { property: "og:site_name", content: "ThirdEye — Functional User Navigation" },
      { property: "og:title", content: "ThirdEye — Functional User Navigation (thirdeye.fun)" },
      {
        property: "og:description",
        content:
          "Functional User Navigation powered by AI: smart cane with real-time object detection, offline SLAM navigation, OCR text reading, and voice guidance for the visually impaired.",
      },
      { property: "og:image", content: "https://thirdeye.fun/logo.png" },
      { property: "og:image:alt", content: "ThirdEye — Functional User Navigation logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ThirdEye — Functional User Navigation (thirdeye.fun)" },
      {
        name: "twitter:description",
        content:
          "Functional User Navigation powered by AI: smart cane with real-time object detection, offline SLAM navigation, OCR text reading, and voice guidance for the visually impaired.",
      },
      { name: "twitter:image", content: "https://thirdeye.fun/logo.png" },
      { name: "theme-color", content: "oklch(0.45 0.15 180)" },
    ],
    links: [
      { rel: "canonical", href: "https://thirdeye.fun/" },
      { rel: "icon", href: "/logo.png", type: "image/png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "ThirdEye",
              alternateName: "ThirdEye — Functional User Navigation",
              url: "https://thirdeye.fun",
              logo: "https://thirdeye.fun/logo.png",
            },
            {
              "@type": "WebSite",
              name: "ThirdEye — Functional User Navigation",
              alternateName: "thirdeye.fun",
              url: "https://thirdeye.fun",
            },
            {
              "@type": "Product",
              name: "ThirdEye AI Smart Cane",
              description:
                "Functional User Navigation (F.U.N.) — AI-powered smart cane with LiDAR, ultrasonic, and IR sensor fusion, offline SLAM navigation, OCR text reading, currency detection, and Guardian Connect for the visually impaired.",
              brand: {
                "@type": "Brand",
                name: "ThirdEye",
              },
              image: "https://thirdeye.fun/logo.png",
              url: "https://thirdeye.fun/",
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});
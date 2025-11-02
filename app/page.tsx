"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PHASES = [
  { threshold: 0, label: "Spooling Neon Matrices" },
  { threshold: 12, label: "Calibrating Robloxian Avatar Shells" },
  { threshold: 28, label: "Infusing Particle Neonium" },
  { threshold: 42, label: "Stitching Quantum Obbys" },
  { threshold: 58, label: "Hyperloading VIP Emotes" },
  { threshold: 74, label: "Generating Secret Developer Console" },
  { threshold: 88, label: "Polishing Prism Portals" },
  { threshold: 97, label: "Pretending To Finish Up" }
];

const STATUS_FEED = [
  "Loading 980K+ outfits from the Radiant Catalog",
  "Amplifying sound for BoomBox Royale",
  "Warming up hoverboards for high-FPS drift",
  "Syncing emote chains with neon shaders",
  "Patching invisible collision memes",
  "Summoning quantum oof backups (just in case)",
  "Enforcing dance floor anti-gravity",
  "Injecting nightclub bloom filters",
  "Boosting velocity of rainbow trails",
  "Encrypting VIP lounge server IDs",
  "Polishing rare Core Memory crystals",
  "Dialing in the chroma storm forecast"
];

const TIPS = [
  "Pro Tip: Equip the Radiant Glidepack to skip lobby parkour.",
  "Insider: Shift + Click teleports instantly on neon conveyors.",
  "Rumor: Only 0.01% discover the hidden synthwave lounge.",
  "Flex: Use /hyperglow to toggle cinematic bloom.",
  "Shortcut: Triple-jump near holograms to unlock orbit mode."
];

type Shard = {
  id: number;
  rotation: number;
  delay: number;
  scale: number;
  x: number;
  y: number;
};

export default function Page() {
  const [progress, setProgress] = useState(3);
  const [statusIndex, setStatusIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [latency, setLatency] = useState(() => Math.round(20 + Math.random() * 7));
  const [slots, setSlots] = useState(() => Math.round(40 + Math.random() * 14));

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((value) => {
        if (value >= 99.6) {
          return 6 + Math.random() * 4;
        }
        const delta = Math.random() * 3.5 + 1.4;
        return Math.min(100, +(value + delta).toFixed(1));
      });
    }, 180);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((index) => (index + 1) % STATUS_FEED.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((index) => (index + 1) % TIPS.length);
    }, 5400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.round(18 + Math.random() * 9));
      setSlots(Math.round(42 + Math.random() * 11));
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  const phase = useMemo(() => {
    return PHASES.reduce((acc, candidate) => {
      if (progress >= candidate.threshold) {
        return candidate;
      }
      return acc;
    }, PHASES[0]);
  }, [progress]);

  const shards = useMemo<Shard[]>(() => {
    return Array.from({ length: 10 }).map((_, idx) => ({
      id: idx,
      rotation: Math.random() * 360,
      delay: Math.random() * 4,
      scale: 0.6 + Math.random() * 0.8,
      x: (Math.random() - 0.5) * 420,
      y: (Math.random() - 0.5) * 420
    }));
  }, []);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-6 sm:p-10">
      <div className="loading-grid" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative flex w-full max-w-5xl flex-col gap-10 rounded-3xl border border-cyan-400/20 bg-black/40 p-8 pt-10 shadow-[0_0_60px_rgba(95,155,255,0.25)] sm:p-14"
      >
        <div className="absolute -top-24 right-10 z-[-1] hidden h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl sm:block" />
        <div className="absolute -bottom-40 left-6 z-[-1] hidden h-72 w-72 rounded-full bg-violet-500/20 blur-3xl sm:block" />

        <section className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="relative mx-auto flex h-[320px] w-[320px] shrink-0 items-center justify-center">
            <div className="loader-orb">
              {[0, 1, 2].map((layer) => (
                <span
                  key={`ring-${layer}`}
                  className="ring"
                  style={{ animationDelay: `${layer * 0.5}s` }}
                />
              ))}

              {shards.map((shard) => (
                <motion.span
                  key={shard.id}
                  className="spark"
                  initial={{ rotate: shard.rotation }}
                  animate={{ rotate: shard.rotation + 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 9 + shard.delay,
                    ease: "linear",
                    delay: shard.delay
                  }}
                  style={{
                    transformOrigin: `${160 + shard.x}px ${160 + shard.y}px`,
                    scale: shard.scale
                  }}
                />
              ))}

              <motion.div
                className="absolute inset-1/4 rounded-full border border-cyan-300/40"
                animate={{ rotate: [0, 8, -6, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                className="absolute inset-[30%] rounded-full border border-violet-400/30"
                animate={{ rotate: [0, -10, 12, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-8">
            <header className="flex flex-col gap-4">
              <div className="loading-badge w-fit">
                <span className="relative z-10 font-mono text-xs uppercase tracking-[0.4em] text-cyan-200">
                  Hyper-Stage Loading Shell
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Roblox Hyperloader 7G
                </h1>
                <p className="max-w-xl text-base text-slate-200/85 sm:text-lg">
                  Dive into an exclusive, neon-drenched prelude to your next Roblox experience.
                  Our ever-looping hyperloader flexes fake analytics, glimmering overlays, and
                  a vibe so premium it must be classified.
                </p>
              </div>
            </header>

            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/40 bg-black/50 p-6 shadow-[0_0_50px_rgba(64,249,255,0.25)]">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-sm text-cyan-200/90">{phase.label}</span>
                    <div className="flex items-baseline gap-2">
                      <motion.span
                        key={Math.floor(progress)}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-5xl font-semibold text-white"
                      >
                        {progress.toFixed(1)}%
                      </motion.span>
                      <span className="font-mono text-sm uppercase tracking-[0.35em] text-cyan-200/70">
                        synchronizing
                      </span>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={statusIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="rounded-full border border-cyan-200/40 bg-cyan-300/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-cyan-100/80"
                    >
                      {STATUS_FEED[statusIndex]}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-cyan-200/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-lime-300"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.44, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-black/45 p-6">
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet-200/80">
                    Simulation Feed
                  </span>

                  <div className="ticker mt-4 w-full overflow-hidden">
                    <div className="ticker-track font-mono text-sm text-cyan-50/75">
                      {STATUS_FEED.concat(STATUS_FEED).map((line, idx) => (
                        <span key={`ticker-${idx}`}>{line}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-cyan-400/30 bg-black/45 p-6">
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                    Insider Signal
                  </span>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={tipIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="text-sm text-slate-200/90 sm:text-base"
                    >
                      {TIPS[tipIndex]}
                    </motion.p>
                  </AnimatePresence>

                  <div className="space-y-2 text-xs text-cyan-100/70 sm:text-sm">
                    <div className="flex justify-between font-mono uppercase tracking-[0.25em]">
                      <span>Latency Mirage</span>
                      <span>{latency}ms</span>
                    </div>
                    <div className="flex justify-between font-mono uppercase tracking-[0.25em] text-violet-100/80">
                      <span>Lounge Slots</span>
                      <span>{slots}/∞</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="neon-divider" />

        <footer className="flex flex-col gap-3 text-xs text-cyan-100/70 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono uppercase tracking-[0.25em] text-cyan-200/70">Roblox Hyperloader</span>
            <span className="hidden h-3 w-px bg-cyan-200/30 sm:block" />
            <span className="font-mono uppercase tracking-[0.25em] text-violet-200/90">
              Fabricated Prestige Only
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[0.7rem] uppercase tracking-[0.3em]">
            <span className="rounded-full border border-cyan-200/30 px-3 py-1 text-cyan-100/80">No Loading Needed</span>
            <span className="rounded-full border border-violet-200/30 px-3 py-1 text-violet-100/80">Pure Aesthetic Mode</span>
          </div>
        </footer>
      </motion.div>
    </main>
  );
}

'use client';

import { useState } from "react";
import {
  ArrowRight,
  Braces,
  Compass,
  Flame,
  Headphones,
  MessageCircle,
  Mic,
  Sparkles,
  Wand2,
  Waves,
} from "lucide-react";

type ScreenKey = "onboarding" | "hub";

const arenas = [
  {
    id: "mythic",
    title: "Mythic Strategists",
    subtitle: "Legend Weavers",
    description: "Design mythology-driven story arcs with a trio of immortal tacticians.",
    active: "3 personas live",
    mood: "Storycraft",
    accent: "from-[#7e4bff] via-[#b16dff] to-[#ff74df]",
    personas: [
      { name: "Astra", role: "Celestial Narrator", pulse: "shadow-[0_0_45px_rgba(178,124,255,0.45)]" },
      { name: "Kasai", role: "Flamebound Strategist", pulse: "shadow-[0_0_45px_rgba(255,116,164,0.45)]" },
    ],
    hooks: ["Mythic branding", "Lore-rich campaigns", "Continuity threads"],
  },
  {
    id: "quantum",
    title: "Quantum Echo Bay",
    subtitle: "Emotion Synth Lab",
    description: "Prototype empathic assistants that modulate tone in real-time.",
    active: "Pulse stable · 92%",
    mood: "Emotion Tech",
    accent: "from-[#31faff] via-[#5f9dff] to-[#ae72ff]",
    personas: [
      { name: "Vela", role: "Resonance Conductor", pulse: "shadow-[0_0_45px_rgba(95,157,255,0.45)]" },
      { name: "Echo", role: "Memory Weaver", pulse: "shadow-[0_0_45px_rgba(49,250,255,0.35)]" },
      { name: "Nami", role: "Sentiment Cartographer", pulse: "shadow-[0_0_45px_rgba(174,114,255,0.35)]" },
    ],
    hooks: ["Voice-to-emotion routing", "Adaptive dialogue", "Scene calibration"],
  },
  {
    id: "oracle",
    title: "Oracle's Promenade",
    subtitle: "Futurecasting Suite",
    description: "Sequence multi-agent debates to map possible futures for your product.",
    active: "Live scenario mode",
    mood: "Futures",
    accent: "from-[#ff6fb7] via-[#ff8de1] to-[#76d7ff]",
    personas: [
      { name: "Lyric", role: "Causal Composer", pulse: "shadow-[0_0_45px_rgba(255,111,183,0.4)]" },
      { name: "Riven", role: "Edge Case Oracle", pulse: "shadow-[0_0_45px_rgba(118,215,255,0.4)]" },
    ],
    hooks: ["Miro timeline export", "Scenario weaving", "Risk resonance"],
  },
];

const onboardingHighlights = [
  { icon: MessageCircle, label: "Text, voice & avatar synthesis" },
  { icon: Headphones, label: "Immersive sonic layers" },
  { icon: Wand2, label: "Adaptive persona choreography" },
];

export default function Home() {
  const [screen, setScreen] = useState<ScreenKey>("onboarding");

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-[12%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_top,_rgba(109,76,255,0.28),_rgba(5,4,20,0))] blur-3xl" />
      <div className="pointer-events-none absolute left-[-10%] bottom-[5%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(49,250,255,0.24),_rgba(5,4,20,0))] blur-3xl animate-aurora" />
      <div className="pointer-events-none absolute right-[-8%] top-[45%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,116,199,0.22),_rgba(5,4,20,0))] blur-3xl animate-aurora" />

      <main className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-10 px-6 pb-16 pt-14">
        <header className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/70 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[#d764ff]" />
            Design Arena
          </span>
          <h1
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Conversations that feel alive.
          </h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            Step inside a premium arena of emotionally intelligent AI personas.
            Navigate narrative-rich rooms, orchestrate multi-agent dialogues,
            and let the arena learn your creative rhythm.
          </p>
        </header>

        <div className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 p-1 text-sm backdrop-blur-xl">
          {[
            { key: "onboarding", label: "Onboarding" },
            { key: "hub", label: "Arena Hub" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setScreen(key as ScreenKey)}
              className={`relative flex min-w-[130px] items-center justify-center gap-2 rounded-full px-6 py-2.5 font-medium transition ${
                screen === key
                  ? "bg-gradient-to-r from-[#5d4bff] via-[#b16dff] to-[#ff74df] text-white shadow-[0_0_35px_rgba(132,76,255,0.35)]"
                  : "text-white/60 hover:text-white/80"
              }`}
            >
              {screen === key && (
                <span className="absolute inset-0 rounded-full bg-white/10" />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        <section className="relative w-full max-w-[420px]">
          <div className="absolute -left-10 top-16 h-36 w-36 rounded-full bg-[radial-gradient(circle,_rgba(49,250,255,0.35),_rgba(5,4,20,0))] blur-[70px]" />
          <div className="absolute -right-12 top-32 h-36 w-36 rounded-full bg-[radial-gradient(circle,_rgba(255,116,199,0.3),_rgba(5,4,20,0))] blur-[70px]" />

          <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[38px] border border-white/12 bg-white/[0.08] shadow-[0_30px_70px_rgba(8,4,26,0.55)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.14),_rgba(9,7,32,0.6))]" />
            <div className="relative z-10 h-full w-full overflow-hidden">
              {screen === "onboarding" ? <OnboardingScreen /> : <ArenaHubScreen />}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function OnboardingScreen() {
  return (
    <div className="flex h-full flex-col justify-between overflow-hidden px-8 pb-8 pt-10 text-white">
      <div className="space-y-6">
        <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.45em] text-white/60">
          <span>Design Arena</span>
          <span>Beta 01.2</span>
        </div>
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 text-xs text-cyan-200/70">
            <Waves className="h-4 w-4 text-cyan-200/80" /> Enter the Arena. Create
            your narrative.
          </p>
          <h2
            className="text-4xl leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your multi-agent story begins in three, two…
          </h2>
          <p className="text-sm leading-relaxed text-white/70">
            Meet emotionally attuned personas, each with distinct visual energy,
            story hooks, and reactive dialogue. Step into themed rooms and watch
            your narrative assemble in real-time.
          </p>
        </div>
      </div>

      <div className="relative flex h-[250px] flex-col items-center justify-center">
        <div className="absolute inset-0 translate-y-12 rounded-[80px] bg-gradient-to-br from-[#1a1234]/60 via-[#110926]/40 to-[#050414]/60 blur-3xl" />
        <div className="absolute left-1/2 top-12 h-52 w-52 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(124,90,255,0.65),_rgba(5,4,20,0))] opacity-70 blur-[60px]" />
        <div className="absolute left-[20%] top-16 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(49,250,255,0.55),_rgba(5,4,20,0))] blur-[50px] animate-pulse-soft" />
        <div className="absolute right-[18%] top-20 h-32 w-32 translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(255,116,199,0.55),_rgba(5,4,20,0))] blur-[60px] animate-pulse-soft delay-300" />

        <div className="relative flex items-center justify-center gap-5">
          {[
            {
              name: "Astra",
              tagline: "Celestial Guide",
              aura: "from-[#6755ff]/80 via-[#9a7dff]/60 to-transparent",
            },
            {
              name: "Kasai",
              tagline: "Flamebound Strategist",
              aura: "from-[#ff6fab]/80 via-[#ff87c8]/60 to-transparent",
            },
            {
              name: "Echo",
              tagline: "Memory Weaver",
              aura: "from-[#2af3ff]/80 via-[#64d6ff]/60 to-transparent",
            },
          ].map((persona) => (
            <div
              key={persona.name}
              className="relative flex h-36 w-28 flex-col items-center justify-end overflow-hidden rounded-[28px] border border-white/12 bg-white/8 px-3 pb-4 pt-6 text-center shadow-[0_25px_45px_rgba(8,5,28,0.55)] backdrop-blur-xl"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-[-40%] h-40 rounded-full bg-gradient-to-b ${persona.aura} opacity-90`}
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-[#120b2b]/60 text-xs uppercase tracking-[0.2em] text-white/60 shadow-[0_0_45px_rgba(109,76,255,0.25)]">
                AI
              </div>
              <h3 className="relative mt-3 text-base font-medium">{persona.name}</h3>
              <p className="relative mt-1 text-[0.65rem] text-white/60">
                {persona.tagline}
              </p>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/60 backdrop-blur">
          Aura Sync 92%
        </div>
      </div>

      <div className="space-y-5">
        <button className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-gradient-to-r from-[#5d4bff] via-[#b16dff] to-[#ff74df] px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_25px_45px_rgba(109,76,255,0.45)]">
          Enter the Arena
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <div className="flex items-center justify-between text-[0.7rem] text-white/60">
          <span className="inline-flex items-center gap-2">
            <Mic className="h-4 w-4 text-cyan-200/80" />
            Voice sync ready
          </span>
          <span className="inline-flex items-center gap-2">
            <Braces className="h-4 w-4 text-fuchsia-200/80" />
            Persona stack loaded
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 text-[0.75rem] text-white/70">
          {onboardingHighlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur"
            >
              <item.icon className="h-4 w-4 text-[#ff87c8]" />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArenaHubScreen() {
  return (
    <div className="flex h-full flex-col overflow-hidden text-white">
      <div className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(95,157,255,0.28),_rgba(7,4,32,0))] blur-[80px]" />
        <div className="pointer-events-none absolute bottom-16 right-[-60px] h-56 w-56 rounded-full bg-[radial-gradient(circle,_rgba(255,116,199,0.28),_rgba(7,4,32,0))] blur-[90px]" />

        <div className="relative z-10 flex h-full flex-col gap-6 overflow-y-auto px-7 pb-8 pt-9">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/45">
                Thursday · 21:47
              </p>
              <h2
                className="mt-3 text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Arena Hub
              </h2>
              <p className="mt-2 max-w-[240px] text-sm text-white/65">
                Choose a room, invite personas, and chart the emotional arc of your
                next conversation.
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 rounded-3xl border border-white/10 bg-white/[0.08] px-4 py-3 text-right">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                Resonance
              </span>
              <span className="flex items-center gap-2 text-lg font-semibold text-white">
                82%
                <Sparkles className="h-5 w-5 text-[#ff87c8]" />
              </span>
              <span className="text-[0.65rem] text-white/45">
                Recalibrating · 00:21s
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Story", "Strategy", "Emotion", "Prototype"].map((chip, index) => (
              <span
                key={chip}
                className={`inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] backdrop-blur ${
                  index === 0
                    ? "bg-white/15 text-white"
                    : "bg-white/[0.04] text-white/55"
                }`}
              >
                <Flame className="h-3.5 w-3.5 text-[#ff87c8]" />
                {chip}
              </span>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-[#110b25]/60 to-[#09061e]/90 p-5 shadow-[0_20px_45px_rgba(9,5,28,0.55)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">
                  Featured Arena
                </p>
                <h3
                  className="mt-3 text-2xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Symphony Draft
                </h3>
                <p className="mt-2 max-w-[240px] text-sm text-white/65">
                  Merge melodic prompts with poetic counsel. Three AI maestros await
                  your opening line.
                </p>
              </div>
              <button className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white transition hover:border-white/30">
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
            <div className="mt-5 flex items-center gap-4 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5">
                <Headphones className="h-3.5 w-3.5 text-[#5fd1ff]" /> Immersive soundscape
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5">
                <Waves className="h-3.5 w-3.5 text-[#ff87c8]" /> Emotion calibration
              </span>
            </div>
          </div>

          <div className="grid gap-4 pb-4">
            {arenas.map((arena) => (
              <article
                key={arena.id}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-[0_18px_35px_rgba(9,5,28,0.45)] backdrop-blur"
              >
                <div
                  className={`pointer-events-none absolute -right-8 top-[-20%] h-40 w-40 rounded-full bg-gradient-to-br ${arena.accent} opacity-60 blur-[70px]`}
                />
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-[0.35em] text-white/45">
                        {arena.subtitle}
                      </p>
                      <h4
                        className="mt-2 text-xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {arena.title}
                      </h4>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-white/60">
                      {arena.mood}
                    </span>
                  </div>
                  <p className="text-sm text-white/65">{arena.description}</p>

                  <div className="flex items-center gap-3 text-[0.7rem] text-white/55">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#ff87c8]" />
                      {arena.active}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3 py-1.5">
                      <Compass className="h-3.5 w-3.5 text-[#2af3ff]" />
                      Guided path
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[0.65rem] text-white/60">
                    {arena.hooks.map((hook) => (
                      <span
                        key={hook}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1"
                      >
                        {hook}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {arena.personas.map((persona) => (
                      <div
                        key={persona.name}
                        className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0b0520]/80 text-[0.65rem] uppercase tracking-[0.3em] ${persona.pulse}`}
                      >
                        AI
                      </div>
                    ))}
                    <div className="flex flex-col text-[0.7rem] text-white/60">
                      {arena.personas.map((persona) => (
                        <span key={persona.name}>
                          <span className="text-white/80">{persona.name}</span>{" "}
                          — {persona.role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-white/[0.06] px-6 py-5 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-11 flex-1 items-center justify-between rounded-full border border-white/15 bg-black/25 px-4 text-sm text-white/60">
            <span>Compose your opening line…</span>
            <div className="flex items-center gap-2 text-white/50">
              <Mic className="h-4 w-4" />
              <Headphones className="h-4 w-4" />
            </div>
          </div>
          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#5d4bff] via-[#b16dff] to-[#ff74df] text-white shadow-[0_10px_25px_rgba(132,76,255,0.45)]">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}

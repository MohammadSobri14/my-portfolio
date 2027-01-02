"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  PokemonSprite,
  PixelPokeball,
  PixelBerry,
  type PokemonId,
  type BallVariant,
} from "./PokemonSprites";

interface PetSpecies {
  id: PokemonId;
  name: string;
  cry: string;
  fx: string;
  fxColor: string;
  flying: boolean;
  hoverAltitude: number;
  speed: number;
  startPct: number;
  defaultDir: 1 | -1;
  width: number;
  auraClass?: string;
}

const ALL_SPECIES: PetSpecies[] = [
  {
    id: "pikachu",
    name: "Pikachu",
    cry: "Pika-pi!",
    fx: "⚡",
    fxColor: "text-amber-400",
    flying: false,
    hoverAltitude: 0,
    speed: 44,
    startPct: 0.1,
    defaultDir: 1,
    width: 48,
  },
  {
    id: "ditto",
    name: "Ditto",
    cry: "Transform!",
    fx: "✦",
    fxColor: "text-fuchsia-400",
    flying: false,
    hoverAltitude: 0,
    speed: 28,
    startPct: 0.28,
    defaultDir: 1,
    width: 48,
  },
  {
    id: "mewtwo",
    name: "Mewtwo",
    cry: "Psychic...",
    fx: "✦",
    fxColor: "text-purple-400",
    flying: true,
    hoverAltitude: 22,
    speed: 40,
    startPct: 0.5,
    defaultDir: -1,
    width: 48,
    auraClass: "bg-purple-500/20",
  },
  {
    id: "rayquaza",
    name: "Rayquaza",
    cry: "Sky High!",
    fx: "✧",
    fxColor: "text-emerald-400",
    flying: true,
    hoverAltitude: 34,
    speed: 56,
    startPct: 0.7,
    defaultDir: -1,
    width: 64,
    auraClass: "bg-emerald-500/20",
  },
  {
    id: "arceus",
    name: "Arceus",
    cry: "Judgment!",
    fx: "✦",
    fxColor: "text-amber-300",
    flying: true,
    hoverAltitude: 26,
    speed: 38,
    startPct: 0.88,
    defaultDir: -1,
    width: 56,
    auraClass: "bg-amber-400/20",
  },
  {
    id: "charmander",
    name: "Charmander",
    cry: "Chaar!",
    fx: "🔥",
    fxColor: "text-orange-400",
    flying: false,
    hoverAltitude: 0,
    speed: 38,
    startPct: 0.2,
    defaultDir: 1,
    width: 48,
  },
  {
    id: "bulbasaur",
    name: "Bulbasaur",
    cry: "Bulba~",
    fx: "🌿",
    fxColor: "text-emerald-400",
    flying: false,
    hoverAltitude: 0,
    speed: 32,
    startPct: 0.42,
    defaultDir: -1,
    width: 48,
  },
  {
    id: "squirtle",
    name: "Squirtle",
    cry: "Squirt!",
    fx: "💧",
    fxColor: "text-sky-400",
    flying: false,
    hoverAltitude: 0,
    speed: 36,
    startPct: 0.62,
    defaultDir: 1,
    width: 48,
  },
];

const DEFAULT_ACTIVE: PokemonId[] = [
  "pikachu",
  "ditto",
  "mewtwo",
  "rayquaza",
  "arceus",
];

const BALL_VARIANTS: BallVariant[] = ["poke", "great", "ultra", "master"];

type PetMode = "walk" | "idle" | "chase" | "happy" | "eat";

interface PetRuntime {
  x: number;
  dir: 1 | -1;
  mode: PetMode;
  timer: number;
  hopPhase: number;
  stepPhase: number;
  hoverPhase: number;
  dittoAs: PokemonId | null;
  dittoTimer: number;
  customCry: string | null;
}

interface PropItemRuntime {
  active: boolean;
  kind: "ball" | "berry";
  variant: BallVariant;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  ttl: number;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  colorClass: string;
}

export default function FooterPets() {
  const trackRef = useRef<HTMLDivElement>(null);
  const petDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const itemDomRef = useRef<HTMLDivElement>(null);
  const burstIdRef = useRef(0);

  const [activeIds, setActiveIds] = useState<PokemonId[]>(DEFAULT_ACTIVE);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [stepFrame, setStepFrame] = useState<0 | 1>(0);
  const [itemUi, setItemUi] = useState<{
    visible: boolean;
    kind: "ball" | "berry";
    variant: BallVariant;
  }>({ visible: false, kind: "ball", variant: "poke" });
  const [bursts, setBursts] = useState<BurstParticle[]>([]);

  const runtimeRef = useRef<Record<PokemonId, PetRuntime>>(
    Object.fromEntries(
      ALL_SPECIES.map((s) => [
        s.id,
        {
          x: 60,
          dir: s.defaultDir,
          mode: "walk" as PetMode,
          timer: 2.5 + Math.random() * 4,
          hopPhase: 0,
          stepPhase: Math.random() * 10,
          hoverPhase: Math.random() * Math.PI * 2,
          dittoAs: null,
          dittoTimer: 0,
          customCry: null,
        },
      ]),
    ) as Record<PokemonId, PetRuntime>,
  );

  const itemRef = useRef<PropItemRuntime>({
    active: false,
    kind: "ball",
    variant: "poke",
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    rotation: 0,
    ttl: 0,
  });

  const [petDirections, setPetDirections] = useState<Record<PokemonId, 1 | -1>>(
    () =>
      Object.fromEntries(
        ALL_SPECIES.map((s) => [s.id, s.defaultDir]),
      ) as Record<PokemonId, 1 | -1>,
  );
  const [petMoods, setPetMoods] = useState<Record<PokemonId, PetMode>>(
    () =>
      Object.fromEntries(ALL_SPECIES.map((s) => [s.id, "walk"])) as Record<
        PokemonId,
        PetMode
      >,
  );
  const [dittoForm, setDittoForm] = useState<PokemonId | null>(null);

  const activeIdsRef = useRef<PokemonId[]>(activeIds);
  activeIdsRef.current = activeIds;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = Math.max(280, track.clientWidth);
    activeIds.forEach((id) => {
      const species = ALL_SPECIES.find((s) => s.id === id);
      const node = petDomRefs.current[id];
      const pet = runtimeRef.current[id];
      if (!species || !node || !pet) return;
      pet.x = Math.max(8, Math.min(width - species.width - 8, pet.x));
      node.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${(-species.hoverAltitude).toFixed(1)}px, 0)`;
    });
  }, [activeIds]);

  const spawnBurst = (x: number, y: number, symbol: string, colorClass: string) => {
    const id = ++burstIdRef.current;
    setBursts((prev) => [...prev.slice(-8), { id, x, y, symbol, colorClass }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 900);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let trackWidth = Math.max(280, track.clientWidth);
    let visible = false;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let lastDrawTime = 0;
    let frameClock = 0;

    // Initial placement for every species
    ALL_SPECIES.forEach((species) => {
      const pet = runtimeRef.current[species.id];
      pet.x = Math.max(
        8,
        Math.min(trackWidth - species.width - 8, trackWidth * species.startPct),
      );
      const node = petDomRefs.current[species.id];
      if (node) {
        node.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${(-species.hoverAltitude).toFixed(1)}px, 0)`;
      }
    });

    const handleResize = () => {
      trackWidth = Math.max(280, track.clientWidth);
      ALL_SPECIES.forEach((species) => {
        const pet = runtimeRef.current[species.id];
        pet.x = Math.max(8, Math.min(trackWidth - species.width - 8, pet.x));
      });
    };

    const tick = (now: number) => {
      if (!visible) {
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);

      // Cap pixel-art animation to ~30fps for low CPU overhead
      if (now - lastDrawTime < 32) return;
      lastDrawTime = now;

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.06);
      lastTime = now;

      frameClock += dt;
      if (frameClock >= 0.31) {
        frameClock = 0;
        setStepFrame((prev) => (prev === 0 ? 1 : 0));
      }

      // Update thrown Pokéball or dropped Berry physics
      const item = itemRef.current;
      if (item.active) {
        item.ttl -= dt;
        item.vy += 460 * dt;
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        item.rotation += item.vx * dt * 3.5;

        if (item.y > 0) {
          item.y = 0;
          item.vy = -item.vy * (item.kind === "ball" ? 0.56 : 0.3);
          item.vx *= item.kind === "ball" ? 0.84 : 0.65;
          if (Math.abs(item.vy) < 16) item.vy = 0;
        }
        if (item.x < 10) {
          item.x = 10;
          item.vx = Math.abs(item.vx) * 0.7;
        } else if (item.x > trackWidth - 22) {
          item.x = trackWidth - 22;
          item.vx = -Math.abs(item.vx) * 0.7;
        }

        if (itemDomRef.current) {
          itemDomRef.current.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) rotate(${item.rotation.toFixed(0)}deg)`;
        }

        if (item.ttl <= 0) {
          item.active = false;
          setItemUi((prev) => ({ ...prev, visible: false }));
        }
      }

      let dirsChanged = false;
      let moodsChanged = false;
      const currentActive = activeIdsRef.current;

      currentActive.forEach((id) => {
        const species = ALL_SPECIES.find((s) => s.id === id);
        if (!species) return;
        const pet = runtimeRef.current[id];
        const prevDir = pet.dir;
        const prevMode = pet.mode;

        // Handle Ditto transform countdown
        if (id === "ditto" && pet.dittoAs) {
          pet.dittoTimer -= dt;
          if (pet.dittoTimer <= 0) {
            pet.dittoAs = null;
            setDittoForm(null);
            spawnBurst(pet.x + 20, -18, "✦", "text-fuchsia-400");
          }
        }

        pet.timer -= dt;
        pet.hoverPhase += dt * (species.id === "rayquaza" ? 3.2 : 2.2);

        const baseAltitude = species.flying
          ? -(species.hoverAltitude + Math.sin(pet.hoverPhase) * 6)
          : 0;
        let yOffset = baseAltitude;

        if (pet.mode === "happy" || pet.mode === "eat") {
          pet.hopPhase += dt * 11;
          yOffset = baseAltitude - Math.abs(Math.sin(pet.hopPhase)) * 10;
          if (pet.timer <= 0) {
            pet.mode = "walk";
            pet.customCry = null;
            pet.timer = 3 + Math.random() * 4;
          }
        } else if (pet.mode === "chase" && item.active) {
          const targetX = item.x - species.width / 2 + 8;
          const dx = targetX - pet.x;
          if (Math.abs(dx) < 16) {
            const caughtKind = item.kind;
            item.active = false;
            setItemUi((prev) => ({ ...prev, visible: false }));
            pet.mode = caughtKind === "berry" ? "eat" : "happy";
            pet.customCry = caughtKind === "berry" ? "Yummy!" : species.cry;
            pet.hopPhase = 0;
            pet.timer = 1.6;
            spawnBurst(
              pet.x + species.width / 2,
              yOffset - 16,
              caughtKind === "berry" ? "♥" : species.fx,
              caughtKind === "berry" ? "text-rose-400" : species.fxColor,
            );
          } else {
            pet.dir = dx >= 0 ? 1 : -1;
            pet.x += pet.dir * species.speed * 1.95 * dt;
            if (!species.flying) {
              pet.stepPhase += dt * 14;
              yOffset = -Math.abs(Math.sin(pet.stepPhase)) * 4;
            }
          }
        } else if (pet.mode === "idle") {
          if (pet.timer <= 0) {
            pet.mode = "walk";
            pet.dir = Math.random() < 0.5 ? 1 : -1;
            pet.timer = 3.5 + Math.random() * 5;
          }
        } else {
          pet.mode = "walk";
          pet.x += pet.dir * species.speed * dt;
          if (!species.flying) {
            pet.stepPhase += dt * 8.5;
            yOffset = -Math.abs(Math.sin(pet.stepPhase)) * 2.5;
          }

          if (pet.x <= 8) {
            pet.x = 8;
            pet.dir = 1;
          } else if (pet.x >= trackWidth - species.width - 8) {
            pet.x = trackWidth - species.width - 8;
            pet.dir = -1;
          }

          if (pet.timer <= 0) {
            if (!species.flying && Math.random() < 0.36) {
              pet.mode = "idle";
              pet.timer = 1.8 + Math.random() * 2.4;
            } else {
              pet.dir = Math.random() < 0.5 ? 1 : -1;
              pet.timer = 3.5 + Math.random() * 4.5;
            }
          }
        }

        const node = petDomRefs.current[id];
        if (node) {
          node.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0)`;
        }

        if (pet.dir !== prevDir) dirsChanged = true;
        if (pet.mode !== prevMode) moodsChanged = true;
      });

      if (dirsChanged) {
        setPetDirections(
          Object.fromEntries(
            ALL_SPECIES.map((s) => [s.id, runtimeRef.current[s.id].dir]),
          ) as Record<PokemonId, 1 | -1>,
        );
      }
      if (moodsChanged) {
        setPetMoods(
          Object.fromEntries(
            ALL_SPECIES.map((s) => [s.id, runtimeRef.current[s.id].mode]),
          ) as Record<PokemonId, PetMode>,
        );
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !prefersReduced && rafId === null) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(track);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const syncMoodsAndDirs = () => {
    setPetDirections(
      Object.fromEntries(
        ALL_SPECIES.map((s) => [s.id, runtimeRef.current[s.id].dir]),
      ) as Record<PokemonId, 1 | -1>,
    );
    setPetMoods(
      Object.fromEntries(
        ALL_SPECIES.map((s) => [s.id, runtimeRef.current[s.id].mode]),
      ) as Record<PokemonId, PetMode>,
    );
  };

  const handlePetClick = (e: React.MouseEvent, species: PetSpecies) => {
    e.stopPropagation();
    const pet = runtimeRef.current[species.id];
    if (!pet) return;

    if (species.id === "ditto") {
      // Ditto easter egg: Transform into another random Pokémon!
      const candidates = ALL_SPECIES.map((s) => s.id).filter(
        (id) => id !== "ditto" && id !== pet.dittoAs,
      );
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      pet.dittoAs = picked;
      pet.dittoTimer = 7.5;
      pet.customCry = `Transform → ${ALL_SPECIES.find((s) => s.id === picked)?.name}!`;
      setDittoForm(picked);
    } else {
      pet.customCry = species.cry;
    }

    pet.mode = "happy";
    pet.hopPhase = 0;
    pet.timer = 1.6;
    spawnBurst(
      pet.x + species.width / 2,
      -species.hoverAltitude - 18,
      species.fx,
      species.fxColor,
    );
    syncMoodsAndDirs();
  };

  const dropItem = (kind: "ball" | "berry", targetX?: number) => {
    const track = trackRef.current;
    if (!track) return;
    const width = Math.max(280, track.clientWidth);
    const x =
      targetX !== undefined
        ? Math.max(16, Math.min(width - 28, targetX))
        : 32 + Math.random() * Math.max(40, width - 64);

    const variant =
      BALL_VARIANTS[Math.floor(Math.random() * BALL_VARIANTS.length)];
    const item = itemRef.current;
    item.active = true;
    item.kind = kind;
    item.variant = variant;
    item.x = x;
    item.y = -52;
    item.vx = (Math.random() - 0.5) * (kind === "ball" ? 130 : 40);
    item.vy = -70;
    item.rotation = 0;
    item.ttl = 7;

    setItemUi({ visible: true, kind, variant });

    // Send the nearest active pet to chase it!
    const active = activeIdsRef.current;
    if (!active.length) return;
    let closestId = active[0];
    let bestDist = Infinity;
    active.forEach((id) => {
      const pet = runtimeRef.current[id];
      const d = Math.abs(pet.x - x);
      if (d < bestDist) {
        bestDist = d;
        closestId = id;
      }
    });

    const chaser = runtimeRef.current[closestId];
    if (chaser) {
      chaser.mode = "chase";
      chaser.timer = 7;
      chaser.dir = x >= chaser.x ? 1 : -1;
      syncMoodsAndDirs();
    }
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    dropItem("ball", e.clientX - rect.left);
  };

  const togglePokemon = (id: PokemonId) => {
    setActiveIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least 1 pet active
        return prev.filter((item) => item !== id);
      }
      // Position newly summoned pet nicely on track
      const track = trackRef.current;
      const species = ALL_SPECIES.find((s) => s.id === id);
      if (track && species) {
        const pet = runtimeRef.current[id];
        pet.x = Math.max(
          12,
          Math.min(
            track.clientWidth - species.width - 12,
            track.clientWidth * species.startPct,
          ),
        );
        pet.mode = "happy";
        pet.hopPhase = 0;
        pet.timer = 1.3;
        pet.customCry = species.cry;
      }
      return [...prev, id];
    });
  };

  return (
    <div className="relative border-t border-border pt-2">
      {/* Interactive Pokémon Playground directly above the Copyright line */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        title="Click any Pokémon to interact (try Ditto!), or click the arena to throw a Pokéball!"
        className="group/pets relative h-24 w-full cursor-pointer select-none overflow-hidden rounded-xl bg-gradient-to-t from-secondary/35 via-transparent to-transparent"
      >
        {/* Subtle glowing horizon ground line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />

        {/* Subtle interactive hint */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-2 font-mono text-[10px] text-muted-foreground/0 transition-colors duration-300 group-hover/pets:text-muted-foreground/75"
        >
          click arena to throw ball · click Ditto to transform
        </span>

        {/* Floating Sparkle / Heart Burst Particles */}
        {bursts.map((b) => (
          <span
            key={b.id}
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-4 left-0 z-30 animate-bounce text-sm font-bold ${b.colorClass}`}
            style={{
              transform: `translate3d(${b.x.toFixed(0)}px, ${b.y.toFixed(0)}px, 0)`,
            }}
          >
            {b.symbol}
          </span>
        ))}

        {/* Bouncing Pokéball or Berry */}
        <div
          ref={itemDomRef}
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-1 left-0 z-20 will-change-transform ${
            itemUi.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          {itemUi.kind === "ball" ? (
            <PixelPokeball variant={itemUi.variant} />
          ) : (
            <PixelBerry />
          )}
        </div>

        {/* Active Pokémon Sprites */}
        {ALL_SPECIES.filter((s) => activeIds.includes(s.id)).map((species) => {
          const mood = petMoods[species.id];
          const dir = petDirections[species.id];
          const runtime = runtimeRef.current[species.id];
          const isMoving =
            species.flying || mood === "walk" || mood === "chase";
          const renderId =
            species.id === "ditto" && dittoForm ? dittoForm : species.id;

          return (
            <button
              key={species.id}
              ref={(el) => {
                petDomRefs.current[species.id] = el;
              }}
              type="button"
              aria-label={`Interact with ${species.name}`}
              onClick={(e) => handlePetClick(e, species)}
              className="group/pet absolute bottom-0.5 left-0 z-10 flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring will-change-transform"
            >
              {/* Speech Bubble when Happy / Eating */}
              {(mood === "happy" || mood === "eat") && (
                <span className="pointer-events-none mb-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-primary/35 bg-card/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-foreground shadow-sm">
                  <span className={species.fxColor} aria-hidden="true">
                    {mood === "eat" ? "♥" : species.fx}
                  </span>
                  {runtime.customCry || species.cry}
                </span>
              )}

              {/* Idle zZz */}
              {mood === "idle" && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none mb-0.5 animate-pulse font-mono text-[9px] text-muted-foreground/85"
                >
                  zZz
                </span>
              )}

              <span
                className="inline-block transition-transform duration-150 group-hover/pet:scale-110"
                style={{
                  transform: dir === -1 ? "scaleX(-1)" : "scaleX(1)",
                }}
              >
                <PokemonSprite
                  id={renderId}
                  frame={isMoving ? stepFrame : 0}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Collapsible Party Selector */}
      {pickerOpen && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-card/90 p-3 shadow-card sm:justify-end">
          {ALL_SPECIES.map((species) => {
            const isSelected = activeIds.includes(species.id);
            return (
              <button
                key={species.id}
                type="button"
                onClick={() => togglePokemon(species.id)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all duration-200 ${
                  isSelected
                    ? "border-primary/50 bg-primary/15 text-foreground shadow-sm"
                    : "border-border bg-secondary/50 text-muted-foreground opacity-70 hover:opacity-100"
                }`}
              >
                <PokemonSprite
                  id={species.id}
                  frame={0}
                  sizeClass="h-4 w-5 shrink-0"
                />
                <span>{species.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Copyright & Compact Interactive Controls Bar */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Mohammad Sobri. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => dropItem("ball")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <PixelPokeball variant="poke" />
            <span>Throw Ball</span>
          </button>
          <button
            type="button"
            onClick={() => dropItem("berry")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <PixelBerry />
            <span>Berry</span>
          </button>
          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            aria-expanded={pickerOpen}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              pickerOpen
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Pets ({activeIds.length}/{ALL_SPECIES.length})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";

export type PokemonId =
  | "pikachu"
  | "charmander"
  | "bulbasaur"
  | "squirtle"
  | "ditto"
  | "mewtwo"
  | "rayquaza"
  | "arceus";

export type BallVariant = "poke" | "great" | "ultra" | "master";

const OUT = "#0F172A";

/**
 * Helper to render crisp pixel art rows from a string grid.
 * Each character maps to a hex color in `palette` (`.` or space = transparent).
 */
function PixelGrid({
  grid,
  palette,
  className,
}: {
  grid: string[];
  palette: Record<string, string>;
  className: string;
}) {
  const height = grid.length;
  const width = grid[0]?.length ?? 16;

  const rects: React.ReactNode[] = [];
  for (let y = 0; y < height; y++) {
    const row = grid[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const fill = palette[ch];
      if (!fill) {
        x++;
        continue;
      }
      // Merge horizontally adjacent pixels of the same color for tiny SVG DOM
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) {
        run++;
      }
      rects.push(
        <rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={fill} />,
      );
      x += run;
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects}
    </svg>
  );
}

export const PokemonSprite = React.memo(function PokemonSprite({
  id,
  frame,
  sizeClass,
}: {
  id: PokemonId;
  frame: 0 | 1;
  sizeClass?: string;
}) {
  switch (id) {
    case "pikachu": {
      const palette = {
        o: OUT,
        y: "#FACC15",
        h: "#FEF08A",
        s: "#EAB308",
        b: "#92400E",
        r: "#EF4444",
        w: "#FFFFFF",
      };
      const grid =
        frame === 0
          ? [
              "......oo........oo....",
              ".....oook......oook...",
              ".....ooyoo....ooyoo...",
              "......oyyyoooooyyo....",
              ".ooo...oyyyyyyyyo.....",
              "oyyyo..oyhyyyhyyo.....",
              "oyyso..oyowyywoyo.....",
              ".osbo..oyyoyyoyyo.....",
              "..oboo.oyryyyryyo.....",
              "...ooyo.oyyyyyyo......",
              "....ooyoooyyyyyo......",
              ".....oooybyyyyyo......",
              ".......oyyyyyyyo......",
              ".......oybyyyyyso.....",
              ".......oyyyyyyyso.....",
              "........osssssso......",
              ".......ooso..ooso.....",
              ".......ooo....ooo.....",
            ]
          : [
              ".....oo........oo.....",
              "....oook......oook....",
              "....ooyoo....ooyoo....",
              ".....oyyyoooooyyo.....",
              "ooo...oyyyyyyyyo......",
              "oyyyo.oyhyyyhyyo......",
              ".oyso.oyowyywoyo......",
              "..sbo.oyyoyyoyyo......",
              "..oboooyryyyryyo......",
              "...ooyooyyyyyyo.......",
              "....ooyoooyyyyyo......",
              ".....oooybyyyyyo......",
              ".......oyyyyyyyo......",
              ".......oybyyyyyso.....",
              ".......oyyyyyyyso.....",
              "........osssssso......",
              "........ooso.ooso.....",
              "........ooo...ooo.....",
            ];
      return (
        <PixelGrid
          grid={grid.map((r) => r.replace(/k/g, "o"))}
          palette={palette}
          className={
            sizeClass ?? "h-11 w-12 drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          }
        />
      );
    }

    case "charmander": {
      const palette = {
        o: OUT,
        a: "#FB923C",
        h: "#FDBA74",
        s: "#EA580C",
        c: "#FEF3C7",
        f: "#EF4444",
        y: "#FACC15",
        w: "#FFFFFF",
        e: "#0EA5E9",
      };
      const grid =
        frame === 0
          ? [
              ".........ooooo........",
              "..of....oahhhho.......",
              ".ofyf..oahaaaaao......",
              ".offo..oaaoeaaaao.....",
              "..oo...oaaooaaaaao....",
              "..oo....oaaaaaaaao....",
              ".oao.....oaaassoo.....",
              ".oaso...oaaaccco......",
              "..oaso.oaaacccco......",
              "...oasoaaaacccco......",
              "....ooaaaaacccso......",
              "......oaaaasssso......",
              "......oaaasssso.......",
              "......oaao..oaao......",
              ".....oaso....oaso.....",
              ".....ooo......ooo.....",
            ]
          : [
              ".........ooooo........",
              ".ofyf...oahhhho.......",
              "..ofo..oahaaaaao......",
              ".ofyo..oaaoeaaaao.....",
              "..oo...oaaooaaaaao....",
              "..oo....oaaaaaaaao....",
              ".oao.....oaaassoo.....",
              ".oaso...oaaaccco......",
              "..oaso.oaaacccco......",
              "...oasoaaaacccco......",
              "....ooaaaaacccso......",
              "......oaaaasssso......",
              "......oaaasssso.......",
              ".......oaao.oaao......",
              ".......oaso.oaso......",
              ".......ooo...ooo......",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ?? "h-11 w-12 drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          }
        />
      );
    }

    case "bulbasaur": {
      const palette = {
        o: OUT,
        g: "#22C55E",
        l: "#4ADE80",
        d: "#15803D",
        m: "#5EEAD4",
        h: "#99F6E4",
        t: "#0D9488",
        r: "#EF4444",
        w: "#FFFFFF",
      };
      const grid =
        frame === 0
          ? [
              "......oooo............",
              "....oolggloo..........",
              "...olggggddoo.........",
              "..ogggldddddoo........",
              "..oggddddddddo.ooo....",
              ".ooodddddddddoomhmo...",
              ".omhmooooooommhhmmmo..",
              "omhmmmmtmmmmmmorwrmo..",
              "ommmmtmmmmmmoomrrrrmo.",
              "ommmmmmmmmmmmmmmmmmmo.",
              ".ommtmmmmmmmmmmmmmmmo.",
              ".ommmmmmmmmmmoooooooo.",
              "..ommmmmmmmmo.........",
              "..ommo...ommo.........",
              "..otmo...otmo.........",
              "..ooo.....ooo.........",
            ]
          : [
              "......oooo............",
              "....oolggloo..........",
              "...olggggddoo.........",
              "..ogggldddddoo........",
              "..oggddddddddo.ooo....",
              ".ooodddddddddoomhmo...",
              ".omhmooooooommhhmmmo..",
              "omhmmmmtmmmmmmorwrmo..",
              "ommmmtmmmmmmoomrrrrmo.",
              "ommmmmmmmmmmmmmmmmmmo.",
              ".ommtmmmmmmmmmmmmmmmo.",
              ".ommmmmmmmmmmoooooooo.",
              "..ommmmmmmmmo.........",
              "...ommo.ommo..........",
              "...otmo.otmo..........",
              "...ooo...ooo..........",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ?? "h-10 w-12 drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          }
        />
      );
    }

    case "squirtle": {
      const palette = {
        o: OUT,
        b: "#38BDF8",
        h: "#7DD3FC",
        s: "#0284C7",
        k: "#B45309",
        d: "#78350F",
        c: "#FEF3C7",
        w: "#FFFFFF",
      };
      const grid =
        frame === 0
          ? [
              ".........ooooo........",
              "........obhhhbo.......",
              ".......obbbbbhbo......",
              ".......obbwobbbo......",
              ".......obboobbbbo.....",
              "........obbbbbbbo.....",
              "..ooo...oocccboo......",
              ".obhbo.ookkccbo.......",
              "obbbbo.okkdkccco......",
              "obbsbookkkkcccco......",
              ".oobbbookkdcccco......",
              "...ooookkdkccso.......",
              "......ookkssso........",
              "......obbo.obbo.......",
              ".....osbo...osbo......",
              ".....ooo.....ooo......",
            ]
          : [
              ".........ooooo........",
              "........obhhhbo.......",
              ".......obbbbbhbo......",
              ".......obbwobbbo......",
              ".......obboobbbbo.....",
              "........obbbbbbbo.....",
              ".ooo....oocccboo......",
              "obhbo..ookkccbo.......",
              "obbbbo.okkdkccco......",
              ".bbsbookkkkcccco......",
              "..obbbookkdcccco......",
              "...ooookkdkccso.......",
              "......ookkssso........",
              ".......obboobbo.......",
              ".......osboosbo.......",
              ".......ooo..ooo.......",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ?? "h-11 w-12 drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          }
        />
      );
    }

    case "ditto": {
      const palette = {
        o: OUT,
        p: "#E879F9",
        h: "#F5D0FE",
        s: "#C026D3",
        d: "#A21CAF",
      };
      const grid =
        frame === 0
          ? [
              "......................",
              "......ooo....ooo......",
              ".....ophpo..ophpo.....",
              "....opphppoophpppo....",
              "...opphpppppppppppo...",
              "..ophppppppppppppppo..",
              "..oppppoppppppoppppo..",
              ".oppppppppppppppppppo.",
              ".oppppppooooooppppppo.",
              ".oppppppppppppppppppo.",
              "oppppppppppppppppppppo",
              "oppspppppppppppppppspo",
              "opssspppppppppppppsspo",
              ".oossssssssssssssssoo.",
              "...oooooooooooooooo...",
            ]
          : [
              "......................",
              "......................",
              ".....oooo....oooo.....",
              "...oophhpoooophhpoo...",
              "..ophppppppppppppppo..",
              ".ophppppppppppppppppo.",
              ".oppppoppppppoppppppo.",
              "oppppppppppppppppppppo",
              "opppppppoooooopppppppo",
              "oppppppppppppppppppppo",
              "oppspppppppppppppppspo",
              "opssspppppppppppppsspo",
              "opdssssssssssssssssdpo",
              ".oooooooooooooooooooo.",
              "......................",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ?? "h-9 w-12 drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          }
        />
      );
    }

    case "mewtwo": {
      const palette = {
        o: OUT,
        w: "#F1F5F9",
        l: "#E2E8F0",
        s: "#94A3B8",
        p: "#A855F7",
        d: "#7E22CE",
        g: "#E879F9",
        e: "#C084FC",
      };
      const grid =
        frame === 0
          ? [
              ".........oo..oo.......",
              ".........owooowo......",
              "........owwwwwwo......",
              "........owwlowwo......",
              "........oweoewwo......",
              ".........owwwwo.......",
              "........oollloo.......",
              "......oowwwwwwwoo.....",
              ".....owwwlppplwwwo....",
              "....owwo.opppo.owwo...",
              "..oo.oo..opppo..oo....",
              ".oppo....opdpo........",
              "opppo...owpdpwo.......",
              "opdpo..owwpppwwwo.....",
              ".opdpo.owwo.owwlo.....",
              "..opddoowwo..owlo.....",
              "...ooopppoo...olo.....",
              "......oooo....ooo.....",
            ]
          : [
              ".........oo..oo.......",
              ".........owooowo......",
              "........owwwwwwo......",
              "........owwlowwo......",
              "........oweoewwo......",
              ".........owwwwo.......",
              "........oollloo.......",
              "......oowwwwwwwoo.....",
              ".....owwwlppplwwwo....",
              "....owwo.opppo.owwo...",
              ".oo..oo..opppo..oo....",
              "opppo....opdpo........",
              "opdpo...owpdpwo.......",
              ".opdpo.owwpppwwwo.....",
              "..opdpoowwo.owwlo.....",
              "...opddowwo..owlo.....",
              "....oopppoo...olo.....",
              "......oooo....ooo.....",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ??
            "h-12 w-12 drop-shadow-[0_0_8px_rgba(168,85,247,0.55)]"
          }
        />
      );
    }

    case "rayquaza": {
      const palette = {
        o: OUT,
        g: "#10B981",
        h: "#34D399",
        d: "#047857",
        y: "#FACC15",
        r: "#EF4444",
        k: "#1E293B",
        w: "#FFFFFF",
      };
      const grid =
        frame === 0
          ? [
              "...................oo.......",
              "....oo............oggo..oo..",
              "...oggo..........oghhgooggo.",
              "..oghhgo..oooo...oggygggggo.",
              ".oggryggooghggooogggkoygggo.",
              "..ooggkgggggyggggggggggggro.",
              "....oogggggggggggdgggggggro.",
              "......ooogggdggddggoooogoo..",
              ".....ooyggggggggggo..oo.....",
              "....ogghgggggdggggo.........",
              "...oggyggggkggdgggo.........",
              "..oggdggggggggggoo..........",
              ".ogro..oogggggoo............",
              ".ooo.....ooooo..............",
            ]
          : [
              "...................oo.......",
              ".....oo...........oggo..oo..",
              "....oggo.........oghhgooggo.",
              "...oghhgo.oooo...oggygggggo.",
              "..oggryggoghggooogggkoygggo.",
              "...ooggkgggggygggggggggggro.",
              ".....ooggggggggggdgggggggro.",
              "......ooogggdggddggoooogoo..",
              "....ooygggggggggggo..oo.....",
              "...ogghgggggdggggo..........",
              "..oggyggggkggdgggo..........",
              "..oggdgggggggggoo...........",
              "..ogro..ooggggoo............",
              "..ooo.....ooooo.............",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ??
            "h-11 w-16 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          }
        />
      );
    }

    case "arceus": {
      const palette = {
        o: OUT,
        w: "#F8FAFC",
        l: "#E2E8F0",
        s: "#64748B",
        k: "#334155",
        y: "#FACC15",
        a: "#F59E0B",
        e: "#10B981",
        r: "#EF4444",
      };
      const grid =
        frame === 0
          ? [
              "...........ooo..........",
              ".........oowwwo...oo....",
              "........owwwwwwo.oyyo...",
              "........owwrewwwoyaao...",
              "......oo.owwwwwoyaeo....",
              "....ooyyo.owwwoyaao.....",
              "...oyeaao.okkkyaao......",
              "..oyyaaooowwwyaawoo.....",
              "..oyaaowwwwwwyaawwwo....",
              "...ooowwwwwwwyaawwwo....",
              ".....owwwllwwyaawwlo....",
              ".....owwl.owwyyaalo.....",
              ".....owlo..owyaaoo......",
              ".....owlo...oyaoo.......",
              ".....oao....oao.........",
              ".....ooo....ooo.........",
            ]
          : [
              "...........ooo..........",
              ".........oowwwo..oo.....",
              "........owwwwwwooyyo....",
              "........owwrewwwoyaao...",
              ".....oo..owwwwwoyaeo....",
              "...ooyyo..owwwoyaao.....",
              "..oyeaao..okkkyaao......",
              "..oyyaaooowwwyaawoo.....",
              "..oyaaowwwwwwyaawwwo....",
              "...ooowwwwwwwyaawwwo....",
              ".....owwwllwwyaawwlo....",
              ".....owwl.owwyyaalo.....",
              "......owlo.owyaaoo......",
              "......owlo..oyaoo.......",
              "......oao...oao.........",
              "......ooo...ooo.........",
            ];
      return (
        <PixelGrid
          grid={grid}
          palette={palette}
          className={
            sizeClass ??
            "h-12 w-14 drop-shadow-[0_0_9px_rgba(250,204,21,0.55)]"
          }
        />
      );
    }
  }
});

export const PixelPokeball = React.memo(function PixelPokeball({
  variant = "poke",
}: {
  variant?: BallVariant;
}) {
  const palettes: Record<BallVariant, Record<string, string>> = {
    poke: {
      o: OUT,
      t: "#EF4444",
      h: "#FCA5A5",
      a: "#EF4444",
      w: "#F8FAFC",
      s: "#CBD5E1",
    },
    great: {
      o: OUT,
      t: "#2563EB",
      h: "#93C5FD",
      a: "#EF4444",
      w: "#F8FAFC",
      s: "#CBD5E1",
    },
    ultra: {
      o: OUT,
      t: "#1E293B",
      h: "#FACC15",
      a: "#FACC15",
      w: "#F8FAFC",
      s: "#CBD5E1",
    },
    master: {
      o: OUT,
      t: "#7C3AED",
      h: "#E879F9",
      a: "#EC4899",
      w: "#F8FAFC",
      s: "#CBD5E1",
    },
  };

  const grid = [
    "...oooo...",
    ".oothttoo.",
    ".oattttao.",
    "oattttttao",
    "oooottoooo",
    "oooowwoooo",
    "owwwwwwwwo",
    ".owwwsswo.",
    ".oossssoo.",
    "...oooo...",
  ];

  return (
    <PixelGrid
      grid={grid}
      palette={palettes[variant]}
      className="h-4 w-4 drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]"
    />
  );
});

export const PixelBerry = React.memo(function PixelBerry() {
  const palette = {
    o: OUT,
    g: "#22C55E",
    d: "#15803D",
    b: "#38BDF8",
    h: "#BAE6FD",
    s: "#0284C7",
  };
  const grid = [
    "...oo.oo..",
    "..oggoogo.",
    "...ooddo..",
    "..oobbbbo.",
    ".obhhbbbso",
    ".obhbbbbso",
    ".obbbbbbso",
    "..obsssso.",
    "...ooooo..",
  ];
  return (
    <PixelGrid
      grid={grid}
      palette={palette}
      className="h-4 w-4 drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
    />
  );
});

// AnatomySVGAssets.tsx
// ─── All SVG anatomy primitives + the interactive AnatomicalBody component ───

import { REGIONS, type View, type RegionDef } from "../data/anatomyRegions";

// ── Skin palette (re-exported for consumers) ────────────────────────────────
export const SKIN = {
  base:       "#E8C9A8",
  mid:        "#D4B393",
  shadow:     "#A88466",
  deepShadow: "#7A5A40",
  highlight:  "#F4DCC0",
  muscle:     "#C99880",
  muscleShadow: "#9A6E55",
};

// ── SVG <defs> shared across all views ──────────────────────────────────────
export function BodyDefs({ view }: { view: View }) {
  return (
    <defs>
      <linearGradient id={`skin-${view}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0"    stopColor={SKIN.shadow} />
        <stop offset="0.15" stopColor={SKIN.mid} />
        <stop offset="0.5"  stopColor={SKIN.base} />
        <stop offset="0.85" stopColor={SKIN.mid} />
        <stop offset="1"    stopColor={SKIN.shadow} />
      </linearGradient>
      <radialGradient id={`muscle-${view}`} cx="0.5" cy="0.3" r="0.7">
        <stop offset="0"   stopColor={SKIN.highlight} />
        <stop offset="0.6" stopColor={SKIN.base} />
        <stop offset="1"   stopColor={SKIN.shadow} />
      </radialGradient>
      <filter id="bodyShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
        <feOffset dx="0" dy="2" result="offsetblur" />
        <feFlood floodColor="rgba(0,0,0,0.15)" />
        <feComposite in2="offsetblur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

// ── Front / Back body geometry ───────────────────────────────────────────────
export function FrontBodyGeometry({ view }: { view: "front" | "back" }) {
  const g = `url(#skin-${view})`;
  const m = `url(#muscle-${view})`;
  return (
    <g filter="url(#bodyShadow)">
      {/* Head */}
      <ellipse cx="100" cy="38" rx="22" ry="29" fill={m} stroke={SKIN.shadow} strokeWidth="0.6" />

      {/* Back-view hair */}
      {view === "back" && (
        <path
          d="M 78 30 Q 82 14 100 12 Q 118 14 122 30 Q 118 22 100 22 Q 82 22 78 30 Z"
          fill={SKIN.deepShadow} opacity="0.5"
        />
      )}

      {/* Front-view facial features */}
      {view === "front" && (
        <>
          <ellipse cx="92"  cy="35" rx="1.6" ry="2" fill="#3A2820" opacity="0.6" />
          <ellipse cx="108" cy="35" rx="1.6" ry="2" fill="#3A2820" opacity="0.6" />
          <path d="M 100 38 L 100 49" stroke={SKIN.shadow} strokeWidth="0.8" strokeLinecap="round" />
          <path d="M 94 56 Q 100 57 106 56" stroke={SKIN.deepShadow} strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 78 40 Q 74 44 78 50" stroke={SKIN.shadow} strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M 122 40 Q 126 44 122 50" stroke={SKIN.shadow} strokeWidth="0.6" fill="none" strokeLinecap="round" opacity="0.6" />
        </>
      )}

      {/* Neck */}
      <path d="M 88 64 L 86 86 L 114 86 L 112 64 Z" fill={g} stroke={SKIN.shadow} strokeWidth="0.6" />

      {/* Torso */}
      <path
        d="M 78 86 Q 64 90 60 110 L 62 178 Q 64 200 70 224 L 138 224 Q 144 200 138 178 L 140 110 Q 136 90 122 86 L 114 86 L 86 86 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.8"
      />

      {/* Pelvis */}
      <path
        d="M 64 196 Q 62 210 66 230 L 70 244 L 100 248 L 130 244 L 134 230 Q 138 210 136 196 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.8"
      />

      {/* Front-view muscle detail */}
      {view === "front" && (
        <>
          <path d="M 80 96 Q 90 120 96 132 L 100 132 L 104 132 Q 110 120 120 96" stroke={SKIN.shadow} strokeWidth="0.6" fill="none" opacity="0.5" />
          <line x1="100" y1="132" x2="100" y2="200" stroke={SKIN.shadow} strokeWidth="0.8" opacity="0.4" />
          <line x1="84"  y1="150" x2="116" y2="150" stroke={SKIN.shadow} strokeWidth="0.4" opacity="0.3" />
          <line x1="80"  y1="170" x2="120" y2="170" stroke={SKIN.shadow} strokeWidth="0.4" opacity="0.3" />
          <line x1="78"  y1="190" x2="122" y2="190" stroke={SKIN.shadow} strokeWidth="0.4" opacity="0.3" />
          <ellipse cx="100" cy="178" rx="2" ry="3" fill={SKIN.deepShadow} opacity="0.5" />
          <ellipse cx="84"  cy="112" rx="2" ry="2" fill={SKIN.deepShadow} opacity="0.4" />
          <ellipse cx="116" cy="112" rx="2" ry="2" fill={SKIN.deepShadow} opacity="0.4" />
          <path d="M 75 90 Q 90 94 100 92 Q 110 94 125 90" stroke={SKIN.shadow} strokeWidth="0.8" fill="none" opacity="0.4" />
        </>
      )}

      {/* Back-view muscle detail */}
      {view === "back" && (
        <>
          <line x1="100" y1="86"  x2="100" y2="224" stroke={SKIN.deepShadow} strokeWidth="0.8" opacity="0.4" />
          <path d="M 76 96 Q 86 110 80 134"  stroke={SKIN.shadow} strokeWidth="0.6" fill="none" opacity="0.4" />
          <path d="M 124 96 Q 114 110 120 134" stroke={SKIN.shadow} strokeWidth="0.6" fill="none" opacity="0.4" />
          <path d="M 70 130 Q 76 160 84 188"  stroke={SKIN.shadow} strokeWidth="0.5" fill="none" opacity="0.35" />
          <path d="M 130 130 Q 124 160 116 188" stroke={SKIN.shadow} strokeWidth="0.5" fill="none" opacity="0.35" />
          <line x1="100" y1="216" x2="100" y2="248" stroke={SKIN.deepShadow} strokeWidth="0.8" opacity="0.5" />
        </>
      )}

      {/* Arms */}
      <path
        d="M 60 96 Q 48 100 44 112 Q 38 132 36 160 L 34 220 Q 32 240 30 250 Q 28 256 40 256 L 48 220 Q 52 184 56 156 Q 58 132 62 112 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />
      <path
        d="M 140 96 Q 152 100 156 112 Q 162 132 164 160 L 166 220 Q 168 240 170 250 Q 172 256 160 256 L 152 220 Q 148 184 144 156 Q 142 132 138 112 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />

      {/* Legs */}
      <path d="M 70 244 Q 62 280 64 320 L 60 376 L 62 394 L 96 394 L 96 376 L 96 320 Q 98 280 100 248 Z" fill={g} stroke={SKIN.shadow} strokeWidth="0.7" />
      <path d="M 130 244 Q 138 280 136 320 L 140 376 L 138 394 L 104 394 L 104 376 L 104 320 Q 102 280 100 248 Z" fill={g} stroke={SKIN.shadow} strokeWidth="0.7" />

      {/* Knees */}
      <ellipse cx="78"  cy="310" rx="10" ry="6" fill={SKIN.shadow} opacity="0.3" />
      <ellipse cx="122" cy="310" rx="10" ry="6" fill={SKIN.shadow} opacity="0.3" />
    </g>
  );
}

// ── Side body geometry (right; left is achieved via horizontal flip) ─────────
export function SideBodyGeometry({ view }: { view: "right" | "left" }) {
  const g = "url(#skin-right)";
  const m = "url(#muscle-right)";
  const flip = view === "left";

  return (
    <g filter="url(#bodyShadow)" transform={flip ? "translate(200,0) scale(-1,1)" : undefined}>
      {/* Head profile */}
      <path
        d="M 88 14 Q 70 18 66 38 Q 64 58 76 68 L 96 68 L 108 64 Q 112 50 108 30 Q 100 14 88 14 Z"
        fill={m} stroke={SKIN.shadow} strokeWidth="0.6"
      />
      {/* Profile features */}
      <path d="M 72 35 L 66 40 L 72 44" stroke={SKIN.shadow} strokeWidth="0.8" fill="none" />
      <ellipse cx="80" cy="33" rx="1.5" ry="2" fill="#3A2820" opacity="0.7" />
      <path d="M 76 56 Q 82 60 88 56" stroke={SKIN.deepShadow} strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* Hair */}
      <path
        d="M 70 20 Q 80 8 100 18 Q 108 28 102 32 Q 92 20 78 24 Q 72 28 70 32"
        fill={SKIN.deepShadow} opacity="0.6"
      />
      {/* Neck */}
      <path d="M 80 68 L 80 86 L 110 86 L 110 64 Z" fill={g} stroke={SKIN.shadow} strokeWidth="0.6" />
      {/* Torso */}
      <path
        d="M 78 86 Q 68 90 66 102 L 70 178 Q 72 200 76 224 L 130 224 Q 126 200 126 178 L 130 102 Q 126 90 116 86 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />
      <path d="M 78 100 Q 70 120 72 140" stroke={SKIN.shadow} strokeWidth="0.5" fill="none" opacity="0.4" />
      {/* Buttock */}
      <path
        d="M 70 214 Q 64 230 68 248 L 130 248 Q 132 230 128 214 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />
      {/* Arm */}
      <path
        d="M 100 96 Q 92 130 92 160 Q 90 200 88 240 Q 88 252 100 252 Q 108 240 108 224 Q 110 184 110 160 Q 112 128 116 100 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />
      {/* Leg */}
      <path
        d="M 78 248 Q 72 280 76 320 L 76 376 L 80 394 L 124 394 L 124 376 L 124 320 Q 128 280 124 248 Z"
        fill={g} stroke={SKIN.shadow} strokeWidth="0.7"
      />
    </g>
  );
}

// ── Interactive region overlay ────────────────────────────────────────────────
type RegionOverlayProps = {
  view: View;
  selectedRegions: Set<string>;
  severities: Record<string, number>;
  onRegionClick: (region: RegionDef) => void;
};

export function RegionOverlay({ view, selectedRegions, severities, onRegionClick }: RegionOverlayProps) {
  const regionFill = (id: string) => {
    if (!selectedRegions.has(id)) return "transparent";
    const sev = severities[id] ?? 5;
    const opacity = 0.35 + (sev / 10) * 0.5;
    return `rgba(192, 57, 43, ${opacity})`;
  };

  return (
    <g>
      {REGIONS[view].map(region => {
        const selected = selectedRegions.has(region.id);
        return (
          <path
            key={region.id}
            d={region.path}
            fill={regionFill(region.id)}
            stroke={selected ? "#8B1F1F" : "transparent"}
            strokeWidth={selected ? 1.5 : 0}
            filter={selected ? "url(#glow)" : undefined}
            onClick={e => { e.stopPropagation(); onRegionClick(region); }}
            style={{ cursor: "pointer", transition: "all .25s ease" }}
            onMouseEnter={e => {
              if (!selected) {
                (e.target as SVGPathElement).style.fill = "rgba(192,57,43,0.15)";
                (e.target as SVGPathElement).style.stroke = "#C0392B";
                (e.target as SVGPathElement).style.strokeWidth = "1";
              }
            }}
            onMouseLeave={e => {
              if (!selected) {
                (e.target as SVGPathElement).style.fill = "transparent";
                (e.target as SVGPathElement).style.stroke = "transparent";
                (e.target as SVGPathElement).style.strokeWidth = "0";
              }
            }}
          />
        );
      })}
    </g>
  );
}

// ── Top-level composed component ─────────────────────────────────────────────
type AnatomicalBodyProps = {
  view: View;
  selectedRegions: Set<string>;
  severities: Record<string, number>;
  onRegionClick: (region: RegionDef) => void;
};

export function AnatomicalBody({ view, selectedRegions, severities, onRegionClick }: AnatomicalBodyProps) {
  const isSideView = view === "right" || view === "left";

  return (
    <svg viewBox="0 0 200 410" style={{ width: "100%", maxHeight: 520, display: "block" }}>
      <BodyDefs view={view} />

      {isSideView
        ? <SideBodyGeometry view={view as "right" | "left"} />
        : <FrontBodyGeometry view={view as "front" | "back"} />
      }

      <RegionOverlay
        view={view}
        selectedRegions={selectedRegions}
        severities={severities}
        onRegionClick={onRegionClick}
      />
    </svg>
  );
}
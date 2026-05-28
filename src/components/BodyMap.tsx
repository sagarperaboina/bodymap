// BodyMap.tsx
import { useState, useRef } from "react";
import { REGIONS, VIEWS, type View, type RegionDef } from "../data/anatomyRegions";
import { PainEditor } from "./PainEditor";
import { RotationController } from "./RotationController";
import { AnatomicalBody } from "./AnatomySVGAssets";

// ─── DESIGN TOKENS ────────────────────────────────────────
export const C = {
  ink: "#0A1628",
  inkSoft: "#1A2A45",
  paper: "#FAFBFC",
  cream: "#F5F1E8",
  teal: "#0D8B86",
  tealSoft: "#E0F2F1",
  gold: "#C99A2E",
  red: "#C0392B",
  redDeep: "#8B1F1F",
  redGlow: "#FF4D4D",
  amber: "#E67E22",
  green: "#27AE60",
  grey: "#5A6B7E",
  greyLight: "#D5DCE5",
  greyPanel: "#EFF2F6",
  skinBase: "#E8C9A8",
  skinMid: "#D4B393",
  skinShadow: "#A88466",
  skinDeepShadow: "#7A5A40",
  skinHighlight: "#F4DCC0",
  white: "#FFFFFF",
};

export type RegionData = {
  severity: number;
  type: string | null;
  view: View;
  name: string;
};

export const sevColor = (s: number) =>
  s <= 3 ? C.green : s <= 6 ? C.gold : C.red;

export const sevLabel = (s: number) =>
  s <= 2 ? "Mild"
  : s <= 4 ? "Moderate"
  : s <= 6 ? "Uncomfortable"
  : s <= 8 ? "Severe"
  : "Worst possible";

const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
  * { box-sizing: border-box; }
  @keyframes slideUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideUpSheet { from{transform:translateY(100%)} to{transform:translateY(0)} }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes pulseHint { 0%,100%{opacity:1} 50%{opacity:.5} }
  button { cursor:pointer; font-family:inherit; transition:all .2s; border:none; background:transparent; }
  button:active { transform:scale(.97); }
  input[type=range] { -webkit-appearance:none; appearance:none; background:transparent; width:100%; }
  input[type=range]::-webkit-slider-runnable-track {
    height:8px; border-radius:4px;
    background:linear-gradient(90deg,#27AE60 0%,#C99A2E 50%,#C0392B 100%);
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance:none; width:28px; height:28px; border-radius:50%;
    background:#FFF; border:3px solid #0A1628; margin-top:-10px;
    box-shadow:0 2px 6px rgba(10,22,40,.2);
  }
  input[type=range]::-moz-range-track {
    height:8px; border-radius:4px;
    background:linear-gradient(90deg,#27AE60 0%,#C99A2E 50%,#C0392B 100%);
  }
  input[type=range]::-moz-range-thumb {
    width:28px; height:28px; border-radius:50%;
    background:#FFF; border:3px solid #0A1628;
    box-shadow:0 2px 6px rgba(10,22,40,.2);
  }
`;

export default function BodyMap() {
  const [viewIdx, setViewIdx] = useState(0);
  const [selectedRegions, setSelectedRegions] = useState<Set<string>>(new Set());
  const [regionData, setRegionData] = useState<Record<string, RegionData>>({});
  const [activeRegion, setActiveRegion] = useState<RegionDef | null>(null);
  const [showSheet, setShowSheet] = useState(false);

  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const view = VIEWS[viewIdx];

  // ── DRAG ──
  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragStart(clientX);
    setIsDragging(false);
  };
  const handlePointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragStart == null) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const delta = clientX - dragStart;
    if (Math.abs(delta) > 5) setIsDragging(true);
    setDragOffset(delta);
  };
  const handlePointerUp = () => {
    if (dragStart == null) return;
    if (Math.abs(dragOffset) > 60) {
      setViewIdx(prev =>
        dragOffset > 0 ? (prev - 1 + 4) % 4 : (prev + 1) % 4
      );
    }
    setDragStart(null);
    setDragOffset(0);
    setTimeout(() => setIsDragging(false), 50);
  };

  // ── REGION CLICK ──
  const handleRegionClick = (region: RegionDef) => {
    if (isDragging) return;
    const id = region.id;
    if (!selectedRegions.has(id)) {
      setSelectedRegions(prev => new Set(prev).add(id));
      setRegionData(prev => ({
        ...prev,
        [id]: { severity: 5, type: null, view, name: region.name },
      }));
    }
    setActiveRegion(region);
    setShowSheet(true);
  };

  const updateRegion = (id: string, updates: Partial<RegionData>) => {
    setRegionData(prev => ({ ...prev, [id]: { ...prev[id], ...updates } }));
  };

  const removeRegion = (id: string) => {
    setSelectedRegions(prev => { const s = new Set(prev); s.delete(id); return s; });
    setRegionData(prev => { const d = { ...prev }; delete d[id]; return d; });
    setShowSheet(false);
    setActiveRegion(null);
  };

  const selectedList = Array.from(selectedRegions).map(id => ({ id, ...regionData[id] }));
  const currentData = activeRegion ? regionData[activeRegion.id] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(180deg,${C.cream} 0%,${C.paper} 100%)`,
      fontFamily: "'Inter', -apple-system, sans-serif",
      padding: "20px 16px 60px",
      position: "relative",
    }}>
      <style>{GLOBAL_STYLE}</style>
      <div style={{ maxWidth: 460, margin: "0 auto" }}>

        {/* HEADER */}
        <div style={{ animation: "slideUp .5s ease both", marginBottom: 14 }}>
          <button style={{ color: C.grey, fontSize: 13, marginBottom: 8, padding: 0, display: "flex", alignItems: "center", gap: 6 }}>
            ← Back to symptoms
          </button>
          <div style={{ fontSize: 11, letterSpacing: 3, fontWeight: 600, color: C.teal, textTransform: "uppercase", marginBottom: 4 }}>
            Step 4 of 6 · Pain location
          </div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 600, color: C.ink, margin: 0, lineHeight: 1.15, letterSpacing: "-0.5px" }}>
            Where does it hurt?
          </h1>
          <p style={{ fontSize: 13.5, color: C.grey, margin: "6px 0 0", lineHeight: 1.5 }}>
            Swipe to rotate. Tap any area to mark it.
          </p>
        </div>

        {/* ROTATION CONTROLLER */}
        <RotationController
          viewIdx={viewIdx}
          setViewIdx={setViewIdx}
          selectedRegions={selectedRegions}
          regionData={regionData}
        />

        {/* BODY CANVAS */}
        <div
          ref={containerRef}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
          style={{
            position: "relative", background: C.white,
            borderRadius: 20, padding: "20px 12px 12px",
            border: `1px solid ${C.greyLight}`,
            marginBottom: 14, animation: "slideUp .5s .1s ease both",
            boxShadow: "0 2px 12px rgba(10,22,40,.05)",
            touchAction: "pan-y", userSelect: "none",
          }}>

          <div style={{
            position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 2,
            fontSize: 10, fontWeight: 700, letterSpacing: 2, color: C.grey,
            textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace",
            background: C.greyPanel, padding: "4px 10px", borderRadius: 100,
            pointerEvents: "none",
          }}>
            {view} view
          </div>

          <div style={{
            transform: `translateX(${dragOffset * 0.3}px) rotateY(${dragOffset * 0.15}deg)`,
            transition: dragStart == null ? "transform .3s cubic-bezier(.2,.8,.2,1)" : "none",
            transformOrigin: "center",
          }}>
            <AnatomicalBody
              view={view}
              selectedRegions={selectedRegions}
              severities={Object.fromEntries(Object.entries(regionData).map(([k, v]) => [k, v.severity]))}
              onRegionClick={handleRegionClick}
            />
          </div>

          {selectedRegions.size === 0 && dragStart == null && (
            <div style={{
              position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)",
              background: "rgba(10,22,40,.92)", color: C.white,
              padding: "8px 14px", borderRadius: 100, fontSize: 11, fontWeight: 500,
              animation: "pulseHint 2.5s ease-in-out infinite",
              boxShadow: "0 2px 8px rgba(10,22,40,.2)",
              display: "flex", alignItems: "center", gap: 8, pointerEvents: "none",
            }}>
              <span>👆 Tap an area</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>← → Swipe to rotate</span>
            </div>
          )}

          {selectedRegions.size > 0 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 14, paddingTop: 6, fontSize: 10, color: C.grey, fontFamily: "'JetBrains Mono', monospace" }}>
              {[["rgba(192,57,43,.4)", "Mild"], ["rgba(192,57,43,.65)", "Moderate"], ["rgba(192,57,43,.85)", "Severe"]].map(([bg, label]) => (
                <span key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: bg }} />
                  {label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* SELECTED LIST */}
        {selectedList.length > 0 && (
          <div style={{ background: C.white, borderRadius: 14, border: `1px solid ${C.greyLight}`, padding: 14, marginBottom: 14, animation: "slideUp .4s ease both" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.grey, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>
              Marked areas · {selectedList.length}
            </div>
            {selectedList.map((r, idx) => (
              <div key={r.id}
                onClick={() => {
                  const region = REGIONS[r.view].find(reg => reg.id === r.id);
                  if (region) { setViewIdx(VIEWS.indexOf(r.view)); setActiveRegion(region); setShowSheet(true); }
                }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 0", borderBottom: idx < selectedList.length - 1 ? `1px solid ${C.greyPanel}` : "none",
                  cursor: "pointer",
                }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, background: `rgba(192,57,43,${0.35 + (r.severity / 10) * 0.5})`, border: `1.5px solid ${C.redDeep}` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, color: C.ink, fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: C.grey, marginTop: 2, display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ color: sevColor(r.severity), fontWeight: 600 }}>{r.severity}/10</span>
                    <span>·</span>
                    <span>{sevLabel(r.severity)}</span>
                  </div>
                </div>
                <button onClick={e => { e.stopPropagation(); removeRegion(r.id); }} style={{ color: C.grey, fontSize: 16, padding: "4px 8px" }}>×</button>
              </div>
            ))}
          </div>
        )}

        {/* CONTINUE */}
        <button
          disabled={selectedRegions.size === 0}
          style={{
            width: "100%", padding: "14px", borderRadius: 12,
            background: selectedRegions.size > 0 ? C.ink : C.greyLight,
            color: C.white, fontSize: 15, fontWeight: 600,
            cursor: selectedRegions.size > 0 ? "pointer" : "not-allowed",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
          {selectedRegions.size === 0
            ? "Mark at least one area to continue"
            : `Continue with ${selectedRegions.size} area${selectedRegions.size > 1 ? "s" : ""} →`}
        </button>

        {/* PAIN EDITOR SHEET */}
        {showSheet && activeRegion && currentData && (
          <PainEditor
            region={activeRegion}
            data={currentData}
            onUpdate={updates => updateRegion(activeRegion.id, updates)}
            onRemove={() => removeRegion(activeRegion.id)}
            onClose={() => setShowSheet(false)}
          />
        )}
      </div>
    </div>
  );
}
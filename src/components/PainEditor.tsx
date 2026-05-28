// PainEditor.tsx
import { PAIN_TYPES } from "../data/anatomyRegions";
import { C, sevColor, sevLabel, type RegionData } from "./BodyMap";
import type { RegionDef } from "../data/anatomyRegions";

type Props = {
  region: RegionDef;
  data: RegionData;
  onUpdate: (updates: Partial<RegionData>) => void;
  onRemove: () => void;
  onClose: () => void;
};

export function PainEditor({ region, data, onUpdate, onRemove, onClose }: Props) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(10,22,40,.5)",
          zIndex: 10,
          animation: "fadeIn .25s ease",
        }}
      />

      {/* Sheet */}
      <div
        style={{
          position: "fixed", left: 0, right: 0, bottom: 0,
          background: C.white,
          borderRadius: "24px 24px 0 0",
          padding: "16px 20px 24px",
          maxHeight: "85vh",
          overflowY: "auto",
          zIndex: 11,
          animation: "slideUpSheet .35s cubic-bezier(.2,.8,.2,1)",
          boxShadow: "0 -8px 32px rgba(10,22,40,.2)",
        }}
      >
        {/* Handle */}
        <div style={{
          width: 40, height: 4, background: C.greyLight,
          borderRadius: 2, margin: "0 auto 16px",
        }} />

        {/* Title row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: C.red,
              letterSpacing: 1.5, textTransform: "uppercase",
            }}>
              {data.view} view
            </div>
            <div style={{
              fontFamily: "'Fraunces',serif", fontSize: 24, fontWeight: 600,
              color: C.ink, marginTop: 4, lineHeight: 1.2,
            }}>
              {region.name}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: C.greyPanel, color: C.grey, fontSize: 16, flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>

        {/* Severity slider */}
        <div style={{ marginBottom: 22 }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "baseline", marginBottom: 10,
          }}>
            <span style={{
              fontSize: 11, fontWeight: 700, color: C.grey,
              letterSpacing: 1, textTransform: "uppercase",
            }}>
              Severity
            </span>
            <span style={{
              fontFamily: "'Fraunces',serif", fontSize: 26, fontWeight: 700,
              color: sevColor(data.severity),
            }}>
              {data.severity}
              <span style={{ fontSize: 14, color: C.grey, fontWeight: 400 }}>/10</span>
            </span>
          </div>

          <input
            type="range"
            min="1"
            max="10"
            value={data.severity}
            onChange={e => onUpdate({ severity: parseInt(e.target.value) })}
          />

          <div style={{
            display: "flex", justifyContent: "space-between",
            fontSize: 10, color: C.grey, marginTop: 6,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            <span>NONE</span>
            <span style={{ color: sevColor(data.severity), fontWeight: 700 }}>
              {sevLabel(data.severity).toUpperCase()}
            </span>
            <span>WORST</span>
          </div>
        </div>

        {/* Pain type grid */}
        <div style={{ marginBottom: 22 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: C.grey,
            letterSpacing: 1, textTransform: "uppercase", marginBottom: 10,
          }}>
            What does it feel like?
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {PAIN_TYPES.map(t => {
              const selected = data.type === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onUpdate({ type: t.id })}
                  style={{
                    padding: "10px 12px", borderRadius: 12,
                    border: `1.5px solid ${selected ? C.teal : C.greyLight}`,
                    background: selected ? C.tealSoft : C.white,
                    textAlign: "left",
                    display: "flex", alignItems: "center", gap: 10,
                  }}
                >
                  <span style={{
                    fontSize: 16, width: 28, height: 28, borderRadius: 8,
                    background: selected ? C.teal : C.greyPanel,
                    color: selected ? C.white : C.grey,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {t.symbol}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: selected ? C.teal : C.ink }}>
                      {t.label}
                    </div>
                    <div style={{ fontSize: 10, color: C.grey, marginTop: 1, lineHeight: 1.3 }}>
                      {t.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={onRemove}
            style={{
              flex: 1, padding: 14, borderRadius: 12,
              background: C.white, color: C.red,
              border: `1.5px solid rgba(192,57,43,.25)`,
              fontSize: 13, fontWeight: 600,
            }}
          >
            Unmark area
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1.5, padding: 14, borderRadius: 12,
              background: C.ink, color: C.white,
              fontSize: 13, fontWeight: 600,
            }}
          >
            Save
          </button>
        </div>
      </div>
    </>
  );
}
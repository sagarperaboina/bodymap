// RotationController.tsx
import { VIEWS, type View } from "../data/anatomyRegions";
import { C, type RegionData } from "./BodyMap";

type Props = {
  viewIdx: number;
  setViewIdx: (i: number) => void;
  selectedRegions: Set<string>;
  regionData: Record<string, RegionData>;
};

export function RotationController({ viewIdx, setViewIdx, selectedRegions, regionData }: Props) {
  return (
    <div style={{
      display: "flex", justifyContent: "center", gap: 6,
      marginBottom: 10, animation: "slideUp .5s .05s ease both",
    }}>
      {VIEWS.map((v: View, i: number) => {
        const hasRegions = Array.from(selectedRegions).some(
          id => regionData[id]?.view === v
        );
        const isActive = viewIdx === i;

        return (
          <button
            key={v}
            onClick={() => setViewIdx(i)}
            style={{
              display: "flex", alignItems: "center", gap: 4,
              padding: "5px 10px", borderRadius: 100,
              background: isActive ? C.ink : "transparent",
              color: isActive ? C.white : C.grey,
              fontSize: 11, fontWeight: 600,
              textTransform: "capitalize",
              letterSpacing: 0.5,
            }}
          >
            {v}
            {hasRegions && (
              <span style={{
                width: 5, height: 5, borderRadius: "50%",
                background: isActive ? "#FF4D4D" : C.red,
                flexShrink: 0,
              }} />
            )}
          </button>
        );
      })}
    </div>
  );
}
// anatomyRegions.ts

export type View = "front" | "back" | "right" | "left";
export const VIEWS: View[] = ["front", "right", "back", "left"];

export type RegionDef = {
  id: string;
  name: string;
  path: string;
};

export type PainTypeId =
  | "sharp" | "dull" | "burning" | "throbbing"
  | "pressure" | "tingling" | "cramping" | "shooting";

export type PainType = {
  id: PainTypeId;
  label: string;
  symbol: string;
  desc: string;
};

export const PAIN_TYPES: PainType[] = [
  { id: "sharp",     label: "Sharp",     symbol: "⚡", desc: "Stabbing, knife-like" },
  { id: "dull",      label: "Dull",      symbol: "●",  desc: "Aching, constant" },
  { id: "burning",   label: "Burning",   symbol: "🔥", desc: "Hot, searing" },
  { id: "throbbing", label: "Throbbing", symbol: "♥",  desc: "Pulsing rhythmically" },
  { id: "pressure",  label: "Pressure",  symbol: "▣",  desc: "Tight, squeezing" },
  { id: "tingling",  label: "Tingling",  symbol: "✦",  desc: "Pins & needles" },
  { id: "cramping",  label: "Cramping",  symbol: "↻",  desc: "Spasming, gripping" },
  { id: "shooting",  label: "Shooting",  symbol: "→",  desc: "Radiating along a path" },
];

// ─── FRONT VIEW ──────────────────────────────────────────────────────────────
export const FRONT_REGIONS: RegionDef[] = [
  { id: "f-head",    name: "Head / Face",       path: "M 100 10 Q 78 12 76 38 Q 76 60 88 70 L 112 70 Q 124 60 124 38 Q 122 12 100 10 Z" },
  { id: "f-neck",    name: "Neck (front)",      path: "M 88 70 L 88 86 L 112 86 L 112 70 Z" },
  { id: "f-chest-l", name: "Left chest",        path: "M 100 86 L 100 132 L 70 132 Q 62 124 60 110 L 62 96 Q 66 88 78 86 Z" },
  { id: "f-chest-r", name: "Right chest",       path: "M 100 86 L 100 132 L 130 132 Q 138 124 140 110 L 138 96 Q 134 88 122 86 Z" },
  { id: "f-abdo-up", name: "Upper abdomen",     path: "M 70 132 L 130 132 L 132 162 L 68 162 Z" },
  { id: "f-abdo-lo", name: "Lower abdomen",     path: "M 68 162 L 132 162 L 134 196 L 66 196 Z" },
  { id: "f-pelvis",  name: "Pelvis / Groin",    path: "M 66 196 L 134 196 L 138 224 L 62 224 Z" },
  { id: "f-shldr-l", name: "Left shoulder",     path: "M 60 92 Q 48 92 44 108 L 50 122 Q 56 116 62 112 L 62 96 Z" },
  { id: "f-shldr-r", name: "Right shoulder",    path: "M 140 92 Q 152 92 156 108 L 150 122 Q 144 116 138 112 L 138 96 Z" },
  { id: "f-uparm-l", name: "Left upper arm",    path: "M 50 122 L 44 108 Q 38 130 36 158 L 48 162 Q 52 142 56 124 Z" },
  { id: "f-uparm-r", name: "Right upper arm",   path: "M 150 122 L 156 108 Q 162 130 164 158 L 152 162 Q 148 142 144 124 Z" },
  { id: "f-elbow-l", name: "Left elbow",        path: "M 36 158 L 48 162 L 46 178 L 34 174 Z" },
  { id: "f-elbow-r", name: "Right elbow",       path: "M 164 158 L 152 162 L 154 178 L 166 174 Z" },
  { id: "f-foarm-l", name: "Left forearm",      path: "M 34 174 L 46 178 L 42 220 L 30 218 Z" },
  { id: "f-foarm-r", name: "Right forearm",     path: "M 166 174 L 154 178 L 158 220 L 170 218 Z" },
  { id: "f-hand-l",  name: "Left hand",         path: "M 30 218 L 42 220 L 40 244 Q 36 250 28 248 Q 24 240 26 228 Z" },
  { id: "f-hand-r",  name: "Right hand",        path: "M 170 218 L 158 220 L 160 244 Q 164 250 172 248 Q 176 240 174 228 Z" },
  { id: "f-thigh-l", name: "Left thigh",        path: "M 62 224 L 100 224 L 96 296 L 60 296 Z" },
  { id: "f-thigh-r", name: "Right thigh",       path: "M 100 224 L 138 224 L 140 296 L 104 296 Z" },
  { id: "f-knee-l",  name: "Left knee",         path: "M 60 296 L 96 296 L 94 318 L 60 318 Z" },
  { id: "f-knee-r",  name: "Right knee",        path: "M 104 296 L 140 296 L 140 318 L 106 318 Z" },
  { id: "f-shin-l",  name: "Left shin / calf",  path: "M 60 318 L 94 318 L 90 376 L 62 376 Z" },
  { id: "f-shin-r",  name: "Right shin / calf", path: "M 106 318 L 140 318 L 138 376 L 110 376 Z" },
  { id: "f-foot-l",  name: "Left foot",         path: "M 62 376 L 90 376 L 92 394 L 56 394 Z" },
  { id: "f-foot-r",  name: "Right foot",        path: "M 110 376 L 138 376 L 144 394 L 108 394 Z" },
];

// ─── BACK VIEW ───────────────────────────────────────────────────────────────
export const BACK_REGIONS: RegionDef[] = [
  { id: "b-head",    name: "Back of head",         path: "M 100 10 Q 78 12 76 38 Q 76 60 88 70 L 112 70 Q 124 60 124 38 Q 122 12 100 10 Z" },
  { id: "b-neck",    name: "Neck (back)",           path: "M 88 70 L 88 86 L 112 86 L 112 70 Z" },
  { id: "b-uppr-l",  name: "Left upper back",       path: "M 100 86 L 100 138 L 68 138 Q 60 124 60 108 L 62 96 Q 66 88 78 86 Z" },
  { id: "b-uppr-r",  name: "Right upper back",      path: "M 100 86 L 100 138 L 132 138 Q 140 124 140 108 L 138 96 Q 134 88 122 86 Z" },
  { id: "b-mid",     name: "Mid back",              path: "M 68 138 L 132 138 L 132 172 L 68 172 Z" },
  { id: "b-low",     name: "Lower back (lumbar)",   path: "M 68 172 L 132 172 L 134 204 L 66 204 Z" },
  { id: "b-glute-l", name: "Left buttock",          path: "M 66 204 L 100 204 L 100 244 L 62 244 Z" },
  { id: "b-glute-r", name: "Right buttock",         path: "M 100 204 L 134 204 L 138 244 L 100 244 Z" },
  { id: "b-shldr-l", name: "Left shoulder",         path: "M 60 92 Q 48 92 44 108 L 50 122 Q 56 116 62 112 L 62 96 Z" },
  { id: "b-shldr-r", name: "Right shoulder",        path: "M 140 92 Q 152 92 156 108 L 150 122 Q 144 116 138 112 L 138 96 Z" },
  { id: "b-uparm-l", name: "Left upper arm",        path: "M 50 122 L 44 108 Q 38 130 36 158 L 48 162 Q 52 142 56 124 Z" },
  { id: "b-uparm-r", name: "Right upper arm",       path: "M 150 122 L 156 108 Q 162 130 164 158 L 152 162 Q 148 142 144 124 Z" },
  { id: "b-elbow-l", name: "Left elbow",            path: "M 36 158 L 48 162 L 46 178 L 34 174 Z" },
  { id: "b-elbow-r", name: "Right elbow",           path: "M 164 158 L 152 162 L 154 178 L 166 174 Z" },
  { id: "b-foarm-l", name: "Left forearm",          path: "M 34 174 L 46 178 L 42 220 L 30 218 Z" },
  { id: "b-foarm-r", name: "Right forearm",         path: "M 166 174 L 154 178 L 158 220 L 170 218 Z" },
  { id: "b-hand-l",  name: "Left hand",             path: "M 30 218 L 42 220 L 40 244 Q 36 250 28 248 Q 24 240 26 228 Z" },
  { id: "b-hand-r",  name: "Right hand",            path: "M 170 218 L 158 220 L 160 244 Q 164 250 172 248 Q 176 240 174 228 Z" },
  { id: "b-thigh-l", name: "Left hamstring",        path: "M 62 244 L 100 244 L 96 296 L 60 296 Z" },
  { id: "b-thigh-r", name: "Right hamstring",       path: "M 100 244 L 138 244 L 140 296 L 104 296 Z" },
  { id: "b-knee-l",  name: "Left knee (back)",      path: "M 60 296 L 96 296 L 94 318 L 60 318 Z" },
  { id: "b-knee-r",  name: "Right knee (back)",     path: "M 104 296 L 140 296 L 140 318 L 106 318 Z" },
  { id: "b-calf-l",  name: "Left calf",             path: "M 60 318 L 94 318 L 90 376 L 62 376 Z" },
  { id: "b-calf-r",  name: "Right calf",            path: "M 106 318 L 140 318 L 138 376 L 110 376 Z" },
  { id: "b-foot-l",  name: "Left heel",             path: "M 62 376 L 90 376 L 92 394 L 56 394 Z" },
  { id: "b-foot-r",  name: "Right heel",            path: "M 110 376 L 138 376 L 144 394 L 108 394 Z" },
];

// ─── RIGHT SIDE VIEW ─────────────────────────────────────────────────────────
export const RIGHT_REGIONS: RegionDef[] = [
  { id: "r-head",   name: "Head (right side)",  path: "M 90 10 Q 70 14 66 38 Q 64 56 76 68 L 110 68 Q 112 50 108 30 Q 102 12 90 10 Z" },
  { id: "r-neck",   name: "Right neck",         path: "M 86 68 L 86 86 L 114 86 L 114 68 Z" },
  { id: "r-chest",  name: "Right chest side",   path: "M 80 86 Q 72 90 70 100 L 72 138 L 124 138 Q 128 100 124 90 L 116 86 Z" },
  { id: "r-flank",  name: "Right flank",        path: "M 72 138 L 124 138 L 124 178 L 72 178 Z" },
  { id: "r-hip",    name: "Right hip",          path: "M 72 178 L 124 178 L 126 214 L 70 214 Z" },
  { id: "r-glute",  name: "Right buttock",      path: "M 70 214 L 126 214 L 128 248 L 68 248 Z" },
  { id: "r-shldr",  name: "Right shoulder",     path: "M 116 86 Q 128 90 132 102 L 124 122 Q 120 110 116 102 Z" },
  { id: "r-uparm",  name: "Right upper arm",    path: "M 124 122 L 132 102 Q 138 128 138 158 L 126 162 Q 124 142 124 130 Z" },
  { id: "r-elbow",  name: "Right elbow",        path: "M 126 162 L 138 158 L 138 178 L 126 180 Z" },
  { id: "r-foarm",  name: "Right forearm",      path: "M 126 180 L 138 178 L 138 220 L 126 220 Z" },
  { id: "r-hand",   name: "Right hand",         path: "M 126 220 L 138 220 L 138 244 Q 132 250 124 246 Z" },
  { id: "r-thigh",  name: "Right thigh",        path: "M 68 248 L 128 248 L 126 304 L 72 304 Z" },
  { id: "r-knee",   name: "Right knee",         path: "M 72 304 L 126 304 L 124 322 L 74 322 Z" },
  { id: "r-calf",   name: "Right calf / shin",  path: "M 74 322 L 124 322 L 120 376 L 78 376 Z" },
  { id: "r-foot",   name: "Right foot",         path: "M 78 376 L 120 376 L 142 394 L 70 394 Z" },
];

// ─── LEFT SIDE VIEW ──────────────────────────────────────────────────────────
export const LEFT_REGIONS: RegionDef[] = [
  { id: "l-head",   name: "Head (left side)",  path: "M 110 10 Q 130 14 134 38 Q 136 56 124 68 L 90 68 Q 88 50 92 30 Q 98 12 110 10 Z" },
  { id: "l-neck",   name: "Left neck",         path: "M 86 68 L 86 86 L 114 86 L 114 68 Z" },
  { id: "l-chest",  name: "Left chest side",   path: "M 120 86 Q 128 90 130 100 L 128 138 L 76 138 Q 72 100 76 90 L 84 86 Z" },
  { id: "l-flank",  name: "Left flank",        path: "M 76 138 L 128 138 L 128 178 L 76 178 Z" },
  { id: "l-hip",    name: "Left hip",          path: "M 76 178 L 128 178 L 130 214 L 74 214 Z" },
  { id: "l-glute",  name: "Left buttock",      path: "M 74 214 L 130 214 L 132 248 L 72 248 Z" },
  { id: "l-shldr",  name: "Left shoulder",     path: "M 84 86 Q 72 90 68 102 L 76 122 Q 80 110 84 102 Z" },
  { id: "l-uparm",  name: "Left upper arm",    path: "M 76 122 L 68 102 Q 62 128 62 158 L 74 162 Q 76 142 76 130 Z" },
  { id: "l-elbow",  name: "Left elbow",        path: "M 74 162 L 62 158 L 62 178 L 74 180 Z" },
  { id: "l-foarm",  name: "Left forearm",      path: "M 74 180 L 62 178 L 62 220 L 74 220 Z" },
  { id: "l-hand",   name: "Left hand",         path: "M 74 220 L 62 220 L 62 244 Q 68 250 76 246 Z" },
  { id: "l-thigh",  name: "Left thigh",        path: "M 72 248 L 132 248 L 130 304 L 74 304 Z" },
  { id: "l-knee",   name: "Left knee",         path: "M 74 304 L 130 304 L 128 322 L 76 322 Z" },
  { id: "l-calf",   name: "Left calf / shin",  path: "M 76 322 L 128 322 L 124 376 L 80 376 Z" },
  { id: "l-foot",   name: "Left foot",         path: "M 80 376 L 124 376 L 130 394 L 58 394 Z" },
];

// ─── MASTER MAP ──────────────────────────────────────────────────────────────
export const REGIONS: Record<View, RegionDef[]> = {
  front: FRONT_REGIONS,
  back:  BACK_REGIONS,
  right: RIGHT_REGIONS,
  left:  LEFT_REGIONS,
};
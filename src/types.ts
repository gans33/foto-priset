export type AspectRatio = "square" | "portrait" | "story" | "landscape";

export const ASPECT_SIZES: Record<AspectRatio, { w: number; h: number; label: string }> = {
  square: { w: 1080, h: 1080, label: "Feed 1:1" },
  portrait: { w: 1080, h: 1350, label: "Portrait 4:5" },
  story: { w: 1080, h: 1920, label: "Story 9:16" },
  landscape: { w: 1920, h: 1080, label: "Landscape 16:9" },
};

/* ─────────────────────────────────────────── */
/* Apps & their editable settings               */
/* ─────────────────────────────────────────── */

export type AppId =
  | "lightroom"
  | "vsco"
  | "snapseed"
  | "photoshop"
  | "captureone"
  | "tezza"
  | "darkroom"
  | "rni"
  | "remini"
  | "ld"
  | "wink";

export type AppDef = {
  id: AppId;
  name: string;
  color: string;
  icon: string; // emoji/char
  // Preset fields that appear as rows in the settings panel
  fields: { key: string; label: string; type: "slider" | "text"; min?: number; max?: number; suffix?: string }[];
};

export const APPS: AppDef[] = [
  {
    id: "lightroom",
    name: "Lightroom",
    color: "#31A8FF",
    icon: "Lr",
    fields: [
      { key: "preset", label: "Preset / Profile", type: "text" },
      { key: "exposure", label: "Exposure", type: "slider", min: -5, max: 5, suffix: "" },
      { key: "contrast", label: "Contrast", type: "slider", min: -100, max: 100 },
      { key: "highlights", label: "Highlights", type: "slider", min: -100, max: 100 },
      { key: "shadows", label: "Shadows", type: "slider", min: -100, max: 100 },
      { key: "whites", label: "Whites", type: "slider", min: -100, max: 100 },
      { key: "blacks", label: "Blacks", type: "slider", min: -100, max: 100 },
      { key: "temperature", label: "Temperature", type: "slider", min: -100, max: 100 },
      { key: "tint", label: "Tint", type: "slider", min: -100, max: 100 },
      { key: "vibrance", label: "Vibrance", type: "slider", min: -100, max: 100 },
      { key: "saturation", label: "Saturation", type: "slider", min: -100, max: 100 },
      { key: "clarity", label: "Clarity / Texture", type: "slider", min: -100, max: 100 },
      { key: "grain", label: "Grain", type: "slider", min: 0, max: 100 },
      { key: "vignette", label: "Vignette", type: "slider", min: -100, max: 100 },
    ],
  },
  {
    id: "vsco",
    name: "VSCO",
    color: "#ffffff",
    icon: "Vs",
    fields: [
      { key: "filter", label: "Film Preset", type: "text" },
      { key: "strength", label: "Filter Strength", type: "slider", min: 0, max: 12 },
      { key: "exposure", label: "Exposure", type: "slider", min: -6, max: 6 },
      { key: "contrast", label: "Contrast", type: "slider", min: -6, max: 6 },
      { key: "saturation", label: "Saturation", type: "slider", min: -6, max: 6 },
      { key: "temperature", label: "Temperature", type: "slider", min: -6, max: 6 },
      { key: "grain", label: "Grain", type: "slider", min: 0, max: 6 },
      { key: "vignette", label: "Vignette", type: "slider", min: 0, max: 6 },
    ],
  },
  {
    id: "snapseed",
    name: "Snapseed",
    color: "#0f9d58",
    icon: "Ss",
    fields: [
      { key: "tune", label: "Tune Image", type: "text" },
      { key: "brightness", label: "Brightness", type: "slider", min: -100, max: 100 },
      { key: "contrast", label: "Contrast", type: "slider", min: -100, max: 100 },
      { key: "saturation", label: "Saturation", type: "slider", min: -100, max: 100 },
      { key: "ambiance", label: "Ambiance", type: "slider", min: -100, max: 100 },
      { key: "shadows", label: "Shadows", type: "slider", min: -100, max: 100 },
      { key: "warmth", label: "Warmth", type: "slider", min: -100, max: 100 },
    ],
  },
  {
    id: "photoshop",
    name: "Photoshop",
    color: "#31A8FF",
    icon: "Ps",
    fields: [
      { key: "action", label: "Action / Layer", type: "text" },
      { key: "opacity", label: "Opacity", type: "slider", min: 0, max: 100, suffix: "%" },
      { key: "curves", label: "Curves", type: "text" },
      { key: "dodgeBurn", label: "Dodge & Burn", type: "text" },
    ],
  },
  {
    id: "captureone",
    name: "Capture One",
    color: "#f28c28",
    icon: "C1",
    fields: [
      { key: "style", label: "Style", type: "text" },
      { key: "exposure", label: "Exposure", type: "slider", min: -4, max: 4 },
      { key: "contrast", label: "Contrast", type: "slider", min: -100, max: 100 },
      { key: "hdr", label: "HDR / Dynamic", type: "slider", min: -100, max: 100 },
      { key: "clarity", label: "Clarity", type: "slider", min: -100, max: 100 },
    ],
  },
  {
    id: "tezza",
    name: "Tezza",
    color: "#e8b4b8",
    icon: "Tz",
    fields: [
      { key: "filter", label: "Filter", type: "text" },
      { key: "strength", label: "Strength", type: "slider", min: 0, max: 100, suffix: "%" },
      { key: "fx", label: "FX (Dust/Grain)", type: "text" },
    ],
  },
  {
    id: "darkroom",
    name: "Darkroom",
    color: "#1e1e1e",
    icon: "Dr",
    fields: [
      { key: "filter", label: "Filter", type: "text" },
      { key: "exposure", label: "Exposure", type: "slider", min: -100, max: 100 },
      { key: "contrast", label: "Contrast", type: "slider", min: -100, max: 100 },
      { key: "color", label: "Color Grade", type: "text" },
    ],
  },
  {
    id: "rni",
    name: "RNI Films",
    color: "#c9a961",
    icon: "Rn",
    fields: [
      { key: "film", label: "Film Stock", type: "text" },
      { key: "strength", label: "Strength", type: "slider", min: 0, max: 100, suffix: "%" },
      { key: "grain", label: "Grain", type: "slider", min: 0, max: 100 },
      { key: "vignette", label: "Vignette", type: "slider", min: 0, max: 100 },
    ],
  },
  {
    id: "remini",
    name: "Remini",
    color: "#667eea",
    icon: "Re",
    fields: [
      { key: "enhance", label: "Enhance Mode", type: "text" },
      { key: "strength", label: "AI Strength", type: "slider", min: 0, max: 100, suffix: "%" },
      { key: "faceEnhance", label: "Face Enhance", type: "text" },
      { key: "colorCorrection", label: "Color Correction", type: "text" },
    ],
  },
  {
    id: "ld",
    name: "LD Photo Editor",
    color: "#ff6b6b",
    icon: "LD",
    fields: [
      { key: "filter", label: "Filter / Effect", type: "text" },
      { key: "intensity", label: "Intensity", type: "slider", min: 0, max: 100, suffix: "%" },
      { key: "overlay", label: "Overlay / Light Leak", type: "text" },
      { key: "blend", label: "Blend Mode", type: "text" },
    ],
  },
  {
    id: "wink",
    name: "Wink",
    color: "#ff69b4",
    icon: "Wi",
    fields: [
      { key: "filter", label: "Filter", type: "text" },
      { key: "beauty", label: "Beauty Level", type: "slider", min: 0, max: 100 },
      { key: "skinSmooth", label: "Skin Smooth", type: "slider", min: 0, max: 100 },
      { key: "slimming", label: "Face Slim", type: "slider", min: 0, max: 100 },
      { key: "eyeEnlarge", label: "Eye Enlarge", type: "slider", min: 0, max: 100 },
    ],
  },
];

/* ─────────────────────────────────────────── */
/* State                                         */
/* ─────────────────────────────────────────── */

export type AppSettings = {
  enabled: boolean;
  values: Record<string, string | number>;
};

export type TemplateState = {
  beforeImage: string | null;
  afterImage: string | null;
  // Text fields
  title: string;
  subtitle: string;
  caption: string;
  camera: string;
  lens: string;
  settings: string; // ISO / shutter / aperture
  handle: string;
  tips: string;
  // Style
  bgColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: "serif" | "sans" | "mono";
  aspect: AspectRatio;
  // Edit apps
  apps: Record<AppId, AppSettings>;
  // Before/after label
  beforeLabel: string;
  afterLabel: string;
};

export const defaultState: TemplateState = {
  beforeImage:
    "https://images.pexels.com/photos/16278249/pexels-photo-16278249.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900&sat=-100",
  afterImage:
    "https://images.pexels.com/photos/16278249/pexels-photo-16278249.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  title: "Moody Red Tones",
  subtitle: "Lightroom preset breakdown",
  caption:
    "I wanted the reds to feel warm but cinematic. Dropped highlights, lifted blacks slightly, and pushed the color grade into orange shadows.",
  camera: "Sony A7 III",
  lens: "35mm f/1.4",
  settings: "ISO 400 · 1/250 · f/2.0",
  handle: "@yourname.photo",
  tips:
    "💡 Tip: Don't over-push clarity on skin — use a mask instead.",
  bgColor: "#0a0a0a",
  textColor: "#f4efe6",
  accentColor: "#c9a961",
  fontFamily: "serif",
  aspect: "portrait",
  beforeLabel: "BEFORE",
  afterLabel: "AFTER",
  apps: {
    lightroom: {
      enabled: true,
      values: {
        preset: "Custom 'Crimson'",
        exposure: "+0.3",
        contrast: "+15",
        highlights: "-60",
        shadows: "+35",
        whites: "-20",
        blacks: "+10",
        temperature: "+8",
        tint: "+5",
        vibrance: "+25",
        saturation: "-10",
        clarity: "+10",
        grain: "12",
        vignette: "-15",
      },
    },
    vsco: { enabled: false, values: {} },
    snapseed: { enabled: false, values: {} },
    photoshop: {
      enabled: true,
      values: {
        action: "Dodge & Burn skin",
        opacity: "60%",
        curves: "Slight S-curve",
        dodgeBurn: "Face + hair highlights",
      },
    },
    captureone: { enabled: false, values: {} },
    tezza: { enabled: false, values: {} },
    darkroom: { enabled: false, values: {} },
    rni: {
      enabled: true,
      values: {
        film: "Portra 400 v2",
        strength: "40%",
        grain: "20",
        vignette: "15",
      },
    },
    remini: { enabled: false, values: {} },
    ld: { enabled: false, values: {} },
    wink: { enabled: false, values: {} },
  },
};

export const fontClass = (f: TemplateState["fontFamily"]) =>
  f === "serif" ? "font-serif" : f === "mono" ? "font-mono" : "font-sans";

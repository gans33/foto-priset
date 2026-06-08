import type { AppDef, TemplateState } from "../types";
import { APPS, fontClass } from "../types";

/* ─────────────────────────────────────────── */
/* Helpers                                       */
/* ─────────────────────────────────────────── */

function Img({
  src,
  className = "",
  label,
  labelColor = "#ffffff",
}: {
  src: string | null;
  className?: string;
  label?: string;
  labelColor?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {src ? (
        <img src={src} alt="" className="w-full h-full object-cover" crossOrigin="anonymous" />
      ) : (
        <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-[2.5cqw] uppercase tracking-[0.3em] text-neutral-500">
          Upload Photo
        </div>
      )}
      {label && (
        <div
          className="absolute top-[3%] left-[3%] px-3 py-1 text-[1.8cqw] uppercase tracking-[0.35em] font-semibold backdrop-blur-sm"
          style={{
            background: "rgba(0,0,0,0.5)",
            color: labelColor,
            border: `1px solid ${labelColor}`,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

import AppIcon from "../components/AppIcon";

function SettingsList({
  state,
  maxApps = 3,
  compact = false,
}: {
  state: TemplateState;
  maxApps?: number;
  compact?: boolean;
}) {
  const activeApps = (Object.entries(state.apps) as [string, any][])
    .filter(([, v]) => v.enabled)
    .slice(0, maxApps);

  return (
    <div className="space-y-[2.5cqw]">
      {activeApps.map(([appId, data]) => {
        const appDef = APPS.find((a) => a.id === appId) as AppDef;
        const entries = appDef.fields
          .map((f) => ({ f, v: data.values[f.key] }))
          .filter((e) => e.v !== undefined && e.v !== "" && e.v !== 0);

        const iconSize = compact ? 22 : 28;

        return (
          <div key={appId}>
            <div
              className={`flex items-center gap-2 ${compact ? "mb-1" : "mb-2"}`}
              style={{ color: state.accentColor }}
            >
              <AppIcon appId={appDef.id} size={iconSize} />
              <span className={`uppercase tracking-[0.3em] ${compact ? "text-[1.8cqw]" : "text-[2cqw]"}`}>
                {appDef.name}
              </span>
            </div>
            <div className={`grid grid-cols-2 gap-x-4 ${compact ? "gap-y-0.5" : "gap-y-1"}`}>
              {entries.map(({ f, v }) => (
                <div
                  key={f.key}
                  className={`flex justify-between border-b ${compact ? "text-[1.6cqw]" : "text-[1.8cqw]"} pb-0.5`}
                  style={{ borderColor: `${state.textColor}15` }}
                >
                  <span className="opacity-60">{f.label}</span>
                  <span className="font-mono" style={{ color: state.accentColor }}>
                    {v}
                    {f.suffix || ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}



/* ─────────────────────────────────────────── */
/* 1. HORIZONTAL SPLIT — Before / After / Settings */
/* ─────────────────────────────────────────── */
export function HorizontalSplit({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Header */}
      <div className="px-[5%] pt-[4%] pb-[3%] flex items-start justify-between gap-4">
        <div className={fontClass(s.fontFamily)}>
          <div className="text-[2cqw] uppercase tracking-[0.4em]" style={{ color: s.accentColor }}>
            Edit Breakdown · N° 01
          </div>
          <h1 className="text-[7cqw] leading-[0.95] mt-1">
            {s.title}
            <span className="italic block" style={{ color: s.accentColor }}>
              {s.subtitle}
            </span>
          </h1>
        </div>
        <div className="text-right text-[1.8cqw] uppercase tracking-[0.3em] opacity-70">
          <div>{s.settings}</div>
          <div className="mt-1 opacity-60">{s.camera}</div>
        </div>
      </div>

      {/* Before/After split */}
      <div className="flex-1 grid grid-cols-2 gap-[0.5%] px-[5%]">
        <Img src={s.beforeImage} className="w-full h-full" label={s.beforeLabel} />
        <Img src={s.afterImage} className="w-full h-full" label={s.afterLabel} labelColor={s.accentColor} />
      </div>

      {/* Settings panel */}
      <div className="px-[5%] py-[4%]">
        <div className="h-px mb-[3%]" style={{ background: s.accentColor }}></div>
        <SettingsList state={s} maxApps={3} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 2. VERTICAL SPLIT — Before | After side by side */
/* ─────────────────────────────────────────── */
export function VerticalSplit({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: s.bgColor, color: s.textColor }}>
      <div className="px-[5%] pt-[4%] pb-[3%]">
        <div className="text-[2cqw] uppercase tracking-[0.4em]" style={{ color: s.accentColor }}>
          {s.subtitle}
        </div>
        <h1 className={`${fontClass(s.fontFamily)} text-[8cqw] leading-[0.9] mt-2`}>
          {s.title.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="italic" style={{ color: s.accentColor }}>
            {s.title.split(" ").slice(2).join(" ") || "edit"}
          </span>
        </h1>
      </div>

      <div className="flex-1 flex gap-[1%] px-[5%]">
        <div className="flex-1 flex flex-col">
          <Img src={s.beforeImage} className="w-full flex-1" label={s.beforeLabel} />
        </div>
        <div className="flex-1 flex flex-col">
          <Img src={s.afterImage} className="w-full flex-1" label={s.afterLabel} labelColor={s.accentColor} />
        </div>
      </div>

      <div className="px-[5%] py-[3%] flex items-center justify-between gap-6 text-[1.8cqw]">
        <div className="opacity-80">
          <span className="uppercase tracking-[0.3em] opacity-60">Shot on </span>
          {s.camera} · {s.lens}
        </div>
        <div style={{ color: s.accentColor }} className="uppercase tracking-[0.3em]">
          {s.settings}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 3. SETTINGS OVERLAY — After photo with settings card */
/* ─────────────────────────────────────────── */
export function SettingsOverlay({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: s.bgColor }}>
      {/* After as bg */}
      <div className="absolute inset-0 opacity-80">
        <Img src={s.afterImage} className="w-full h-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/90"></div>

      {/* Header */}
      <div className="absolute top-[5%] left-[5%] right-[5%] flex items-start justify-between" style={{ color: s.textColor }}>
        <div className={fontClass(s.fontFamily)}>
          <div className="text-[2cqw] uppercase tracking-[0.4em]" style={{ color: s.accentColor }}>
            The Edit
          </div>
          <h1 className="text-[8cqw] leading-[0.9] mt-2">
            {s.title}
            <span className="italic block" style={{ color: s.accentColor }}>
              {s.subtitle}
            </span>
          </h1>
        </div>
      </div>

      {/* Before thumbnail */}
      <div className="absolute top-[5%] right-[5%] w-[22%]">
        <Img src={s.beforeImage} className="w-full aspect-square" label={s.beforeLabel} />
      </div>

      {/* Settings card */}
      <div
        className="absolute bottom-[5%] left-[5%] right-[5%] p-[4%] backdrop-blur-md"
        style={{
          background: `${s.bgColor}cc`,
          border: `1px solid ${s.accentColor}40`,
          color: s.textColor,
        }}
      >
        <SettingsList state={s} maxApps={3} compact />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 4. CAROUSEL COVER — big title + thumbnails */
/* ─────────────────────────────────────────── */
export function CarouselCover({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: s.bgColor, color: s.textColor }}>
      <div className="px-[6%] pt-[8%] pb-[4%]">
        <div className="flex items-center gap-3 text-[2cqw] uppercase tracking-[0.5em]" style={{ color: s.accentColor }}>
          <span className="w-10 h-px" style={{ background: s.accentColor }}></span>
          <span>Swipe → for the recipe</span>
        </div>
        <h1 className={`${fontClass(s.fontFamily)} text-[14cqw] leading-[0.85] mt-6`}>
          {s.title.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="italic" style={{ color: s.accentColor }}>
            {s.title.split(" ").slice(2).join(" ") || "edit"}
          </span>
        </h1>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-[0.5%] px-[6%]">
        <Img src={s.beforeImage} className="w-full h-full" label={s.beforeLabel} />
        <Img src={s.afterImage} className="w-full h-full" label={s.afterLabel} labelColor={s.accentColor} />
      </div>

      <div className="px-[6%] py-[4%] flex items-end justify-between">
        <div className="max-w-[60%]">
          <div className="text-[1.8cqw] uppercase tracking-[0.3em] opacity-60 mb-1">Caption</div>
          <p className={`${fontClass(s.fontFamily)} italic text-[2.5cqw] leading-snug`}>{s.caption}</p>
        </div>
        <div className="text-right">
          <div className="font-serif text-[5cqw] italic" style={{ color: s.accentColor }}>
            {s.handle}
          </div>
          <div className="text-[1.6cqw] uppercase tracking-[0.3em] opacity-60 mt-1">{s.settings}</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 5. RECIPE CARD — After photo with full settings */
/* ─────────────────────────────────────────── */
export function RecipeCard({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full grid grid-cols-5" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Photo */}
      <div className="col-span-3 relative">
        <Img src={s.afterImage} className="w-full h-full" />
        <div className="absolute bottom-[4%] left-[4%] right-[4%]">
          <Img src={s.beforeImage} className="w-[35%] aspect-square" label={s.beforeLabel} />
        </div>
      </div>

      {/* Recipe */}
      <div className="col-span-2 p-[6%] flex flex-col justify-between" style={{ background: s.bgColor, borderLeft: `1px solid ${s.accentColor}30` }}>
        <div>
          <div className="text-[2cqw] uppercase tracking-[0.4em] mb-3" style={{ color: s.accentColor }}>
            The Recipe
          </div>
          <h2 className={`${fontClass(s.fontFamily)} text-[5.5cqw] leading-[0.95] italic`}>
            {s.title}
          </h2>
          <div className="h-px w-16 my-5" style={{ background: s.accentColor }}></div>

          <div className="space-y-2 mb-5 text-[2cqw]">
            <Row k="Camera" v={s.camera} accent={s.accentColor} />
            <Row k="Lens" v={s.lens} accent={s.accentColor} />
            <Row k="Settings" v={s.settings} accent={s.accentColor} />
          </div>

          <SettingsList state={s} maxApps={3} compact />
        </div>

        <div className="pt-4 border-t border-dashed" style={{ borderColor: `${s.textColor}30` }}>
          <div className="text-[1.8cqw] uppercase tracking-[0.3em] opacity-60">Save this</div>
          <div className="font-serif italic text-[3cqw] mt-1" style={{ color: s.accentColor }}>
            {s.handle}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent: string }) {
  return (
    <div className="flex justify-between gap-3 border-b pb-1" style={{ borderColor: "#ffffff10" }}>
      <span className="opacity-60 text-[1.8cqw] uppercase tracking-[0.2em]">{k}</span>
      <span className="text-right" style={{ color: accent }}>{v}</span>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 7. LANDSCAPE WIDE — 16:9 cinematic before/after */
/* ─────────────────────────────────────────── */
export function LandscapeWide({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Header */}
      <div className="px-[3%] pt-[2%] pb-[1.5%] flex items-start justify-between gap-[2%]">
        <div className={fontClass(s.fontFamily)}>
          <div className="text-[1.5cqw] uppercase tracking-[0.4em]" style={{ color: s.accentColor }}>
            Edit Breakdown · {s.handle}
          </div>
          <h1 className="text-[4cqw] leading-[0.95] mt-1">
            {s.title}
            <span className="italic block" style={{ color: s.accentColor }}>
              {s.subtitle}
            </span>
          </h1>
        </div>
        <div className="text-right text-[1.5cqw] uppercase tracking-[0.3em] opacity-70 flex-shrink-0">
          <div>{s.camera} · {s.lens}</div>
          <div className="mt-1" style={{ color: s.accentColor }}>{s.settings}</div>
        </div>
      </div>

      {/* Before/After wide split */}
      <div className="flex-1 grid grid-cols-2 gap-[0.8%] px-[3%]">
        <Img src={s.beforeImage} className="w-full h-full" label={s.beforeLabel} />
        <Img src={s.afterImage} className="w-full h-full" label={s.afterLabel} labelColor={s.accentColor} />
      </div>

      {/* Settings strip - bottom */}
      <div className="px-[3%] py-[2%] border-t border-ink-line">
        <SettingsList state={s} maxApps={4} compact />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 8. LANDSCAPE RECIPE — 16:9 Overlay + mini before */
/* ─────────────────────────────────────────── */
export function LandscapeRecipe({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full grid grid-rows-[1fr_auto]" style={{ background: s.bgColor, color: s.textColor }}>
      <div className="relative overflow-hidden">
        {/* After as full bg */}
        <div className="absolute inset-0">
          <Img src={s.afterImage} className="w-full h-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Before thumbnail - top right */}
        <div className="absolute top-[3%] right-[3%] w-[22%]">
          <Img src={s.beforeImage} className="w-full aspect-video" label={s.beforeLabel} />
        </div>

        {/* Title - left side */}
        <div className="absolute bottom-[5%] left-[4%] right-[30%]">
          <div className="text-[1.5cqw] uppercase tracking-[0.4em] mb-2" style={{ color: s.accentColor }}>
            The Recipe
          </div>
          <h1 className={`${fontClass(s.fontFamily)} text-[4.5cqw] leading-[0.9] italic`}>
            {s.title}
          </h1>
          <div className="h-px w-16 my-3" style={{ background: s.accentColor }}></div>
          <div className="text-[1.5cqw] uppercase tracking-[0.3em] opacity-80">
            {s.camera} · {s.lens} · {s.settings}
          </div>
        </div>
      </div>

      {/* Settings bar */}
      <div
        className="px-[3%] py-[1.5%]"
        style={{ background: `${s.accentColor}10`, borderTop: `1px solid ${s.accentColor}40` }}
      >
        <SettingsList state={s} maxApps={3} compact />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 9. LANDSCAPE COMPARISON — side by side with text overlay */
/* ─────────────────────────────────────────── */
export function LandscapeComparison({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full grid grid-cols-2" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Left - BEFORE */}
      <div className="relative">
        <Img src={s.beforeImage} className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        <div className="absolute bottom-[4%] left-[4%] right-[4%]">
          <div className="text-[2cqw] uppercase tracking-[0.5em] font-bold" style={{ color: s.textColor }}>
            {s.beforeLabel}
          </div>
        </div>
      </div>

      {/* Right - AFTER */}
      <div className="relative">
        <Img src={s.afterImage} className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        <div className="absolute bottom-[4%] left-[4%] right-[4%]">
          <div className="text-[2cqw] uppercase tracking-[0.5em] font-bold" style={{ color: s.accentColor }}>
            {s.afterLabel}
          </div>
        </div>
      </div>

      {/* Floating title overlay center */}
      <div className="absolute inset-x-0 top-[3%] flex justify-center pointer-events-none">
        <div
          className="px-6 py-3 backdrop-blur-md text-center"
          style={{
            background: `${s.bgColor}dd`,
            border: `1px solid ${s.accentColor}40`,
          }}
        >
          <div className={`${fontClass(s.fontFamily)} text-[3cqw] leading-tight`}>
            <span className="italic" style={{ color: s.accentColor }}>{s.title}</span>
          </div>
          <div className="text-[1.5cqw] uppercase tracking-[0.3em] opacity-70 mt-1">
            {s.subtitle} · {s.handle}
          </div>
        </div>
      </div>

      {/* Camera info */}
      <div className="absolute bottom-0 inset-x-0 px-[3%] py-[2%] flex items-center justify-between text-[1.3cqw] uppercase tracking-[0.3em]" style={{ background: `${s.bgColor}cc` }}>
        <span>{s.camera} · {s.lens}</span>
        <span style={{ color: s.accentColor }}>{s.settings}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────── */
/* 10. LANDSCAPE SPLIT — top/bottom with settings side panel */
/* ─────────────────────────────────────────── */
export function LandscapeSplit({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full grid grid-cols-[1.2fr_1fr] grid-rows-[1fr_auto]" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Left - full before/after stacked */}
      <div className="flex flex-col">
        <div className="relative flex-1">
          <Img src={s.beforeImage} className="w-full h-full" />
          <div className="absolute top-[3%] left-[3%] text-[1.8cqw] uppercase tracking-[0.5em] font-bold">
            {s.beforeLabel}
          </div>
        </div>
        <div className="relative flex-1 border-t-2" style={{ borderColor: s.accentColor }}>
          <Img src={s.afterImage} className="w-full h-full" />
          <div className="absolute top-[3%] left-[3%] text-[1.8cqw] uppercase tracking-[0.5em] font-bold" style={{ color: s.accentColor }}>
            {s.afterLabel}
          </div>
        </div>
      </div>

      {/* Right - settings panel */}
      <div className="row-span-2 p-[4%] flex flex-col border-l border-ink-line">
        <div className="text-[1.8cqw] uppercase tracking-[0.4em] mb-3" style={{ color: s.accentColor }}>
          The Edit
        </div>
        <h1 className={`${fontClass(s.fontFamily)} text-[4cqw] leading-[0.9] italic mb-4`}>
          {s.title}
        </h1>
        <div className="h-px w-12 mb-4" style={{ background: s.accentColor }}></div>

        {/* Camera info */}
        <div className="space-y-2 mb-5">
          <Row k="Camera" v={s.camera} accent={s.accentColor} />
          <Row k="Lens" v={s.lens} accent={s.accentColor} />
          <Row k="Settings" v={s.settings} accent={s.accentColor} />
        </div>

        <SettingsList state={s} maxApps={3} compact />

        <div className="mt-auto pt-4 border-t border-dashed" style={{ borderColor: `${s.textColor}20` }}>
          <div className="text-[1.3cqw] uppercase tracking-[0.3em] opacity-60">Save this preset</div>
          <div className="font-serif italic text-[2cqw] mt-1" style={{ color: s.accentColor }}>
            {s.handle}
          </div>
        </div>
      </div>
    </div>
  );
}



/* ─────────────────────────────────────────── */
/* 6. STORY TUTORIAL — 9:16 vertical tutorial */
/* ─────────────────────────────────────────── */
export function StoryTutorial({ s }: { s: TemplateState }) {
  return (
    <div className="w-full h-full flex flex-col" style={{ background: s.bgColor, color: s.textColor }}>
      {/* Top header */}
      <div className="px-[6%] pt-[6%] pb-[3%]">
        <div className="text-[2.2cqw] uppercase tracking-[0.4em]" style={{ color: s.accentColor }}>
          Edit Tutorial · {s.handle}
        </div>
        <h1 className={`${fontClass(s.fontFamily)} text-[10cqw] leading-[0.85] mt-2`}>
          {s.title.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="italic" style={{ color: s.accentColor }}>
            {s.title.split(" ").slice(2).join(" ") || "edit"}
          </span>
        </h1>
      </div>

      {/* Before/After big */}
      <div className="flex-1 grid grid-rows-2 gap-[1%] px-[6%]">
        <Img src={s.beforeImage} className="w-full h-full" label={s.beforeLabel} />
        <Img src={s.afterImage} className="w-full h-full" label={s.afterLabel} labelColor={s.accentColor} />
      </div>

      {/* Settings strip */}
      <div
        className="px-[6%] py-[4%] mt-[3%]"
        style={{ background: `${s.accentColor}10`, borderTop: `1px solid ${s.accentColor}40` }}
      >
        <div className="text-[2cqw] uppercase tracking-[0.3em] mb-2" style={{ color: s.accentColor }}>
          The settings
        </div>
        <SettingsList state={s} maxApps={2} compact />
      </div>

      {/* Tip */}
      {s.tips && (
        <div className="px-[6%] pb-[5%]">
          <p className={`${fontClass(s.fontFamily)} italic text-[2.4cqw] leading-snug`}>
            {s.tips}
          </p>
        </div>
      )}
    </div>
  );
}

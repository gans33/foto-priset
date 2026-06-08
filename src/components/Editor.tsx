import { useRef, useState, useEffect } from "react";
import type { AppDef, AppId, AspectRatio, TemplateState } from "../types";
import { APPS, ASPECT_SIZES } from "../types";
import AppIcon from "./AppIcon";

type Props = {
  state: TemplateState;
  setState: (updater: (s: TemplateState) => TemplateState) => void;
  onDownload: () => void;
  downloading: boolean;
  mobile?: boolean;
  onClose?: () => void;
};

export default function Editor({
  state,
  setState,
  onDownload,
  downloading,
  mobile,
  onClose,
}: Props) {
  const update = <K extends keyof TemplateState>(key: K, value: TemplateState[K]) =>
    setState((s) => ({ ...s, [key]: value }));

  const setImage = (key: "beforeImage" | "afterImage", url: string | null) =>
    setState((s) => ({ ...s, [key]: url }));

  const handleFile = (key: "beforeImage" | "afterImage", file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setImage(key, e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const toggleApp = (appId: AppId) =>
    setState((s) => ({
      ...s,
      apps: {
        ...s.apps,
        [appId]: { ...s.apps[appId], enabled: !s.apps[appId].enabled },
      },
    }));

  const setAppValue = (appId: AppId, fieldKey: string, value: string | number) =>
    setState((s) => ({
      ...s,
      apps: {
        ...s.apps,
        [appId]: {
          ...s.apps[appId],
          values: { ...s.apps[appId].values, [fieldKey]: value },
        },
      },
    }));

  const enabledCount = Object.values(state.apps).filter((a) => a.enabled).length;

  // Swipe-down to close on mobile
  const dragRef = useRef<HTMLDivElement>(null);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!mobile || !dragRef.current) return;
    const el = dragRef.current;
    let startY = 0;

    const onStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      setDragging(true);
    };
    const onMove = (e: TouchEvent) => {
      const dy = Math.max(0, e.touches[0].clientY - startY);
      setDragY(dy);
    };
    const onEnd = () => {
      setDragging(false);
      if (dragY > 100) {
        onClose?.();
      }
      setDragY(0);
    };

    el.addEventListener("touchstart", onStart);
    el.addEventListener("touchmove", onMove);
    el.addEventListener("touchend", onEnd);
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, [mobile, dragY, onClose]);

  return (
    <aside
      className={`${
        mobile
          ? "fixed inset-x-0 bottom-0 z-50 bg-ink-soft border-t border-ink-line rounded-t-2xl shadow-[0_-20px_60px_rgba(0,0,0,0.6)] flex flex-col"
          : "h-full bg-ink-soft border-l border-ink-line flex flex-col"
      }`}
      style={{
        maxHeight: mobile ? "92vh" : undefined,
        paddingBottom: mobile ? "var(--sab)" : undefined,
        transform: mobile ? `translateY(${dragY}px)` : undefined,
        transition: dragging ? "none" : "transform 0.3s ease",
      }}
    >
      {/* Drag handle for mobile */}
      {mobile && (
        <div
          ref={dragRef}
          className="sheet-handle relative h-6 flex items-center justify-center flex-shrink-0 touch-none"
        >
          <div className="absolute top-2 w-10 h-1 bg-neutral-700 rounded-full"></div>
        </div>
      )}

      {/* Header */}
      <div className={`border-b border-ink-line flex items-center justify-between flex-shrink-0 ${mobile ? "px-4 py-3" : "p-5"}`}>
        <div>
          <div className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-champagne">
            Editor Panel
          </div>
          <h2 className={`font-serif text-cream mt-0.5 md:mt-1 ${mobile ? "text-base" : "text-xl"}`}>
            Sesuaikan
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {mobile && onClose && (
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center border border-ink-line text-cream-dim hover:text-cream hover:border-champagne transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          )}
          <button
            onClick={onDownload}
            disabled={downloading}
            className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] bg-champagne text-ink hover:bg-cream transition-colors disabled:opacity-50 ${
              mobile ? "px-3 py-2.5" : "px-3.5 py-2.5"
            }`}
          >
            {downloading ? "⏳" : "⬇"} {downloading ? "Exporting" : mobile ? "PNG" : "Download PNG"}
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className={`flex-1 overflow-y-auto ${mobile ? "overscroll-contain" : ""}`}>
        <Section title="Foto" index="01">
          <div className="grid grid-cols-2 gap-2">
            <PhotoSlot
              label="BEFORE"
              image={state.beforeImage}
              onChange={(f) => handleFile("beforeImage", f)}
              onClear={() => setImage("beforeImage", null)}
              accent={state.textColor}
            />
            <PhotoSlot
              label="AFTER"
              image={state.afterImage}
              onChange={(f) => handleFile("afterImage", f)}
              onClear={() => setImage("afterImage", null)}
              accent={state.accentColor}
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Input label="Label Before" value={state.beforeLabel} onChange={(v) => update("beforeLabel", v)} compact />
            <Input label="Label After" value={state.afterLabel} onChange={(v) => update("afterLabel", v)} compact />
          </div>
        </Section>

        <Section title="Teks & Metadata" index="02">
          <Input label="Judul Edit" value={state.title} onChange={(v) => update("title", v)} />
          <Input label="Subtitle" value={state.subtitle} onChange={(v) => update("subtitle", v)} />
          <Textarea label="Caption / Catatan" value={state.caption} onChange={(v) => update("caption", v)} rows={2} />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Camera" value={state.camera} onChange={(v) => update("camera", v)} compact />
            <Input label="Lens" value={state.lens} onChange={(v) => update("lens", v)} compact />
          </div>
          <Input label="ISO · Shutter · Aperture" value={state.settings} onChange={(v) => update("settings", v)} />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Handle" value={state.handle} onChange={(v) => update("handle", v)} compact />
            <Input label="💡 Tips singkat" value={state.tips} onChange={(v) => update("tips", v)} compact />
          </div>
        </Section>

        <Section title={`Apps & Settings (${enabledCount} aktif)`} index="03">
          <div className="space-y-1">
            {APPS.map((app) => (
              <AppAccordion
                key={app.id}
                app={app}
                enabled={state.apps[app.id].enabled}
                values={state.apps[app.id].values}
                onToggle={() => toggleApp(app.id)}
                onChange={(k, v) => setAppValue(app.id, k, v)}
                accent={state.accentColor}
              />
            ))}
          </div>
          <p className="text-[10px] text-cream-dim/60 mt-2 leading-relaxed">
            Centang app yang dipakai. Hanya app aktif yang muncul di template.
          </p>
        </Section>

        <Section title="Ukuran Post" index="04">
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(ASPECT_SIZES) as AspectRatio[]).map((a) => (
              <button
                key={a}
                onClick={() => update("aspect", a)}
                className={`py-3 border transition-colors min-h-[56px] ${
                  state.aspect === a
                    ? "border-champagne bg-champagne/10 text-champagne"
                    : "border-ink-line text-cream-dim hover:border-cream-dim"
                }`}
              >
                <div className="font-serif text-lg mb-0.5">{ASPECT_SIZES[a].label.split(" ")[1]}</div>
                <div className="text-[9px] uppercase tracking-[0.2em]">{ASPECT_SIZES[a].label.split(" ")[0]}</div>
              </button>
            ))}
          </div>
        </Section>

        <Section title="Palet Warna" index="05">
          <ColorRow label="Background" value={state.bgColor} onChange={(v) => update("bgColor", v)} />
          <ColorRow label="Text" value={state.textColor} onChange={(v) => update("textColor", v)} />
          <ColorRow label="Accent" value={state.accentColor} onChange={(v) => update("accentColor", v)} />
          <div className="mt-3 flex gap-1.5">
            <Preset name="Noir" bg="#0a0a0a" text="#f4efe6" acc="#c9a961" apply={setState} />
            <Preset name="Cream" bg="#f4efe6" text="#0a0a0a" acc="#8b2e2a" apply={setState} />
            <Preset name="Sage" bg="#2a3428" text="#ede7d0" acc="#b89968" apply={setState} />
            <Preset name="Mono" bg="#1a1a1a" text="#e5e5e5" acc="#ffffff" apply={setState} />
          </div>
        </Section>

        <Section title="Tipografi" index="06">
          <div className="grid grid-cols-3 gap-2">
            {(["serif", "sans", "mono"] as const).map((f) => (
              <button
                key={f}
                onClick={() => update("fontFamily", f)}
                className={`py-3 border text-lg transition-colors min-h-[56px] ${
                  state.fontFamily === f
                    ? "border-champagne bg-champagne/10"
                    : "border-ink-line hover:border-cream-dim"
                } ${f === "serif" ? "font-serif italic" : f === "mono" ? "font-mono" : "font-sans"}`}
              >
                Aa
              </button>
            ))}
          </div>
        </Section>

        <div className={`${mobile ? "p-4" : "p-4"} border-t border-ink-line text-[10px] text-cream-dim/60 leading-relaxed`}>
          💡 Output PNG full-res siap upload ke Instagram.
        </div>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────── */
/* Sub-components                                */
/* ─────────────────────────────────────────── */

function Section({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <div className="p-4 md:p-5 border-b border-ink-line">
      <div className="flex items-baseline justify-between mb-3 md:mb-4">
        <h3 className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-cream">{title}</h3>
        <span className="font-serif italic text-champagne text-sm">{index}</span>
      </div>
      <div className="space-y-2 md:space-y-3">{children}</div>
    </div>
  );
}

function PhotoSlot({
  label,
  image,
  onChange,
  onClear,
  accent,
}: {
  label: string;
  image: string | null;
  onChange: (f: File) => void;
  onClear: () => void;
  accent: string;
}) {
  return (
    <div>
      <label className="block text-[9px] uppercase tracking-[0.3em] mb-1.5" style={{ color: accent }}>
        {label}
      </label>
      <label className="relative block aspect-square bg-ink border border-ink-line hover:border-champagne cursor-pointer overflow-hidden group transition-colors active:scale-[0.98]">
        {image ? (
          <>
            <img src={image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 flex items-center justify-center text-[9px] uppercase tracking-widest text-cream transition-opacity">
              Replace
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onClear();
              }}
              className="absolute top-1 right-1 w-7 h-7 bg-black/80 text-cream text-lg flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              ×
            </button>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-cream-dim">
            <span className="text-3xl">＋</span>
            <span className="text-[9px] uppercase tracking-widest">Upload</span>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onChange(f);
            e.target.value = "";
          }}
        />
      </label>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  compact?: boolean;
}) {
  return (
    <div>
      <label className="block text-[9px] uppercase tracking-[0.3em] text-cream-dim mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-ink border border-ink-line focus:border-champagne outline-none px-3 font-serif text-cream transition-colors text-base ${
          compact ? "py-2" : "py-2.5"
        }`}
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-[9px] uppercase tracking-[0.3em] text-cream-dim mb-1.5">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full bg-ink border border-ink-line focus:border-champagne outline-none px-3 py-2.5 font-serif text-cream text-base resize-none transition-colors"
      />
    </div>
  );
}

function AppAccordion({
  app,
  enabled,
  values,
  onToggle,
  onChange,
  accent,
}: {
  app: AppDef;
  enabled: boolean;
  values: Record<string, string | number>;
  onToggle: () => void;
  onChange: (k: string, v: string | number) => void;
  accent: string;
}) {
  const [open, setOpen] = useState(enabled);

  return (
    <div
      className={`border transition-colors ${
        enabled ? "border-champagne/60 bg-champagne/5" : "border-ink-line bg-ink"
      }`}
    >
      <div className="flex items-center gap-2 px-3 py-2.5">
        <input
          type="checkbox"
          checked={enabled}
          onChange={onToggle}
          className="w-4 h-4 accent-champagne cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="flex-shrink-0">
          <AppIcon appId={app.id} size={28} enabled={enabled} />
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={`flex-1 text-left text-xs uppercase tracking-[0.2em] min-h-[28px] ${enabled ? "text-cream" : "text-cream-dim"}`}
        >
          {app.name}
        </button>
        <button
          onClick={() => setOpen((o) => !o)}
          className="text-cream-dim hover:text-champagne text-lg w-8 h-8 flex items-center justify-center"
        >
          {open ? "−" : "+"}
        </button>
      </div>

      {open && enabled && (
        <div className="px-3 pb-3 space-y-2 border-t border-ink-line/50 pt-2">
          {app.fields.map((f) => (
            <div key={f.key}>
              <label className="block text-[9px] uppercase tracking-[0.25em] text-cream-dim mb-1">{f.label}</label>
              <input
                type="text"
                value={(values[f.key] as string | number) ?? ""}
                onChange={(e) => onChange(f.key, e.target.value)}
                placeholder={f.type === "slider" ? `${f.min} to ${f.max}` : "—"}
                className="w-full bg-ink border border-ink-line focus:border-champagne outline-none px-2 py-2 font-mono text-sm text-cream transition-colors"
                style={{ color: accent }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[10px] uppercase tracking-[0.25em] text-cream-dim">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-cream-dim/70 uppercase">{value}</span>
        <label className="relative w-9 h-9 border border-ink-line cursor-pointer overflow-hidden">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="w-full h-full" style={{ background: value }}></div>
        </label>
      </div>
    </div>
  );
}

function Preset({
  name,
  bg,
  text,
  acc,
  apply,
}: {
  name: string;
  bg: string;
  text: string;
  acc: string;
  apply: (updater: (s: TemplateState) => TemplateState) => void;
}) {
  return (
    <button
      onClick={() => apply((s) => ({ ...s, bgColor: bg, textColor: text, accentColor: acc }))}
      className="flex-1 flex flex-col items-center gap-1.5 py-2.5 min-h-[56px] border border-ink-line hover:border-champagne transition-colors group active:scale-[0.97]"
      title={name}
    >
      <div className="flex gap-0.5">
        <div className="w-3 h-3 border border-white/10" style={{ background: bg }}></div>
        <div className="w-3 h-3 border border-white/10" style={{ background: text }}></div>
        <div className="w-3 h-3 border border-white/10" style={{ background: acc }}></div>
      </div>
      <span className="text-[9px] uppercase tracking-[0.2em] text-cream-dim group-hover:text-champagne">{name}</span>
    </button>
  );
}

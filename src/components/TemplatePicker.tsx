import type { TemplateDef } from "../templates";

type Props = {
  templates: TemplateDef[];
  activeId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
};

export default function TemplatePicker({ templates, activeId, onSelect, compact }: Props) {
  return (
    <div className="bg-ink-soft border-b border-ink-line">
      {!compact && (
        <div className="px-4 md:px-6 pt-3 md:pt-4 pb-1.5 md:pb-2 flex items-center justify-between">
          <div>
            <div className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-champagne">
              Step 01 — Pilih Layout
            </div>
            <h2 className="font-serif text-lg md:text-xl text-cream mt-0.5 md:mt-1">
              Template <span className="italic">konten</span>
            </h2>
          </div>
          <div className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-cream-dim hidden lg:block">
            {templates.length} layout · Swipe untuk lihat lainnya
          </div>
        </div>
      )}

      <div className="px-3 md:px-6 pb-3 md:pb-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-1.5 md:gap-2 min-w-max">
          {templates.map((t) => {
            const active = t.id === activeId;
            return (
              <button
                key={t.id}
                onClick={() => onSelect(t.id)}
                className={`group flex-shrink-0 ${compact ? "w-24" : "w-32 md:w-44"} text-left border transition-all ${
                  active
                    ? "border-champagne bg-champagne/5"
                    : "border-ink-line hover:border-cream-dim bg-ink"
                }`}
              >
                <div className={`${compact ? "aspect-square" : "aspect-[4/3]"} flex items-center justify-center border-b border-inherit relative overflow-hidden`}>
                  <div
                    className={`${compact ? "text-3xl" : "text-4xl md:text-5xl"} transition-transform duration-500 ${
                      active ? "scale-110" : "group-hover:scale-110"
                    }`}
                    style={{ color: active ? "#c9a961" : "#c9c2b4" }}
                  >
                    {t.preview}
                  </div>
                  {active && (
                    <div className="absolute top-1 right-1 text-[7px] md:text-[8px] uppercase tracking-[0.25em] bg-champagne text-ink px-1 md:px-1.5 py-0.5">
                      Aktif
                    </div>
                  )}
                  {!compact && (
                    <div className="absolute bottom-1 left-1 text-[7px] md:text-[8px] uppercase tracking-[0.25em] text-cream-dim/80 bg-black/60 px-1 md:px-1.5 py-0.5">
                      {t.bestFor === "any" ? "All" : t.bestFor}
                    </div>
                  )}
                </div>
                <div className={`${compact ? "p-1.5" : "p-2 md:p-2.5"}`}>
                  <div className={`font-serif ${compact ? "text-[10px]" : "text-xs md:text-sm"} text-cream leading-tight truncate`}>
                    {t.name}
                  </div>
                  {!compact && (
                    <div className="text-[9px] md:text-[10px] text-cream-dim mt-0.5 leading-snug line-clamp-2 hidden md:block">
                      {t.description}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

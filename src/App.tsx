import { useRef, useState, useMemo, useEffect } from "react";
import { toPng } from "html-to-image";
import { templates } from "./templates";
import type { TemplateState } from "./types";
import { defaultState, ASPECT_SIZES } from "./types";
import TemplatePicker from "./components/TemplatePicker";
import Preview from "./components/Preview";
import Editor from "./components/Editor";

export default function App() {
  const [state, setState] = useState<TemplateState>(defaultState);
  const [activeId, setActiveId] = useState<string>("landscape-wide");
  const [downloading, setDownloading] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Prevent body scroll when mobile editor open
  useEffect(() => {
    if (isMobile && editorOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobile, editorOpen]);

  const active = useMemo(
    () => templates.find((t) => t.id === activeId) ?? templates[0],
    [activeId]
  );

  const handleDownload = async () => {
    if (!previewRef.current) return;
    setDownloading(true);
    try {
      const size = ASPECT_SIZES[state.aspect];
      const node = previewRef.current;
      const currentWidth = node.getBoundingClientRect().width;
      const pixelRatio = size.w / currentWidth;

      const dataUrl = await toPng(node, {
        pixelRatio,
        cacheBust: true,
        width: node.offsetWidth,
        height: node.offsetHeight,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
        },
      });

      const link = document.createElement("a");
      link.download = `edit-breakdown-${state.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-${state.aspect}.png`;
      link.href = dataUrl;
      link.click();

      // Close editor on mobile after download
      if (isMobile) {
        setTimeout(() => setEditorOpen(false), 500);
      }
    } catch (e) {
      console.error(e);
      alert("Gagal export. Coba foto lain atau refresh halaman.");
    } finally {
      setDownloading(false);
    }
  };

  const enabledCount = Object.values(state.apps).filter((a) => a.enabled).length;

  return (
    <div className="h-full w-full flex flex-col bg-ink text-cream overflow-hidden">
      {/* Top bar */}
      <header
        className="bg-ink border-b border-ink-line flex items-center justify-between flex-shrink-0 px-4 md:px-6"
        style={{
          paddingTop: "max(0.75rem, var(--sat))",
          paddingBottom: "0.75rem",
          minHeight: "52px",
        }}
      >
        <div className="flex items-baseline gap-1.5 md:gap-2">
          <span className="font-serif text-lg md:text-xl tracking-wide text-cream">Edit</span>
          <span className="font-serif italic text-champagne text-lg md:text-xl">Breakdown</span>
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.4em] text-cream-dim ml-4">
            Instagram Tutorial Maker
          </span>
        </div>
        <div className="flex items-center gap-2 md:gap-4 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-cream-dim">
          <span className="hidden sm:inline">
            {ASPECT_SIZES[state.aspect].w}×{ASPECT_SIZES[state.aspect].h}
          </span>
          <span className="w-1.5 h-1.5 bg-champagne rounded-full animate-pulse"></span>
          <span className="hidden sm:inline">Live</span>
        </div>
      </header>

      {/* Desktop: template picker at top */}
      {!isMobile && (
        <TemplatePicker templates={templates} activeId={activeId} onSelect={setActiveId} />
      )}

      {/* Main workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Preview + mobile bottom controls */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <Preview ref={previewRef} template={active} state={state} />

          {/* Mobile: template picker below preview */}
          {isMobile && (
            <TemplatePicker
              templates={templates}
              activeId={activeId}
              onSelect={setActiveId}
              compact
            />
          )}

          {/* Desktop status bar */}
          {!isMobile && (
            <div className="h-10 border-t border-ink-line flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.3em] text-cream-dim flex-shrink-0 bg-ink">
              <div>
                Template: <span className="text-champagne">{active.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>{ASPECT_SIZES[state.aspect].label}</span>
                <span>·</span>
                <span>
                  Apps: <span className="text-champagne">{enabledCount} aktif</span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Desktop sidebar editor */}
        {!isMobile && (
          <div className="w-[360px] flex-shrink-0 overflow-hidden">
            <Editor
              state={state}
              setState={setState}
              onDownload={handleDownload}
              downloading={downloading}
            />
          </div>
        )}

        {/* Mobile: Floating Edit FAB */}
        {isMobile && (
          <button
            onClick={() => setEditorOpen(true)}
            className="fixed bottom-6 right-4 z-40 flex items-center gap-2 bg-champagne text-ink px-5 py-3.5 shadow-[0_10px_40px_rgba(201,169,97,0.4)] active:scale-95 transition-transform"
            style={{ marginBottom: "var(--sab)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold">Edit</span>
            {enabledCount > 0 && (
              <span className="bg-ink text-champagne text-[9px] font-bold px-1.5 py-0.5 min-w-[18px] text-center">
                {enabledCount}
              </span>
            )}
          </button>
        )}

        {/* Mobile: Bottom sheet backdrop */}
        {isMobile && editorOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setEditorOpen(false)}
          />
        )}

        {/* Mobile: Bottom sheet editor */}
        {isMobile && editorOpen && (
          <div className="fixed inset-x-0 bottom-0 z-50 animate-[slideUp_0.3s_ease-out]">
            <div className="h-[92vh]">
              <Editor
                state={state}
                setState={setState}
                onDownload={handleDownload}
                downloading={downloading}
                mobile
                onClose={() => setEditorOpen(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

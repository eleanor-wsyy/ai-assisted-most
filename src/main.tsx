import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MostHumanPilot } from "./app/components/MostHumanPilot";
import { MostAiWorkbench } from "./app/views/MostAiWorkbench";
import { LanguageProvider, useLanguage } from "./app/i18n/LanguageContext";
import "./styles/index.css";

function parseHashMode(): "human" | "skill" {
  return location.hash === "#ai" || location.hash === "#skill" ? "skill" : "human";
}

function AppShell() {
  const { language, setLanguage } = useLanguage();
  const zh = language === "zh";

  const [mode, setMode] = useState<"human" | "skill">(parseHashMode);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      if (busy) return;
      setMode(parseHashMode());
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [busy]);

  return (
    <>
      <nav
        aria-label={zh ? "网站导航" : "Site navigation"}
        className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur-xs"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              AI-MOST
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:inline">
              LivableCityLAB · HKUST-GZ
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-border bg-muted/70 p-1">
              {(["human", "skill"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={m === "skill" && busy}
                  aria-pressed={m === mode}
                  onClick={() => {
                    setMode(m);
                    window.history.replaceState(
                      null,
                      "",
                      m === "skill" ? "#ai" : "#mirror",
                    );
                  }}
                  className={
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors " +
                    (mode === m
                      ? "bg-foreground text-white"
                      : "text-muted-foreground hover:text-foreground")
                  }
                >
                  {m === "human"
                    ? zh
                      ? "人类自我之镜"
                      : "Human Experience"
                    : zh
                      ? "Skill 下载与 7 厂实证"
                      : "AI Skill & 7-Lab Study"}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label={zh ? "语言切换" : "Language switch"}
              className="flex items-center rounded-full border border-border bg-white p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                aria-pressed={!zh}
                onClick={() => setLanguage("en")}
                className={
                  "rounded-full px-2.5 py-1 transition-colors " +
                  (!zh ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")
                }
              >
                EN
              </button>
              <button
                type="button"
                aria-pressed={zh}
                onClick={() => setLanguage("zh")}
                className={
                  "rounded-full px-2.5 py-1 transition-colors " +
                  (zh ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")
                }
              >
                中文
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mode === "human" ? (
        <MostHumanPilot onBusy={setBusy} />
      ) : (
        <MostAiWorkbench />
      )}
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);

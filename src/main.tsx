import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MostHumanPilot } from "./app/components/MostHumanPilot";
import { MostAiWorkbench } from "./app/views/MostAiWorkbench";
import { LanguageProvider } from "./app/i18n/LanguageContext";
import {
  getAiSettings,
  saveAiSettings,
  type AiSettings,
} from "./app/lib/aiClient";
import "./styles/index.css";
const field = "mt-1 w-full rounded-lg border border-border bg-white px-3 py-2";
const VENDOR_PRESETS: Array<{ label: string; provider: "openai" | "gemini"; model: string; baseUrl: string }> = [
  { label: "Moonshot Kimi K3.1 Pro", provider: "openai", model: "kimi-k3.1-pro", baseUrl: "https://api.moonshot.cn/v1" },
  { label: "OpenAI GPT", provider: "openai", model: "gpt-4o", baseUrl: "https://api.openai.com/v1" },
  { label: "Google Gemini", provider: "gemini", model: "gemini-2.5-flash", baseUrl: "" },
  { label: "Alibaba Qwen", provider: "openai", model: "qwen-vl-max", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1" },
  { label: "ByteDance Doubao", provider: "openai", model: "doubao-1-5-vision-pro-32k-250115", baseUrl: "https://ark.cn-beijing.volces.com/api/v3" },
  { label: "Zhipu GLM", provider: "openai", model: "glm-4v-plus", baseUrl: "https://open.bigmodel.cn/api/paas/v4" },
];

function App() {
  const [mode, setMode] = useState<"human" | "ai">(() =>
    location.hash === "#ai" ? "ai" : "human",
  );
  const [busy, setBusy] = useState(false);
  const [settings, setSettings] = useState(getAiSettings);
  const [active, setActive] = useState(getAiSettings);

  useEffect(() => {
    const syncFromHash = () => {
      if (busy) return;
      setMode(location.hash === "#ai" ? "ai" : "human");
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [busy]);

  function update<K extends keyof AiSettings>(key: K, value: AiSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  const isKimiCodeKey = settings.key.trim().startsWith("sk-kimi-");
  const needsKimiCodeUrl = isKimiCodeKey && !settings.baseUrl.includes("api.kimi.com/coding");

  return (
    <LanguageProvider>
      <nav
        aria-label="工作台入口"
        className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur-xs"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              AI-MOST
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:inline">
              LivableCityLAB · Mirror of the Self Test
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-muted/70 p-1">
            {(["human", "ai"] as const).map((m) => (
              <button
                key={m}
                disabled={m === "ai" && busy}
                aria-pressed={m === mode}
                onClick={() => {
                  setMode(m);
                  window.history.replaceState(
                    null,
                    "",
                    m === "ai" ? "#ai" : "#mirror",
                  );
                }}
                className={
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors " +
                  (mode === m
                    ? "bg-foreground text-white"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                {m === "human" ? "Human Experience · 自我之镜（免 Key）" : "AI Skill Workbench · 多模型盲测"}
              </button>
            ))}
          </div>
        </div>
      </nav>
      {mode === "human" ? (
        <MostHumanPilot onBusy={setBusy} />
      ) : (
        <>
          <header className="border-b border-border bg-white px-4 py-4 sm:px-8">
            <form
              className="mx-auto max-w-7xl space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                setActive(saveAiSettings(settings));
              }}
            >
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-stone-600">快速预设：</span>
                {VENDOR_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      setSettings((current) => ({
                        ...current,
                        provider: preset.provider,
                        model: preset.model,
                        baseUrl: preset.baseUrl || "https://api.openai.com/v1",
                      }))
                    }
                    className="rounded-full border border-border bg-stone-50 px-2.5 py-1 font-medium text-stone-700 hover:border-primary hover:text-primary"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="text-sm">
                  服务
                  <select
                    className={field}
                    value={settings.provider}
                    onChange={(event) => {
                      const provider =
                        event.target.value === "gemini" ? "gemini" : "openai";
                      setSettings({
                        provider,
                        model:
                          provider === "gemini" ? "gemini-2.5-flash" : "kimi-k3.1-pro",
                        key: "",
                        baseUrl:
                          provider === "gemini"
                            ? "https://api.openai.com/v1"
                            : "https://api.moonshot.cn/v1",
                      });
                    }}
                  >
                    <option value="openai">OpenAI / 兼容接口</option>
                    <option value="gemini">Google Gemini</option>
                  </select>
                </label>
                <label className="text-sm">
                  模型
                  <input
                    className={field}
                    required
                    value={settings.model}
                    onChange={(event) => update("model", event.target.value)}
                  />
                </label>
                <label className="text-sm">
                  API Key（仅存本机内存，不上传）
                  <input
                    className={field}
                    type="password"
                    autoComplete="off"
                    placeholder="选填；免 Key 请用 Skill 对话或自我之镜"
                    value={settings.key}
                    onChange={(event) => update("key", event.target.value)}
                  />
                </label>
                {settings.provider === "openai" && (
                  <label className="text-sm">
                    Base URL
                    <input
                      className={field}
                      type="url"
                      required
                      value={settings.baseUrl}
                      onChange={(event) =>
                        update("baseUrl", event.target.value)
                      }
                    />
                  </label>
                )}
              </div>
              {needsKimiCodeUrl && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                  <span>
                    检测到 <code>sk-kimi-</code> 前缀的 Kimi Code 会员 Key，通常需要专用端点{" "}
                    <code>https://api.kimi.com/coding/v1</code>（若浏览器端受跨域或 Coding Agent 策略限制，建议在终端运行{" "}
                    <code>scripts/ai_most_cli.py</code>）。
                  </span>
                  <button
                    type="button"
                    onClick={() => update("baseUrl", "https://api.kimi.com/coding/v1")}
                    className="rounded-full border border-amber-400 bg-white px-3 py-1 font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    一键切换为 Kimi Code 端点
                  </button>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                  应用模型
                </button>
                <span className="text-xs text-muted-foreground" role="status">
                  当前：{active.provider} / {active.model}
                  {active.key ? "（已填入 Key）" : "（未填 Key · 可先免 Key 试看地标与自我之镜）"}
                </span>
              </div>
            </form>
          </header>
          <MostAiWorkbench />
        </>
      )}
    </LanguageProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

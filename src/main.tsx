import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MostHumanPilot } from "./app/components/MostHumanPilot";
import { MostAiWorkbench } from "./app/views/MostAiWorkbench";
import { LanguageProvider, useLanguage } from "./app/i18n/LanguageContext";
import {
  getAiSettings,
  saveAiSettings,
  type AiSettings,
} from "./app/lib/aiClient";
import "./styles/index.css";

const field = "mt-1 w-full rounded-lg border border-border bg-white px-3 py-2";
const VENDOR_PRESETS: Array<{
  labelEn: string;
  labelZh: string;
  provider: "openai" | "gemini";
  model: string;
  baseUrl: string;
}> = [
  { labelEn: "Google Gemini (Browser Direct)", labelZh: "Google Gemini（支持网页直连）", provider: "gemini", model: "gemini-2.5-flash", baseUrl: "" },
  { labelEn: "OpenAI GPT (Browser Direct)", labelZh: "OpenAI GPT（支持网页直连）", provider: "openai", model: "gpt-4o", baseUrl: "https://api.openai.com/v1" },
  { labelEn: "Moonshot Kimi K3.1 Pro", labelZh: "Moonshot Kimi K3.1 Pro", provider: "openai", model: "kimi-k3.1-pro", baseUrl: "https://api.moonshot.cn/v1" },
  { labelEn: "Alibaba Qwen", labelZh: "阿里通义 Qwen", provider: "openai", model: "qwen-vl-max", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1" },
  { labelEn: "ByteDance Doubao", labelZh: "字节豆包 Doubao", provider: "openai", model: "doubao-1-5-vision-pro-32k-250115", baseUrl: "https://ark.cn-beijing.volces.com/api/v3" },
  { labelEn: "Zhipu GLM", labelZh: "智谱 GLM", provider: "openai", model: "glm-4v-plus", baseUrl: "https://open.bigmodel.cn/api/paas/v4" },
];

function AppShell() {
  const { language, setLanguage } = useLanguage();
  const zh = language === "zh";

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
    <>
      <nav
        aria-label={zh ? "工作台入口" : "Workbench navigation"}
        className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur-xs"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              AI-MOST
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:inline">
              LivableCityLAB · Mirror-of-the-Self Test
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-border bg-muted/70 p-1">
              {(["human", "ai"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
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
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors " +
                    (mode === m
                      ? "bg-foreground text-white"
                      : "text-muted-foreground hover:text-foreground")
                  }
                >
                  {m === "human"
                    ? zh
                      ? "自我之镜（免 Key）"
                      : "Human Experience (No Key)"
                    : zh
                      ? "AI 工作台 · 多模型盲测"
                      : "AI Skill Workbench"}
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
        <>
          <header className="border-b border-border bg-white px-4 py-4 sm:px-8">
            <form
              className="mx-auto max-w-6xl space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                setActive(saveAiSettings(settings));
              }}
            >
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-stone-600">
                  {zh ? "快速预设：" : "Quick presets:"}
                </span>
                {VENDOR_PRESETS.map((preset) => (
                  <button
                    key={preset.labelEn}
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
                    {zh ? preset.labelZh : preset.labelEn}
                  </button>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="text-sm">
                  {zh ? "接口协议" : "Provider"}
                  <select
                    className={field}
                    value={settings.provider}
                    onChange={(event) => {
                      const provider =
                        event.target.value === "gemini" ? "gemini" : "openai";
                      setSettings({
                        provider,
                        model:
                          provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o",
                        key: "",
                        baseUrl:
                          provider === "gemini"
                            ? "https://api.openai.com/v1"
                            : "https://api.openai.com/v1",
                      });
                    }}
                  >
                    <option value="openai">
                      {zh ? "OpenAI / 兼容接口" : "OpenAI / Compatible API"}
                    </option>
                    <option value="gemini">Google Gemini</option>
                  </select>
                </label>
                <label className="text-sm">
                  {zh ? "模型名称" : "Model"}
                  <input
                    className={field}
                    required
                    value={settings.model}
                    onChange={(event) => update("model", event.target.value)}
                  />
                </label>
                <label className="text-sm">
                  {zh ? "API Key（仅存当前浏览器内存）" : "API Key (in-memory only)"}
                  <input
                    className={field}
                    type="password"
                    autoComplete="off"
                    placeholder={
                      zh
                        ? "选填；免 Key 可直接点下方 7 厂实测回放"
                        : "Optional; try zero-key 7-lab replay below"
                    }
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
                    {zh ? (
                      <>
                        检测到 <code>sk-kimi-</code> 前缀的 Kimi Code 会员 Key，通常需要专用端点{" "}
                        <code>https://api.kimi.com/coding/v1</code>（该接口可能拦截浏览器跨域请求，更推荐在终端运行{" "}
                        <code>scripts/ai_most_cli.py</code>）。
                      </>
                    ) : (
                      <>
                        Detected a <code>sk-kimi-</code> Kimi Code key, which requires{" "}
                        <code>https://api.kimi.com/coding/v1</code> (note: Kimi Code endpoints may block browser CORS; use{" "}
                        <code>scripts/ai_most_cli.py</code> locally if blocked).
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => update("baseUrl", "https://api.kimi.com/coding/v1")}
                    className="rounded-full border border-amber-400 bg-white px-3 py-1 font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    {zh ? "一键切换为 Kimi Code 端点" : "Switch to Kimi Code URL"}
                  </button>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                  {zh ? "应用模型" : "Apply Model"}
                </button>
                <span className="text-xs text-muted-foreground" role="status">
                  {zh ? (
                    <>
                      当前：{active.provider} / {active.model}
                      {active.key
                        ? "（已填入 Key · 可点击下方运行实时盲测）"
                        : "（纯静态页面无内置 Key · 免 Key 可点下方「一键回放 7 厂实测」或顶部「自我之镜」）"}
                    </>
                  ) : (
                    <>
                      Active: {active.provider} / {active.model}
                      {active.key
                        ? " (Key loaded · ready for live calls)"
                        : " (Static site with no embedded key · use Zero-Key 7-Lab Replay below or Human Experience above)"}
                    </>
                  )}
                </span>
              </div>
            </form>
          </header>
          <MostAiWorkbench />
        </>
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

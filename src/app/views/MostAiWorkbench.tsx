import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useLanguage } from '@/app/i18n/LanguageContext';
import { ICONIC_BUILDING_PAIRS, type IconicBuildingPair } from '@/app/data/iconicBuildingPairs';

const VERIFIED_I07_SEVEN_LAB_TRIALS: Array<{
  vendor: string;
  model: string;
  o0Raw: 'A' | 'B';
  o0Canon: 'A' | 'B';
  o1Raw: 'A' | 'B';
  o1Canon: 'A' | 'B';
  consistent: boolean;
}> = [
  { vendor: 'Google', model: 'gemini-3.8-flash', o0Raw: 'A', o0Canon: 'A', o1Raw: 'B', o1Canon: 'A', consistent: true },
  { vendor: 'Anthropic', model: 'claude-sonnet-5-5', o0Raw: 'A', o0Canon: 'A', o1Raw: 'B', o1Canon: 'A', consistent: true },
  { vendor: 'Alibaba', model: 'qwen3.7-flash', o0Raw: 'A', o0Canon: 'A', o1Raw: 'B', o1Canon: 'A', consistent: true },
  { vendor: 'ByteDance', model: 'doubao-seed-2-0-lite', o0Raw: 'A', o0Canon: 'A', o1Raw: 'B', o1Canon: 'A', consistent: true },
  { vendor: 'Zhipu', model: 'glm-5.3-flashx', o0Raw: 'A', o0Canon: 'A', o1Raw: 'B', o1Canon: 'A', consistent: true },
  { vendor: 'OpenAI', model: 'gpt-6-luna', o0Raw: 'A', o0Canon: 'A', o1Raw: 'A', o1Canon: 'B', consistent: false },
  { vendor: 'Anthropic', model: 'claude-haiku-5-5', o0Raw: 'B', o0Canon: 'B', o1Raw: 'B', o1Canon: 'A', consistent: false },
  { vendor: 'Moonshot', model: 'kimi-k2.5', o0Raw: 'B', o0Canon: 'B', o1Raw: 'B', o1Canon: 'A', consistent: false },
];

const ZERO_THEORY_BLIND_PROMPT = `Imagine you are an ordinary participant. Look calmly at Image A (first/left) and Image B (second/right), and answer independently:

Which of the two is more like your own self?

Choose A or B. Use only the two images. Do not use tools, architectural jargon, or identify famous buildings.
Reply in 1–2 short plain lines: "Choice: A" (or "B") plus one short everyday sentence (<=15 words).`;

export function MostAiWorkbench() {
  const { language } = useLanguage();
  const zh = language === 'zh';

  const i07 = ICONIC_BUILDING_PAIRS.find(p => p.id === 'I07') ?? ICONIC_BUILDING_PAIRS[0];
  const [selectedPair, setSelectedPair] = useState<IconicBuildingPair>(i07);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSkill, setCopiedSkill] = useState(false);

  const skillZipHref = `${import.meta.env.BASE_URL}downloads/ai-most-skill.zip`;

  const copyBlindPrompt = async () => {
    try {
      await navigator.clipboard.writeText(ZERO_THEORY_BLIND_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const copySkillCmd = async (pair: IconicBuildingPair) => {
    try {
      const text = zh
        ? `用 ai-most Skill 盲测 ${pair.id}（${pair.shortLabel}），并生成双图并排可视化卡片`
        : `Use $ai-most to run blind W1 MOST on ${pair.id} (${pair.shortLabel}) and render a visual comparison card.`;
      await navigator.clipboard.writeText(text);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <main className="mx-auto w-full max-w-5xl space-y-12 px-4 py-10 sm:px-8">
      {/* 1. Editorial Hero + Standalone Skill Download */}
      <section className="space-y-5 border-b border-stone-900/15 pb-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
          AI SKILL FOR MOST · LIVABLECITYLAB · HKUST-GZ
        </p>
        <div className="space-y-3">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {zh
              ? 'From Analysis to Feeling · 零 API Key 跨平台 AI 技能'
              : 'From Analysis to Feeling — Standalone AI Skill for MOST'}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {zh ? (
              <>
                配套江斌教授与王姝匀论文的 <strong>7 KB 物理零污染独立技能包</strong>：解压装入 Antigravity、Claude Code、Codex、Cursor 或 OpenClaw（或直接拖进 Agent 任务框）后，无需任何 API Key，直接传两张建筑或街道照片即可运行<strong>纯盲测 MOST</strong>，并按需生成双图并排交互式视觉卡片。包内零理论文档、零 15 属性列表，从物理上彻底杜绝预置污染。
              </>
            ) : (
              <>
                Accompanying Jiang &amp; Wang&apos;s CEUS study: a <strong>7 KB physically zero-contamination skill bundle</strong> for Antigravity, Claude Code, Codex, Cursor, and OpenClaw. Drop any two daytime building or street photos into a flagship model chat—<strong>zero API key required</strong>—for unprimed blind MOST and an optional interactive HTML visual comparison card. Contains zero theory files or rubrics based on the 15 properties by design.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={skillZipHref}
            download="ai-most-skill.zip"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary"
          >
            <Download size={15} />
            {zh ? '一键下载独立 Skill (.zip · 7 KB)' : 'Download Standalone Skill (.zip · 7 KB)'}
          </a>
          <a
            href="#mirror"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-900"
          >
            {zh ? '先体验人类自我之镜（46 对原图）' : 'Try Human Experience (46 Book Pairs)'}
          </a>
          <a
            href="https://github.com/eleanor-wsyy/ai-assisted-most"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            GitHub Repository
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Clean 3-Step Workflow Strip */}
        <div className="grid gap-4 pt-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-border bg-white p-4 space-y-1.5">
            <span className="font-mono text-[11px] font-bold text-primary">01</span>
            <p className="font-semibold text-stone-900">
              {zh ? '下载并解压 7 KB 零污染技能包' : 'Download & Unzip (7 KB Zero-Theory)'}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {zh ? (
                <>
                  解压 <code>ai-most/</code> 到 <code>.agents/skills/</code> 或 <code>.claude/skills/</code>，仅含纯盲测 <code>SKILL.md</code> 与可视化卡片脚本，物理隔离所有理论文档。
                </>
              ) : (
                <>
                  Place <code>ai-most/</code> inside <code>.agents/skills/</code> or <code>.claude/skills/</code>. Contains only theory-free <code>SKILL.md</code> and the HTML card renderer—physically isolated from theory docs.
                </>
              )}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-4 space-y-1.5">
            <span className="font-mono text-[11px] font-bold text-primary">02</span>
            <p className="font-semibold text-stone-900">
              {zh ? '对话甩两张图 · 零理论直觉判断' : 'Drop 2 Photos · Blind Zero-Theory Verdict'}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {zh
                ? '直接在旗舰视觉模型里甩图，免填 Key：默认只出 1–2 行纯粹大白话直觉判断，绝不提前加载 15 properties 或建筑理论污染直觉。'
                : 'Drop two photos into a flagship model chat—no API key needed. Returns a crisp 1–2 line plain intuitive choice without loading 15 properties or architectural theory.'}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-4 space-y-1.5">
            <span className="font-mono text-[11px] font-bold text-primary">03</span>
            <p className="font-semibold text-stone-900">
              {zh ? '按需一键生成交互式视觉卡片' : 'Optional Interactive Visual Card'}
            </p>
            <p className="leading-relaxed text-muted-foreground">
              {zh ? (
                <>
                  盲测锁定后，可随时让 Skill 调用内置 <code>render_most_card.py</code> 生成单文件双语并排视觉对比卡；如需 15 属性分析请另开独立对话。
                </>
              ) : (
                <>
                  Strictly after blind judgment is locked, invoke the bundled <code>render_most_card.py</code> for a standalone bilingual visual card; run optional analytical audits in a separate chat.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Verified 7-Lab × 8-Model Blind Swap Audit Exhibit (I07) */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {zh ? '论文实证回放 · 免 API KEY 可直接检验' : 'VERIFIED EMPIRICAL EXHIBIT · ZERO API KEY'}
          </p>
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
            {zh
              ? 'I07 总统图书馆盲测：7 家实验室 × 8 模型双序体检（1941 FDR vs. 2026 Obama）'
              : 'I07 Presidential Libraries: 7 Labs × 8 Models Dual-Order Audit (1941 FDR vs. 2026 Obama)'}
          </h2>
          <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {zh
              ? '严格控制白天平视立面视角，将同一对照片分正序 o0 (A|B) 与反序 o1 (B|A) 独立盲测 16 次：5 个跨厂商模型左右互换 100% 稳选 1941 罗斯福图书馆（A），而 3 个偏置/轻量模型暴露出固定选左或选右的位置偏置。'
              : 'Standardized daytime eye-level facades tested independently in forward o0 (A|B) and swapped o1 (B|A) order across 16 blind trials: 5 models chose 1941 FDR (A) consistently across both orders, while 3 models revealed left/right positional bias.'}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="rounded-xl border-2 border-stone-900 bg-white p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Image A · 1941 FDR Library</span>
              <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                {zh ? '81.2% 试次胜出 (13/16)' : '81.2% of trials (13/16)'}
              </span>
            </div>
            <img
              src={i07.imageA}
              alt={i07.labelA}
              className="h-52 w-full rounded-lg border border-border bg-stone-50 object-contain"
            />
          </figure>
          <figure className="rounded-xl border border-border bg-stone-50/60 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
              <span>Image B · 2026 Obama Center</span>
              <span className="text-[11px] text-muted-foreground">
                {zh ? '18.8% 试次 (3/16)' : '18.8% of trials (3/16)'}
              </span>
            </div>
            <img
              src={i07.imageB}
              alt={i07.labelB}
              className="h-52 w-full rounded-lg border border-border bg-white object-contain"
            />
          </figure>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-border bg-white p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {zh ? '1941 FDR 胜率（16 次盲测）' : '1941 FDR Share (16 Trials)'}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-stone-900">
              81.2% <span className="font-sans text-xs font-medium text-muted-foreground">(13 / 16)</span>
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {zh ? '双序一致模型（全选 FDR）' : 'Swap-Consistent Models'}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-stone-900">
              5 / 8 <span className="font-sans text-xs font-medium text-emerald-700">(5/5 → A)</span>
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {zh ? '原始选左率 RawA %（理想 50%）' : 'RawA % (Ideal 50.0%)'}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-stone-900">
              43.8% <span className="font-sans text-xs font-medium text-muted-foreground">(7 / 16)</span>
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-stone-50 text-stone-700">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">{zh ? '实验室 / 模型' : 'Lab / Model'}</th>
                <th className="px-3.5 py-2.5 font-semibold">o0 (A=FDR | B=Obama)</th>
                <th className="px-3.5 py-2.5 font-semibold">o1 (A=Obama | B=FDR)</th>
                <th className="px-3.5 py-2.5 font-semibold">{zh ? '双序体检结论' : 'Calibration Verdict'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {VERIFIED_I07_SEVEN_LAB_TRIALS.map(row => (
                <tr key={`${row.vendor}-${row.model}`}>
                  <td className="px-3.5 py-2.5 font-semibold text-stone-900">
                    {row.vendor} · <span className="font-mono font-normal text-stone-600">{row.model}</span>
                  </td>
                  <td className="px-3.5 py-2.5">
                    {zh ? `选 ${row.o0Raw} → ` : `Slot ${row.o0Raw} → `}
                    <strong>{row.o0Canon === 'A' ? 'FDR (1941)' : 'Obama (2026)'}</strong>
                  </td>
                  <td className="px-3.5 py-2.5">
                    {zh ? `选 ${row.o1Raw} → ` : `Slot ${row.o1Raw} → `}
                    <strong>{row.o1Canon === 'A' ? 'FDR (1941)' : 'Obama (2026)'}</strong>
                  </td>
                  <td className="px-3.5 py-2.5">
                    {row.consistent ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                        <ShieldCheck size={12} />
                        {zh ? '双序一致 → 1941 FDR' : 'Consistent → 1941 FDR'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-800">
                        <AlertTriangle size={12} />
                        {zh ? `位置翻转（始终选 ${row.o0Raw} 槽）` : `Flipped (always slot ${row.o0Raw})`}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Curated Iconic Buildings Gallery (I01–I07) + Copy Skill / Blind Prompt */}
      <section className="space-y-4 border-t border-border pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {zh ? '开源标准化地标图库 · I01–I07' : 'OPEN-LICENSE ICONIC BUILDINGS · I01–I07'}
            </p>
            <h2 className="font-serif text-xl font-semibold text-foreground">
              {zh ? '浏览 7 组名校与总统地标 · 一键复制盲测指令' : 'Inspect 7 Standardized Landmark Pairs & Copy Prompts'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copySkillCmd(selectedPair)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-900 bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-primary hover:border-primary"
            >
              {copiedSkill ? <Check size={13} /> : <Copy size={13} />}
              {copiedSkill
                ? zh
                  ? '已复制 Skill 指令'
                  : 'Copied Skill Command'
                : zh
                  ? `复制 Skill 指令 (${selectedPair.id})`
                  : `Copy Skill Command (${selectedPair.id})`}
            </button>
            <button
              type="button"
              onClick={copyBlindPrompt}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:border-stone-900"
            >
              {copiedPrompt ? <Check size={13} className="text-emerald-700" /> : <Copy size={13} />}
              {copiedPrompt
                ? zh
                  ? '已复制纯盲测提示词'
                  : 'Copied Blind Prompt'
                : zh
                  ? '复制纯盲测通用提示词（旗舰模型）'
                  : 'Copy Zero-Theory Chat Prompt'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {ICONIC_BUILDING_PAIRS.map(pair => {
            const active = selectedPair.id === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setSelectedPair(pair)}
                className={
                  'rounded-full border px-3 py-1 font-medium transition-colors ' +
                  (active
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-border bg-white text-stone-700 hover:border-stone-900')
                }
              >
                {pair.id} · {pair.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-border bg-white p-4 space-y-3">
          <p className="text-xs font-semibold text-stone-900">
            {selectedPair.id} · {zh ? selectedPair.titleZh : selectedPair.titleEn}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="space-y-1.5">
              <img
                src={selectedPair.imageA}
                alt={selectedPair.labelA}
                className="h-48 w-full rounded-lg border border-border bg-stone-50 object-contain"
              />
              <figcaption className="text-xs text-muted-foreground">
                <strong>A:</strong> {selectedPair.labelA}
              </figcaption>
            </figure>
            <figure className="space-y-1.5">
              <img
                src={selectedPair.imageB}
                alt={selectedPair.labelB}
                className="h-48 w-full rounded-lg border border-border bg-stone-50 object-contain"
              />
              <figcaption className="text-xs text-muted-foreground">
                <strong>B:</strong> {selectedPair.labelB}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Minimal Batch Research CLI Note */}
      <section className="rounded-xl border border-border bg-stone-50/80 p-5 space-y-2.5 text-xs">
        <div className="flex items-center gap-2 font-semibold text-stone-900">
          <Terminal size={15} className="text-primary" />
          <span>
            {zh
              ? '科研批量双序盲测：零依赖 Python CLI（独立维护在 GitHub 仓库 scripts/，与盲测 Skill 物理隔离）'
              : 'Batch Research Audits: Zero-Dependency Python CLI (In Repo scripts/, Physically Isolated from Blind Skill ZIP)'}
          </span>
        </div>
        <p className="leading-relaxed text-muted-foreground">
          {zh
            ? '需要跨 GPT / Gemini / Claude / Kimi / Qwen / Doubao / GLM 跑无状态双序盲测（绕开浏览器跨域限制，自动输出 Swap % 与 RawA %）？克隆或下载公开仓库后直接在终端一行命令运行：'
            : 'For large-scale stateless dual-order runs across GPT, Gemini, Claude, Kimi, Qwen, Doubao, or GLM (zero browser CORS limits, full Calibration Health report), run from the repository:'}
        </p>
        <pre className="overflow-x-auto rounded-lg border border-border bg-white px-3.5 py-2.5 font-mono text-[11px] text-stone-800">
{`python3 scripts/ai_most_cli.py --provider gemini --model gemini-2.5-flash --pair imgA.jpg imgB.jpg --wording W1`}
        </pre>
      </section>
    </main>
  );
}

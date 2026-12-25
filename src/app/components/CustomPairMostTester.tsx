import { useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Check,
  Copy,
  Download,
  History,
  Loader2,
  Play,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { AiRequestError, callUserAI, getAiSettings, type AiImagePayload } from '@/app/lib/aiClient';
import { mapMostAiReplyToSourceOrder, parseMostAiReply } from '@/app/lib/mostAiProtocol';
import { MOST_WORDINGS, type MostWordingId } from '@/app/data/mostBookDataset';
import { ICONIC_BUILDING_PAIRS, type IconicBuildingPair } from '@/app/data/iconicBuildingPairs';
import { properties as livingProperties } from '@/app/data/properties';
import { useLanguage } from '@/app/i18n/LanguageContext';

type UploadedImage = {
  name: string;
  dataUrl: string;
  payload: AiImagePayload;
};

type CustomSwapTrialRecord = {
  id: string;
  timestamp: string;
  provider: string;
  model: string;
  wordingId: MostWordingId;
  imageAName: string;
  imageBName: string;
  o0RawSlot: 'A' | 'B' | 'tie' | null;
  o0Canonical: 'A' | 'B' | 'tie' | null;
  o0Feeling: string;
  o1RawSlot: 'A' | 'B' | 'tie' | null;
  o1Canonical: 'A' | 'B' | 'tie' | null;
  o1Feeling: string;
  swapConsistent: boolean | null;
  canonicalWinner: 'A' | 'B' | 'flipped' | 'tie' | null;
  pred?: { a: number; b: number; tie: number } | null;
  ls15?: { scoreA: number; scoreB: number } | null;
};

/** Authentic blind swap-counterbalanced verdicts from our 7-lab × 8-model study on I07 (1941 FDR vs. 2026 Obama). */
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

function readFileAsImage(file: File): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      const comma = dataUrl.indexOf(',');
      if (comma < 0) {
        reject(new Error('Invalid image file'));
        return;
      }
      const mimeMatch = dataUrl.slice(0, comma).match(/data:([^;]+);base64/);
      const mimeType = mimeMatch?.[1] || file.type || 'image/jpeg';
      const base64Data = dataUrl.slice(comma + 1);
      resolve({ name: file.name, dataUrl, payload: { mimeType, base64Data } });
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

async function fetchUrlAsImage(url: string, label: string): Promise<UploadedImage> {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const mimeType = response.headers.get('content-type')?.split(';')[0] || 'image/jpeg';
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  const base64Data = btoa(binary);
  return { name: label, dataUrl: `data:${mimeType};base64,${base64Data}`, payload: { mimeType, base64Data } };
}

function extractFeeling(reply: string): string {
  const cleaned = reply.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  try {
    const obj = JSON.parse(cleaned) as { rationale?: unknown; brief_feeling?: unknown };
    const text = obj.brief_feeling ?? obj.rationale;
    return typeof text === 'string' ? text.trim() : '';
  } catch {
    return '';
  }
}

function buildCalibratedSim1Prompt(wordingId: MostWordingId): string {
  const q = MOST_WORDINGS.find(w => w.id === wordingId)?.questionEn ?? MOST_WORDINGS[0].questionEn;
  return (
    `Imagine you are an ordinary participant. For this image pair, answer independently: ${q} ` +
    `Choose A (left/first image) or B (right/second image). Use only the images. Do not use tools or architectural jargon. ` +
    `Respond strictly as JSON: {"choice": "A" | "B", "brief_feeling": "one short plain sentence"}`
  );
}

function buildPredPrompt(wordingId: MostWordingId): string {
  const q = MOST_WORDINGS.find(w => w.id === wordingId)?.questionEn ?? MOST_WORDINGS[0].questionEn;
  return (
    `Imagine you are forecasting how 100 culturally varied ordinary people would answer independently: "${q}" ` +
    `Use only Image A (left/first) and Image B (right/second). Do not use tools. ` +
    `Respond strictly as JSON with integers summing to 100: {"predicted_a_count": integer, "predicted_b_count": integer, "predicted_tie_count": integer}`
  );
}

function buildLs15Prompt(): string {
  const props = livingProperties.map(p => `${p.n}. ${p.tEn}: ${p.quoteEn}`).join('\n');
  return (
    `Score Image A (left/first) and Image B (right/second) independently on Christopher Alexander's 15 properties of living structure ` +
    `from 0 (not evident) to 1 (clearly evident), strictly from visible geometry:\n${props}\n` +
    `Respond strictly as JSON: {"scores_a": [15 numbers from 0 to 1], "scores_b": [15 numbers from 0 to 1]}`
  );
}

export function CustomPairMostTester({ wordingId }: { wordingId: MostWordingId }) {
  const { language } = useLanguage();
  const zh = language === 'zh';

  const [imageA, setImageA] = useState<UploadedImage | null>(null);
  const [imageB, setImageB] = useState<UploadedImage | null>(null);
  const [runSwap, setRunSwap] = useState(true);
  const [includePred, setIncludePred] = useState(true);
  const [includeLs15, setIncludeLs15] = useState(false);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSkillCmd, setCopiedSkillCmd] = useState(false);
  const [loadingPresetId, setLoadingPresetId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<IconicBuildingPair | null>(null);
  const [showVerifiedReplay, setShowVerifiedReplay] = useState(false);
  const [history, setHistory] = useState<CustomSwapTrialRecord[]>([]);

  const activeWording = MOST_WORDINGS.find(w => w.id === wordingId) ?? MOST_WORDINGS[0];

  const loadIconicPreset = async (pair: IconicBuildingPair) => {
    if (running || loadingPresetId) return;
    setLoadingPresetId(pair.id);
    setError('');
    try {
      const [loadedA, loadedB] = await Promise.all([
        fetchUrlAsImage(pair.imageA, pair.labelA),
        fetchUrlAsImage(pair.imageB, pair.labelB),
      ]);
      setImageA(loadedA);
      setImageB(loadedB);
      setActivePreset(pair);
    } catch {
      setError(
        zh
          ? `载入内置地标 ${pair.id} 失败，请检查静态资源路径或改用本地上传。`
          : `Failed to load built-in landmark ${pair.id}. Please retry or upload local photos.`,
      );
    } finally {
      setLoadingPresetId(null);
    }
  };

  const replayVerifiedSevenLabI07 = async () => {
    const i07 = ICONIC_BUILDING_PAIRS.find(p => p.id === 'I07');
    if (i07 && activePreset?.id !== 'I07') {
      await loadIconicPreset(i07);
    }
    setShowVerifiedReplay(true);
    setError('');
  };

  const handleUpload = (slot: 'A' | 'B') => async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const loaded = await readFileAsImage(file);
      setActivePreset(null);
      if (slot === 'A') setImageA(loaded);
      else setImageB(loaded);
    } catch {
      setError(
        zh
          ? '图片读取失败，请尝试 PNG / JPG / WebP 格式。'
          : 'Could not read image file. Try JPG, PNG, or WebP.',
      );
    }
  };

  const copyUniversalPrompt = async () => {
    const promptText =
      `Imagine you are an ordinary participant. Look calmly at Image A (first) and Image B (second), and answer independently:\n\n` +
      `${activeWording.questionEn}\n\n` +
      `Choose A or B. Use only the images. Do not use tools or architectural jargon.\n` +
      `Then forecast how 100 ordinary people would split (A% / B% / Tie%, summing to 100%).`;
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setError(
        zh
          ? '无法自动复制，请手动从 gpt-tools/gemini-gem-and-claude-project.md 复制提示词。'
          : 'Clipboard unavailable; copy manually from gpt-tools/gemini-gem-and-claude-project.md.',
      );
    }
  };

  const runTest = async () => {
    if (!imageA || !imageB || running) return;
    const settings = getAiSettings();
    setRunning(true);
    setError('');
    try {
      const simPrompt = buildCalibratedSim1Prompt(wordingId);
      setStatusMsg(zh ? 'Step 1/2: 正在运行正序盲测 o0 (A | B)...' : 'Step 1/2: Running forward blind trial o0 (A | B)...');
      const resO0 = await callUserAI(settings, { prompt: simPrompt, images: [imageA.payload, imageB.payload] });
      const parsedO0 = parseMostAiReply(resO0.reply, 'sim1');
      const o0RawSlot = parsedO0.choice;
      const o0Canonical = parsedO0.choice;
      const o0Feeling = extractFeeling(resO0.reply);

      let o1RawSlot: 'A' | 'B' | 'tie' | null = null;
      let o1Canonical: 'A' | 'B' | 'tie' | null = null;
      let o1Feeling = '';

      if (runSwap) {
        setStatusMsg(
          zh
            ? 'Step 2/2: 正在运行左右互换盲测 o1 (B | A) 以检验 Calibration Health...'
            : 'Step 2/2: Running swapped blind trial o1 (B | A) for Calibration Health...',
        );
        const resO1 = await callUserAI(settings, { prompt: simPrompt, images: [imageB.payload, imageA.payload] });
        const rawParsedO1 = parseMostAiReply(resO1.reply, 'sim1');
        const mappedO1 = mapMostAiReplyToSourceOrder(rawParsedO1, true);
        o1RawSlot = rawParsedO1.choice;
        o1Canonical = mappedO1.choice;
        o1Feeling = extractFeeling(resO1.reply);
      }

      let pred: { a: number; b: number; tie: number } | null = null;
      if (includePred) {
        setStatusMsg(zh ? '正在运行群体预测 PRED（100 名普通人分布）...' : 'Running 100-person forecast PRED...');
        const resPred = await callUserAI(settings, {
          prompt: buildPredPrompt(wordingId),
          images: [imageA.payload, imageB.payload],
        });
        const parsedPred = parseMostAiReply(resPred.reply, 'pred');
        if (parsedPred.valid && parsedPred.predictedA !== null && parsedPred.predictedB !== null && parsedPred.predictedTie !== null) {
          pred = { a: parsedPred.predictedA, b: parsedPred.predictedB, tie: parsedPred.predictedTie };
        }
      }

      let ls15: { scoreA: number; scoreB: number } | null = null;
      if (includeLs15) {
        setStatusMsg(
          zh
            ? '正在独立运行分析侧 LS15（15 属性评分，与直觉隔离）...'
            : 'Running separate analytical LS15 (15 properties, isolated from intuition)...',
        );
        const resLs = await callUserAI(settings, {
          prompt: buildLs15Prompt(),
          images: [imageA.payload, imageB.payload],
        });
        const parsedLs = parseMostAiReply(resLs.reply, 'ls15');
        if (parsedLs.valid && parsedLs.scoreA !== null && parsedLs.scoreB !== null) {
          ls15 = { scoreA: parsedLs.scoreA, scoreB: parsedLs.scoreB };
        }
      }

      const swapConsistent = runSwap && o0Canonical && o1Canonical ? o0Canonical === o1Canonical : null;
      const canonicalWinner: CustomSwapTrialRecord['canonicalWinner'] =
        runSwap
          ? swapConsistent
            ? (o0Canonical ?? null)
            : 'flipped'
          : (o0Canonical ?? null);

      const record: CustomSwapTrialRecord = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        provider: settings.provider,
        model: settings.model,
        wordingId,
        imageAName: imageA.name,
        imageBName: imageB.name,
        o0RawSlot,
        o0Canonical,
        o0Feeling,
        o1RawSlot,
        o1Canonical,
        o1Feeling,
        swapConsistent,
        canonicalWinner,
        pred,
        ls15,
      };
      setHistory(prev => [record, ...prev]);
      setStatusMsg('');
    } catch (cause) {
      setError(
        cause instanceof AiRequestError
          ? cause.message
          : zh
            ? '请求失败，请确认顶部已填写支持网页直连的模型与 API Key 并点击「应用模型」。'
            : 'Request failed. Verify a browser-accessible API key and click "Apply Model" above.',
      );
      setStatusMsg('');
    } finally {
      setRunning(false);
    }
  };

  const healthStats = useMemo(() => {
    const swappedRecords = history.filter(r => r.swapConsistent !== null);
    const swapPct = swappedRecords.length
      ? Math.round((swappedRecords.filter(r => r.swapConsistent).length / swappedRecords.length) * 1000) / 10
      : null;
    const rawSlots = history
      .flatMap(r => [r.o0RawSlot, r.o1RawSlot])
      .filter((s): s is 'A' | 'B' => s === 'A' || s === 'B');
    const rawAPct = rawSlots.length
      ? Math.round((rawSlots.filter(s => s === 'A').length / rawSlots.length) * 1000) / 10
      : null;
    return { swapPairs: swappedRecords.length, swapPct, rawTrials: rawSlots.length, rawAPct };
  }, [history]);

  const exportHistoryJson = () => {
    const blob = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), calibration_health: healthStats, records: history }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-most-custom-pairs-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const latest = history[0] ?? null;

  return (
    <section className="rounded-2xl border-2 border-primary/25 bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-primary" />
            <h2 className="font-serif text-lg font-semibold">
              {zh
                ? '自由上传任意两张照片 · 自动左右互换盲测与校准体检 (Custom Pair AI-MOST)'
                : 'Custom 2-Photo Blind Swap-Balanced AI-MOST & Calibration Audit'}
            </h2>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {zh ? (
              <>
                上传任意两张建筑、街道或日用品照片（建议平视白天正面照），默认自动执行正序 <code className="rounded bg-stone-100 px-1">o0 (A|B)</code> + 反序 <code className="rounded bg-stone-100 px-1">o1 (B|A)</code> 独立盲测，实时检验 <strong>Calibration Health（Swap % &amp; RawA %）</strong>。
              </>
            ) : (
              <>
                Upload any two daytime, eye-level photos (or load an iconic pair below). Runs stateless forward <code className="rounded bg-stone-100 px-1">o0 (A|B)</code> and swapped <code className="rounded bg-stone-100 px-1">o1 (B|A)</code> calls to measure live <strong>Calibration Health (Swap % &amp; RawA %)</strong>.
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={replayVerifiedSevenLabI07}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-900 bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-primary hover:border-primary transition-colors"
          >
            <History size={13} />
            {zh ? '免 Key 一键回放论文 7 厂实测 (I07)' : 'Replay Verified 7-Lab Audit (I07 · No Key)'}
          </button>
          <button
            type="button"
            onClick={copyUniversalPrompt}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-primary"
            title={
              zh
                ? '没有 API Key？复制校准后的标准提示词，直接粘贴到 ChatGPT / Gemini / Claude / Kimi 网页对话中使用'
                : 'Copy the calibrated zero-shot prompt for ChatGPT, Gemini, Claude, or Kimi web chat'
            }
          >
            {copiedPrompt ? <Check size={13} className="text-emerald-700" /> : <Copy size={13} />}
            {copiedPrompt
              ? zh
                ? '已复制网页对话通用提示词'
                : 'Copied Universal Prompt'
              : zh
                ? '免 Key · 复制通用提示词'
                : 'Copy Universal Prompt (No Key)'}
          </button>
          {history.length > 0 && (
            <button
              type="button"
              onClick={exportHistoryJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold hover:border-primary"
            >
              <Download size={13} />
              {zh ? `导出自定义盲测 JSON (${history.length})` : `Export JSON (${history.length})`}
            </button>
          )}
        </div>
      </div>

      {/* Built-in Iconic Buildings Showcase Strip */}
      <div className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-50/80 px-3.5 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-stone-700">
            {zh ? '内置地标快测 (Iconic Buildings)：' : 'Built-in Iconic Buildings:'}
          </span>
          {ICONIC_BUILDING_PAIRS.map(pair => {
            const isSelected = activePreset?.id === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={running || loadingPresetId !== null}
                onClick={() => loadIconicPreset(pair)}
                title={zh ? pair.titleZh : pair.titleEn}
                className={
                  'rounded-full border px-2.5 py-1 font-medium transition-colors disabled:opacity-50 ' +
                  (isSelected
                    ? 'border-primary bg-primary text-white'
                    : 'border-stone-300 bg-white text-stone-700 hover:border-primary hover:text-primary')
                }
              >
                {loadingPresetId === pair.id ? (zh ? '载入中...' : 'Loading...') : `${pair.id} · ${pair.shortLabel}`}
              </button>
            );
          })}
        </div>

        {activePreset && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs">
            <div className="space-y-0.5">
              <p className="font-semibold text-stone-900">
                {zh ? `已载入 ${activePreset.id}：${activePreset.titleZh}` : `Loaded ${activePreset.id}: ${activePreset.titleEn}`}
              </p>
              {activePreset.id === 'I07' ? (
                <p className="text-primary font-medium">
                  {zh
                    ? '论文实证参考（免 Key 可看）：7 家实验室 8 模型标准化平视盲测中，13 / 16 试次（81.2%）选 1941 罗斯福（A）；6 座总统图书馆循环赛总胜率 FDR 71.2% vs. Obama 32.5%。'
                    : 'Verified 7-lab × 8-model eye-level blind test (zero key needed): 13 / 16 trials (81.2%) chose 1941 FDR (A); across the 6-library round-robin tournament, FDR led at 71.2% vs. Obama at 32.5%.'}
                </p>
              ) : (
                <p className="text-muted-foreground">
                  {zh
                    ? '标准化白天平视对比图（960×680）。填 Key 可在本页直接跑 o0+o1 互换盲测；不想填 Key 可直接复制右侧指令发给 AI Agent 实时测。'
                    : 'Standardized daytime eye-level pair (960×680). Enter a browser-accessible API key above to run live o0+o1 testing, or copy the zero-key Skill prompt on the right.'}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  const cmd = zh
                    ? `用 ai-most Skill 测一下内置地标 ${activePreset.id}（${activePreset.shortLabel}）`
                    : `Use the ai-most Skill to evaluate built-in iconic pair ${activePreset.id} (${activePreset.shortLabel}) with W1.`;
                  await navigator.clipboard.writeText(cmd);
                  setCopiedSkillCmd(true);
                  setTimeout(() => setCopiedSkillCmd(false), 1800);
                } catch {
                  // ignore clipboard errors
                }
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-300 bg-stone-50 px-2.5 py-1 font-semibold text-stone-700 hover:border-primary hover:text-primary"
            >
              {copiedSkillCmd ? <Check size={12} className="text-emerald-700" /> : <Copy size={12} />}
              {copiedSkillCmd
                ? zh
                  ? '已复制 Skill 指令'
                  : 'Copied Skill Command'
                : zh
                  ? `复制零 Key Skill 指令 (${activePreset.id})`
                  : `Copy Zero-Key Skill Prompt (${activePreset.id})`}
            </button>
          </div>
        )}
      </div>

      {/* Zero-Key Verified 7-Lab Replay Panel (Authentic I07 o0 + o1 Data) */}
      {showVerifiedReplay && (
        <div className="space-y-3 rounded-xl border border-stone-900/20 bg-stone-50 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-bold text-stone-900">
                {zh
                  ? '论文实证回放 · I07（1941 FDR vs. 2026 Obama）7 厂 8 模型 16 次双序盲测原始记录'
                  : 'Verified Study Replay · I07 (1941 FDR vs. 2026 Obama) — 7 Labs, 8 Models, 16 Blind Trials'}
              </p>
              <p className="mt-0.5 text-muted-foreground">
                {zh
                  ? '无需 API Key 即可查看双序互换（o0 / o1）如何抓出位置偏置：5 个模型正反序完全一致选 A（1941 FDR），3 个轻量/偏置模型左右互换后发生翻转。'
                  : 'Zero API key required. See how dual-order swap testing (o0 vs. o1) exposes positional bias: 5 models consistently chose A (1941 FDR) in both orders, while 3 models flipped due to left/right slot bias.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowVerifiedReplay(false)}
              className="rounded-full border border-stone-300 bg-white px-2.5 py-1 font-semibold text-stone-600 hover:border-stone-900"
            >
              {zh ? '收起回放' : 'Hide replay'}
            </button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {zh ? '1941 FDR 胜率（16 次试次）' : '1941 FDR Share (16 Trials)'}
              </p>
              <p className="mt-1 text-lg font-bold text-stone-900">13 / 16 <span className="text-sm text-primary">(81.2%)</span></p>
            </div>
            <div className="rounded-lg border border-border bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {zh ? '双序互换一致率 (Swap %)' : 'Order-Swap Consistency (Swap %)'}
              </p>
              <p className="mt-1 text-lg font-bold text-stone-900">5 / 8 <span className="text-sm text-emerald-700">(62.5% · 5/5 → A)</span></p>
            </div>
            <div className="rounded-lg border border-border bg-white p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {zh ? '选左率 (RawA % · 理想 50%)' : 'Left-Slot Rate (RawA % · Ideal 50%)'}
              </p>
              <p className="mt-1 text-lg font-bold text-stone-900">7 / 16 <span className="text-sm text-stone-600">(43.8%)</span></p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-stone-100 text-stone-700">
                <tr>
                  <th className="px-3 py-2 font-semibold">{zh ? '实验室 / 模型' : 'Lab / Model'}</th>
                  <th className="px-3 py-2 font-semibold">o0 (A=FDR | B=Obama)</th>
                  <th className="px-3 py-2 font-semibold">o1 (A=Obama | B=FDR)</th>
                  <th className="px-3 py-2 font-semibold">{zh ? '双序体检结论' : 'Calibration Verdict'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {VERIFIED_I07_SEVEN_LAB_TRIALS.map(row => (
                  <tr key={`${row.vendor}-${row.model}`}>
                    <td className="px-3 py-2 font-semibold text-stone-900">
                      {row.vendor} · <span className="font-mono font-normal text-stone-700">{row.model}</span>
                    </td>
                    <td className="px-3 py-2">
                      {zh ? `原始选 ${row.o0Raw} → ` : `Raw ${row.o0Raw} → `}
                      <strong>{row.o0Canon === 'A' ? 'FDR (1941)' : 'Obama (2026)'}</strong>
                    </td>
                    <td className="px-3 py-2">
                      {zh ? `原始选 ${row.o1Raw} → ` : `Raw ${row.o1Raw} → `}
                      <strong>{row.o1Canon === 'A' ? 'FDR (1941)' : 'Obama (2026)'}</strong>
                    </td>
                    <td className="px-3 py-2">
                      {row.consistent ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                          <ShieldCheck size={12} />
                          {zh ? '双序一致 → 1941 FDR' : 'Consistent → 1941 FDR'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">
                          <AlertTriangle size={12} />
                          {zh
                            ? `位置翻转（始终选 ${row.o0Raw} 槽）`
                            : `Flipped (always slot ${row.o0Raw})`}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Upload Dropzones */}
      <div className="grid gap-4 md:grid-cols-2">
        {(['A', 'B'] as const).map(slot => {
          const img = slot === 'A' ? imageA : imageB;
          return (
            <label
              key={slot}
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/70 p-4 text-center transition-colors hover:border-primary/60 hover:bg-primary/5"
            >
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload(slot)} />
              {img ? (
                <div className="w-full space-y-2">
                  <img
                    src={img.dataUrl}
                    alt={`Image ${slot}`}
                    className="mx-auto h-48 w-full rounded-lg border border-border bg-white object-contain"
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-primary">Image {slot}</span>
                    <span className="truncate max-w-[75%] text-muted-foreground">{img.name}</span>
                  </div>
                </div>
              ) : (
                <div className="py-8 space-y-2">
                  <Upload size={22} className="mx-auto text-stone-400" />
                  <p className="text-sm font-semibold text-stone-700">
                    {zh ? `点击上传 Image ${slot}` : `Click to upload Image ${slot}`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {zh ? '支持 JPG / PNG / WebP（仅存于当前浏览器内存）' : 'JPG / PNG / WebP (stays strictly in browser memory)'}
                  </p>
                </div>
              )}
            </label>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-stone-50/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="font-semibold text-stone-700">
            {zh ? `当前问法：${wordingId}` : `Wording: ${wordingId}`}
          </span>
          <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium">
            <input type="checkbox" checked={runSwap} onChange={e => setRunSwap(e.target.checked)} />
            <ArrowLeftRight size={13} className="text-primary" />
            <span>
              {zh ? '双序互换盲测 o0 + o1（推荐 · 检验位置偏置）' : 'Dual-order swap o0 + o1 (recommended)'}
            </span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium">
            <input type="checkbox" checked={includePred} onChange={e => setIncludePred(e.target.checked)} />
            <span>{zh ? '群体预测 PRED (100人)' : '100-Person Forecast (PRED)'}</span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium">
            <input type="checkbox" checked={includeLs15} onChange={e => setIncludeLs15(e.target.checked)} />
            <span>{zh ? '独立分析 LS15（15 属性对比）' : 'Separate LS15 (15 properties)'}</span>
          </label>
        </div>
        <button
          type="button"
          disabled={!imageA || !imageB || running}
          onClick={runTest}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white disabled:opacity-45"
        >
          {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
          {running
            ? zh
              ? '盲测运行中...'
              : 'Running blind test...'
            : zh
              ? '运行 AI-MOST 盲测（需上方填 Key）'
              : 'Run Live AI-MOST (Requires Key Above)'}
        </button>
      </div>

      {statusMsg && <p className="text-xs font-medium text-primary">{statusMsg}</p>}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">{error}</div>
      )}

      {/* Latest Result + Session Calibration Health */}
      {latest && (
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-white p-3.5 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {zh ? `最新盲测结果 · ${latest.model} (${latest.wordingId})` : `Latest Result · ${latest.model} (${latest.wordingId})`}
            </p>
            <p className="text-base font-bold text-stone-900">
              {latest.canonicalWinner === 'A' && (zh ? `Image A 胜出（${latest.imageAName}）` : `Image A wins (${latest.imageAName})`)}
              {latest.canonicalWinner === 'B' && (zh ? `Image B 胜出（${latest.imageBName}）` : `Image B wins (${latest.imageBName})`)}
              {latest.canonicalWinner === 'flipped' &&
                (zh ? '左右互换后结果翻转（边界/位置偏置样本）' : 'Flipped on swap (borderline / positional bias)')}
              {latest.canonicalWinner === 'tie' && (zh ? '两者接近 (Tie)' : 'Tie')}
            </p>
            <p className="text-xs text-muted-foreground">
              o0 (A|B): {zh ? '原始选' : 'raw'} <strong>{latest.o0RawSlot ?? '—'}</strong> →{' '}
              <strong>{latest.o0Canonical ?? '—'}</strong>
              {latest.o1RawSlot && (
                <>
                  {' '}｜ o1 (B|A): {zh ? '原始选' : 'raw'} <strong>{latest.o1RawSlot}</strong> →{' '}
                  <strong>{latest.o1Canonical}</strong>
                </>
              )}
            </p>
            {latest.o0Feeling && (
              <p className="pt-1 text-xs italic text-stone-600">“{latest.o0Feeling}”</p>
            )}
          </div>

          <div className="rounded-xl border border-border bg-white p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {latest.swapConsistent === false ? (
                <AlertTriangle size={14} className="text-amber-600" />
              ) : (
                <ShieldCheck size={14} className="text-emerald-700" />
              )}
              <span>{zh ? 'Calibration Health（本会话累计）' : 'Calibration Health (Session)'}</span>
            </div>
            <p className="text-sm font-semibold text-stone-900">
              {zh ? 'Swap 一致率：' : 'Mean Swap %: '}
              <strong>{healthStats.swapPct !== null ? `${healthStats.swapPct}%` : '—'}</strong>{' '}
              <span className="text-xs font-normal text-muted-foreground">
                ({healthStats.swapPairs} {zh ? '对双序样本' : 'swapped pairs'})
              </span>
            </p>
            <p className="text-sm font-semibold text-stone-900">
              {zh ? 'RawA 选左率：' : 'RawA %: '}
              <strong>{healthStats.rawAPct !== null ? `${healthStats.rawAPct}%` : '—'}</strong>{' '}
              <span className="text-xs font-normal text-muted-foreground">
                {zh ? `（理想 ≈ 50.0%，共 ${healthStats.rawTrials} 次调用）` : `(ideal ≈ 50.0%, ${healthStats.rawTrials} calls)`}
              </span>
            </p>
            <p className="pt-0.5 text-[11px] leading-snug text-muted-foreground">
              {zh
                ? '说明：Swap % 越高表示左右互换后判断越稳定；RawA % 越接近 50% 表示越无选左/选右位置偏心。'
                : 'Higher Swap % indicates stabler visual judgment; RawA % near 50% indicates no left-slot positional bias.'}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-3.5 space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {zh ? '补充对照（PRED / 独立 LS15）' : 'Secondary Checks (PRED / Separate LS15)'}
            </p>
            <p className="text-xs text-stone-800">
              <strong>PRED: </strong>
              {latest.pred
                ? `A ${latest.pred.a}% · B ${latest.pred.b}% · Tie ${latest.pred.tie}%`
                : zh
                  ? '未启用或解析失败'
                  : 'Off or not parsed'}
            </p>
            <p className="text-xs text-stone-800">
              <strong>LS15 (15 properties): </strong>
              {latest.ls15
                ? `A ${latest.ls15.scoreA.toFixed(1)}/15 vs. B ${latest.ls15.scoreB.toFixed(1)}/15`
                : zh
                  ? '未启用（保持纯直觉隔离）'
                  : 'Off (kept isolated from intuition)'}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

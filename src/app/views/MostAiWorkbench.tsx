import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, Download, FileSpreadsheet, HelpCircle, Layers, Trash2, X } from 'lucide-react';
import { MostAiRound } from '@/app/components/MostAiRound';
import { CustomPairMostTester } from '@/app/components/CustomPairMostTester';
import { useLanguage } from '@/app/i18n/LanguageContext';
import {
  ALL_MOST_BOOK_PAIRS,
  getMostBookPairsBySubset,
  MOST_WORDINGS,
  type MostBookSubset,
  type MostWordingId,
} from '@/app/data/mostBookDataset';
import {
  buildPairMasterComparisonRows,
  clearLocalMostAiTrials,
  exportLocalMostAiTrials,
  exportPairMasterComparisonCsv,
  readLocalMostAiTrials,
  saveLocalMostAiTrial,
  type MostLocalAiTrial,
} from '@/app/lib/mostLocalTrials';

export function MostAiWorkbench() {
  const { language } = useLanguage();
  const zh = language === 'zh';

  const [seed, setSeed] = useState(() => crypto.getRandomValues(new Uint32Array(1))[0]);
  const [subset, setSubset] = useState<MostBookSubset>('random10');
  const [wordingId, setWordingId] = useState<MostWordingId>('W1');
  const [includeSim30, setIncludeSim30] = useState(false);
  const [tableWordingFilter, setTableWordingFilter] = useState<MostWordingId | 'ALL'>('W1');
  const [modelFilter, setModelFilter] = useState('');
  const [trials, setTrials] = useState<MostLocalAiTrial[]>(() => readLocalMostAiTrials());
  const [showGuide, setShowGuide] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ai_most_onboarding_dismissed') !== '1';
    } catch {
      return true;
    }
  });

  const toggleGuide = (visible: boolean) => {
    setShowGuide(visible);
    try {
      if (visible) {
        localStorage.removeItem('ai_most_onboarding_dismissed');
      } else {
        localStorage.setItem('ai_most_onboarding_dismissed', '1');
      }
    } catch {
      // ignore storage restrictions
    }
  };

  const refreshTrials = () => setTrials(readLocalMostAiTrials());

  useEffect(() => {
    refreshTrials();
  }, []);

  const pairs = useMemo(() => getMostBookPairsBySubset(subset, seed), [subset, seed]);
  const modelLabel = (trial: MostLocalAiTrial) => `${trial.provider ?? 'unknown'} / ${trial.model ?? 'unknown'}`;
  const models = [...new Set(trials.map(modelLabel))];
  const selectedModel = models.includes(modelFilter) ? modelFilter : (models.at(-1) ?? '');
  const modelTrials = useMemo(() => trials.filter(trial => modelLabel(trial) === selectedModel), [trials, selectedModel]);
  const masterRows = useMemo(() => buildPairMasterComparisonRows(modelTrials, tableWordingFilter), [modelTrials, tableWordingFilter]);

  const stats = useMemo(() => {
    const countAgree = (getter: (r: typeof masterRows[number]) => string | null) => {
      const evaluated = masterRows.filter(r => getter(r) !== null);
      const matchedA = evaluated.filter(r => getter(r) === r.alexanderHigher).length;
      const matchedBeautimeter = evaluated.filter(r => getter(r) === r.beautimeterHigher).length;
      return {
        evaluated: evaluated.length,
        matchedA,
        pctA: evaluated.length ? Math.round((matchedA / evaluated.length) * 100) : null,
        matchedBeautimeter,
        pctBeautimeter: evaluated.length ? Math.round((matchedBeautimeter / evaluated.length) * 100) : null,
      };
    };
    return {
      ls15: countAgree(r => r.ls15Choice),
      sim1: countAgree(r => r.sim1Choice),
      pred: countAgree(r => r.predChoice),
      sim30: countAgree(r => r.sim30Choice),
    };
  }, [masterRows]);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 sm:px-8">
      <div className="border-b border-border pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            AI SKILL FOR MOST · LIVABLECITYLAB · HKUST-GZ
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`${import.meta.env.BASE_URL}downloads/ai-most-skill.zip`}
              download="ai-most-skill.zip"
              className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-primary transition-colors"
            >
              <Download size={13} />
              {zh ? '一键下载独立 Skill (.zip · 15 KB)' : 'Download Standalone Skill (.zip · 15 KB)'}
            </a>
            {!showGuide && (
              <button
                type="button"
                onClick={() => toggleGuide(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-stone-700 hover:border-primary hover:text-primary"
              >
                <HelpCircle size={13} />
                {zh ? '查看 30 秒新手引导' : '30-sec Quick Start'}
              </button>
            )}
          </div>
        </div>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          From Analysis to Feeling
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {zh ? (
            <>
              测试 Christopher Alexander 自我之镜测试（Mirror-of-the-Self Test）：免 Key 一键回放论文 7 家实验室盲测实证，或载入 7 组名校与总统地标 / 上传任意两张照片，自动执行正反序左右互换盲测并检验 <strong>Calibration Health（Swap % &amp; RawA %）</strong>。
            </>
          ) : (
            <>
              Audit Christopher Alexander&apos;s Mirror-of-the-Self Test (MOST): replay our verified 7-lab blind benchmark with zero API key, or load 7 open-license Iconic Building pairs / upload any two photos for automatic dual-order swap testing and live <strong>Calibration Health (Swap % &amp; RawA %)</strong>.
            </>
          )}
        </p>
      </div>

      {/* Collapsible Newcomer Three-Path Quick Start */}
      {showGuide && (
        <section className="rounded-2xl border border-primary/25 bg-stone-50/90 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass size={17} className="text-primary" />
              <h2 className="text-sm font-bold text-stone-900">
                {zh ? '第一次用 AI-MOST？三种打开方式（选最顺手的）' : 'New to AI-MOST? Three Ways to Use It'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => toggleGuide(false)}
              className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-600 hover:border-primary hover:text-primary"
            >
              <X size={12} />
              {zh ? '知道了，收起引导' : 'Hide guide'}
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl border border-primary/30 bg-white p-3.5 space-y-2">
              <p className="font-bold text-primary">
                {zh ? '方式 A · 下载独立 Skill（最推荐 · 零 Key）' : 'Way A · Standalone Skill (Best · No Key)'}
              </p>
              <p className="leading-relaxed text-stone-600">
                {zh ? (
                  <>
                    解压放进 Antigravity / Claude Code / Codex / Cursor 的 skills 目录后，<strong>不用填 API Key</strong>：直接把任意两张图甩进旗舰模型对话里即可实时运行纯盲测 MOST。
                  </>
                ) : (
                  <>
                    Unzip into Antigravity, Claude Code, Codex, or Cursor skills folder—<strong>zero API key needed</strong>: drop any two photos into a flagship model chat for calibrated blind MOST.
                  </>
                )}
              </p>
              <a
                href={`${import.meta.env.BASE_URL}downloads/ai-most-skill.zip`}
                download="ai-most-skill.zip"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <Download size={12} />
                {zh ? '下载 ai-most-skill.zip (15 KB)' : 'Download ai-most-skill.zip (15 KB)'}
              </a>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 space-y-1">
              <p className="font-bold text-stone-900">
                {zh ? '方式 B · 就在网页里免 Key 完整体验' : 'Way B · Zero-Key Browser Experience'}
              </p>
              <p className="leading-relaxed text-stone-600">
                {zh ? (
                  <>
                    手里没 Key？可直接点下方<strong>「免 Key 回放论文 7 厂实测」</strong>看真实双序盲测结果，或切到顶部{' '}
                    <a href="#mirror" className="font-semibold text-primary underline underline-offset-2">
                      「自我之镜（免 Key）」
                    </a>
                    亲身体验 <strong>7 组地标 + 全部 46 对原著图</strong>。
                  </>
                ) : (
                  <>
                    No API key on hand? Click <strong>Replay Verified 7-Lab Audit</strong> below to inspect authentic dual-order results, or switch to{' '}
                    <a href="#mirror" className="font-semibold text-primary underline underline-offset-2">
                      Human Experience (No Key)
                    </a>{' '}
                    above for all <strong>7 landmarks + 46 book pairs</strong>.
                  </>
                )}
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 space-y-1">
              <p className="font-bold text-stone-900">
                {zh ? '方式 C · 填 Key 跑科研级双序体检' : 'Way C · Live API Key Audit'}
              </p>
              <p className="leading-relaxed text-stone-600">
                {zh ? (
                  <>
                    纯静态网页不会内置私人 Key；若有支持浏览器直连的 Key（如 <strong>Google Gemini / OpenAI</strong>）可在顶部填入并点「应用模型」（仅存本机内存）。<strong>Swap %</strong> 越高表示判断越稳，<strong>RawA %</strong> 越接近 50% 表示越无选左偏心。
                  </>
                ) : (
                  <>
                    Static pages embed no private keys. Enter a browser-CORS-enabled key (such as <strong>Google Gemini</strong> or <strong>OpenAI</strong>) above and click Apply Model (kept in memory only). Higher <strong>Swap %</strong> means stabler judgment; <strong>RawA %</strong> near 50% means zero left-slot bias.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Section 0: Custom 2-Photo + Iconic Buildings Gallery + Zero-Key Verified 7-Lab Replay */}
      <CustomPairMostTester wordingId={wordingId} />

      <details className="group rounded-xl border border-border bg-white shadow-2xs">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-foreground hover:bg-muted/40">
          <span className="flex items-center gap-2">
            <Layers size={16} className="text-primary" />
            <span>
              {zh
                ? '高级研究模式：六种经典 MOST 问法（W1–W6）与 46 对《The Nature of Order》书目基准批量跑测'
                : 'Advanced Research Mode: Six Verbatim MOST Wordings (W1–W6) & 46-Pair The Nature of Order Benchmark'}
            </span>
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            {zh
              ? `已存本地试次：${trials.length} 条 · 点击展开 / 收起`
              : `Saved local trials: ${trials.length} · Click to expand`}
          </span>
        </summary>
        <div className="space-y-6 border-t border-border p-5">

      {/* Section 1: Four Methods & Two AI Roles Overview */}
      <section className="rounded-2xl border border-border bg-white/85 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-primary" />
            <h2 className="font-serif text-lg font-semibold">
              {zh ? '一、四种评估方法 × 两种 AI 角色实验设计框架' : '1. Four Evaluation Methods × Two AI Roles'}
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            {zh
              ? '直觉模拟（Pretending / Predicting）与分析评分（Beautimeter 15 属性）独立对照架构'
              : 'Intuitive simulation (Pretending / Predicting) strictly separated from Beautimeter 15 properties scoring'}
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-border bg-stone-50/80 p-3.5">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-stone-200 px-2 py-0.5 text-xs font-bold">
                {zh ? '方法 1 · LS15' : 'Method 1 · LS15'}
              </span>
              <span className="text-xs text-muted-foreground">
                {zh ? '理性结构属性 (CQ)' : 'Analytical (15 properties)'}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold">
              {zh ? '基于活力结构 15 属性评分' : '15 Properties Living Structure Score'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {zh
                ? '让 AI 对左右两图分别按 15 个活力结构属性打分（0–1 分/项，总分 0–15），再比较总分高低。对应原 Beautimeter 论文的方法。'
                : 'Scores Image A and Image B independently on Alexander\'s 15 properties (0–1 each, total 0–15) and compares totals, following Jiang (2025) Beautimeter.'}
            </p>
            {stats.ls15.evaluated > 0 && (
              <p className="mt-2 text-xs font-semibold text-primary">
                {zh
                  ? `已测 ${stats.ls15.evaluated}/46 对 · 与书中方向一致率：${stats.ls15.pctA}%`
                  : `Evaluated ${stats.ls15.evaluated}/46 · Book match: ${stats.ls15.pctA}%`}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-primary/30 bg-primary/5 p-3.5">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">
                {zh ? '方法 2 · SIM1 / SIM30' : 'Method 2 · SIM1 / SIM30'}
              </span>
              <span className="text-xs font-semibold text-primary">
                {zh ? '角色 A：单一个人 (Pretending)' : 'Role A: Single Participant'}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold">
              {zh ? '模拟单个参与者情感选择' : 'Simulated Ordinary-Participant Choice'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {zh
                ? '第一人称视角（First-person simulation）：让 AI 扮演 1 名普通人类受试者直接做 MOST 直觉判断（单次 SIM1，或重复 30 次独立模拟 SIM30 聚合）。'
                : 'First-person calibrated intuitive judgment: the model adopts an ordinary participant stance (single run SIM1, or 30 independent runs aggregated as SIM30).'}
            </p>
            {(stats.sim1.evaluated > 0 || stats.sim30.evaluated > 0) && (
              <p className="mt-2 text-xs font-semibold text-primary">
                SIM1 {stats.sim1.evaluated}/46 ({stats.sim1.pctA ?? '—'}%) · SIM30 {stats.sim30.evaluated}/46 ({stats.sim30.pctA ?? '—'}%)
              </p>
            )}
          </div>

          <div className="rounded-xl border border-primary/30 bg-primary/5 p-3.5">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">
                {zh ? '方法 3 · PRED' : 'Method 3 · PRED'}
              </span>
              <span className="text-xs font-semibold text-primary">
                {zh ? '角色 B：平均人/整个人类 (Predicting)' : 'Role B: Population Forecast'}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold">
              {zh ? '模拟平均人 / 预测群体比例' : '100-Person Collective Forecast'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {zh
                ? '第三人称视角（Third-person forecasting）：让 AI 作为观察者预测 100 名普通人类受试者在 MOST 中选 A、选 B、难区分的百分比分布。'
                : 'Third-person forecasting: estimates the percentage split (A% / B% / Tie%) across 100 culturally varied ordinary respondents.'}
            </p>
            {stats.pred.evaluated > 0 && (
              <p className="mt-2 text-xs font-semibold text-primary">
                {zh
                  ? `已测 ${stats.pred.evaluated}/46 对 · 与书中方向一致率：${stats.pred.pctA}%`
                  : `Evaluated ${stats.pred.evaluated}/46 · Book match: ${stats.pred.pctA}%`}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-border bg-stone-50/80 p-3.5">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-stone-200 px-2 py-0.5 text-xs font-bold">
                {zh ? '方法 4 · HUMAN' : 'Method 4 · HUMAN'}
              </span>
              <span className="text-xs text-muted-foreground">
                {zh ? '人类经验基准 (PQ)' : 'Human Benchmark'}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold">
              {zh ? '传统 Subject Agreement 方法' : 'Intersubjective Human Agreement'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {zh
                ? '真实人类受试者问卷调查的一致性比例与众数选择（参考 Wu 2015、Alexander 书中基准以及三大外部众包基准）。'
                : 'Empirical human consensus benchmarks from Alexander (2002–2005), Wu (2015), and external crowdsourced pairwise studies.'}
            </p>
            <p className="mt-2 text-xs font-semibold text-stone-700">
              {zh
                ? '书中基准：全部 46 对的 A 生命度更高 · 原文 Beautimeter 一致率 41/46 (89.1%)'
                : 'Book reference: Image A higher on all 46 pairs · Beautimeter 41/46 (89.1%)'}
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Six MOST Wordings Table (Appendix B) */}
      <section className="rounded-2xl border border-border bg-white/85 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen size={18} className="text-primary" />
            <h2 className="font-serif text-lg font-semibold">
              {zh
                ? '二、MOST 六种经典提问措辞对比表（源自 Wu 2015 Appendix B p. 53 & Alexander 2002）'
                : '2. Six Verbatim MOST Question Wordings (Alexander 2002; Wu 2015, Appendix B)'}
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            {zh ? '点击任意一行即可切换下方实验所使用的提问措辞（W1–W6）' : 'Click any row to switch active wording (W1–W6)'}
          </span>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-100/90 text-stone-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">{zh ? '编号' : 'ID'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? '维度定位' : 'Focus'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? 'Appendix B 英文原句（Alexander 2002）' : 'Verbatim English Wording (Alexander 2002)'}</th>
                {zh && <th className="px-3 py-2.5 font-semibold">中文对照</th>}
                <th className="px-3 py-2.5 font-semibold">{zh ? '当前状态' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {MOST_WORDINGS.map((w) => {
                const active = wordingId === w.id;
                return (
                  <tr
                    key={w.id}
                    onClick={() => setWordingId(w.id)}
                    className={`cursor-pointer transition-colors ${active ? 'bg-primary/8' : 'hover:bg-stone-50'}`}
                  >
                    <td className="px-3 py-2.5 font-bold text-primary">{w.id}</td>
                    <td className="px-3 py-2.5 font-medium">{zh ? w.focusZh : w.focusEn}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px] leading-relaxed text-stone-800">{w.questionEn}</td>
                    {zh && <td className="px-3 py-2.5 leading-relaxed text-stone-700">{w.questionZh}</td>}
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWordingId(w.id);
                        }}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${active ? 'bg-primary text-white' : 'border border-border bg-stone-50 text-stone-700 hover:border-primary'}`}
                      >
                        {active ? (zh ? '当前选中' : 'Active') : zh ? '选用此问法' : 'Select'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Experiment Controls & Active Batch Runner */}
      <section className="rounded-2xl border border-border bg-white/85 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-stone-700">
              {zh ? '样本范围选择：' : 'Book subset:'}
            </span>
            {([
              { id: 'random10', zhLabel: '随机 10 对快速批次', enLabel: 'Random 10 Pairs' },
              { id: 'fig5_16', zhLabel: 'Figure 5 全部（A01–A16，16 对）', enLabel: 'Figure 5 (A01–A16 · 16)' },
              { id: 'fig6_30', zhLabel: 'Figure 6（30 对）', enLabel: 'Figure 6 (B01–B30 · 30)' },
              { id: 'all46', zhLabel: '全部样本（46 对）', enLabel: 'All 46 Pairs' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubset(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${subset === item.id ? 'bg-primary text-white' : 'border border-border bg-stone-50 text-stone-700 hover:border-primary'}`}
              >
                {zh ? item.zhLabel : item.enLabel}
              </button>
            ))}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-stone-50 px-3.5 py-1.5 text-xs font-medium">
            <input
              type="checkbox"
              checked={includeSim30}
              onChange={(e) => setIncludeSim30(e.target.checked)}
              className="rounded border-stone-300 text-primary focus:ring-primary"
            />
            <span>
              {zh
                ? '包含 SIM30（每对额外跑 30 次独立单人模拟，关闭则只跑 LS15 + SIM1 + PRED 快速对比）'
                : 'Include SIM30 (30 extra independent trials per pair; off = fast LS15 + SIM1 + PRED)'}
            </span>
          </label>
        </div>
      </section>

      <MostAiRound pairs={pairs} wordingId={wordingId} includeSim30={includeSim30}
        onSave={saveLocalMostAiTrial} onTrialsUpdated={refreshTrials}
        onDrawAgain={() => setSeed(crypto.getRandomValues(new Uint32Array(1))[0])} />

      {/* Section 4: Master 46-Pair Comparison Table */}
      <section className="rounded-2xl border border-border bg-white/90 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <FileSpreadsheet size={18} className="text-primary" />
              <h2 className="font-serif text-lg font-semibold">
                {zh
                  ? '三、46 对《The Nature of Order》样本四方法对照总表（支持导出 CSV / JSON）'
                  : '3. Master 46-Pair Comparison Table (Export CSV / JSON)'}
              </h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {zh
                ? `汇总全部 ${ALL_MOST_BOOK_PAIRS.length} 对书中案例的 Alexander 原始方向（A 更高）、已发表 Beautimeter 15 属性得分，以及当前实验的 LS15、模拟单人（SIM1/SIM30）、预测平均人（PRED）结果。`
                : `Aggregates all ${ALL_MOST_BOOK_PAIRS.length} book pairs: Alexander's book reference (Image A higher), published Beautimeter 15 properties scores, and your local LS15, SIM1/SIM30, and PRED trials.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select aria-label={zh ? '按模型筛选表格' : 'Filter by model'} value={selectedModel} onChange={event => setModelFilter(event.target.value)}
              className="min-h-9 rounded-full border border-border bg-white px-3 text-xs font-semibold">
              {models.length === 0 && <option value="">{zh ? '暂无模型记录' : 'No local runs yet'}</option>}
              {models.map(model => <option key={model} value={model}>{model}</option>)}
            </select>
            <select
              value={tableWordingFilter}
              onChange={(e) => setTableWordingFilter(e.target.value as MostWordingId | 'ALL')}
              aria-label={zh ? '按提问措辞筛选表格' : 'Filter by wording'}
              className="min-h-9 rounded-full border border-border bg-white px-3 text-xs font-semibold"
            >
              <option value="ALL">{zh ? '汇总全部问法 (W1–W6)' : 'All Wordings (W1–W6)'}</option>
              {MOST_WORDINGS.map(w => (
                <option key={w.id} value={w.id}>{zh ? `仅看问法 ${w.id}` : `Wording ${w.id} only`}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => exportPairMasterComparisonCsv(modelTrials, tableWordingFilter)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-white"
            >
              <Download size={14} />{zh ? '导出此对比表 CSV' : 'Export CSV'}
            </button>
            <button
              type="button"
              onClick={exportLocalMostAiTrials}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold hover:border-primary"
            >
              <Download size={14} />{zh ? `导出原始 JSON (${trials.length})` : `Export JSON (${trials.length})`}
            </button>
            {trials.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearLocalMostAiTrials();
                  refreshTrials();
                }}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 size={13} />{zh ? '清空本地记录' : 'Clear local'}
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-100 text-stone-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">{zh ? '图对 ID' : 'Pair ID'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? '来源章节' : 'Book Plate'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? '预览 (A / B)' : 'Preview (A / B)'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? '书中基准' : 'Alexander'}</th>
                <th className="px-3 py-2.5 font-semibold">{zh ? '原论文 Beautimeter 分 (A / B)' : 'Beautimeter (A / B)'}</th>
                <th className="px-3 py-2.5 font-semibold">LS15</th>
                <th className="px-3 py-2.5 font-semibold">SIM1</th>
                <th className="px-3 py-2.5 font-semibold">PRED %</th>
                <th className="px-3 py-2.5 font-semibold">SIM30</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {masterRows.map((row) => (
                <tr key={row.pairId} className="hover:bg-stone-50/80">
                  <td className="px-3 py-2 font-bold">{row.pairId}</td>
                  <td className="px-3 py-2 text-muted-foreground">Fig. {row.figure} (Ch. {row.chapter})</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      {(row.imageB ? [row.imageA, row.imageB] : [row.imageA]).map((src, index) => {
                        const label = row.imageB ? `${row.pairId} ${index === 0 ? 'A' : 'B'}` : `${row.pairId} shared plate`;
                        return (
                          <a key={src} href={src} target="_blank" rel="noreferrer" title={label}>
                            <img src={src} alt={label} loading="lazy" className={`h-9 rounded border border-border bg-stone-50 object-contain ${row.imageB ? 'w-9' : 'w-20'}`} />
                          </a>
                        );
                      })}
                    </div>
                  </td>
                  <td className="px-3 py-2 font-semibold text-emerald-800">
                    {row.alexanderHigher} ({row.inputMode === 'single_image' ? (zh ? '上方物品' : 'top') : zh ? '左图' : 'left'})
                  </td>
                  <td className="px-3 py-2">
                    <span className="font-medium">{row.beautimeterLeft} vs {row.beautimeterRight}</span>{' '}
                    <span className={`ml-1 rounded px-1.5 py-0.5 text-[11px] font-semibold ${row.beautimeterHigher === 'A' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                      {row.beautimeterHigher}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    {row.ls15ScoreA !== null && row.ls15ScoreB !== null
                      ? `${row.ls15ScoreA.toFixed(1)} vs ${row.ls15ScoreB.toFixed(1)} (${row.ls15Choice})`
                      : <span className="text-muted-foreground">{zh ? '待运行' : '—'}</span>}
                  </td>
                  <td className="px-3 py-2">
                    {row.sim1Choice
                      ? `${row.sim1Choice}${row.sim1Runs > 1 ? ` (${row.sim1ACount}A/${row.sim1BCount}B/${row.sim1TieCount}T)` : ''}`
                      : <span className="text-muted-foreground">{zh ? '待运行' : '—'}</span>}
                  </td>
                  <td className="px-3 py-2">
                    {row.predA !== null && row.predB !== null && row.predTie !== null
                      ? `A ${row.predA}% · B ${row.predB}% · T ${row.predTie}% (${row.predChoice})`
                      : <span className="text-muted-foreground">{zh ? '待运行' : '—'}</span>}
                  </td>
                  <td className="px-3 py-2">
                    {row.sim30Valid > 0
                      ? `A:${row.sim30ACount} B:${row.sim30BCount} T:${row.sim30TieCount} (${row.sim30Choice})`
                      : <span className="text-muted-foreground">{zh ? '待运行' : '—'}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
        </div>
      </details>
    </main>
  );
}

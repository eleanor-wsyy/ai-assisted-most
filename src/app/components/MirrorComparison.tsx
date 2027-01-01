import { useState } from "react";
import { BEAUTIMETER_BOOK_REFERENCES } from "../data/mostBookDataset";
import { resolvePairAssets, type Run } from "../lib/mostHumanPilot";
import { useLanguage } from "../i18n/LanguageContext";

const PRESIDENTIAL_I07_VERIFIED = {
  en: {
    title: "I07 Presidential Libraries · Verified 7-Lab Flagship Study Finding",
    summary: "All 7 primary vendor flagships (standardized eye-level blind test): 13 / 14 trials (92.9%) chose 1941 FDR Library (A)",
    detail: "Google, OpenAI, Anthropic, Alibaba, ByteDance, and Zhipu AI all picked 1941 FDR consistently across both swapped orders (6/7 flagships); across the full 6-library round-robin tournament, FDR led at 78.6% vs. Obama Center at 28.6%.",
  },
  zh: {
    title: "I07 总统图书馆对照 · 论文 7 旗舰实证结论",
    summary: "7 家独立实验室主旗舰标准化平视盲测：13 / 14 试次（92.9%）选 1941 罗斯福图书馆（A）",
    detail: "Google、OpenAI、Anthropic、Alibaba、ByteDance、Zhipu AI 均左右互换双序一致选 1941 FDR（6/7 旗舰一致）；6 座总统图书馆循环赛总胜率 FDR 78.6% vs. Obama 28.6%。",
  },
};

export function MirrorComparison({
  run,
  onReveal,
}: {
  run: Run;
  onReveal: () => boolean;
}) {
  const { language } = useLanguage();
  const zh = language === "zh";
  const [open, setOpen] = useState(Boolean(run.revealed));
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const answered = run.items.filter((item) => item.answer !== null);
  const bookChoices = answered.filter(
    (item) => item.canonical !== null && Boolean(BEAUTIMETER_BOOK_REFERENCES[item.pair]),
  );
  const agreeAlexander = bookChoices.filter(
    (item) => item.canonical === BEAUTIMETER_BOOK_REFERENCES[item.pair].alexanderHigher,
  ).length;
  const agreeBeautimeter = bookChoices.filter(
    (item) => item.canonical === BEAUTIMETER_BOOK_REFERENCES[item.pair].beautimeterHigher,
  ).length;

  const isIconicRun = run.mode === "iconic";

  const copySkillCmd = async (pairId: string) => {
    try {
      const text = zh
        ? `用 ai-most Skill 测一下内置地标 ${pairId}`
        : `Use the ai-most Skill to evaluate built-in iconic pair ${pairId} with W1.`;
      await navigator.clipboard.writeText(text);
      setCopiedId(pairId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const i07 = PRESIDENTIAL_I07_VERIFIED[language];

  return (
    <div className="space-y-3 pt-2">
      <button
        type="button"
        className="rounded-full border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-primary hover:border-primary transition-colors"
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          if (run.revealed || onReveal()) {
            setOpen(true);
          }
        }}
      >
        {open
          ? zh
            ? "收起实证对照"
            : "Hide Empirical Comparison"
          : isIconicRun
            ? zh
              ? "揭晓建筑名称与论文实证对照"
              : "Reveal Buildings & Verified Study Results"
            : zh
              ? "揭晓 Alexander 原著与 Beautimeter 15 属性对照"
              : "Reveal Alexander Book & Beautimeter 15 Properties Reference"}
      </button>

      {open && (
        <div className="space-y-4 rounded-xl border border-border bg-stone-50/70 p-4">
          {!isIconicRun && bookChoices.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {zh ? "与 Alexander 原著生命度方向一致" : "Agreement with Alexander's Book Direction"}
                </p>
                <p className="mt-1 text-xl font-bold text-stone-900">
                  {agreeAlexander} / {bookChoices.length}{" "}
                  <span className="text-sm font-semibold text-primary">
                    ({Math.round((agreeAlexander / bookChoices.length) * 100)}%)
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {zh
                    ? "基于《The Nature of Order》原著标注的较高生命度方向（已自动还原你作答时的左右随机顺序）。"
                    : "Compared against the higher-life reference in The Nature of Order (left–right randomization automatically unblinded)."}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {zh ? "与 Beautimeter 15 属性评分一致" : "Agreement with Beautimeter (15 Properties)"}
                </p>
                <p className="mt-1 text-xl font-bold text-stone-900">
                  {agreeBeautimeter} / {bookChoices.length}{" "}
                  <span className="text-sm font-semibold text-stone-700">
                    ({Math.round((agreeBeautimeter / bookChoices.length) * 100)}%)
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {zh
                    ? "对照 Jiang (2025) 公开的 15 属性理性分析打分（原文 46 对与原著一致率 41/46 = 89.1%）。"
                    : "Compared against Jiang (2025) published 15 properties analytical scores (41/46 = 89.1% agreement across all book pairs)."}
                </p>
              </div>
            </div>
          )}

          {isIconicRun && (
            <div className="rounded-xl border border-primary/25 bg-white p-3.5 space-y-1 text-xs">
              <p className="font-bold text-primary">{i07.title}</p>
              <p className="font-semibold text-stone-900">{i07.summary}</p>
              <p className="text-muted-foreground leading-relaxed">{i07.detail}</p>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-stone-50 text-stone-700">
                <tr>
                  <th className="p-2.5 font-semibold">{zh ? "编号与图对" : "Pair"}</th>
                  <th className="p-2.5 font-semibold">{zh ? "你的静观选择¹" : "Your Choice¹"}</th>
                  {isIconicRun ? (
                    <th className="p-2.5 font-semibold">{zh ? "建筑揭晓与实证参考" : "Buildings & Empirical Reference"}</th>
                  ) : (
                    <>
                      <th className="p-2.5 font-semibold">{zh ? "Alexander 原著" : "Alexander Book"}</th>
                      <th className="p-2.5 font-semibold">Beautimeter (15 properties)</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {answered.map((item) => {
                  const asset = resolvePairAssets(item.pair);
                  const ref = BEAUTIMETER_BOOK_REFERENCES[item.pair];
                  const matchedBook = ref && item.canonical === ref.alexanderHigher;
                  return (
                    <tr key={item.pair} className="border-t border-border/70 align-top">
                      <td className="p-2.5">
                        <div className="font-bold text-stone-900">{item.pair}</div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                          {zh ? asset.titleZh : asset.titleEn}
                        </div>
                      </td>
                      <td className="p-2.5">
                        {item.canonical ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-stone-50 px-2 py-0.5 font-semibold text-stone-900">
                            {zh ? `原图 ${item.canonical}` : `Image ${item.canonical}`}
                            {!isIconicRun && ref && (
                              <span className={matchedBook ? "text-emerald-700" : "text-amber-700"}>
                                {matchedBook ? (zh ? "· 同向" : "· Match") : zh ? "· 相反" : "· Opposite"}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">{zh ? "跳过" : "Skipped"}</span>
                        )}
                      </td>
                      {isIconicRun ? (
                        <td className="p-2.5 space-y-1">
                          <div>
                            <strong>A:</strong> {asset.labelA}
                            <span className="mx-1.5 text-stone-400">vs.</span>
                            <strong>B:</strong> {asset.labelB}
                          </div>
                          {item.pair === "I07" ? (
                            <p className="text-[11px] font-medium text-primary">
                              {zh
                                ? "论文 7 家旗舰平视盲测：92.9% (13/14) 选 A（1941 FDR）"
                                : "7-lab flagship eye-level blind test: 92.9% (13/14) chose A (1941 FDR)"}
                            </p>
                          ) : (
                            <button
                              type="button"
                              onClick={() => copySkillCmd(item.pair)}
                              className="text-[11px] font-medium text-primary underline underline-offset-2"
                            >
                              {copiedId === item.pair
                                ? zh
                                  ? "已复制！直接粘贴到 AI 对话即可调用 Skill 实时测这对图"
                                  : "Copied! Paste into any Skill-enabled AI chat to test this pair"
                                : zh
                                  ? "复制 Skill 指令，让 AI 对话模型实时测这对图"
                                  : "Copy zero-key Skill prompt for this pair"}
                            </button>
                          )}
                        </td>
                      ) : (
                        <>
                          <td className="p-2.5 font-semibold text-stone-900">
                            {ref ? (zh ? `原图 ${ref.alexanderHigher} 更高` : `Image ${ref.alexanderHigher} higher`) : "—"}
                          </td>
                          <td className="p-2.5 text-stone-700">
                            {ref ? (
                              <>
                                A {ref.beautimeterLeft.toFixed(1)} vs. B{" "}
                                {ref.beautimeterRight.toFixed(1)}{" "}
                                <span className="font-semibold text-stone-900">
                                  (→ {ref.beautimeterHigher})
                                </span>
                              </>
                            ) : (
                              "—"
                            )}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {zh ? (
              <>
                ¹ 作答时所有图对的左右位置均已自动随机打乱并隐藏原图编号；上表中的「原图 A / 原图 B」已按原数据归位，便于直接对照。想把你自己的任意两张照片交给 AI 零 Key 实时测试，可在 Antigravity / Claude Code / Codex / Cursor 对话里发送照片并调用 <code>ai-most</code> Skill。
              </>
            ) : (
              <>
                ¹ Left–right placement was randomized and unlabelled during judgment; Image A and Image B above are restored to canonical source order. To test your own photos live with zero API key, drop two images into any AI agent supporting the <code>ai-most</code> Skill.
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

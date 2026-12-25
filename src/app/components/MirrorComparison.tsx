import { useState } from "react";
import { BEAUTIMETER_BOOK_REFERENCES } from "../data/mostBookDataset";
import { resolvePairAssets, type Run } from "../lib/mostHumanPilot";

const PRESIDENTIAL_I07_VERIFIED = {
  summary: "7 家实验室 8 模型标准化平视盲测：13 / 16 试次（81.2%）选 1941 罗斯福图书馆（A）",
  detail: "Google、Anthropic (Sonnet)、Alibaba、ByteDance、Zhipu 均左右互换双序一致选 1941 FDR；6 座总统图书馆循环赛总胜率 FDR 71.2% vs. Obama 32.5%。",
};

export function MirrorComparison({
  run,
  onReveal,
}: {
  run: Run;
  onReveal: () => boolean;
}) {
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
      await navigator.clipboard.writeText(`用 ai-most Skill 测一下内置地标 ${pairId}`);
      setCopiedId(pairId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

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
          ? "收起实证对照"
          : isIconicRun
            ? "揭晓建筑名称与论文实证对照"
            : "揭晓 Alexander 原著与 Beautimeter 15 属性对照"}
      </button>

      {open && (
        <div className="space-y-4 rounded-xl border border-border bg-stone-50/70 p-4">
          {!isIconicRun && bookChoices.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  与 Alexander 原著生命度方向一致
                </p>
                <p className="mt-1 text-xl font-bold text-stone-900">
                  {agreeAlexander} / {bookChoices.length}{" "}
                  <span className="text-sm font-semibold text-primary">
                    ({Math.round((agreeAlexander / bookChoices.length) * 100)}%)
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  基于《The Nature of Order》原著标注的较高生命度方向（已自动还原你作答时的左右随机顺序）。
                </p>
              </div>
              <div className="rounded-xl border border-border bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  与 Beautimeter 15 属性评分一致
                </p>
                <p className="mt-1 text-xl font-bold text-stone-900">
                  {agreeBeautimeter} / {bookChoices.length}{" "}
                  <span className="text-sm font-semibold text-stone-700">
                    ({Math.round((agreeBeautimeter / bookChoices.length) * 100)}%)
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  对照 Jiang (2025) 公开的 15 属性理性分析打分（原文 46 对与原著一致率 41/46 = 89.1%）。
                </p>
              </div>
            </div>
          )}

          {isIconicRun && (
            <div className="rounded-xl border border-primary/25 bg-white p-3.5 space-y-1 text-xs">
              <p className="font-bold text-primary">I07 总统图书馆对照 · 论文实证结论</p>
              <p className="font-semibold text-stone-900">{PRESIDENTIAL_I07_VERIFIED.summary}</p>
              <p className="text-muted-foreground leading-relaxed">{PRESIDENTIAL_I07_VERIFIED.detail}</p>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-stone-50 text-stone-700">
                <tr>
                  <th className="p-2.5 font-semibold">编号与图对</th>
                  <th className="p-2.5 font-semibold">你的静观选择¹</th>
                  {isIconicRun ? (
                    <th className="p-2.5 font-semibold">建筑揭晓与实证参考</th>
                  ) : (
                    <>
                      <th className="p-2.5 font-semibold">Alexander 原著</th>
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
                        <div className="mt-0.5 text-[11px] text-muted-foreground">{asset.titleZh}</div>
                      </td>
                      <td className="p-2.5">
                        {item.canonical ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-stone-50 px-2 py-0.5 font-semibold text-stone-900">
                            原图 {item.canonical}
                            {!isIconicRun && ref && (
                              <span className={matchedBook ? "text-emerald-700" : "text-amber-700"}>
                                {matchedBook ? "· 同向" : "· 相反"}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">跳过</span>
                        )}
                      </td>
                      {isIconicRun ? (
                        <td className="p-2.5 space-y-1">
                          <div>
                            <strong>A：</strong>
                            {asset.labelA}
                            <span className="mx-1.5 text-stone-400">vs.</span>
                            <strong>B：</strong>
                            {asset.labelB}
                          </div>
                          {item.pair === "I07" ? (
                            <p className="text-[11px] font-medium text-primary">
                              论文 7 厂 8 模型平视盲测：81.2% (13/16) 选 A（1941 FDR）
                            </p>
                          ) : (
                            <button
                              type="button"
                              onClick={() => copySkillCmd(item.pair)}
                              className="text-[11px] font-medium text-primary underline underline-offset-2"
                            >
                              {copiedId === item.pair
                                ? "已复制！直接粘贴到 AI 对话即可调用 Skill 实时测这对图"
                                : "复制 Skill 指令，让 AI 对话模型实时测这对图"}
                            </button>
                          )}
                        </td>
                      ) : (
                        <>
                          <td className="p-2.5 font-semibold text-stone-900">
                            {ref ? `原图 ${ref.alexanderHigher} 更高` : "—"}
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
            ¹ 作答时所有图对的左右位置均已自动随机打乱并隐藏原图编号；上表中的「原图 A / 原图 B」已按原数据归位，便于直接对照。想把你自己的任意两张照片交给当前 AI 模型零 Key 实时测试，直接在 Antigravity / Claude Code / Codex / Cursor 对话里发送照片并调用 <code>ai-most</code> Skill 即可。
          </p>
        </div>
      )}
    </div>
  );
}

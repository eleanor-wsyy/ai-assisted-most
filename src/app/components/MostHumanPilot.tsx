import { MirrorComparison } from "./MirrorComparison";
import { useEffect, useRef, useState } from "react";

import {
  begin,
  choose,
  detach,
  download,
  history,
  lastRun,
  other,
  persist,
  questions,
  resolvePairAssets,
  type Item,
  type Mode,
  type Run,
} from "../lib/mostHumanPilot";

const btn =
  "rounded-full border border-border bg-white px-5 py-2 text-sm font-semibold hover:bg-stone-100 focus-visible:outline-2 disabled:opacity-45";
const primary =
  "rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95";

const MODE_LABELS: Record<Mode, string> = {
  iconic: "名校与总统地标体验（7 对）",
  practice: "《秩序的本质》精选快测（6 对）",
  book46: "《秩序的本质》完整 46 对体验",
  pilot: "措辞研究试测（W1/W2 随机 6 对）",
};

export function MostHumanPilot({
  onBusy,
}: {
  onBusy: (busy: boolean) => void;
}) {
  const [run, setRun] = useState<Run | null>(() => {
    try {
      return lastRun();
    } catch {
      return null;
    }
  });
  const [msg, setMsg] = useState("");

  function save(r: Run) {
    try {
      persist(r);
      setRun(r);
      setMsg("");
      return true;
    } catch {
      setMsg("当前浏览器无法保存记录。请检查本地存储空间，再重试。");
      return false;
    }
  }

  function start(mode: Mode) {
    save(begin(mode));
  }

  function home() {
    detach();
    setRun(null);
    setMsg("");
  }

  function finishNow() {
    if (!run) return;
    save({ ...run, finished: true });
  }

  const index = run && !run.finished ? run.items.findIndex((t) => t.answer === null) : -1;
  const t = index >= 0 && run ? run.items[index] : undefined;
  const answeredCount = run ? run.items.filter((x) => x.answer !== null).length : 0;

  useEffect(() => {
    onBusy(Boolean(t));
    return () => onBusy(false);
  }, [Boolean(t), onBusy]);

  function update(item: Item) {
    if (run) {
      save({
        ...run,
        items: run.items.map((v, i) => (i === index ? item : v)),
      });
    }
  }

  function exportAll() {
    try {
      const all = history();
      if (all.length) download(all);
      setMsg(
        all.length
          ? `已导出 ${all.length} 个本机会话，含模式标记。`
          : "本机还没有体验记录。",
      );
    } catch {
      setMsg("无法读取本机记录。");
    }
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-9">
      <div className="text-xs font-bold tracking-widest text-primary">
        MIRROR OF THE SELF　/　自我之镜（免 API KEY 完整体验）
      </div>

      {!run ? (
        <>
          <div className="space-y-2.5">
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground">
              静下心看两张图，先相信你自己的感觉。
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              无需任何 API Key：先抛开建筑学名气和条条框框，凭安静直觉选出更像自己的一张。作答完成后（或中途随时结束），立刻揭晓 <strong>Christopher Alexander 原著方向</strong>、<strong>Beautimeter 15 属性评分</strong>，以及论文 <strong>7 家实验室盲测对照</strong>。
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <section className="flex flex-col justify-between space-y-4 rounded-2xl border-2 border-primary/25 bg-white p-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  新人首选 · 1 分钟
                </span>
                <h2 className="font-serif text-xl font-semibold">名校与总统地标（7 对）</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  MIT、哈佛、斯坦福、UCLA、哥大、华大经典校园地标，以及 1941 罗斯福 vs. 2026 奥巴马总统中心。左右随机盲测，选完立刻看建筑揭晓与论文 7 厂实证结果。
                </p>
              </div>
              <button type="button" className={primary} onClick={() => start("iconic")}>
                开始 7 对名校地标体验
              </button>
            </section>

            <section className="flex flex-col justify-between space-y-4 rounded-2xl border border-border bg-white p-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold text-stone-700">
                  原著经典 · 2 分钟
                </span>
                <h2 className="font-serif text-xl font-semibold">《秩序的本质》精选（6 对）</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  从 Alexander 原著 46 对经典配对中随机抽取 6 对，左右自动随机翻转；选完立刻算出你与原著方向、Beautimeter 15 属性评分的一致率。
                </p>
              </div>
              <button type="button" className={primary} onClick={() => start("practice")}>
                随机体验 6 对原著图
              </button>
            </section>

            <section className="flex flex-col justify-between space-y-4 rounded-2xl border border-border bg-white p-5">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold text-stone-700">
                  完整图库 · 随时可看结果
                </span>
                <h2 className="font-serif text-xl font-semibold">《秩序的本质》全部 46 对</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  完整涵盖书内图 5（16 对）与图 6（30 对，含单张对照 B05 斧头 vs. 螺丝刀）。每做完几对都可点「提前结束并看对照」，不用硬做完全部 46 对。
                </p>
              </div>
              <button type="button" className={primary} onClick={() => start("book46")}>
                进入全部 46 对体验
              </button>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-stone-50/80 px-4 py-3 text-xs text-muted-foreground">
            <span>
              想测 <strong>W1 / W2 措辞差异研究</strong>（6 对经典配对，系统随机分配问法）？或导出过往本机记录：
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={btn + " !px-3.5 !py-1.5 !text-xs"} onClick={() => start("pilot")}>
                措辞研究试测（6 对）
              </button>
              <button type="button" className={btn + " !px-3.5 !py-1.5 !text-xs"} onClick={exportAll}>
                导出本机体验记录
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            作答仅保存在你当前浏览器，无需注册或 API Key。想直接把你自己的两张照片交给 AI 测？在 Antigravity / Claude Code / Codex / Cursor 对话中直接发图调用 <code>ai-most</code> Skill 即可零 Key 实时体验。
          </p>
        </>
      ) : t ? (
        <PilotPair
          key={run.id + t.pair}
          run={run}
          index={index}
          t={t}
          answeredCount={answeredCount}
          change={update}
          onFinishNow={finishNow}
        />
      ) : (
        <section className="space-y-4 rounded-2xl border border-border bg-white p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-serif text-3xl font-semibold">
              {MODE_LABELS[run.mode]} · 体验完成
            </h1>
            <span className="text-xs text-muted-foreground">
              已作答 {answeredCount} / {run.items.length} 对
            </span>
          </div>
          <p className="text-sm text-stone-700">
            已完成选择 <strong>{run.items.filter((x) => x.canonical).length}</strong> 对，跳过{" "}
            <strong>{run.items.filter((x) => x.answer === "skip").length}</strong> 对，查看另一种说法{" "}
            <strong>{run.items.filter((x) => x.help).length}</strong> 次。
          </p>
          <Debrief run={run} save={save} />
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button type="button" className={btn} onClick={() => download([run])}>
              导出本次记录 (JSON)
            </button>
            <button type="button" className={primary} onClick={home}>
              返回自我之镜首页
            </button>
          </div>
        </section>
      )}

      {run && t && (
        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer">暂停、进度与导出</summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {answeredCount > 0 && (
              <button type="button" className={primary + " !py-2 !text-xs"} onClick={finishNow}>
                提前结束并查看已做 {answeredCount} 对的对照
              </button>
            )}
            <button type="button" className={btn + " !text-xs"} onClick={() => download([run])}>
              导出当前进度
            </button>
            <button type="button" className={btn + " !text-xs"} onClick={home}>
              退出回到首页（保留本机记录）
            </button>
          </div>
        </details>
      )}

      {msg && (
        <p role="status" className="text-sm text-stone-700">
          {msg}
        </p>
      )}
    </main>
  );
}

function PilotPair({
  run,
  index,
  t,
  answeredCount,
  change,
  onFinishNow,
}: {
  run: Run;
  index: number;
  t: Item;
  answeredCount: number;
  change: (t: Item) => void;
  onFinishNow: () => void;
}) {
  const asset = resolvePairAssets(t.pair);
  const isSharedImage = Boolean(asset.sharedObjectsZh);
  const [loaded, setLoaded] = useState({ left: false, right: isSharedImage });
  const [failed, setFailed] = useState(false);

  const ready = loaded.left && loaded.right;
  function mark(slot: "left" | "right") {
    setLoaded((old) => ({ ...old, [slot]: true }));
  }

  const onVisible = useRef(() => {});
  onVisible.current = () => change({ ...t, exposed: true });
  useEffect(() => {
    if (ready && !t.exposed) onVisible.current();
  }, [ready, t.exposed]);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {MODE_LABELS[run.mode]}　·　第 <strong>{index + 1}</strong> / {run.items.length} 对
        </span>
        {answeredCount > 0 && run.items.length > 6 && (
          <button
            type="button"
            onClick={onFinishNow}
            className="rounded-full border border-stone-300 bg-white px-3 py-1 font-semibold text-stone-700 hover:border-primary hover:text-primary"
          >
            已做 {answeredCount} 对 · 提前结束看对照
          </button>
        )}
      </div>

      <h1 className="font-serif text-3xl font-semibold">{questions[run.first]}</h1>

      {t.help ? (
        <p className="rounded-xl border-l-4 border-primary bg-white px-4 py-3 text-sm">
          另一种说法：{questions[run.first === "W1" ? "W2" : "W1"]}
        </p>
      ) : (
        <button
          type="button"
          className={btn + " !px-4 !py-1.5 !text-xs"}
          disabled={!ready || !t.exposed}
          onClick={() => change({ ...t, help: true })}
        >
          换个说法
        </button>
      )}

      {isSharedImage ? (
        <div className="space-y-4 rounded-2xl border border-border bg-white p-4">
          <p className="text-xs text-muted-foreground">
            本对为原著单张对照图：请比较图中的 <strong>{asset.sharedObjectsZh?.[0]}</strong> 与{" "}
            <strong>{asset.sharedObjectsZh?.[1]}</strong>。
          </p>
          <img
            className="mx-auto max-h-80 w-full object-contain"
            src={asset.imageA}
            alt="原著单张对照图"
            onLoad={() => setLoaded({ left: true, right: true })}
            onError={() => setFailed(true)}
          />
          <div className="flex flex-wrap justify-center gap-3">
            {(["left", "right"] as const).map((slot, i) => {
              const side = i ? other(t.left) : t.left;
              const objLabel = side === "A" ? asset.sharedObjectsZh?.[0] : asset.sharedObjectsZh?.[1];
              return (
                <button
                  key={slot}
                  type="button"
                  className={btn}
                  disabled={!ready || !t.exposed}
                  onClick={() => change(choose(t, slot))}
                >
                  选择：{objLabel}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {(["left", "right"] as const).map((slot, i) => {
            const side = i ? other(t.left) : t.left;
            const src = side === "A" ? asset.imageA : asset.imageB;
            const label = i ? "右图" : "左图";
            return (
              <figure
                key={slot}
                className="flex flex-col items-center gap-3 rounded-xl border border-border bg-white p-2 sm:p-4"
              >
                <img
                  className="h-44 w-full object-contain sm:h-72"
                  src={src}
                  alt={label}
                  onLoad={() => mark(slot)}
                  onError={() => setFailed(true)}
                />
                <button
                  type="button"
                  className={btn}
                  disabled={!ready || !t.exposed}
                  onClick={() => change(choose(t, slot))}
                >
                  选择{label}
                </button>
              </figure>
            );
          })}
        </div>
      )}

      {failed && (
        <p role="alert" className="text-sm text-red-700">
          图片未完整加载。请刷新重试，或跳过这对图。
        </p>
      )}

      <button
        type="button"
        className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
        disabled={!ready && !failed}
        onClick={() => change(choose(t, "skip"))}
      >
        跳过这对图
      </button>
    </section>
  );
}

function Debrief({ run, save }: { run: Run; save: (r: Run) => boolean }) {
  const [text, setText] = useState(run.reflection ?? "");
  return (
    <div className="space-y-3 border-y border-border py-4">
      <label className="block text-sm font-medium" htmlFor="mirror-reflection">
        用你自己的话说，刚才的问题让你凭什么做出判断？（选填；揭晓对照前可记录）
      </label>
      <textarea
        disabled={run.revealed}
        id="mirror-reflection"
        className="w-full rounded-lg border border-border bg-stone-50/50 p-3 text-sm"
        rows={2}
        maxLength={600}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={btn + " !px-4 !py-1.5 !text-xs"}
          disabled={run.revealed || text === (run.reflection ?? "")}
          onClick={() => save({ ...run, reflection: text.trim() })}
        >
          保存补充说明
        </button>
        {run.reflection && (
          <span className="text-xs text-emerald-700" role="status">
            已保存说明
          </span>
        )}
      </div>
      <MirrorComparison
        run={run}
        onReveal={() =>
          save({ ...run, reflection: text.trim(), revealed: true })
        }
      />
    </div>
  );
}

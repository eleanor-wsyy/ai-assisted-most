import { ALL_MOST_BOOK_PAIRS } from "../data/mostBookDataset";
import { ICONIC_BUILDING_PAIRS } from "../data/iconicBuildingPairs";

export const questions = {
  W1: "哪一张更像你自己？",
  W2: "哪一张更能代表完整的你？",
} as const;

export const questionsByLang = {
  en: {
    W1: "Which of the two is more like your own self?",
    W2: "Which of the two seems closer to representing you, your own self, in your totality?",
  },
  zh: questions,
} as const;

export type Word = keyof typeof questions;
export type Mode = "iconic" | "practice" | "book46" | "pilot";
export type Side = "A" | "B";

export const pilotIds = ["B08", "B09", "B13", "B16", "B21", "B23"];
export const ids = pilotIds;

const rand = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
function shuffle<T>(xs: T[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function balancedSides(count: number): Side[] {
  const half = Math.floor(count / 2);
  const raw: Side[] = [
    ...Array<Side>(half).fill("A"),
    ...Array<Side>(count - half).fill("B"),
  ];
  return shuffle(raw);
}

export type Item = {
  pair: string;
  left: Side;
  exposed: boolean;
  help: boolean;
  answer: "left" | "right" | "skip" | null;
  canonical: Side | null;
};

export type Run = {
  schema: "most-human-zh-v1";
  id: string;
  mode: Mode;
  first: Word;
  reflection?: string;
  revealed?: boolean;
  finished?: boolean;
  prompts: typeof questions;
  items: Item[];
};

export function begin(mode: Mode): Run {
  let order: string[];
  if (mode === "iconic") {
    order = shuffle(ICONIC_BUILDING_PAIRS.map((p) => p.id));
  } else if (mode === "book46") {
    order = shuffle(ALL_MOST_BOOK_PAIRS.map((p) => p.articlePairId!));
  } else if (mode === "practice") {
    order = shuffle(ALL_MOST_BOOK_PAIRS.map((p) => p.articlePairId!)).slice(0, 6);
  } else {
    order = shuffle(pilotIds);
  }
  const sides = balancedSides(order.length);
  return {
    schema: "most-human-zh-v1",
    id: crypto.randomUUID(),
    mode,
    first: mode === "pilot" && rand() >= 0.5 ? "W2" : "W1",
    prompts: questions,
    items: order.map((pair, i) => ({
      pair,
      left: sides[i],
      exposed: false,
      help: false,
      answer: null,
      canonical: null,
    })),
  };
}

export const other = (s: Side): Side => (s === "A" ? "B" : "A");

export function choose(t: Item, answer: NonNullable<Item["answer"]>): Item {
  return {
    ...t,
    answer,
    canonical:
      answer === "skip" ? null : answer === "left" ? t.left : other(t.left),
  };
}

export function resolvePairAssets(pairId: string): {
  kind: "iconic" | "book";
  titleEn: string;
  titleZh: string;
  labelA: string;
  labelB: string;
  imageA: string;
  imageB: string;
  sharedObjectsEn?: readonly [string, string];
  sharedObjectsZh?: readonly [string, string];
} {
  const iconic = ICONIC_BUILDING_PAIRS.find((p) => p.id === pairId);
  if (iconic) {
    return {
      kind: "iconic",
      titleEn: iconic.titleEn,
      titleZh: iconic.titleZh,
      labelA: iconic.labelA,
      labelB: iconic.labelB,
      imageA: iconic.imageA,
      imageB: iconic.imageB,
    };
  }
  const book = ALL_MOST_BOOK_PAIRS.find((p) => p.articlePairId === pairId);
  if (book) {
    return {
      kind: "book",
      titleEn: `${pairId} · ${book.propertyEn}`,
      titleZh: `${pairId} · ${book.propertyZh}`,
      labelA: book.sharedImageObjects ? book.sharedImageObjects.en[0] : `${pairId} Image A`,
      labelB: book.sharedImageObjects ? book.sharedImageObjects.en[1] : `${pairId} Image B`,
      imageA: book.imageA,
      imageB: book.imageB,
      sharedObjectsEn: book.sharedImageObjects?.en,
      sharedObjectsZh: book.sharedImageObjects?.zh,
    };
  }
  const base = `${import.meta.env.BASE_URL}output/most-ai-study-2026-11-14/ppt_images`;
  return {
    kind: "book",
    titleEn: pairId,
    titleZh: pairId,
    labelA: `${pairId} Image A`,
    labelB: `${pairId} Image B`,
    imageA: `${base}/${pairId}_A.png?v=ppt-audit-2`,
    imageB: `${base}/${pairId}_B.png?v=ppt-audit-2`,
  };
}

const key = "most:human-zh-v1:";
export function lastRun(): Run | null {
  const id = sessionStorage.getItem(key);
  const text = id && localStorage.getItem(key + id);
  return text ? JSON.parse(text) : null;
}
export function persist(r: Run) {
  localStorage.setItem(key + r.id, JSON.stringify(r));
  sessionStorage.setItem(key, r.id);
}
export function history(): Run[] {
  return Object.keys(localStorage)
    .filter((k) => k.startsWith(key) && k.length > key.length)
    .map((k) => JSON.parse(localStorage.getItem(k)!));
}
export function detach() {
  sessionStorage.removeItem(key);
}
export function download(runs: Run[]) {
  const u = URL.createObjectURL(
    new Blob([JSON.stringify(runs, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = "MOST-local-human-sessions.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

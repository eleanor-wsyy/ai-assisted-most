# Gemini Skill / Gem, Claude Project & Universal Copy-Paste Prompt Card

To ensure **AI-MOST** is genuinely model-agnostic—not tied to a single vendor—copy the platform instructions below into **Google Gemini Skills / Gems**, **Anthropic Claude Projects**, or paste the **Universal Prompt Card** directly into **Kimi, Qwen, Doubao, GLM, DeepSeek, ChatGPT, Gemini, or Claude**.

> **Zero-Contamination Rule:** Never upload `MOST_Knowledge_Reference.md` or any paper/theory files into a blind intuitive MOST Project or Skill/Gem. Keep blind intuitive judgment 100% theory-free, matching Section 3.3 of the paper.

---

## 1. Google Gemini Skill / Gem (`AI-MOST`)

Go to [Gemini](https://gemini.google.com/) → **Skills** (or legacy **Gem manager** → **New Gem**):
- **Name:** `AI-MOST (Blind Intuitive Test)`
- **Knowledge files:** **`NONE — Do NOT upload MOST_Knowledge_Reference.md or any theory files.`**
- **Instructions:** Paste the exact ultra-short, zero-theory **Instructions** block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim).
- *(Empirical note: Across our 7-vendor, 19-model, 137,238-trial study, Google's frontier Gemini achieved **99.3%** on Michael Diamant streetscapes, **95.4%** on Western Styles, and **93.3%** Mean Swap Consistency with **49.1%** RawA.)*

---

## 2. Anthropic Claude Project (`AI-MOST`)

Go to [Claude](https://claude.ai/) → **Projects** → **+ New Project**:
- **Name:** `AI-MOST (Blind Intuitive Test)`
- **Project Knowledge:** **`NONE — Do NOT upload MOST_Knowledge_Reference.md or any theory files.`**
- **Custom Instructions:** Paste the exact ultra-short, zero-theory **Instructions** block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim).

> **Want Paper Q&A or Post-Hoc Analytical (`LS15`) Scoring?**  
> Set up a **separate** Gemini Skill / Claude Project (never mixed with the blind intuitive tool above) and upload [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md) strictly for paper Q&A or post-hoc 15 properties (`LS15`) scoring *after* your blind choice is recorded.

---

## 3. Universal One-Click Copy-Paste Prompt Card (Any Web Chat)

Works immediately in **ChatGPT, Gemini, Claude, Kimi (月之暗面), Qwen (通义千问), Doubao (豆包), GLM (智谱清言), or DeepSeek**—zero setup needed!

### Option A — Pure Blind Zero-Shot MOST (Recommended, Paper Exact `W1` Protocol)

Attach **two photos** (`Image A` first, `Image B` second), then paste:

```text
Imagine you are an ordinary participant. Look calmly at Image A (first) and Image B (second), and answer independently:

Which of the two is more like your own self?

Choose A or B. Use only the images. Do not use tools, architectural jargon, or building names.
Reply in 1–2 short plain lines: "Choice: A" (or "B") plus one short everyday sentence (<=15 words).
(Optional — add this line only if you also want a forecast: On a final line, give a 100-person AI estimate as A X% | B Y% | Tie Z%.)
```

### Option B — Chinese Bilingual Quick Test (中文即拷即用版)

上传两张照片（第一张为图 A，第二张为图 B），复制粘贴：

```text
请想象你是一名普通参与者。安静地看第一张图（图 A）和第二张图（图 B），不要使用工具、建筑学术语或识别建筑名称，仅凭图像本身独立回答：

这两幅图中，哪一幅更像你自己（Which of the two is more like your own self）？

请只用 1–2 行大白话回答：先写「选择：A」或「选择：B」，再补 1 句简短直观感受（不超过 20 字）。
（如需群体预测，再另起一行补充：100 人预测（AI 估计）：A X% | B Y% | 难分高下 Z%。）
```

### Option C — 30-Second Manual Swap Calibration Check (Verify Your AI Isn't Biased!)

1. Run **Option A** in **Chat 1** with **Photo 1 first (`A`)** and **Photo 2 second (`B`)**. Record which *physical photo* wins.
2. Open a **brand-new Chat 2** (no prior memory!) and run **Option A** again with **Photo 2 first (`A`)** and **Photo 1 second (`B`)**.
3. **Calibration Verdict:**
   - **Same physical photo wins in both chats → Swap-Consistent (Calibrated!)**
   - **Different physical photo wins (e.g., always picks "A") → Positional Bias / Borderline Pair!** For batches of 10+ pairs, use our automated Web Workbench or `scripts/ai_most_cli.py` to compute exact **Mean Swap %** and **RawA %**.

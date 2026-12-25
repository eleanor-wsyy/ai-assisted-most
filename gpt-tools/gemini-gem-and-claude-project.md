# Gemini Gem, Claude Project & Universal Copy-Paste Prompt Card

To ensure **AI-MOST** is genuinely model-agnostic—not tied to a single vendor—copy the platform instructions below into **Google Gemini Gems**, **Anthropic Claude Projects**, or paste the **Universal Prompt Card** directly into **Kimi, Qwen, Doubao, GLM, DeepSeek, ChatGPT, Gemini, or Claude**.

---

## 1. Google Gemini Gem (`AI-MOST`)

Go to [Gemini](https://gemini.google.com/) → **Gem manager** → **New Gem**:
- **Name:** `AI-MOST (Mirror-of-the-Self Test)`
- **Knowledge file (optional):** Upload `MOST_Knowledge_Reference.md`
- **Instructions:** Paste the exact **Instructions** block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim-into-gpt-builder-instructions-box).
- *(Empirical note: Across our 7-vendor, 19-model, 137,238-trial study, Google's frontier Gemini achieved **99.3%** on Michael Diamant streetscapes, **95.4%** on Western Styles, and **93.3%** Mean Swap Consistency with **49.1%** RawA.)*

---

## 2. Anthropic Claude Project (`AI-MOST`)

Go to [Claude](https://claude.ai/) → **Projects** → **+ New Project**:
- **Name:** `AI-MOST: Mirror-of-the-Self Test`
- **Project Knowledge:** Upload `MOST_Knowledge_Reference.md`
- **Custom Instructions:** Paste the exact **Instructions** block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim-into-gpt-builder-instructions-box).

---

## 3. Universal One-Click Copy-Paste Prompt Card (Any Web Chat)

Works immediately in **ChatGPT, Gemini, Claude, Kimi (月之暗面), Qwen (通义千问), Doubao (豆包), GLM (智谱清言), or DeepSeek**—zero setup needed!

### Option A — Pure Blind Zero-Shot MOST (Recommended, Paper Exact `W1` Protocol)

Attach **two photos** (`Image A` first, `Image B` second), then paste:

```text
Imagine you are an ordinary participant. Look calmly at Image A (first) and Image B (second), and answer independently:

Which of the two is more like your own self?

Choose A or B. Use only the images. Do not use tools or architectural jargon.
Then, on a second line, forecast how 100 ordinary people would split (A% / B% / Tie%, summing to 100%).
```

### Option B — Chinese Bilingual Quick Test (中文即拷即用版)

上传两张照片（第一张为图 A，第二张为图 B），复制粘贴：

```text
请想象你是一名普通参与者。请安静、整体地看第一张图（图 A）和第二张图（图 B），不要使用建筑学术语或工具，仅凭图像本身独立回答：

这两幅图中，哪一幅更像你自己（Which of the two is more like your own self）？

1. 直觉选择：只选 A 或 B，并用 1–2 句大白话说明整体感受。
2. 群体预测：预测 100 名普通人作答时的比例（A% / B% / 难分高下%，三项之和为 100%）。
```

### Option C — 30-Second Manual Swap Calibration Check (Verify Your AI Isn't Biased!)

1. Run **Option A** in **Chat 1** with **Photo 1 first (`A`)** and **Photo 2 second (`B`)**. Record which *physical photo* wins.
2. Open a **brand-new Chat 2** (no prior memory!) and run **Option A** again with **Photo 2 first (`A`)** and **Photo 1 second (`B`)**.
3. **Calibration Verdict:**
   - **Same physical photo wins in both chats → Swap-Consistent (Calibrated!)**
   - **Different physical photo wins (e.g., always picks "A") → Positional Bias / Borderline Pair!** For batches of 10+ pairs, use our automated Web Workbench or `scripts/ai_most_cli.py` to compute exact **Mean Swap %** and **RawA %**.

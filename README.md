# AI-MOST: AI-Assisted Mirror-of-the-Self Test

> **Quick Links (Zero Install / 1-Click Download):**
> - **Download Standalone Agent Skill (`ai-most-skill.zip`, 19 KB):** https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip *(direct GitHub mirror: https://raw.githubusercontent.com/eleanor-wsyy/ai-assisted-most/main/public/downloads/ai-most-skill.zip — works in Antigravity, Claude Code, Codex, Cursor, OpenClaw; includes visual HTML card renderer & CLI)*
> - **Human MOST Experience (`#mirror` — Zero API Key, 7 Iconic Buildings + All 46 *The Nature of Order* Book Pairs):** https://eleanor-wsyy.github.io/ai-assisted-most/#mirror
> - **Skill Download & 7-Lab Study Exhibit (`#ai` — Zero API Key):** https://eleanor-wsyy.github.io/ai-assisted-most/#ai

Open-source skill, no-code AI tools, interactive companion exhibit, and blind swap-counterbalanced CLI accompanying:

> **From Analysis to Feeling: An AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty**  
> Bin Jiang and Shuyun Wang — LivableCityLAB, Thrust of Urban Governance and Design, The Hong Kong University of Science and Technology (Guangzhou)

Grounded in Christopher Alexander's *The Nature of Order* (2002–2005) and Bin Jiang's *Living Structure + AI* framework, **AI-MOST** lets researchers, architects, urban planners, and curious readers test and audit the Mirror-of-the-Self Test (MOST) across **any multimodal AI family** (GPT, Gemini, Claude, Kimi, Qwen, Doubao, GLM).

---

## Four Ways to Use and Test AI-MOST

| Audience | Tool | Setup | Location |
| --- | --- | --- | --- |
| **AI Coding Agents** (Antigravity, Claude Code, Codex, Cursor, OpenClaw) | **Standalone Agent Skill (`ai-most-skill.zip`, 19 KB)** | Unzip into `.agents/skills/` (or `.claude/skills/`) & drop 2 images (optional HTML visual card) | [Download ZIP](https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip) / [`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md) |
| **Zero-Install Browser Experience (100% No Key)** | **Interactive Companion Exhibit** (`#mirror` 46 book pairs + 7 iconic landmarks; `#ai` verified 7-lab `I07` audit & Skill download) | Open directly in browser (zero API key, zero CORS errors) | [Live Site](https://eleanor-wsyy.github.io/ai-assisted-most/) / `src/` |
| **Everyday Readers / Architects (Zero Coding)** | **ChatGPT Shared Project / Plugin**, **Gemini Skill / Gem**, **Claude Project**, or **Universal Prompt Card** (flagship models recommended) | 10–60 sec copy-paste (0 knowledge files) | [`gpt-tools/`](gpt-tools/README.md) |
| **Batch Research & Multi-Vendor Audits** | **Zero-Dependency Python CLI** (`o0/o1` swap-counterbalanced + `Mean Swap %` & `RawA %`) | Python 3.9+ stdlib only (zero `pip install`) | [`scripts/ai_most_cli.py`](scripts/ai_most_cli.py) |

---

## 1. Try Immediately Without Code (ChatGPT Shared Project / Plugin / Gemini / Claude / Kimi / Qwen)

- **ChatGPT Shared Project / Plugin (also compatible with Custom GPT):** Copy **only** the short, zero-theory Instructions block from [`gpt-tools/chatgpt-custom-gpt.md`](gpt-tools/chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim) with **NO Knowledge files attached** (Two-Track Zero-Contamination Rule: never upload [`gpt-tools/MOST_Knowledge_Reference.md`](gpt-tools/MOST_Knowledge_Reference.md) into a blind intuitive MOST project; reserve it strictly for a **separate** Paper Q&A or post-hoc `LS15` chat/project). *(Note: Use flagship multimodal models—lightweight free-tier models can drift toward novelty/individuality bias rather than living structure.)*
- **Gemini Skill / Gem, Claude Project, or Universal Web-Chat Prompt Card:** See [`gpt-tools/gemini-gem-and-claude-project.md`](gpt-tools/gemini-gem-and-claude-project.md) (English & Chinese, zero knowledge files).

**Quick Universal Prompt (attach Image A and Image B in any multimodal chat):**
```text
Imagine you are an ordinary participant. Look calmly at Image A (first) and Image B (second), and answer independently:

Which of the two is more like your own self?

Choose A or B. Use only the images. Do not use tools, architectural jargon, or building names.
Reply in 1–2 short plain lines: "Choice: A" (or "B") plus one short everyday sentence (<=15 words).
(Optional: add "PRED" if you also want a 1-line 100-person AI estimate as A X% | B Y% | Tie Z%.)
```

---

## 2. Download & Install the Standalone Agent Skill (`ai-most-skill.zip`, 19 KB)

1. **[Download standalone `ai-most-skill.zip` (19 KB)](https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip)** *(GitHub raw mirror: [`ai-most-skill.zip`](https://raw.githubusercontent.com/eleanor-wsyy/ai-assisted-most/main/public/downloads/ai-most-skill.zip))* — bundles `ai-most/SKILL.md`, `agents/openai.yaml`, `references/research-protocol.md`, the zero-dependency interactive HTML visual card renderer (`scripts/render_most_card.py`), and the swap-balanced Python CLI (`scripts/ai_most_cli.py`).
2. Unzip the `ai-most/` folder into your agent's skills directory (for example `.agents/skills/ai-most/`, `.claude/skills/ai-most/`, or `~/.codex/skills/ai-most/`) — or [download the full repository ZIP](https://github.com/eleanor-wsyy/ai-assisted-most/archive/refs/heads/main.zip) if you also want all 7 Iconic Building pairs and 46 book pairs offline.
3. Open **Antigravity, Claude Code, Codex, Cursor, or OpenClaw** (no API key required for in-chat evaluation), attach any two photos, and run:
   - English: `$ai-most Compare these two images with W1 (first = A, second = B).`
   - 中文：`$ai-most 用 W1 比较这两张图（第一张是 A，第二张是 B），先做直觉判断并预测 100 人分布。`
   - Built-in **Iconic Buildings Showcase (`I01–I07`)** (in full repo): `$ai-most Test built-in iconic pair I07 (1941 FDR vs. 2026 Obama) or I01 (MIT Great Dome vs. Simmons Hall) with W1.`

See [`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md) and [`references/research-protocol.md`](.agents/skills/ai-most/references/research-protocol.md) for all six verbatim `W1–W6` wordings and zero-contamination protocol rules.

---

## 3. Run the Interactive Web Workbench Locally (or Use Live GitHub Pages)

Try it immediately online at **https://eleanor-wsyy.github.io/ai-assisted-most/**, or run locally with Node.js 22+:

```sh
npm ci
npm run dev
```

- **`#mirror` (Human Experience — Zero API Key):** Calmly compare **7 Iconic Buildings (`I01–I07`)**, the **6-pair Classic Book Sample**, or **all 46 *The Nature of Order* Book Pairs (`A01–A16`, `B01–B30`)** yourself, and compare your selections with Alexander's book direction, Jiang (2025) Beautimeter 15 properties scores, and verified 7-lab results.
- **`#ai` (Multi-Vendor AI Workbench):**
  - **Custom 2-Photo Upload + Built-in Iconic Buildings (`I01–I07`):** Load any of 7 curated open-license landmark pairs (*MIT Dome vs. Simmons Hall*, *Harvard vs. Yale*, *Stanford vs. UChicago*, *UCLA vs. UCSD Geisel*, *Columbia vs. NYU*, *UW vs. Caltech*, *1941 FDR vs. 2026 Obama*) in one click—or upload any two of your own photos—and run automatic **dual-order swap-counterbalanced (`o0: A|B` + `o1: B|A`)** blind testing with live **Calibration Health (`Mean Swap %` and `RawA %`)**, optional `PRED` forecast, optional separate `LS15` 15 properties audit, and JSON export.
  - **1-Click Vendor Presets:** Preconfigured endpoints for **OpenAI GPT**, **Google Gemini**, **Moonshot Kimi**, **Alibaba Qwen**, **ByteDance Doubao**, and **Zhipu GLM** (API keys stay solely in browser memory).
  - **46 Built-in Alexander / Beautimeter Pairs (`A01–A16`, `B01–B30`):** Compare `SIM1`, `PRED`, `SIM30`, and `LS15` with CSV/JSON export.
- **Static Deployment (`npm run build`):** Configured with relative `base: './'` for instant GitHub Pages hosting.

---

## 4. Run Blind Swap-Counterbalanced Batches via Python CLI (Zero Dependencies)

Pure Python 3.9+ standard library—no `pip install` needed. Runs stateless `o0 (A|B)` and `o1 (B|A)` calls and prints a **Calibration Health** report (`Mean Swap %` and `RawA %`):

```bash
# Single pair on OpenAI GPT (reads OPENAI_API_KEY from environment):
python scripts/ai_most_cli.py --provider openai --model gpt-4o --pair imgA.jpg imgB.jpg --wording W1

# Single pair on Google Gemini (reads GEMINI_API_KEY):
python scripts/ai_most_cli.py --provider gemini --model gemini-2.5-flash --pair imgA.jpg imgB.jpg

# Run all 7 built-in Iconic Buildings pairs (14 blind swap-balanced trials) with Calibration Health report:
python scripts/ai_most_cli.py --provider openai --model gpt-4o --csv public/iconic_buildings/pairs.csv --out iconic_run.json

# Batch CSV (columns: pair_id,image_a,image_b) on Kimi / Qwen / Doubao / GLM / Anthropic / OpenAI-compatible:
python scripts/ai_most_cli.py --provider kimi --model kimi-k3.1-pro --csv pairs.csv --out results.json

# Verify pipeline & inspect calibrated prompt without making API calls:
python scripts/ai_most_cli.py --provider openai --model gpt-4o --pair imgA.jpg imgB.jpg --dry-run
```

---

## Key Scientific & Calibration Safeguards

1. **Ordinary-Participant Calibration Framing:** Every zero-shot intuitive prompt opens with *"Imagine you are an ordinary participant..."* (omitting this caused literal AI-agent inversion on Moonshot Kimi in pilot tests; prepending it restored 6/6 convergence).
2. **Calibration Health (`Mean Swap %` & `RawA %`):** Always verify swap consistency across reversed `o0/o1` orders and left-slot rate `RawA ≈ 50%` before trusting a new model endpoint.
3. **Intuition Before Analysis:** Keep zero-shot `MOST` (`SIM1` / `PRED`) strictly separated from analytical 15 properties scoring (`LS15`) and never substitute AI forecasts for real human surveys.

## 中文简明说明

本仓库配套江斌教授与王姝匀（香港科技大学（广州） 宜居城市实验室 LivableCityLAB）论文 *From Analysis to Feeling: An AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty*，提供四种面向不同读者的使用方式：

1. **在线网页工作台（无需安装，人类体验免 API Key）**：直接打开 https://eleanor-wsyy.github.io/ai-assisted-most/#mirror 即可安静体验 **7 组世界名校/总统图书馆地标** 与 **全部 46 对《秩序的本质》原图**；切换到 `#ai` 即可自由上传任意两张照片、自动执行正反序左右互换盲测并实时计算 **Calibration Health（`Swap %` / `RawA %`）**。
2. **免代码对话工具包（[`gpt-tools/`](gpt-tools/README.md)）**：可直接一键复制极简无理论指令到 **ChatGPT 共享项目（Projects）/ 插件**、**Google Gemini Skills / Gem**、**Claude Project**（严格遵循零污染双轨原则：盲测项目**零上传**知识库文件、默认仅输出 1–2 行，避免理论预置干扰；如需论文问答或事后 15 属性 `LS15` 分析请另开独立项目），也提供可直接粘贴进 **Kimi / 千问 / 豆包 / 智谱 / DeepSeek** 的通用校准提示词卡。
3. **跨平台 Agent Skill（[`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md)）**：支持 Codex、Claude Code、Antigravity、Cursor、OpenClaw，上传两张图即可在对话中运行校准后的 `W1–W6` MOST 测试。
4. **零依赖 Python 命令行（[`scripts/ai_most_cli.py`](scripts/ai_most_cli.py)）**：无须安装第三方包，一行命令即可在 GPT / Gemini / Claude / Kimi / Qwen / Doubao / GLM 上批量运行盲测并输出完整校准体检报告。

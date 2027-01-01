# AI-MOST: AI-Assisted Mirror-of-the-Self Test

> **Quick Links (Zero Install / 1-Click Download):**
> - **Download Standalone Agent Skill (`ai-most-skill.zip`, 7 KB — physically zero-contamination):** https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip *(direct GitHub mirror: https://raw.githubusercontent.com/eleanor-wsyy/ai-assisted-most/main/public/downloads/ai-most-skill.zip — works in Antigravity, Claude Code, Codex, Cursor, OpenClaw; bundles only theory-free `SKILL.md` & HTML visual card renderer)*
> - **Human MOST Experience (`#mirror` — Zero API Key, 7 Iconic Buildings + All 46 *The Nature of Order* Book Pairs):** https://eleanor-wsyy.github.io/ai-assisted-most/#mirror
> - **Skill Download & 7-Lab Study Exhibit (`#ai` — Zero API Key):** https://eleanor-wsyy.github.io/ai-assisted-most/#ai

Open-source skill, no-code AI tools, interactive companion exhibit, and blind swap-counterbalanced CLI accompanying:

> **AI-MOST: AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty**  
> Bin Jiang and Shuyun Wang — LivableCityLAB, Thrust of Urban Governance and Design, The Hong Kong University of Science and Technology (Guangzhou)

Grounded in Christopher Alexander's *The Nature of Order* (2002–2005) and Bin Jiang's *Living Structure + AI* framework, **AI-MOST** lets researchers, architects, urban planners, and curious readers test and audit the Mirror-of-the-Self Test (MOST) across **any multimodal AI family** (GPT, Gemini, Claude, Kimi, Qwen, Doubao, GLM).

---

## Four Ways to Use and Test AI-MOST

| Audience | Tool | Setup | Location |
| --- | --- | --- | --- |
| **AI Coding Agents** (Antigravity, Claude Code, Codex, Cursor, OpenClaw) | **Standalone Agent Skill (`ai-most-skill.zip`, 7 KB)** | Unzip into `.agents/skills/` (or `.claude/skills/`) & drop 2 images (zero theory files inside ZIP; optional HTML card) | [Download ZIP](https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip) / [`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md) |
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

## 2. Download & Install the Standalone Agent Skill (`ai-most-skill.zip`, 7 KB — Physically Zero-Contamination)

1. **[Download standalone `ai-most-skill.zip` (7 KB)](https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip)** *(GitHub raw mirror: [`ai-most-skill.zip`](https://raw.githubusercontent.com/eleanor-wsyy/ai-assisted-most/main/public/downloads/ai-most-skill.zip))* — bundles **only** three strictly theory-free files (`ai-most/SKILL.md`, `agents/openai.yaml`, and the zero-dependency HTML visual card renderer `scripts/render_most_card.py`). All architectural theory, 15 properties rubrics (`gpt-tools/MOST_Knowledge_Reference.md`), and the multi-mode batch CLI (`scripts/ai_most_cli.py`) are physically isolated outside the ZIP so even an agent that reads every file inside the archive stays 100% uncontaminated during blind `W1` judgment.
2. Unzip the `ai-most/` folder into your agent's skills directory (for example `.agents/skills/ai-most/`, `.claude/skills/ai-most/`, or `~/.codex/skills/ai-most/`) — or [download the full repository ZIP](https://github.com/eleanor-wsyy/ai-assisted-most/archive/refs/heads/main.zip) if you also want the CLI, 7 Iconic Building pairs, and 46 book pairs offline.
3. Open **Antigravity, Claude Code, Codex, Cursor, or OpenClaw** (no API key required for in-chat evaluation), attach any two photos, and run:
   - English: `$ai-most Compare these two images with W1 (first = A, second = B).`
   - 中文：`$ai-most 用 W1 比较这两张图（第一张是 A，第二张是 B），并在锁定判断后生成可视化对比卡。`

See [`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md) for the blind Skill rules, and use [`gpt-tools/MOST_Knowledge_Reference.md`](gpt-tools/MOST_Knowledge_Reference.md) strictly in a **separate** chat for paper background or post-hoc 15 properties (`LS15`) analysis.

---

## 3. Run the Interactive Companion Exhibit Locally (or Use Live GitHub Pages)

Try it immediately online at **https://eleanor-wsyy.github.io/ai-assisted-most/** (100% zero API key, bilingual `EN | 中文`), or run locally with Node.js 22+:

```sh
npm ci
npm run dev
```

- **`#mirror` (Human MOST Experience — Zero API Key):** Calmly compare **7 Iconic Buildings (`I01–I07`)**, the **6-pair Classic Book Sample**, or **all 46 *The Nature of Order* Book Pairs (`A01–A16`, `B01–B30`)** yourself, and compare your selections with Alexander's book direction, Jiang (2025) Beautimeter 15 properties scores, and verified 7-lab results.
- **`#ai` (Skill Download & 7-Lab Study Exhibit — Zero API Key):**
  - **1-Click Standalone Skill Download (`ai-most-skill.zip`, 7 KB):** Download the physically zero-contamination Agent Skill (`SKILL.md` + post-judgment HTML visual comparison card renderer `render_most_card.py`, with zero theory files bundled inside).
  - **Verified 7-Lab Flagship `I07` Dual-Order Audit Replay:** Inspect all 14 real blind `o0`/`o1` trials across all seven vendor flagships on *1941 FDR Library vs. 2026 Obama Center* (`13/14 = 92.9%` FDR, `6/7` swap-consistent, and exact slot-bias audit) without configuring any API key.
  - **7 Built-in Iconic Buildings (`I01–I07`) Preview & 1-Click Prompt Copy:** Preview *MIT Dome vs. Simmons Hall*, *Harvard vs. Yale*, *Stanford vs. UChicago*, *UCLA vs. UCSD Geisel*, *Columbia vs. NYU*, *UW vs. Caltech*, and *1941 FDR vs. 2026 Obama*, and copy the calibrated zero-theory prompt for any chat model. *(For automated `o0/o1` multi-vendor API batches on your own photos, use the standalone Agent Skill or `scripts/ai_most_cli.py` below—eliminating browser CORS errors.)*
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

本仓库配套江斌教授与王姝匀（香港科技大学（广州） 宜居城市实验室 LivableCityLAB）论文 *AI-MOST: AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty*，提供四种面向不同读者的使用方式：

1. **在线伴随展厅（无需安装，全程免 API Key、支持 `EN | 中文` 切换）**：直接打开 https://eleanor-wsyy.github.io/ai-assisted-most/#mirror 即可安静体验 **7 组世界名校/总统图书馆地标** 与 **全部 46 对《秩序的本质》原图**；切换到 `#ai` 可免 Key 查看论文 `I07`（1941 罗斯福 vs. 2026 奥巴马）7 家旗舰 14 次真实双序盲测实证展板（6/7 旗舰双序稳选 FDR，92.9%）、预览 7 组地标并一键下载独立 Skill。
2. **免代码对话工具包（[`gpt-tools/`](gpt-tools/README.md)）**：可直接一键复制极简无理论指令到 **ChatGPT 共享项目（Projects）/ 插件**、**Google Gemini Skills / Gem**、**Claude Project**（严格遵循零污染双轨原则：盲测项目**零上传**知识库文件、默认仅输出 1–2 行，避免理论预置干扰；如需论文问答或事后 15 属性 `LS15` 分析请另开独立项目；建议使用旗舰多模态模型），也提供可直接粘贴进 **Kimi / 千问 / 豆包 / 智谱 / DeepSeek** 的通用校准提示词卡。
3. **独立可下载物理零污染 Agent Skill（[下载 `ai-most-skill.zip`（7 KB）](https://eleanor-wsyy.github.io/ai-assisted-most/downloads/ai-most-skill.zip) / [`.agents/skills/ai-most/SKILL.md`](.agents/skills/ai-most/SKILL.md)）**：支持 Antigravity、Claude Code、Codex、Cursor、OpenClaw，仅打包纯盲测 `SKILL.md`、`openai.yaml` 与事后 HTML 视觉对比卡脚本（`render_most_card.py`），物理移除了所有理论参考文档与 15 属性列表，哪怕 AI 通读整个压缩包也 100% 零污染。
4. **零依赖 Python 命令行（[`scripts/ai_most_cli.py`](scripts/ai_most_cli.py)）**：无须安装第三方包，一行命令即可在 GPT / Gemini / Claude / Kimi / Qwen / Doubao / GLM 上批量运行自动双序互换（`o0/o1`）盲测并输出完整校准健康度（`Mean Swap %` / `RawA %`）报告。

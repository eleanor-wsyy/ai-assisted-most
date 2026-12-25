# No-Code AI-MOST Tools Pack (ChatGPT Shared Project / Plugin, Gemini Skill / Gem, Claude Project & Universal Prompt Card)

Companion interactive tools for the paper *"From Analysis to Feeling: An AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty"* (Bin Jiang & Shuyun Wang, LivableCityLAB, HKUST-GZ).

These tools allow **anyone interested—architects, urban planners, students, and general readers—to use and test the Mirror-of-the-Self Test (MOST)** in seconds with **zero programming**.

## Two-Track Zero-Contamination Rule (Read First!)

To stay 100% faithful to our paper's zero-shot experimental protocol (Section 3.3), keep intuitive MOST and analytical theory strictly separated:

1. **Track 1 — Blind Intuitive MOST (Default):** Upload **ZERO knowledge files** and paste **only** the short, zero-theory Instructions block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim). Replies stay crisp (**1–2 plain-text lines**) with no Alexander theory or 15 properties priming.
2. **Track 2 — Separate Paper Q&A or Post-Hoc Analytical (`LS15`):** Only *after* blind MOST is finished, open a **separate** chat or Project using [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md) for background Q&A or 15 properties (`LS15`) scoring—or run stateless `scripts/ai_most_cli.py --mode ls15` / Web Workbench `#ai`.

## Choose Your Tool

| User Type | Recommended Tool | Setup Time | File in This Folder |
| --- | --- | --- | --- |
| **ChatGPT users** (shareable project/link like Beautimeter) | **ChatGPT Shared Project / Plugin** *(also compatible with Custom GPT)* | 60 seconds (paste Instructions; **0 knowledge files**) | [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md) |
| **Google Gemini users** | **Gemini Skill / Gem (`AI-MOST`)** | 60 seconds (paste Instructions; **0 knowledge files**) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md) |
| **Anthropic Claude users** | **Claude Project (`AI-MOST`)** | 60 seconds (paste Instructions; **0 knowledge files**) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md) |
| **Kimi / Qwen / Doubao / GLM / Any Web Chat** | **Universal Copy-Paste Prompt Card** | 10 seconds (zero setup) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md#3-universal-one-click-copy-paste-prompt-card-any-web-chat) |
| **Separate Paper Q&A or Post-Hoc `LS15` Auditor** | **Separate Chat / Project** *(NEVER mix with blind MOST)* | Optional | [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md) |
| **Coding Agent Users** (Codex, Claude Code, Antigravity, Cursor, OpenClaw) | **Agent Skill (`$ai-most`)** | Already bundled | [`../.agents/skills/ai-most/SKILL.md`](../.agents/skills/ai-most/SKILL.md) |
| **Researchers running blind swap-balanced (`o0/o1`) batches** | **Web Workbench** or **Zero-Dependency Python CLI** | 1 minute | [`../scripts/ai_most_cli.py`](../scripts/ai_most_cli.py) & Web `#ai` |

## 60-Second Guide to Setting Up Your Blind ChatGPT Shared Project / Plugin

1. Open [ChatGPT](https://chatgpt.com/) → **Projects** → **+ New Project** (or **Plugins** / legacy **Explore GPTs → Configure**).
2. Copy **only** the ultra-short, zero-theory **Instructions** block from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md#6-instructions-copy-paste-verbatim).
3. Under **Project Files / Knowledge**, leave it **EMPTY (0 files uploaded)**. Do **NOT** attach `MOST_Knowledge_Reference.md` or any paper PDFs to a blind intuitive MOST project.
4. Keep **Web Search OFF**, **Canvas OFF**, **Image Generation OFF**, and **Code Interpreter OFF** so the model strictly follows `"Use only the two images. Do not use tools."` (native Vision handles uploaded photos automatically).
5. Share the Project / Plugin link—anyone who drops two photos immediately gets an uncontaminated **1–2 line** intuitive verdict.

> **Important Scientific Note:** A single chat turn gives a fast intuitive demonstration (`SIM1`, plus optional `PRED`). For rigorous research or publication testing, always check **Calibration Health** by running the same pair in **reversed left–right order (`o0: A|B` and `o1: B|A`) in two fresh, separate chats**—or automatically via our stateless Web Workbench (`#ai`) or `scripts/ai_most_cli.py`!

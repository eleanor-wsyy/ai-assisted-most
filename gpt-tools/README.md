# No-Code AI-MOST Tools Pack (ChatGPT Custom GPT, Gemini Gem, Claude Project & Universal Prompt Card)

Companion interactive tools for the paper *"From Analysis to Feeling: An AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty"* (Bin Jiang & Shuyun Wang, LivableCityLAB, HKUST-GZ).

These tools allow **anyone interested—architects, urban planners, students, and general readers—to use and test the Mirror-of-the-Self Test (MOST)** in seconds with **zero programming**.

## Choose Your Tool

| User Type | Recommended Tool | Setup Time | File in This Folder |
| --- | --- | --- | --- |
| **ChatGPT users** (publish a public shareable link like *Beautimeter*) | **Custom GPT (`AI-MOST`)** | 60 seconds (copy-paste into GPT Builder) | [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md) + [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md) |
| **Google Gemini users** | **Gemini Gem (`AI-MOST`)** | 60 seconds (paste into Gem Manager) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md) |
| **Anthropic Claude users** | **Claude Project (`AI-MOST`)** | 60 seconds (paste into Project Instructions) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md) |
| **Kimi / Qwen / Doubao / GLM / Any Web Chat** | **Universal Copy-Paste Prompt Card** | 10 seconds (zero setup) | [`gemini-gem-and-claude-project.md`](gemini-gem-and-claude-project.md#3-universal-one-click-copy-paste-prompt-card-any-web-chat) |
| **Coding Agent Users** (Codex, Claude Code, Antigravity, Cursor, OpenClaw) | **Agent Skill (`$ai-most`)** | Already bundled | [`../.agents/skills/ai-most/SKILL.md`](../.agents/skills/ai-most/SKILL.md) |
| **Researchers running blind swap-balanced (`o0/o1`) batches** | **Web Workbench** or **Zero-Dependency Python CLI** | 1 minute | [`../scripts/ai_most_cli.py`](../scripts/ai_most_cli.py) & Web `#ai` |

## 60-Second Guide to Publishing the Public ChatGPT Custom GPT

1. Open [ChatGPT](https://chatgpt.com/) → **Explore GPTs** → **+ Create** → switch to the **Configure** tab.
2. Copy **Name**, **Description**, **Instructions**, and **Conversation Starters** verbatim from [`chatgpt-custom-gpt.md`](chatgpt-custom-gpt.md).
3. Under **Knowledge**, optionally upload [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md).
4. Under **Capabilities**, keep **Web Search OFF**, **Canvas OFF**, **Image Generation OFF**, and **Code Interpreter OFF** so the GPT strictly follows `"Use only the images. Do not use tools."` (ChatGPT's native Vision handles uploaded photos automatically).
5. Click **Create / Share** → choose **Anyone with the link** (or **GPT Store**) and paste your live `https://chatgpt.com/g/...` URL into the paper and main `README.md`!

> **Important Scientific Note:** A single chat turn gives an intuitive demonstration (`SIM1` / `PRED`). For rigorous research or publication testing, always check **Calibration Health** by running the same pair in **reversed left–right order (`o0: A|B` and `o1: B|A`) in two fresh, separate chats**—or automatically via our Web Workbench or `scripts/ai_most_cli.py`!

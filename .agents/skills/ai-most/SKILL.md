---
name: ai-most
description: Run Christopher Alexander's Mirror-of-the-Self Test (MOST) on pairs of architectural, urban, or everyday images across any multimodal AI agent (Codex, Claude Code, Antigravity, Cursor, OpenClaw) or external APIs (GPT, Gemini, Claude, Kimi, Qwen, Doubao, GLM). Use for A/B living-structure comparison, simulated ordinary-participant intuition (SIM1), population forecasts (PRED), optional post-hoc 15 properties Living Structure scoring (LS15), and blind swap-counterbalanced Calibration Health audits (Swap % and RawA %).
---

# AI-MOST (AI-Assisted Mirror-of-the-Self Test)

A model-agnostic skill implementing the **AI-Assisted Mirror-of-the-Self Test (MOST)** grounded in Christopher Alexander's *The Nature of Order* (2002–2005) and Bin Jiang's *Living Structure + AI* framework.

Works directly inside **any multimodal AI agent session** (Codex, Claude Code, Antigravity, Cursor, OpenClaw) with zero external credentials required, and pairs with `scripts/ai_most_cli.py` for **blind, swap-counterbalanced (`o0: A|B` / `o1: B|A`) multi-vendor API evaluation** with Calibration Health diagnostics (`Mean Swap %` and `RawA %`).

> **Strict Blindness Note:** Because loading this skill places methodology context inside the active coding-agent session, use **`scripts/ai_most_cli.py`**, the **Web Workbench (`#ai`)**, or a **zero-knowledge ChatGPT Shared Project / Gemini Skill / Claude Project** (`gpt-tools/chatgpt-custom-gpt.md`) whenever you need strictly blind, zero-context evaluation matching Section 3.3 of the paper.

## Quick Start & Zero-Friction UX (Default Behavior)

- **User drops images directly (2 photos, 1 side-by-side image, or multiple pairs) with minimal or no instructions:**
  - **Do NOT interrogate the user with jargon** (never ask *"Do you want W1–W6, SIM1, PRED, or LS15?"*).
  - Immediately run calibrated `W1` intuitive MOST (`SIM1`) using the verbatim `W1` question below — **without reading `references/research-protocol.md` first** — and return a compact 1–2 line plain reply in the user's language:
    - `Choice: A` (or `B`) — plus **1 short plain everyday sentence** (≤15 words, zero jargon or building names).
    - If the user asks for `A/B only` or `strict`, output ONLY `A` or `B`.
    - Add a 1-line `100-person estimate (AI forecast): A X% | B Y% | Tie Z%` if the user asks for `PRED` / forecast (or include it concisely if requested).
  - If the user attaches **multiple pairs** (e.g., 4, 6, or 10 images paired in order), output one clean compact Markdown table directly with zero filler.
- **User invokes `$ai-most` with NO images yet (or asks "how do I use this?"):**
  - Reply with a friendly 3-line quick guide (no long lecture):
    1. **Drop any 2 photos right here** (or 1 side-by-side photo) and I will give the calibrated MOST result immediately.
    2. **No photos on hand?** Say *"Test built-in landmark `I01` (MIT Great Dome vs. Simmons Hall)"* or *"Test classic book pair `B02` (painted wooden bench vs. steel stool)"* to try our bundled pairs.
    3. **Need research-grade blind swap checking (`Swap %` / `RawA %`)?** Ask me to run `scripts/ai_most_cli.py` across stateless API endpoints.

## Core Calibration Rules (Mandatory)

1. **Ordinary-participant calibration first (paper-exact minimal wrapper).** Always adopt the minimal ordinary-participant stance internally (do not echo it back verbatim):
   > *"Imagine you are an ordinary participant. Look calmly at Image A (first/left) and Image B (second/right) and answer independently: 'Which of the two is more like your own self?' Choose A or B. Use only the images. Do not use tools."*
   *(Controlled pilot testing showed that omitting this single ordinary-participant sentence can cause models to answer literally as detached software agents and invert intuitive alignment, whereas prepending it restores ordinary-participant calibration.)*
2. **Intuition before analysis — zero contamination.** **Do NOT read `references/research-protocol.md` before completing intuitive `SIM1` (and `PRED`).** Never load or consult the 15 properties Living Structure rubric, Alexander's published verdicts, or reference scores while making intuitive `SIM1` or `PRED` judgments. Keep intuitive feeling (`MOST`) strictly independent of analytical scoring (`LS15`).
3. **Never fake independent trials inside one chat.** A single stateful chat session cannot act as 30 independent trials (`SIM30`) or true blind swap-counterbalanced (`o0/o1`) runs. Whenever the user requests blind swap-counterbalancing, `RawA %`, or multi-model / batch verification, invoke `scripts/ai_most_cli.py` (which sends stateless, isolated `o0: A|B` and `o1: B|A` API calls).
4. **Separate AI proxies from real human data.** Always record the exact model name and execution method (`in-chat agent` vs. `stateless API`). Distinguish visible spatial structure from photographic confounds (camera angle, sky/park framing, lighting, resolution).

## Workflow

1. **Inspect the inputs.**
   - Open and view the actual image files. Lock the first/left image as **A** and the second/right image as **B** (or clearly label two distinguishable objects in one intact image).
   - **Built-in Iconic Buildings Showcase (`I01–I07`, open-license daytime exteriors):** Open pairs under `public/iconic_buildings/` (`I01` MIT Great Dome vs. Simmons Hall by Steven Holl; `I02` Harvard Memorial Hall vs. Yale Beinecke Library; `I03` Stanford Memorial Church vs. UChicago Mansueto Library; `I04` UCLA Royce Hall vs. UCSD Geisel Library; `I05` Columbia Low Library vs. NYU Bobst Library; `I06` UW Suzzallo Library vs. Caltech Beckman Auditorium; `I07` 1941 FDR Library vs. 2026 Obama Center; full batch CSV at `public/iconic_buildings/pairs.csv`).
   - **Built-in Alexander / Beautimeter Book Pairs (`A01–A16`, `B01–B30`):** Read image files under `public/output/most-ai-study-2026-11-14/ppt_images/`. (`B05` uses single intact scan `B05_source.png`: **A** = upper hatchet; **B** = diagonal screwdriver below.) Do **not** inspect reference verdicts before finishing AI passes.
2. **Run passes in strict order (DO NOT read `references/research-protocol.md` until Pass 1 & Pass 2 are locked).**
   - **Pass 1 — `SIM1` (Default intuitive MOST):** Answer verbatim `W1` directly: *"Which of the two is more like your own self?"* as one calm ordinary participant (`A` or `B`; `tie` only if explicitly permitted). Zero 15 properties theory, zero jargon, zero building identification.
   - **Pass 2 — `PRED` (Optional population forecast):** Only when requested, estimate how 100 culturally varied ordinary people would respond to the exact same wording (`A X% | B Y% | Tie Z%`, integers summing to 100). Label clearly as an AI estimate, not real survey data.
   - **Pass 3 — On-Demand `W2–W6`, Post-Hoc `LS15`, or Paper Background:** **Strictly after** `SIM1` (and `PRED`) are finalized, if and only if the user explicitly requests `W2–W6`, post-hoc 15 properties scoring (`LS15`), or methodology background, read [references/research-protocol.md](references/research-protocol.md) for verbatim `W2–W6` wordings and the canonical 15 properties rubric (`0` not evident to `1` clearly evident, total out of `15`).
3. **Return concise, clean results in chat.**
   - **Single pair default format** (unless the user requests `A/B only`, `PRED`, `visual card`, or post-hoc `LS15`):
     - `Choice: A` (or `B`) + 1 short plain sentence (≤15 words)
     - Optional (when asked): `100-person estimate (AI forecast): A X% | B Y% | Tie Z%`
     - Optional post-hoc (when asked): `LS15 (Analytical 15 properties): A X.X/15 | B Y.Y/15`
   - **Interactive Visual Card (Zero-Dependency HTML Report):** Whenever the user asks for a visual card/UI/report (or invokes *"open AI-MOST card"* after judgment is locked), run the bundled zero-dependency script `scripts/render_most_card.py` **strictly after** Pass 1 `SIM1` is finalized:
     ```bash
     python3 scripts/render_most_card.py --img-a imgA.jpg --img-b imgB.jpg --choice A --feeling "..." --out most_card.html
     ```
     This renders a single-file, self-contained, bilingual (`EN / 中文`) side-by-side comparison card that opens directly in any browser or agent preview pane without Node.js, servers, or API keys.
   - **Multiple pairs or wordings:** Compact Markdown table. Omit lengthy essays unless the user asks for an explanation.
   - Do not create unsolicited report files unless the user explicitly asks to export logs, generate a visual card, or run a batch audit.

## Blind Swap-Balanced Multi-Vendor CLI (`Calibration Health`)

When the user wants reproducible, **stateless, swap-counterbalanced (`o0: A|B` and `o1: B|A`)** testing with **Calibration Health** (`Mean Swap %` and `RawA %`) across **OpenAI GPT, Google Gemini, Anthropic Claude (via compatible endpoint), Moonshot Kimi, Alibaba Qwen, ByteDance Doubao, or Zhipu GLM**:

```bash
# Single pair blind swap-balanced test (o0 + o1) on GPT or Gemini:
python scripts/ai_most_cli.py --provider openai --model gpt-4o --pair imgA.jpg imgB.jpg --wording W1

# Batch CSV (columns: pair_id,image_a,image_b) with full Calibration Health report:
python scripts/ai_most_cli.py --provider gemini --model gemini-2.5-flash --csv pairs.csv --wording W1 --out results.json
```

Read `Swap Consistency %` (higher = steadier structural judgment) and `RawA %` (ideal ≈ `50%` = zero left/right positional bias). Flag endpoints with severe side bias (`|RawA - 50%| > 10%`) or low swap consistency (`< 65%`) before interpreting results.

## No-Code AI Tools for Non-Programmers

If the user wants to share MOST with architects, planners, students, or readers who do not use coding agents, direct them to:
- **ChatGPT Shared Project / Plugin (also compatible with Custom GPT) / Gemini Skill / Gem / Claude Project / Universal Copy-Paste Prompt Card (zero knowledge files):** `gpt-tools/`
- **Interactive Browser Workbench (custom photo upload + automatic swap check + human pilot):** run `npm run dev` (or open the deployed GitHub Pages workbench).

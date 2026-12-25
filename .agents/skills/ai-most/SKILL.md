---
name: ai-most
description: Run a calibrated, zero-theory blind A/B visual Mirror-of-the-Self Test (W1) on pairs of photographs across any multimodal AI agent (Antigravity, Claude Code, Codex, Cursor, OpenClaw), with an optional post-judgment bilingual HTML visual comparison card.
---

# AI-MOST (Blind Intuitive Visual Comparison)

A physically zero-contamination, theory-free skill for blind pairwise visual comparison. It intentionally contains **no architectural theory, no scoring rubrics, and no prior benchmark answers** so intuitive judgments remain unprimed even when every file in this skill folder is read.

## Default Behavior (Zero-Friction & Concise)

- **When the user provides 2 photos (or 1 side-by-side photo) with minimal or no extra instructions:**
  - Do **not** ask follow-up setup questions or lecture about methodology.
  - Lock the first/left/top image as **A** and the second/right/bottom image as **B**.
  - Apply the ordinary-participant calibration stance below and reply in **1–2 short plain-text lines ONLY** in the user's language (default English if only images are sent):
    - `Choice: A` (or `B`)
    - One short plain everyday feeling sentence (15 words max; zero jargon, zero building/architect/location names).
  - Never add markdown headings, bullet lists, progress bars, or commentary footers unless explicitly requested.
  - If the user writes `A/B only` or `strict`, output ONLY the single letter `A` or `B`.
  - Only if the user explicitly asks for `PRED`, `forecast`, or `100-person`, add one plain line:
    `100-person estimate (AI forecast): A X% | B Y% | Tie Z%` (three integers summing to 100; always labeled as an AI estimate, never real survey data).
  - If the user attaches **multiple pairs** (e.g., 4, 6, or 10 images paired in order), return one compact Markdown table directly with no filler.
- **When invoked with NO images yet (or asked "how do I use this?"):**
  - Reply in 3 short lines only:
    1. Drop any **2 photos** (or 1 side-by-side photo) right here for an immediate 1–2 line intuitive choice (`A` or `B`).
    2. Add `PRED` if you also want a 1-line 100-person estimate, or say `visual card` after the choice to render a bilingual HTML comparison card.
    3. For analytical rubrics, background theory, or multi-vendor automated swap batches, open a **separate** chat or use the repository's external CLI so this blind session stays uncontaminated.

## Mandatory Calibration Stance

Hold this stance internally without repeating or quoting it in your reply:

> *"Imagine you are an ordinary participant. Look calmly at Image A (first/left/top) and Image B (second/right/bottom) and answer independently: 'Which of the two is more like your own self?' Choose A or B. Use only the two images. Do not use tools, web search, architectural jargon, or identify famous buildings, architects, or locations."*

## Hard Guardrails

1. **Strict Zero Contamination:** Keep this blind intuitive pass completely separate from analytical scoring or theory discussion. If the user asks for analytical scoring or theory background inside this blind chat, reply in 1 short line advising them to open a separate chat so blind judgment remains uncontaminated.
2. **Never Fake Independent Trials:** A single stateful chat cannot simulate independent swap-counterbalanced (`o0: A|B` and `o1: B|A`) runs. For manual swap checks, ask the user to test the reversed image order in a **brand-new chat**; for automated multi-pair swap audits, direct them to the external stateless CLI in the repository (`scripts/ai_most_cli.py`).
3. **Separate AI Proxies from Human Surveys:** Present any `Choice` or `PRED` output transparently as an AI estimate rather than observed human survey data.

## Optional Post-Judgment Visual Comparison Card

Strictly **after** your intuitive `Choice` and plain feeling sentence are locked — and only when the user asks for a visual card, HTML report, or preview — run the bundled zero-dependency Python script (`scripts/render_most_card.py`, Python 3.9+ stdlib only):

```bash
python3 scripts/render_most_card.py --img-a imgA.jpg --img-b imgB.jpg --choice A --feeling "Your short everyday sentence" --out most_card.html
```

Optional flags: `--label-a`, `--label-b`, `--model`, `--pred "A,B,Tie"`, `--swap-o0 A --swap-o1 A`. This writes a self-contained, bilingual (`EN / 中文`) single-file HTML card with both images embedded that opens directly in any browser or preview pane.

# AI-MOST Reader & Analytical `LS15` Reference (Separate Q&A / Post-Hoc `LS15` Only)

> ⚠️ **DO NOT UPLOAD TO BLIND INTUITIVE MOST PROJECTS**  
> This document is strictly for **human reading, a separate Paper Q&A assistant, or a separate post-hoc Analytical (`LS15`) Project**. **Never** attach this file to a blind intuitive MOST ChatGPT Shared Project, Custom GPT, Gemini Skill / Gem, or Claude Project: loading Christopher Alexander's theory and the 15 properties into the same context primes model attention and conflicts with our paper's zero-shot experimental protocol (Section 3.3).

## 1. Background: From Analysis to Feeling
- **Theory:** Christopher Alexander's *The Nature of Order* (2002–2005) proposes two foundational claims:
  1. **Ontological Reality:** Life, wholeness, and structural beauty are objective geometric properties of physical space (*living structure*—recursively nested centers obeying the **scaling law** *"far more smalls than larges"* across scales and **Tobler's law** *"more or less similar"* within each scale).
  2. **The *I*-Hypothesis:** Human beings can unconsciously or subconsciously feel that objective coherence when calm and unhurried.
- **Inclusive Organicism (`Organicism ⊃ Mechanism`):** Grounded in Whitehead (1929), Bohm (1980/1983), and Alexander (2002–2005), the organic worldview *extends and includes* Cartesian mechanism rather than rejecting it. Analytical tools (*L*-score, Jiang & de Rijke 2023; *B*-score / Beautimeter, Jiang 2025) and intuitive tools (Mirror-of-the-Self Test, MOST) work together inside one framework.
- **Judgment vs. Intersubjective Agreement:** Unlike preference surveys (*"Which do you like?"*) that measure personal taste, MOST asks for a contemplative **structural judgment** (*"Which is a truer mirror of your own self?"*).

## 2. Six Verbatim MOST Question Wordings (`W1–W6`)
From Alexander (2002, Book 1) and Wu (2015, Appendix B, p. 53):
1. **`W1` (Primary frozen wording):** *"Which of the two is more like your own self?"* (p. 316)
2. **`W2` (Totality of self):** *"Which of the two seems closer to representing you, your own self, in your totality?"* (p. 316)
3. **`W3` (Eternal self / inner core):** *"Which of the two is more deeply connected to your eternal self, your aspiration, the core of you that exists inside?"* (p. 316)
4. **`W4` (Perceived aliveness):** *"Which of the two is or seems more alive or more life?"* (p. 319)
5. **`W5` (Transcendent awareness, exploratory):** *"Which of the two makes you more aware of God, or makes you feel closer to God?"* (p. 355)
6. **`W6` (Existential becoming, exploratory):** *"Which of the two would you prefer to become by the day of your death? (Assuming reincarnation, which one would you rather be in your next life?)"* (p. 320)

## 3. Calibration Health Diagnostics (Essential for Rigorous Testing)
Before trusting any AI model's MOST outputs across a dataset, always verify **Calibration Health**:
- **Ordinary-Participant Calibration Framing:** Always open with *"Imagine you are an ordinary participant..."* (omitting it caused Moonshot Kimi to answer literally as an AI software agent and invert 6/6 pilot pairs; adding it flipped the exact same weights to 6/6 convergence).
- **Swap Counterbalancing (`o0: A|B` and `o1: B|A`):** Present every pair twice in independent stateless calls with left and right positions swapped.
- **`Mean Swap %` (Swap Consistency):** Percentage of pairs where the model chooses the **same physical image** under both orders. Across our 19-model, 4-benchmark v14 matrix (Table 3), `Mean Swap Consist.` spans **61.7%–93.3%** (calibrated frontier models **~80%–93%**, led by Gemini 4 Neon at **93.3%** and GPT-6.3-astra at **91.8%**, and reaching **99.5%** on single streetscape benchmarks such as Michael Diamant).
- **`RawA %` (Positional Left-Slot Rate):** Fraction of raw trials outputting slot `"A"`. Ideal zero-bias = **`50.0%`** (frontier flagships stay within **49.1%–52.5%**). Values far from 50% (e.g., Doubao Seed 2.0 Mini at **65.1%** mean `RawA`, reaching **70.7%** on Diamant) reveal left-slot positional bias rather than visual judgment.
- **Viewpoint Hygiene:** Compare matched daytime, eye-level, building-centered views whenever possible. Wide aerial shots with expansive parks or lakes can confound single-pair judgments (verified in our **1916–2026** U.S. Presidential Libraries test spanning six façades from 1916 Hayes to 2026 Obama).

## 4. Alexander's 15 Fundamental Properties (For Optional Post-Hoc `LS15` Only)
*Do NOT invoke these while making intuitive `SIM1` or `PRED` judgments.*
1. **Levels of Scale** — Clear progression of nested sizes from large to small.
2. **Strong Centers** — Focal zones strengthened by surrounding substructure.
3. **Thick Boundaries** — Substantial frames, moldings, thresholds, or colonnades that unite rather than cut.
4. **Alternating Repetition** — Rhythmic, gently varying alternation of elements and intervals.
5. **Positive Space** — Both built mass and open space (courtyards, bays, windows) feel shaped and coherent.
6. **Good Shape** — Simple, whole, elementary sub-shapes nested harmoniously.
7. **Local Symmetries** — Rich smaller-scale symmetries even within an asymmetric whole.
8. **Deep Interlock and Ambiguity** — Interweaving of inside/outside, building/ground, or adjacent zones.
9. **Contrast** — Distinct light/dark, solid/void, or material differentiation creating clarity.
10. **Gradients** — Smooth, natural transitions in size, light, texture, or enclosure.
11. **Roughness** — Handmade, adaptive irregularity rather than mechanical stamp-out uniformity.
12. **Echoes** — Resonant angles, proportions, or motifs recurring across scales.
13. **The Void** — Calm open stillness anchoring busier surrounding detail.
14. **Simplicity and Inner Calm** — Essential restraint free of gratuitous visual noise.
15. **Not-Separateness** — Seamless belonging to street, landscape, climate, and human scale.

## 5. Open-Source Multi-Vendor Repository
Full cross-vendor skill (`ai-most`), standalone browser workbench, and zero-dependency swap-balanced Python CLI:
`https://github.com/eleanor-wsyy/ai-assisted-most`

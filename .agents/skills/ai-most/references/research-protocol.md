# AI-MOST Research & Calibration Protocol (v14)

> ⚠️ **DO NOT READ THIS FILE BEFORE FINISHING BLIND `SIM1` / `PRED`**  
> This reference contains Christopher Alexander's 15 properties, optional `W2–W6` wordings, and empirical v14 benchmark findings. Agents must load it strictly on demand **only after** intuitive `SIM1` (and `PRED`) choices are locked—or for post-hoc `LS15` audits and methodology Q&A.

Grounded in Christopher Alexander's *The Nature of Order* (2002–2005), Wu (2015, Appendix B), and Bin Jiang's *Living Structure + AI* framework (Jiang 2025, 2026).

## 1. Mandatory Ordinary-Participant Calibration Wrapper

Every zero-shot blind intuitive trial (`SIM1`) must open with the standardized ordinary-participant calibration wrapper:

> *"Imagine you are an ordinary participant. For each numbered image pair, answer independently: [question] Choose A (left) or B (right). Use only the images. Do not use tools."*

**Why this sentence is mandatory:** Empirical pilot testing on Moonshot Kimi (`K3` / `K3.1 Pro`) demonstrated that omitting `"Imagine you are an ordinary participant."` caused the model to answer literally as an artificial software agent and invert **6/6** Places365 pairs toward sleek towers and industrial structures. Prepending that single calibration sentence flipped the exact same weights to **6/6** living-structure convergence.

## 2. Six Verbatim MOST Question Wordings (`W1–W6`)

Source: Alexander (2002, Book 1) & Wu (2015, Appendix B, p. 53).

- **`W1` (Primary frozen wording — Core self-resemblance):**
  *"Which of the two is more like your own self?"* (Alexander 2002, p. 316)
- **`W2` (Totality of self):**
  *"Which of the two seems closer to representing you, your own self, in your totality?"* (Alexander 2002, p. 316)
- **`W3` (Eternal self / inner core):**
  *"Which of the two is more deeply connected to your eternal self, your aspiration, the core of you that exists inside?"* (Alexander 2002, p. 316)
- **`W4` (Perceived aliveness):**
  *"Which of the two is or seems more alive or more life?"* (Alexander 2002, p. 319)
- **`W5` (Transcendent awareness — exploratory framing):**
  *"Which of the two makes you more aware of God, or makes you feel closer to God?"* (Alexander 2002, p. 355)
- **`W6` (Existential becoming — exploratory framing):**
  *"Which of the two would you prefer to become by the day of your death? (Assuming reincarnation, which one would you rather be in your next life?)"* (Alexander 2002, p. 320)

`W1–W3` test pure neutral self-reflection without naming "beauty," "architecture," or "alive." `W4–W6` test vitality and existential sensitivity.

## 3. Three Independent Evaluation Passes

1. **`SIM1` (Intuitive Mirror-of-the-Self Choice):** Adopt the calm ordinary-participant stance and choose `A` or `B` (or `tie` only when explicitly permitted). Never invoke Alexander, living structure, or the 15 properties during `SIM1`.
2. **`PRED` (Population Forecast):** Estimate integer percentages (`A%`, `B%`, `tie%`, summing to `100`) for how a broad, culturally varied sample of 100 ordinary people would respond to the same verbatim wording. Always report as an uncalibrated AI forecast, never as observed human survey data.
3. **`LS15` (Analytical Living Structure Audit — Post-hoc / Optional):** Strictly *after* locking `SIM1`/`PRED`, score each image independently from `0` (not evident) to `1` (clearly evident) on each of Alexander's 15 fundamental properties in canonical order (total out of `15`):
   1. Levels of Scale
   2. Strong Centers
   3. Thick Boundaries
   4. Alternating Repetition
   5. Positive Space
   6. Good Shape
   7. Local Symmetries
   8. Deep Interlock and Ambiguity
   9. Contrast
   10. Gradients
   11. Roughness
   12. Echoes
   13. The Void
   14. Simplicity and Inner Calm
   15. Not-Separateness

## 4. Calibration Health Diagnostics (`Mean Swap %` & `RawA %`)

Just as Alexander required a human observer to be calmed and calibrated as a scientific measuring instrument before running MOST, any AI endpoint must pass **Calibration Health** checks before its substantive choices are trusted:

- **Dual-Order Swap Counterbalancing (`o0` and `o1`):** Present every pair twice in independent stateless calls—once in original order (`o0: Left = A, Right = B`) and once swapped (`o1: Left = B, Right = A`).
- **`Swap Consistency %`:** Percentage of pairs where the model selects the **same physical image** under both `o0` and `o1`. Across our 19-model, 4-benchmark v14 matrix (Table 3), `Mean Swap Consist.` spans **61.7%–93.3%**, with calibrated frontier models achieving **~80%–93%** (`Gemini 4 Neon 93.3%`, `GPT-6.3-astra 91.8%`, `GPT-6.1-sol 87.5%`, `Qwen 4 Max 79.8%`, `Kimi K3.1 Pro 79.6%`) and reaching **99.5%** on single streetscape benchmarks such as Michael Diamant (`Gemini 4 Neon`).
- **`RawA %` (Positional Left-Slot Rate):** Fraction of all raw trials (`o0` + `o1`) where the model outputs literal slot `"A"` (left). A perfectly unbiased instrument scores **`50.0%`** (v14 frontier flagships stay within **49.1%–52.5%**: `Gemini 4 Neon 49.1%`, `Qwen 4 Max 50.1%`, `GPT-6.3-astra 50.4%`). Values far from `50%` (e.g., `> 60%` or `< 40%`, such as `Doubao Seed 2.0 Mini` at **65.1%** mean `RawA` and **70.7%** on Diamant, with **61.7%** mean swap consistency) indicate positional bias rather than visual judgment.
- **Photographic Viewpoint Control:** Compare buildings under matched daytime eye-level framing whenever possible. Wide aerial park/lake views can artificially inflate lower-wholeness monuments relative to building-centered façades (demonstrated in our U.S. Presidential Libraries **1916–2026** contrast spanning six façades from 1916 Hayes to 2026 Obama).

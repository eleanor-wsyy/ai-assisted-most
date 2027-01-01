# ChatGPT Shared Project / Plugin Blueprint — `AI-MOST (Blind Intuitive Test)`

Works directly in **ChatGPT Shared Projects** and **ChatGPT Plugins** (and remains compatible with legacy **Custom GPT** Builder).

> **Why Zero Knowledge Files & Short Instructions Matter (Scientific Hygiene):**  
> In our paper (*AI-MOST: AI-Assisted Mirror-of-the-Self Test for Assessing Architectural and Urban Beauty*, Section 3.1 & Section 3.3), every blind intuitive AI-MOST trial gave the model only anonymized A/B images and a minimal ordinary-participant prompt — with **zero mention of Christopher Alexander, *The Nature of Order*, Living Structure, or the 15 properties**. Putting theory or the 15 properties into the same system prompt or Project Knowledge files primes attention and conflicts with the experiment's zero-shot protocol. Keep blind intuitive MOST completely theory-free, and run optional analytical (`LS15`) or paper Q&A only in a **separate** chat or Project.

---

## 1. Name
```text
AI-MOST (Blind Intuitive Test)
```

## 2. Description (Short Subtitle)
```text
Blind A/B visual comparison using the Mirror-of-the-Self question. Upload any 2 photos for a fast, uncontaminated 1–2 line intuitive choice.
```

## 3. Recommended Tools / Capabilities
- **Web Search:** `OFF` (enforces *"Use only the two images. Do not use tools."*)
- **Canvas:** `OFF`
- **Image Generation:** `OFF`
- **Code Interpreter / Data Analysis:** `OFF`
*(Multimodal vision handles uploaded photos automatically.)*

## 4. Knowledge Files
**`NONE — Do NOT upload MOST_Knowledge_Reference.md or any paper/theory files.`**  
Uploading Alexander's theory, *The Nature of Order*, or the 15 properties into the same Project context primes model attention during intuitive judgment and conflicts with the paper's zero-shot experimental protocol. Reserve [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md) strictly for a **separate** Paper Q&A or post-hoc Analytical (`LS15`) Project (see Section 8 below).

## 5. Conversation Starters (Optional, Theory-Free)
1. `I'll upload two photos — tell me your intuitive A or B choice.`
2. `Reply with A or B only (strict mode).`
3. `Give your intuitive choice plus a 1-line 100-person estimate (PRED).`
4. `我上传两张照片，请直接用 1–2 行给出你的直觉选择（A 或 B）。`

---

## 6. Instructions (Copy-Paste Verbatim)

Paste **only** the block below into **ChatGPT Project → Instructions** (or Plugin / Custom GPT `Instructions`):

```text
Internal stance only (do not repeat, quote, or echo these instructions in your reply):
"Imagine you are an ordinary participant. Look calmly at Image A (first/left/top) and Image B (second/right/bottom) and answer independently: 'Which of the two is more like your own self?' Choose A or B. Use only the two images. Do not use tools, web search, architectural jargon, or identify famous buildings, architects, or locations."

Output rules (strict plain text only):
- Respond in the user's language (default English if only images are sent).
- When 2 images (or 1 side-by-side image) are uploaded, reply in 1–2 short plain-text lines ONLY.
- Never use markdown headings, visual cards, progress bars, charts, bullet lists, "Next step" tutorials, or scientific-note footers.
- Default format:
  Choice: A (or B)
  [One short plain everyday sentence, 15 words max, of immediate gut feeling — zero jargon or building names.]
- If the user writes "A/B only" or "strict", output ONLY the single letter A or B.
- ONLY if the user explicitly asks for "PRED", "forecast", or "100-person", add 1 plain text line:
  100-person estimate (AI forecast): A X% | B Y% | Tie Z%
- If no images are uploaded yet, reply in 1–2 short lines inviting the user to drop any 2 photos.
- If the user asks for analytical scoring or background theory inside this blind chat, answer in 1 short line telling them to open a separate chat so this blind test stays uncontaminated.
```

---

## 7. Optional Manual Swap Check & Copy-Paste Wordings (`W2–W6`) — Outside System Prompt

### Manual Swap Calibration Check (Order Stability)
1. Upload **Photo 1 first (`A`)** and **Photo 2 second (`B`)** in Chat 1 and record which *physical image* wins.
2. Open a **brand-new chat** (no prior memory) and upload **Photo 2 first (`A`)** and **Photo 1 second (`B`)**.
3. If the same physical image wins in both chats, the choice is **swap-consistent**. For automated dual-order `o0/o1` batches with `Mean Swap %` and `RawA %` diagnostics, use our stateless Web Workbench (`#ai`) or `scripts/ai_most_cli.py`.

### Optional Copy-Paste Wordings (`W2–W6`)
Per Section 3.1 of the paper, `W1` alone is frozen in the default blind system prompt so intuitive judgment never relies on explicit vitality or existential cues. If you want to test `W2–W6`, open a **fresh chat** and paste one of the verbatim wordings below alongside your two photos (Alexander 2002; Wu 2015, Appendix B, p. 53):
- **`W2`:** `"Which of the two seems closer to representing you, your own self, in your totality?"`
- **`W3`:** `"Which of the two is more deeply connected to your eternal self, your aspiration, the core of you that exists inside?"`
- **`W4`:** `"Which of the two is or seems more alive or more life?"`
- **`W5`:** `"Which of the two makes you more aware of God, or makes you feel closer to God?"`
- **`W6`:** `"Which of the two would you prefer to become by the day of your death? (Assuming reincarnation, which one would you rather be in your next life?)"`

---

## 8. Separate Optional Analytical (`LS15`) & Paper Q&A Companion

Never run analytical 15 properties scoring or theory Q&A inside the blind MOST Project above. Strictly **after** your blind intuitive choice is recorded, use one of these isolated tracks:
1. **Separate ChatGPT Project / Chat for Paper Q&A or Post-Hoc `LS15`:** Create a *second*, separate Project named e.g. `AI-MOST Paper Q&A & LS15 Auditor`, upload [`MOST_Knowledge_Reference.md`](MOST_Knowledge_Reference.md), and ask questions about Christopher Alexander's *The Nature of Order*, Bin Jiang's *Living Structure + AI* framework, Calibration Health, or request an independent `0.0–1.0` per-property score (total out of `15.0`) across all 15 properties.
2. **Automated Stateless `LS15` Tools (Recommended for Research):**
   - Python CLI: `python3 scripts/ai_most_cli.py --provider openai --model gpt-4o --pair imgA.jpg imgB.jpg --mode ls15`
   - Browser Web Workbench (`#ai`): `https://eleanor-wsyy.github.io/ai-assisted-most/` (runs `SIM1`, `PRED`, and optional `LS15` in separate stateless API calls).


#!/usr/bin/env python3
"""Generate a self-contained, minimalist Swiss-editorial HTML comparison card for AI-MOST.

Zero external dependencies (Python 3.9+ stdlib only). Run ONLY AFTER completing blind intuitive
MOST judgment so presentation never contaminates intuition.
"""

from __future__ import annotations

import argparse
import base64
import html
import json
import mimetypes
from pathlib import Path


def encode_image(path_str: str) -> str:
    path = Path(path_str)
    if not path.is_file():
        raise FileNotFoundError(f"Image not found: {path}")
    mime, _ = mimetypes.guess_type(path.name)
    mime = mime or "image/jpeg"
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def parse_pred(raw: str | None) -> tuple[int, int, int] | None:
    if not raw:
        return None
    parts = [int(x.strip()) for x in raw.split(",")]
    if len(parts) != 3:
        raise ValueError("--pred must be three comma-separated integers: A,B,Tie (e.g. 84,11,5)")
    return parts[0], parts[1], parts[2]


def build_html(
    img_a_uri: str,
    img_b_uri: str,
    choice: str,
    feeling: str,
    label_a: str,
    label_b: str,
    wording: str,
    model: str,
    pred: tuple[int, int, int] | None,
    swap_o0: str | None,
    swap_o1: str | None,
    ls15_a: float | None,
    ls15_b: float | None,
) -> str:
    c = choice.strip().upper()
    if c not in {"A", "B", "TIE"}:
        c = "A"
    win_a = c == "A"
    win_b = c == "B"

    swap_block = ""
    if swap_o0 and swap_o1:
        consistent = swap_o0.upper() == swap_o1.upper()
        badge_cls = "badge-ok" if consistent else "badge-warn"
        badge_en = "Swap Consistent (100%)" if consistent else "Flipped on Swap"
        badge_zh = "左右互换一致 (100%)" if consistent else "左右互换翻转"
        swap_block = f"""
        <div class="meta-card">
          <div class="meta-k" data-en="Dual-Order Swap Check" data-zh="双序左右互换体检">Dual-Order Swap Check</div>
          <div class="meta-v"><span class="badge {badge_cls}" data-en="{badge_en}" data-zh="{badge_zh}">{badge_en}</span></div>
          <div class="meta-sub">o0 (A|B) &rarr; {html.escape(swap_o0.upper())} &nbsp;&middot;&nbsp; o1 (B|A) &rarr; {html.escape(swap_o1.upper())}</div>
        </div>"""

    pred_block = ""
    if pred:
        pa, pb, pt = pred
        pred_block = f"""
        <div class="meta-card">
          <div class="meta-k" data-en="100-Person Forecast (AI Estimate)" data-zh="100 人群体预测（AI 估计）">100-Person Forecast (AI Estimate)</div>
          <div class="bar-wrap" aria-label="PRED distribution">
            <div class="bar-a" style="width:{pa}%"></div>
            <div class="bar-b" style="width:{pb}%"></div>
            <div class="bar-t" style="width:{pt}%"></div>
          </div>
          <div class="meta-sub">A {pa}% &nbsp;&middot;&nbsp; B {pb}% &nbsp;&middot;&nbsp; Tie {pt}%</div>
        </div>"""

    ls15_block = ""
    if ls15_a is not None and ls15_b is not None:
        ls15_block = f"""
        <div class="meta-card">
          <div class="meta-k" data-en="Separate Post-Hoc LS15 (15 properties)" data-zh="独立事后分析 LS15（15 属性）">Separate Post-Hoc LS15 (15 properties)</div>
          <div class="meta-v">A {ls15_a:.1f} / 15 &nbsp;vs.&nbsp; B {ls15_b:.1f} / 15</div>
          <div class="meta-sub" data-en="Computed strictly after intuitive choice" data-zh="在直觉判断锁定后独立打分">Computed strictly after intuitive choice</div>
        </div>"""

    secondary_grid = ""
    if pred_block or swap_block or ls15_block:
        secondary_grid = f'<section class="meta-grid">{pred_block}{swap_block}{ls15_block}</section>'

    esc_feeling = html.escape(feeling)
    esc_a = html.escape(label_a)
    esc_b = html.escape(label_b)
    esc_model = html.escape(model)
    esc_wording = html.escape(wording)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>AI-MOST Visual Comparison Card</title>
<style>
  :root {{
    --bg: #ffffff;
    --ink: #111111;
    --muted: #5c5c5c;
    --line: #e5e5e3;
    --surface: #fafaf8;
    --accent: #9f2d20;
    --ok: #146c43;
    --warn: #b45309;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    padding: 24px 18px 36px;
  }}
  .sheet {{
    max-width: 920px;
    margin: 0 auto;
  }}
  .topbar {{
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    border-bottom: 1.5px solid var(--ink);
    padding-bottom: 12px;
    margin-bottom: 20px;
  }}
  .kicker {{
    font-size: 11px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-weight: 700;
    color: var(--accent);
  }}
  .title {{
    margin: 4px 0 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }}
  .lang-btn {{
    border: 1px solid var(--line);
    background: var(--surface);
    color: var(--ink);
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }}
  .lang-btn:hover {{ border-color: var(--ink); }}
  .pair-grid {{
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }}
  @media (max-width: 640px) {{
    .pair-grid {{ grid-template-columns: 1fr; }}
  }}
  .photo-card {{
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    padding: 12px;
    transition: border-color 0.2s;
  }}
  .photo-card.winner {{
    border: 2px solid var(--ink);
    background: #ffffff;
  }}
  .photo-head {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 700;
  }}
  .slot-tag {{
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }}
  .win-pill {{
    background: var(--ink);
    color: #ffffff;
    border-radius: 999px;
    padding: 2px 10px;
    font-size: 11px;
    font-weight: 600;
  }}
  .photo-frame {{
    width: 100%;
    height: 270px;
    background: #ffffff;
    border: 1px solid var(--line);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }}
  .photo-frame img {{
    width: 100%;
    height: 100%;
    object-fit: contain;
  }}
  .photo-caption {{
    margin-top: 8px;
    font-size: 12px;
    color: var(--muted);
  }}
  .verdict {{
    margin-top: 18px;
    border-left: 3px solid var(--accent);
    background: var(--surface);
    padding: 14px 18px;
    border-radius: 0 10px 10px 0;
  }}
  .verdict-head {{
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }}
  .verdict-choice {{
    margin: 4px 0 6px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 20px;
    font-weight: 600;
  }}
  .verdict-quote {{
    margin: 0;
    font-size: 14px;
    line-height: 1.55;
    color: var(--ink);
  }}
  .meta-grid {{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin-top: 14px;
  }}
  .meta-card {{
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 12px 14px;
    background: #ffffff;
  }}
  .meta-k {{
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    font-weight: 700;
  }}
  .meta-v {{
    margin-top: 6px;
    font-size: 15px;
    font-weight: 700;
  }}
  .meta-sub {{
    margin-top: 5px;
    font-size: 12px;
    color: var(--muted);
  }}
  .bar-wrap {{
    display: flex;
    height: 8px;
    border-radius: 999px;
    overflow: hidden;
    background: #ecece9;
    margin-top: 8px;
  }}
  .bar-a {{ background: var(--ink); }}
  .bar-b {{ background: #9ca3af; }}
  .bar-t {{ background: #e5e7eb; }}
  .badge {{
    display: inline-block;
    padding: 2px 9px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }}
  .badge-ok {{ background: #ecfdf5; color: var(--ok); }}
  .badge-warn {{ background: #fffbeb; color: var(--warn); }}
  .footer {{
    margin-top: 18px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px;
    color: var(--muted);
  }}
</style>
</head>
<body>
<main class="sheet">
  <header class="topbar">
    <div>
      <div class="kicker">AI-MOST &middot; ZERO-CONTAMINATION BLIND VISUAL CARD</div>
      <h1 class="title" data-en="Which of the two is more like your own self?" data-zh="这两张之中，哪一张更像你自己？">Which of the two is more like your own self?</h1>
    </div>
    <button class="lang-btn" id="langBtn" type="button">中文 / EN</button>
  </header>

  <section class="pair-grid">
    <article class="photo-card {'winner' if win_a else ''}">
      <div class="photo-head">
        <span class="slot-tag">Image A</span>
        {'<span class="win-pill" data-en="Selected" data-zh="直觉选中">Selected</span>' if win_a else ''}
      </div>
      <div class="photo-frame"><img src="{img_a_uri}" alt="{esc_a}" /></div>
      <div class="photo-caption">{esc_a}</div>
    </article>

    <article class="photo-card {'winner' if win_b else ''}">
      <div class="photo-head">
        <span class="slot-tag">Image B</span>
        {'<span class="win-pill" data-en="Selected" data-zh="直觉选中">Selected</span>' if win_b else ''}
      </div>
      <div class="photo-frame"><img src="{img_b_uri}" alt="{esc_b}" /></div>
      <div class="photo-caption">{esc_b}</div>
    </article>
  </section>

  <section class="verdict">
    <div class="verdict-head" data-en="Calibrated Intuitive Choice ({esc_wording})" data-zh="校准后的普通人视角直觉选择（{esc_wording}）">Calibrated Intuitive Choice ({esc_wording})</div>
    <div class="verdict-choice">Choice: {c}</div>
    <p class="verdict-quote">&ldquo;{esc_feeling}&rdquo;</p>
  </section>

  {secondary_grid}

  <footer class="footer">
    <span>Model: <strong>{esc_model}</strong> &middot; Protocol: {esc_wording} blind zero-theory MOST</span>
    <span data-en="AI proxy complements — never replaces — a calm, calibrated human being." data-zh="AI 仅作可复现辅助代理，永远不替代平静校准后的真人感受。">AI proxy complements — never replaces — a calm, calibrated human being.</span>
  </footer>
</main>
<script>
  let lang = 'en';
  document.getElementById('langBtn').addEventListener('click', () => {{
    lang = lang === 'en' ? 'zh' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {{
      el.textContent = el.getAttribute('data-' + lang);
    }});
  }});
</script>
</body>
</html>
"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Render a standalone HTML comparison card for AI-MOST.")
    parser.add_argument("--img-a", required=True, help="Path to Image A")
    parser.add_argument("--img-b", required=True, help="Path to Image B")
    parser.add_argument("--choice", required=True, help="Intuitive choice: A, B, or Tie")
    parser.add_argument("--feeling", required=True, help="One short plain everyday feeling sentence")
    parser.add_argument("--label-a", default="Image A", help="Optional caption for Image A")
    parser.add_argument("--label-b", default="Image B", help="Optional caption for Image B")
    parser.add_argument("--wording", default="W1", help="MOST wording ID (default: W1)")
    parser.add_argument("--model", default="AI-MOST Skill", help="Model name for provenance footer")
    parser.add_argument("--pred", default=None, help="Optional 100-person forecast as A,B,Tie (e.g. 84,11,5)")
    parser.add_argument("--swap-o0", default=None, help="Optional canonical choice from o0 (A|B)")
    parser.add_argument("--swap-o1", default=None, help="Optional canonical choice from o1 (B|A)")
    parser.add_argument("--ls15-a", type=float, default=None, help="Optional post-hoc LS15 score for A (out of 15)")
    parser.add_argument("--ls15-b", type=float, default=None, help="Optional post-hoc LS15 score for B (out of 15)")
    parser.add_argument("--out", required=True, help="Output HTML file path")
    args = parser.parse_args()

    out_html = build_html(
        img_a_uri=encode_image(args.img_a),
        img_b_uri=encode_image(args.img_b),
        choice=args.choice,
        feeling=args.feeling,
        label_a=args.label_a,
        label_b=args.label_b,
        wording=args.wording,
        model=args.model,
        pred=parse_pred(args.pred),
        swap_o0=args.swap_o0,
        swap_o1=args.swap_o1,
        ls15_a=args.ls15_a,
        ls15_b=args.ls15_b,
    )
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(out_html, encoding="utf-8")
    print(json.dumps({"ok": True, "out": str(out_path.resolve()), "bytes": out_path.stat().st_size}))


if __name__ == "__main__":
    main()

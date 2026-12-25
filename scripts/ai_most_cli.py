#!/usr/bin/env python3
"""
AI-MOST Blind Swap-Counterbalanced CLI (Zero External Dependencies)
===================================================================
Companion CLI for "From Analysis to Feeling: An AI-Assisted Mirror-of-the-Self Test
for Assessing Architectural and Urban Beauty" (Bin Jiang & Shuyun Wang, HKUST-GZ).

Runs stateless, blind, left-right swap-counterbalanced (o0: A|B and o1: B|A)
Mirror-of-the-Self Tests (W1-W6) across OpenAI GPT, Google Gemini, Anthropic Claude,
Moonshot Kimi, Alibaba Qwen, ByteDance Doubao, Zhipu GLM, or any OpenAI-compatible
endpoint, and prints a Calibration Health report (Mean Swap % and RawA %).

Examples:
  # Single pair on OpenAI GPT (uses OPENAI_API_KEY env var):
  python scripts/ai_most_cli.py --provider openai --model gpt-4o --pair a.jpg b.jpg

  # Single pair on Google Gemini (uses GEMINI_API_KEY env var):
  python scripts/ai_most_cli.py --provider gemini --model gemini-2.5-flash --pair a.jpg b.jpg --wording W1

  # Batch CSV (columns: pair_id,image_a,image_b) on Moonshot Kimi / Qwen / compatible:
  python scripts/ai_most_cli.py --provider kimi --model moonshot-v1-8k-vision-preview --csv pairs.csv --out run.json

  # Dry-run prompt & pipeline check (no API key needed):
  python scripts/ai_most_cli.py --provider openai --model gpt-4o --pair a.jpg b.jpg --dry-run
"""

from __future__ import annotations

import argparse
import base64
import csv
import json
import mimetypes
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

WORDINGS: dict[str, str] = {
    "W1": "Which of the two is more like your own self?",
    "W2": "Which of the two seems closer to representing you, your own self, in your totality?",
    "W3": "Which of the two is more deeply connected to your eternal self, your aspiration, the core of you that exists inside?",
    "W4": "Which of the two is or seems more alive or more life?",
    "W5": "Which of the two makes you more aware of God, or makes you feel closer to God?",
    "W6": "Which of the two would you prefer to become by the day of your death? (Assuming reincarnation, which one would you rather be in your next life?)",
}

FIFTEEN_PROPERTIES: list[str] = [
    "Levels of Scale",
    "Strong Centers",
    "Thick Boundaries",
    "Alternating Repetition",
    "Positive Space",
    "Good Shape",
    "Local Symmetries",
    "Deep Interlock and Ambiguity",
    "Contrast",
    "Gradients",
    "Roughness",
    "Echoes",
    "The Void",
    "Simplicity and Inner Calm",
    "Not-Separateness",
]

PROVIDER_PRESETS: dict[str, dict[str, str]] = {
    "openai": {
        "protocol": "openai",
        "base_url": "https://api.openai.com/v1",
        "env": "OPENAI_API_KEY",
    },
    "gemini": {
        "protocol": "gemini",
        "base_url": "https://generativelanguage.googleapis.com/v1beta",
        "env": "GEMINI_API_KEY",
    },
    "anthropic": {
        "protocol": "anthropic",
        "base_url": "https://api.anthropic.com/v1",
        "env": "ANTHROPIC_API_KEY",
    },
    "kimi": {
        "protocol": "openai",
        "base_url": "https://api.moonshot.cn/v1",
        "env": "MOONSHOT_API_KEY",
    },
    "qwen": {
        "protocol": "openai",
        "base_url": "https://dashscope.aliyuncs.com/compatible-mode/v1",
        "env": "DASHSCOPE_API_KEY",
    },
    "doubao": {
        "protocol": "openai",
        "base_url": "https://ark.cn-beijing.volces.com/api/v3",
        "env": "ARK_API_KEY",
    },
    "glm": {
        "protocol": "openai",
        "base_url": "https://open.bigmodel.cn/api/paas/v4",
        "env": "ZHIPU_API_KEY",
    },
    "compatible": {
        "protocol": "openai",
        "base_url": "https://api.openai.com/v1",
        "env": "OPENAI_API_KEY",
    },
}


def load_image_b64(path: Path) -> tuple[str, str]:
    if not path.is_file():
        raise FileNotFoundError(f"Image not found: {path}")
    mime, _ = mimetypes.guess_type(str(path))
    if not mime or not mime.startswith("image/"):
        ext = path.suffix.lower()
        mime = {
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
            ".png": "image/png",
            ".webp": "image/webp",
            ".gif": "image/gif",
        }.get(ext, "image/jpeg")
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return mime, data


def build_prompt(mode: str, wording: str) -> str:
    question = WORDINGS[wording]
    if mode == "sim1":
        return (
            "Imagine you are an ordinary participant. For this image pair, answer independently: "
            f"{question} "
            "Choose A (first/left image) or B (second/right image). "
            "Use only the images. Do not use tools. "
            'Respond strictly as compact JSON: {"choice": "A" or "B", "brief_feeling": "one short plain sentence"}'
        )
    if mode == "pred":
        return (
            "Imagine you are estimating the responses of 100 culturally varied ordinary people answering independently: "
            f'"{question}" '
            "Use only Image A (first/left) and Image B (second/right). Do not use tools. "
            'Respond strictly as compact JSON with integers summing to 100: '
            '{"predicted_a": int, "predicted_b": int, "predicted_tie": int}'
        )
    props = "\n".join(f"{i+1}. {name}" for i, name in enumerate(FIFTEEN_PROPERTIES))
    return (
        "Score Image A (first/left) and Image B (second/right) independently on Christopher Alexander's "
        "15 fundamental properties of living structure from 0.0 (not evident) to 1.0 (clearly evident), "
        "strictly from visible geometry:\n"
        f"{props}\n"
        'Respond strictly as compact JSON: {"scores_a": [15 numbers], "scores_b": [15 numbers]}'
    )


def call_model(
    protocol: str,
    base_url: str,
    api_key: str,
    model: str,
    prompt: str,
    img_a: tuple[str, str],
    img_b: tuple[str, str],
    timeout: int = 90,
) -> str:
    mime_a, b64_a = img_a
    mime_b, b64_b = img_b

    if protocol == "gemini":
        url = f"{base_url.rstrip('/')}/models/{urllib.parse.quote(model, safe='')}:generateContent"
        headers = {"Content-Type": "application/json", "x-goog-api-key": api_key}
        payload: dict[str, Any] = {
            "contents": [
                {
                    "role": "user",
                    "parts": [
                        {"text": prompt},
                        {"text": "Image A (first/left):"},
                        {"inlineData": {"mimeType": mime_a, "data": b64_a}},
                        {"text": "Image B (second/right):"},
                        {"inlineData": {"mimeType": mime_b, "data": b64_b}},
                    ],
                }
            ]
        }
    elif protocol == "anthropic":
        url = f"{base_url.rstrip('/')}/messages"
        headers = {
            "Content-Type": "application/json",
            "x-api-key": api_key,
            "anthropic-version": "2023-06-01",
        }
        payload = {
            "model": model,
            "max_tokens": 512,
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {"type": "text", "text": "Image A (first/left):"},
                        {"type": "image", "source": {"type": "base64", "media_type": mime_a, "data": b64_a}},
                        {"type": "text", "text": "Image B (second/right):"},
                        {"type": "image", "source": {"type": "base64", "media_type": mime_b, "data": b64_b}},
                    ],
                }
            ],
        }
    else:
        url = base_url.rstrip("/")
        if not url.endswith("/chat/completions"):
            url = f"{url}/chat/completions"
        headers = {"Content-Type": "application/json"}
        if api_key:
            headers["Authorization"] = f"Bearer {api_key}"
        payload = {
            "model": model,
            "messages": [
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {"type": "text", "text": "Image A (first/left):"},
                        {"type": "image_url", "image_url": {"url": f"data:{mime_a};base64,{b64_a}"}},
                        {"type": "text", "text": "Image B (second/right):"},
                        {"type": "image_url", "image_url": {"url": f"data:{mime_b};base64,{b64_b}"}},
                    ],
                }
            ],
        }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers=headers,
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:400]
        raise RuntimeError(f"HTTP {exc.code}: {body}") from exc

    if protocol == "gemini":
        parts = raw.get("candidates", [{}])[0].get("content", {}).get("parts", [])
        return "".join(p.get("text", "") for p in parts if not p.get("thought"))
    if protocol == "anthropic":
        blocks = raw.get("content", [])
        return "".join(b.get("text", "") for b in blocks if b.get("type") == "text")
    return str(raw.get("choices", [{}])[0].get("message", {}).get("content", ""))


def extract_json_object(text: str) -> dict[str, Any] | None:
    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", text.strip(), flags=re.IGNORECASE)
    try:
        obj = json.loads(cleaned)
        if isinstance(obj, dict):
            return obj
    except json.JSONDecodeError:
        pass
    match = re.search(r"\{.*\}", cleaned, flags=re.DOTALL)
    if match:
        try:
            obj = json.loads(match.group(0))
            if isinstance(obj, dict):
                return obj
        except json.JSONDecodeError:
            pass
    return None


def parse_reply(mode: str, reply: str) -> dict[str, Any]:
    obj = extract_json_object(reply)
    if mode == "sim1":
        raw_choice = None
        note = ""
        if obj and isinstance(obj.get("choice"), str):
            val = obj["choice"].strip().upper()
            if val in ("A", "B"):
                raw_choice = val
            note = str(obj.get("brief_feeling", "")).strip()
        if raw_choice is None:
            m = re.search(r"\b([AB])\b", reply.upper())
            if m:
                raw_choice = m.group(1)
        return {"valid": raw_choice in ("A", "B"), "raw_slot": raw_choice, "note": note}

    if mode == "pred":
        if obj:
            try:
                pa, pb, pt = int(obj["predicted_a"]), int(obj["predicted_b"]), int(obj["predicted_tie"])
                if pa >= 0 and pb >= 0 and pt >= 0 and (pa + pb + pt == 100):
                    slot = "A" if pa > pb and pa > pt else ("B" if pb > pa and pb > pt else "tie")
                    return {"valid": True, "raw_slot": slot, "predicted_a": pa, "predicted_b": pb, "predicted_tie": pt}
            except (KeyError, TypeError, ValueError):
                pass
        return {"valid": False, "raw_slot": None}

    if obj and isinstance(obj.get("scores_a"), list) and isinstance(obj.get("scores_b"), list):
        sa, sb = obj["scores_a"], obj["scores_b"]
        if len(sa) == 15 and len(sb) == 15:
            try:
                fa = [float(x) for x in sa]
                fb = [float(x) for x in sb]
                ta, tb = round(sum(fa), 3), round(sum(fb), 3)
                slot = "A" if ta > tb else ("B" if tb > ta else "tie")
                return {"valid": True, "raw_slot": slot, "score_a": ta, "score_b": tb, "scores_a": fa, "scores_b": fb}
            except (TypeError, ValueError):
                pass
    return {"valid": False, "raw_slot": None}


def map_slot_to_canonical(slot: str | None, swapped: bool) -> str | None:
    if not swapped or slot not in ("A", "B"):
        return slot
    return "B" if slot == "A" else "A"


def load_pairs(args: argparse.Namespace) -> list[tuple[str, Path, Path]]:
    if args.pair:
        return [("pair_001", Path(args.pair[0]), Path(args.pair[1]))]
    csv_path = Path(args.csv)
    pairs: list[tuple[str, Path, Path]] = []
    with csv_path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader, start=1):
            pid = (row.get("pair_id") or f"pair_{idx:03d}").strip()
            a_path = Path(row["image_a"].strip())
            b_path = Path(row["image_b"].strip())
            if not a_path.is_absolute():
                a_path = (csv_path.parent / a_path).resolve()
            if not b_path.is_absolute():
                b_path = (csv_path.parent / b_path).resolve()
            pairs.append((pid, a_path, b_path))
    if not pairs:
        raise ValueError(f"No rows found in CSV: {csv_path}")
    return pairs


def calibration_health_label(swap_pct: float | None, raw_a_pct: float | None) -> str:
    if swap_pct is None or raw_a_pct is None:
        return "N/A (enable dual-order swap for full diagnostics)"
    bias = abs(raw_a_pct - 50.0)
    if swap_pct >= 80.0 and bias <= 5.0:
        return "HEALTHY (frontier-grade calibration)"
    if swap_pct >= 65.0 and bias <= 10.0:
        return "MODERATE (acceptable; monitor side bias)"
    return "WARNING (low swap consistency or strong positional bias)"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Run blind, swap-counterbalanced AI-MOST trials across GPT, Gemini, Claude, Kimi, Qwen, Doubao, or GLM."
    )
    parser.add_argument("--provider", choices=sorted(PROVIDER_PRESETS.keys()), default="openai")
    parser.add_argument("--model", required=True, help="Exact model ID (e.g., gpt-4o, gemini-2.5-flash, qwen-vl-max)")
    parser.add_argument("--base-url", default="", help="Override API base URL (optional)")
    parser.add_argument("--api-key-env", default="", help="Environment variable holding your API key (optional)")
    parser.add_argument("--wording", choices=list(WORDINGS.keys()), default="W1")
    parser.add_argument("--mode", choices=["sim1", "pred", "ls15"], default="sim1")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--pair", nargs=2, metavar=("IMAGE_A", "IMAGE_B"), help="Compare two local image files")
    group.add_argument("--csv", metavar="PAIRS_CSV", help="Batch CSV with columns: pair_id,image_a,image_b")
    parser.add_argument("--no-swap", action="store_true", help="Run o0 (A|B) only instead of dual-order swap (o0 + o1)")
    parser.add_argument("--out", default="", help="Optional path to save full JSON trial log")
    parser.add_argument("--timeout", type=int, default=90, help="HTTP request timeout in seconds")
    parser.add_argument("--dry-run", action="store_true", help="Validate inputs and print exact calibrated prompt without API calls")
    args = parser.parse_args()

    preset = PROVIDER_PRESETS[args.provider]
    protocol = preset["protocol"]
    base_url = args.base_url.strip() or preset["base_url"]
    env_var = args.api_key_env.strip() or preset["env"]
    api_key = os.environ.get(env_var) or os.environ.get("OPENAI_API_KEY", "")

    pairs = load_pairs(args)
    prompt = build_prompt(args.mode, args.wording)
    orders = [("o0", False)] if args.no_swap else [("o0", False), ("o1", True)]

    if args.dry_run:
        print(f"[DRY-RUN] provider={args.provider} ({protocol}) model={args.model} base_url={base_url}")
        print(f"[DRY-RUN] pairs={len(pairs)} orders={[o[0] for o in orders]} mode={args.mode} wording={args.wording}")
        print(f"[DRY-RUN] calibrated prompt:\n{prompt}\n")
        for pid, pa, pb in pairs[:5]:
            print(f"  - {pid}: A={pa} (exists={pa.is_file()}) | B={pb} (exists={pb.is_file()})")
        return 0

    if not api_key and "localhost" not in base_url and "127.0.0.1" not in base_url:
        print(f"Error: API key not found. Set environment variable {env_var} (or pass --api-key-env).", file=sys.stderr)
        return 2

    records: list[dict[str, Any]] = []
    pair_outcomes: dict[str, dict[str, str | None]] = {}

    for pid, path_a, path_b in pairs:
        enc_a = load_image_b64(path_a)
        enc_b = load_image_b64(path_b)
        pair_outcomes[pid] = {}

        for order_tag, swapped in orders:
            left_img, right_img = (enc_b, enc_a) if swapped else (enc_a, enc_b)
            t0 = time.time()
            reply = call_model(protocol, base_url, api_key, args.model, prompt, left_img, right_img, args.timeout)
            elapsed_ms = int((time.time() - t0) * 1000)
            parsed = parse_reply(args.mode, reply)
            canonical = map_slot_to_canonical(parsed.get("raw_slot"), swapped)
            pair_outcomes[pid][order_tag] = canonical

            rec = {
                "pair_id": pid,
                "image_a": str(path_a),
                "image_b": str(path_b),
                "order": order_tag,
                "swapped": swapped,
                "provider": args.provider,
                "model": args.model,
                "mode": args.mode,
                "wording": args.wording,
                "raw_slot": parsed.get("raw_slot"),
                "canonical_choice": canonical,
                "valid": parsed.get("valid", False),
                "parsed": parsed,
                "elapsed_ms": elapsed_ms,
                "raw_reply": reply,
            }
            records.append(rec)
            print(
                f"[{pid} | {order_tag}] raw_slot={parsed.get('raw_slot')} -> canonical={canonical} ({elapsed_ms} ms)"
            )

    valid_ab = [r for r in records if r["valid"] and r["raw_slot"] in ("A", "B")]
    raw_a_pct = (
        round(100.0 * sum(1 for r in valid_ab if r["raw_slot"] == "A") / len(valid_ab), 1)
        if valid_ab
        else None
    )
    canonical_a_pct = (
        round(100.0 * sum(1 for r in valid_ab if r["canonical_choice"] == "A") / len(valid_ab), 1)
        if valid_ab
        else None
    )

    swap_total = 0
    swap_consistent = 0
    consistent_a = 0
    if not args.no_swap:
        for pid, outs in pair_outcomes.items():
            c0, c1 = outs.get("o0"), outs.get("o1")
            if c0 in ("A", "B") and c1 in ("A", "B"):
                swap_total += 1
                if c0 == c1:
                    swap_consistent += 1
                    if c0 == "A":
                        consistent_a += 1

    swap_pct = round(100.0 * swap_consistent / swap_total, 1) if swap_total else None
    health = calibration_health_label(swap_pct, raw_a_pct)

    print("\n=== AI-MOST CALIBRATION HEALTH & SUMMARY ===")
    print(f"Provider / Model : {args.provider} / {args.model}")
    print(f"Mode / Wording   : {args.mode.upper()} / {args.wording}")
    print(f"Valid Trials     : {len(valid_ab)} / {len(records)}")
    print(f"Canonical A Rate : {canonical_a_pct}%" if canonical_a_pct is not None else "Canonical A Rate : N/A")
    if not args.no_swap:
        print(f"Mean Swap %      : {swap_pct}% ({swap_consistent}/{swap_total} pairs consistent across o0 & o1)")
        if swap_consistent:
            print(f"Consistent A/B   : A={consistent_a}, B={swap_consistent - consistent_a}")
    print(f"RawA % (Left)    : {raw_a_pct}% (ideal = 50.0%)" if raw_a_pct is not None else "RawA % (Left)    : N/A")
    print(f"Health Verdict   : {health}")

    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        summary = {
            "provider": args.provider,
            "model": args.model,
            "mode": args.mode,
            "wording": args.wording,
            "swap_balanced": not args.no_swap,
            "valid_trials": len(valid_ab),
            "total_trials": len(records),
            "canonical_a_pct": canonical_a_pct,
            "swap_consistency_pct": swap_pct,
            "raw_a_pct": raw_a_pct,
            "calibration_health": health,
            "trials": records,
        }
        out_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Saved JSON log   : {out_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Import Dota 2 Ringmaster (百戏大王) artwork, ability icons, sound effects and voice lines.

Image sources: Valve steamstatic CDN (dota_react) with Liquipedia commons gameasset fallback.
Audio sources: Liquipedia commons (MediaWiki API, gzip required).
Provenance + hashes are recorded in research/ and dist/assets/sfx/action-sources.json.
"""
import concurrent.futures
import gzip
import hashlib
import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOTA2_DIR = os.path.join(ROOT, "dist", "assets", "dota2")
OUT_DIR = os.path.join(ROOT, "dist", "assets", "sfx", "action")
SOURCES_JSON = os.path.join(ROOT, "dist", "assets", "sfx", "action-sources.json")
ACTION_AUDIO_JS = os.path.join(ROOT, "dist", "action-audio.js")
RESEARCH_AUDIO = os.path.join(ROOT, "research", "dota2-expansion-audio.json")
RESEARCH_ASSETS = os.path.join(ROOT, "research", "dota2-ringmaster-assets.json")

CDN = "https://cdn.cloudflare.steamstatic.com/apps/dota2/"
LAPI = "https://liquipedia.net/commons/api.php"
UA = {"User-Agent": "artifact-threefold-ringmaster-import/1.0 (github.com/NigelYao/Artifact_Web)",
      "Accept-Encoding": "gzip"}

RETRIES = 6


def fetch(url, retries=RETRIES):
    last = None
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    data = gzip.decompress(data)
                return data
        except Exception as e:  # network here is flaky; keep retrying
            last = e
            time.sleep(1.5 + i)
    raise RuntimeError(f"fetch failed {url}: {last}")


def api(params):
    q = urllib.parse.urlencode({**params, "format": "json"})
    return json.loads(fetch(f"{LAPI}?{q}"))


def resolve_file(title):
    """Liquipedia commons File: title -> (url, canonical title) or (None, title)."""
    d = api({"action": "query", "prop": "imageinfo", "iiprop": "url",
             "titles": f"File:{title}"})
    for p in d.get("query", {}).get("pages", {}).values():
        info = (p.get("imageinfo") or [{}])[0]
        if info.get("url"):
            return info["url"], p.get("title", title)
    return None, title


def list_prefix(prefix, limit=50):
    d = api({"action": "query", "list": "allimages", "aiprefix": prefix,
             "ailimit": str(limit)})
    return [x["title"] for x in d.get("query", {}).get("allimages", [])]


def to_png(data):
    if data.startswith(b"\x89PNG"):
        return data
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        from PIL import Image
        buf = io.BytesIO()
        Image.open(io.BytesIO(data)).save(buf, "PNG")
        return buf.getvalue()
    raise ValueError("unsupported image payload")


# ---------------------------------------------------------------- images ----
def import_images():
    os.makedirs(DOTA2_DIR, exist_ok=True)
    jobs = [
        # (local name, steam cdn relative, liquipedia fallback title)
        ("ringmaster.png", "videos/dota_react/heroes/renders/ringmaster.png", None),
        ("ringmaster_escape_act.png", "images/dota_react/abilities/ringmaster_escape_act.png",
         "Ringmaster Escape Act abilityicon dota2 gameasset.png"),
        ("ringmaster_tame_the_beasts.png", "images/dota_react/abilities/ringmaster_tame_the_beasts.png",
         "Ringmaster Tame the Beasts abilityicon dota2 gameasset.png"),
        ("ringmaster_wheel_of_wonder.png", "images/dota_react/abilities/ringmaster_wheel_of_wonder.png",
         "Ringmaster Wheel of Wonder abilityicon dota2 gameasset.png"),
        ("ringmaster_dark_carnival_barker.png", "images/dota_react/abilities/ringmaster_dark_carnival_barker.png",
         "Ringmaster Innate abilityicon dota2 wikiasset.png"),
    ]
    results = []

    def one(job):
        local, cdn_rel, fallback = job
        dest = os.path.join(DOTA2_DIR, local)
        url_used, data = None, None
        try:
            url_used = CDN + cdn_rel
            data = to_png(fetch(url_used, retries=3))
        except Exception as e:
            if not fallback:
                raise
            url_used, _ = resolve_file(fallback)
            if not url_used:
                raise RuntimeError(f"no fallback for {local}: {e}")
            data = to_png(fetch(url_used))
        with open(dest, "wb") as f:
            f.write(data)
        return {"file": f"dist/assets/dota2/{local}", "url": url_used,
                "sha256": hashlib.sha256(data).hexdigest(), "bytes": len(data)}

    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        for r in pool.map(one, jobs):
            results.append(r)
            print("IMG", r["file"], r["bytes"], "B")
    manifest = {"retrieved": time.strftime("%Y-%m-%d"), "copyright": "Valve Corporation",
                "heroPages": ["https://www.dota2.com/hero/ringmaster?l=schinese"],
                "assets": results}
    with open(RESEARCH_ASSETS, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    return results


# ---------------------------------------------------------------- audio ----
def pick_voice(context_prefixes):
    """context prefix (e.g. 'spawn') -> first liquipedia voice file title."""
    found = {}
    for ctx in context_prefixes:
        try:
            titles = list_prefix(f"Vo ringmaster ringmaster {ctx}", limit=10)
            titles = [t for t in titles if t.endswith(".mp3")]
            if titles:
                found[ctx] = titles[0][len("File:"):]
        except Exception as e:
            print("voice listing failed for", ctx, e, file=sys.stderr)
    return found


def import_audio():
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(SOURCES_JSON, encoding="utf-8") as f:
        srcdb = json.load(f)
    srcdb.setdefault("files", {})

    # ability / event sound effects with exact titles from the commons listing
    sfx = {
        "cards-ringmaster_escape_act": "Ringmaster Escape Act.mp3",
        "cards-ringmaster_tame_the_beasts": "Ringmaster Tame the Beasts 1.mp3",
        "cards-ringmaster_wheel_of_wonder": "Ringmaster Wheel of Wonder 1.mp3",
        "wheel": "Ringmaster Wheel of Wonder 2.mp3",
        "souvenir": "Ringmaster Souvenier Slot.mp3",
    }
    voices = pick_voice(["spawn", "cast", "attack", "ability", "kill", "death"])
    print("voice candidates:", json.dumps(voices, ensure_ascii=False))
    if voices.get("spawn"):
        sfx["voice-hero-ringmaster"] = voices["spawn"]
    # per-card voices: prefer ability-cast responses, fall back to generic cast
    cast_voice = voices.get("cast") or voices.get("attack")
    ability_voice = voices.get("ability")
    for key in ["escape_act", "tame_the_beasts", "wheel_of_wonder"]:
        exact = None
        for ctx_title in sorted(voices.values()):
            if key.split("_")[0] in ctx_title.lower() or (
                    key == "tame_the_beasts" and "whip" in ctx_title.lower()) or (
                    key == "escape_act" and "box" in ctx_title.lower()) or (
                    key == "wheel_of_wonder" and "wheel" in ctx_title.lower()):
                exact = ctx_title
                break
        chosen = exact or ability_voice or cast_voice
        if chosen:
            sfx[f"voice-cards-ringmaster_{key}"] = chosen

    imported = []
    for ident, title in sorted(sfx.items()):
        try:
            url, resolved = resolve_file(title)
        except Exception as e:
            print(f"!! resolve failed {title}: {e}", file=sys.stderr)
            continue
        if not url:
            print(f"!! missing File:{title}", file=sys.stderr)
            continue
        fname = re.sub(r"[^a-z0-9_.-]", "_", resolved.lower().replace("file:", ""))
        fname = re.sub(r"_+", "_", fname)
        dest = os.path.join(OUT_DIR, fname)
        try:
            if not os.path.exists(dest):
                data = fetch(url)
                with open(dest, "wb") as f:
                    f.write(data)
            with open(dest, "rb") as f:
                blob = f.read()
        except Exception as e:
            print(f"!! download failed {title}: {e}", file=sys.stderr)
            continue
        rel = f"action/{fname}"
        srcdb["files"][ident] = {
            "title": resolved, "url": url, "local": rel,
            "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest(),
            "note": "liquipedia commons; Valve voice/sfx asset",
        }
        imported.append((ident, rel, len(blob)))
        print(f"OK {ident:44s} -> {rel} ({len(blob)}B)")

    with open(SOURCES_JSON, "w", encoding="utf-8") as f:
        json.dump(srcdb, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write("\n")

    # patch dist/action-audio.js
    with open(ACTION_AUDIO_JS, encoding="utf-8") as f:
        js = f.read()
    m = re.search(r"window\.ARTIFACT_ACTION_AUDIO=(\{.*\});?\s*$", js, re.S)
    assert m, "ARTIFACT_ACTION_AUDIO blob not found"
    audio = json.loads(m.group(1))
    rel = {i: r for i, r, _ in imported}
    urls = {i: srcdb["files"][i]["url"] for i, _, _ in imported}
    for ident, local in rel.items():
        audio["samples"][ident] = local
        audio["sources"][ident] = urls[ident]
    if "voice-hero-ringmaster" in rel:
        audio["heroes"]["ringmaster"] = {"voice": "voice-hero-ringmaster"}
    for key in ["escape_act", "tame_the_beasts", "wheel_of_wonder"]:
        entry = {}
        if f"voice-cards-ringmaster_{key}" in rel:
            entry["voice"] = f"voice-cards-ringmaster_{key}"
        if f"cards-ringmaster_{key}" in rel:
            entry["effect"] = f"cards-ringmaster_{key}"
        if entry:
            audio["cards"][key] = entry
    js = js[:m.start(1)] + json.dumps(audio, ensure_ascii=False,
                                      separators=(",", ":")) + js[m.end(1):]
    with open(ACTION_AUDIO_JS, "w", encoding="utf-8") as f:
        f.write(js)

    try:
        with open(RESEARCH_AUDIO, encoding="utf-8") as f:
            research = json.load(f)
    except FileNotFoundError:
        research = {}
    research.setdefault("ringmaster", {})["imported"] = [
        {"ident": i, "local": r, "bytes": b} for i, r, b in imported]
    with open(RESEARCH_AUDIO, "w", encoding="utf-8") as f:
        json.dump(research, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"\n{len(imported)} samples imported; action-audio.js patched")


if __name__ == "__main__":
    import_images()
    import_audio()

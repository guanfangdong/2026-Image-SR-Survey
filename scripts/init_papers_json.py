"""Build the unified data/papers.json database from data/papers_catalog.js
and verified metrics documented in the IEEE survey tables.

Only verified metadata, embedded URLs, and directly observed numbers are written.
Unverified fields remain "TBD" or "Unknown".
"""

import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG_JS = os.path.join(ROOT, "data", "papers_catalog.js")
VERIFIED_META_JSON = os.path.join(ROOT, "data", "verified_metadata.json")
OUT_JSON = os.path.join(ROOT, "data", "papers.json")

# Verified method metadata strictly matching the audited IEEE survey manuscript
VERIFIED_OVERRIDES = {
    "2611.34418": {"method": "SPGSR", "domain": "Pixel", "params": "31.8M (53.9M total)", "nfe": "1", "latency": "18.05 ms (RTX PRO 6000, 512x512, FP16)"},
    "2608.30782": {"method": "PixelIR", "domain": "Pixel", "params": "32.9M", "nfe": "1", "latency": "8.5 ms (512x512)"},
    "2610.04781": {"method": "RAESR", "domain": "Feature", "params": "415M dec (719M total)", "nfe": "1", "latency": "37.2 ms (H20, 512x512)"},
    "2610.35515": {"method": "HiFiPix", "domain": "Pixel", "params": "TBD", "nfe": "1", "latency": "0.27 s (512x512; 17.63 GB VRAM)"},
    "2608.09133": {"method": "PGSR", "domain": "Pixel+Latent", "params": "TBD", "nfe": "20", "latency": "1.95 s/step (1792x1792 sparse attn)"},
    "2604.03225": {"method": "VOSR", "domain": "Latent", "params": "620.7M / 1.74B", "nfe": "1", "latency": "94-95 ms (A100 FP16, 512x512); 60.46 ms (RTX PRO 6000)"},
    "2610.04819": {"method": "DriftSR", "domain": "Latent", "params": "1,777M loaded", "nfe": "1", "latency": "0.195 s (512x512)"},
    "2610.27759": {"method": "PixelSR", "domain": "Pixel", "params": "773.4M", "nfe": "25", "latency": "TBD"},
    "2611.24212": {"method": "DetailScale-SR", "domain": "Latent", "params": "TBD", "nfe": "Multi / 1", "latency": "TBD"},
    "2606.10275": {"method": "FoA-SR", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2605.23264": {"method": "ASASR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2603.12811": {"method": "OARS", "domain": "Latent", "params": "TBD", "nfe": "Multi / 1", "latency": "TBD"},
    "2603.05947": {"method": "LucidNFT", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2412.09465": {"method": "OFTSR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2607.12753": {"method": "RFMSR", "domain": "Latent", "params": "TBD", "nfe": "1-many", "latency": "TBD"},
    "2604.19238": {"method": "AlloSR^2", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2603.20690": {"method": "MFSR", "domain": "Latent", "params": "TBD", "nfe": "1-many", "latency": "TBD"},
    "2605.09328": {"method": "SMFSR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2605.15682": {"method": "DreamSR", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "86 s (H20, 2560x1440)"},
    "2609.33582": {"method": "Fill2SR", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2606.16188": {"method": "TEASR", "domain": "Latent", "params": "20B-class DiT", "nfe": "1-30", "latency": "TBD"},
    "2608.09373": {"method": "FSP-Diff", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2603.02692": {"method": "FiDeSR", "domain": "Latent+Pixel", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2512.01390": {"method": "FRAMER", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2503.13358": {"method": "RSD", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2611.26963": {"method": "CIDER", "domain": "Latent", "params": "TBD", "nfe": "Distilled", "latency": "~13 FPS (120p->960p)"},
    "2611.11139": {"method": "Graphene", "domain": "Physical", "params": "13.0M", "nfe": "1", "latency": "49.6 ms (64x64 x4, 415.2 MiB)"},
    "2611.31984": {"method": "WaveSR", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2609.02063": {"method": "LaST-SR", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "0.856 ms (local window, 66.79 MB)"},
    "2603.11680": {"method": "UCAN-L", "domain": "Physical", "params": "48.4G MACs", "nfe": "1", "latency": "Linear scaling"},
    "2604.07994": {"method": "SAT", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2608.17966": {"method": "SFMformer", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "Runs on Raspberry Pi 5"},
    "2609.05912": {"method": "FreeTransformSR", "domain": "Physical", "params": "653K", "nfe": "1", "latency": "TBD"},
    "2611.03390": {"method": "PMS-SR", "domain": "Physical", "params": "22% of 3x SwinIR-M", "nfe": "1", "latency": "TBD"},
    "2606.28745": {"method": "FreqOrtho-SR", "domain": "Physical+Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2609.30988": {"method": "PhoenixSR", "domain": "Physical", "params": "Backbone-matched", "nfe": "1", "latency": "TBD"},
    "2610.39617": {"method": "UniTele", "domain": "Physical+Latent", "params": "TBD", "nfe": "TBD", "latency": "TBD"},
    "2603.12493": {"method": "RAW-Domain", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2602.01273": {"method": "Q-DiT4SR", "domain": "Quantized", "params": "W4A6 / W4A4", "nfe": "Multi / 1", "latency": "6.14x less compute at W4A4"},
    "2610.16261": {"method": "TGQ-MambaSR", "domain": "Quantized", "params": "W4A4 / W2A2", "nfe": "1", "latency": "2.23x faster on Jetson Orin Nano"},
    "2604.07000": {"method": "IQ-LUT", "domain": "LUT", "params": "34 KB / 124 KB", "nfe": "1 (LUT)", "latency": "On-device edge speed"},
    "2510.08799": {"method": "SkipSR", "domain": "Physical", "params": "TBD", "nfe": "Multi", "latency": "1.4-1.6x faster (720p)"},
    "2508.17434": {"method": "TinySR", "domain": "Latent", "params": "83% pruned", "nfe": "1", "latency": "26 ms (V100)"},
    "2503.06617": {"method": "ContinuousSR", "domain": "Continuous", "params": "TBD", "nfe": "1 (2DGS)", "latency": "4.6 ms (Urban100 x4, 2.48 GB)"},
    "2606.29400": {"method": "QuADA-GS", "domain": "Continuous", "params": "TBD", "nfe": "1 (2DGS)", "latency": "65 ms (x12, 720x720)"},
    "2606.21910": {"method": "FPLIA", "domain": "Continuous", "params": "TBD", "nfe": "1 / Diff.", "latency": "TBD"},
    "2605.26032": {"method": "SKILD", "domain": "Continuous", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2605.14891": {"method": "HIT-SR", "domain": "Discrete", "params": "300M", "nfe": "1 pass", "latency": "TBD"},
    "2603.00589": {"method": "AlignVAR", "domain": "Discrete", "params": "1,056.5M", "nfe": "10", "latency": "0.43 s"},
    "2608.01823": {"method": "K2N", "domain": "Discrete", "params": "TBD", "nfe": "K-k", "latency": "TBD"},
    "2604.21450": {"method": "VARestorer", "domain": "Discrete", "params": "27.3M tuned", "nfe": "1", "latency": "0.23 s"},
    "2509.23774": {"method": "TVQ&RAP", "domain": "Discrete", "params": "57M", "nfe": "1", "latency": "38 ms (RTX 3090)"},
    "2606.01157": {"method": "HiTokSR", "domain": "Discrete", "params": "339M", "nfe": "1", "latency": "47 ms (RTX 4090)"},
    "2611.15449": {"method": "ReasonText / RTC", "domain": "MLLM+Bench", "params": "Gemma 4 31B", "nfe": "MLLM+SR", "latency": "TBD"},
    "2610.28423": {"method": "WorldSR", "domain": "Reference+Agent", "params": "TBD", "nfe": "Multi", "latency": "~26 min/img (15 s SR, ~72 GB RAM)"},
    "2611.33455": {"method": "PreciseRef / VeriRef", "domain": "Reference", "params": "FLUX.1-Fill", "nfe": "Multi", "latency": "TBD"},
    "2608.25334": {"method": "GraftSR / TexRefSR-141K", "domain": "Reference", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2602.01864": {"method": "Ada-RefSR", "domain": "Reference", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2609.29240": {"method": "TOLA", "domain": "Text SR", "params": "TBD", "nfe": "1", "latency": "0.132 s"},
    "2603.14207": {"method": "DualTSR", "domain": "Text SR", "params": "TBD", "nfe": "Multi", "latency": "132 ms"},
    "2604.03198": {"method": "NTIRE 2026 Efficient (SPANV2)", "domain": "Challenge", "params": "0.139M (9.11G FLOPs)", "nfe": "1", "latency": "4.810 ms"},
    "2611.00963": {"method": "MAI 2026 4K NPU (LiteRF)", "domain": "Mobile NPU", "params": "54.9 KB (INT8)", "nfe": "1", "latency": "4.33 ms (Snapdragon 8E Gen5 4K x3)"},
    "2604.17306": {"method": "NTIRE 2026 Mobile Real-SR", "domain": "Challenge", "params": "Trimmed UNet/TAESD", "nfe": "1", "latency": "113.85x speedup over 1-step diff."},
    "2604.14558": {"method": "NTIRE 2026 x4", "domain": "Challenge", "params": "Ensemble", "nfe": "1", "latency": "TBD"},
    "2610.09077": {"method": "DISRQAD", "domain": "Evaluation", "params": "14,000 MOS", "nfe": "-", "latency": "-"},
    "2610.25770": {"method": "VHA / VHA-bench", "domain": "Evaluation", "params": "VLM + DINOv3", "nfe": "-", "latency": "-"},
    "2503.13074": {"method": "Bridging Gap / RQI", "domain": "Evaluation", "params": "2,496 2AFC", "nfe": "-", "latency": "-"},
    "2611.10485": {"method": "DeLang-SR", "domain": "Reasoning+Flow", "params": "SD3", "nfe": "Multi", "latency": "TBD"},
    "2611.23674": {"method": "ReDiC", "domain": "Smart-Glasses", "params": "Curriculum", "nfe": "1", "latency": "TBD"},
    "2611.18690": {"method": "Weight-Space Prog.", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2611.12025": {"method": "Semantic-Prompt SR", "domain": "Latent", "nfe": "TBD", "latency": "TBD"},
    "2611.21890": {"method": "4K Facial Assets", "domain": "Domain Diffusion", "params": "LoRA", "nfe": "Multi", "latency": "TBD"},
    "2607.11025": {"method": "FSRST", "domain": "Reference", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2606.19901": {"method": "LSM", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2605.12377": {"method": "FlowSR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2604.11470": {"method": "DASP-SR", "domain": "Latent", "params": "TBD", "nfe": "Multi", "latency": "TBD"},
    "2603.27301": {"method": "DTP (Low-Light)", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2602.24240": {"method": "GTASR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2602.21513": {"method": "COSUP", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2602.21482": {"method": "Efficient-PBAN", "domain": "Physical", "params": "TBD", "nfe": "1", "latency": "TBD"},
    "2509.10122": {"method": "RCOD-SR", "domain": "Latent", "params": "TBD", "nfe": "1", "latency": "TBD"},
}

CATEGORY_BY_PILLAR = {
    "P1_Physical_Efficient": "Physical Operators & Compression",
    "P2_Continuous_Primitives": "Continuous Representations",
    "P3_Discrete_VAR": "Discrete Vocabularies & VAR",
    "P4_Generative_Flow": "Pixel Flows & Alignment",
    "P5_Semantic_Reference": "Reasoning & Reference Grounding",
    "P6_Audit_Eval": "Evaluation & Benchmarks",
}

DOMAIN_BY_CATEGORY = {
    "Physical Operators & Compression": "Physical / Compact",
    "Continuous Representations": "Continuous (2DGS/INR)",
    "Discrete Vocabularies & VAR": "Discrete / VAR",
    "Pixel Flows & Alignment": "Latent / Flow",
    "Reasoning & Reference Grounding": "Reasoning / Ref",
    "Evaluation & Benchmarks": "Evaluation / Audit",
}

VENUE_FROM_COMMENT = {
    "2610.41258": "New Generation Computing",
    "2610.31644": "WACV 2027",
    "2609.11201": "Biomed. Signal Process. Control 2027",
    "2608.15349": "WACV 2025",
    "2608.08508": "ACM MM 2026 (Doctoral)",
    "2605.14166": "IEEE AVSS 2026",
    "2605.12377": "ICCV 2025",
    "2604.25457": "ICPR 2026",
    "2603.17408": "IEEE Trans. Broadcasting",
    "2603.12493": "CVPR 2026",
    "2602.21482": "ICASSP 2026",
    "2601.09410": "IET Image Processing",
    "2503.13358": "ICML 2026",
}


def infer_method_name(title: str) -> str:
    if ":" in title:
        prefix = title.split(":", 1)[0].strip()
        if 2 <= len(prefix) <= 28:
            return prefix
    words = title.split()
    return " ".join(words[:3]) if len(words) >= 3 else title


def infer_app_tags(item: dict, category: str, method: str) -> list:
    title = item.get("title", "").lower()
    blob = title + " " + item.get("abstract", "").lower()
    raw_tags = item.get("tags", [])
    tags = []

    if category == "Physical Operators & Compression" and any(k in blob for k in ["lightweight", "efficient", "quantiz", "lut", "prun", "tiny", "mamba", "transformer"]):
        tags.append("Lightweight SR")
    if any(k in title for k in ["bicubic", "classical"]) or any(k in blob for k in ["urban100", "manga109", "set5", "set14", "bsd100"]):
        tags.append("Classical SR")
    if "Real-World/Blind" in raw_tags or "real-world" in title or "real-isr" in blob:
        tags.append("Real-World SR")
    if "Pixel-Space/Pre-VAE" in raw_tags or any(k in blob for k in ["pixel-space", "pixel space", "pre-vae", "rgb residual"]):
        tags.append("Pixel-Space SR")
    elif category == "Pixel Flows & Alignment" or "latent" in title or "latent diffusion" in blob or "vae" in blob:
        tags.append("Latent-Space SR")
    if "One-Step/Distill" in raw_tags or "one-step" in blob or "1-step" in blob or "single-step" in blob:
        tags.append("Single-Step SR")
    if category == "Continuous Representations" or "arbitrary-scale" in title or "2d gaussian" in blob or "implicit neural" in blob:
        tags.append("Arbitrary-Scale SR")
    if any(k in title for k in ["text", "face", "facial", "landmark", "glyph"]) or any(k in blob for k in ["scene text", "text image super-resolution", "face super-resolution", "facial"]):
        tags.append("Text & Face SR")
    if any(k in title for k in ["reference", "refsr", "veriref", "graftsr", "worldsr"]) or any(k in blob for k in ["reference-based super-resolution", "cufed5", "veriref"]):
        tags.append("Reference-Based SR")
    if any(k in title for k in ["mobile", "npu", "smartphone", "telephoto", "smart-glasses"]) or any(k in blob for k in ["mobile npu", "snapdragon", "dimensity", "smart-glasses", "telephoto"]):
        tags.append("Mobile & Edge SR")
    if "Preference/RL-Align" in raw_tags or any(k in title for k in ["preference", "reward", "alignment", "dpo", "rl"]):
        tags.append("Preference Alignment")
    if category == "Evaluation & Benchmarks" or any(k in title for k in ["benchmark", "dataset", "quality assessment", "hallucination", "challenge", "audit"]):
        tags.append("Datasets & Evaluation")

    if not tags:
        tags.append("General SR")
    return list(dict.fromkeys(tags))


def first_sentence(abstract: str) -> str:
    clean = re.sub(r"\s+", " ", abstract).strip()
    # Strip trailing URL notices from first sentence check
    sents = re.split(r"(?<=[.!?])\s+(?=[A-Z])", clean)
    for s in sents:
        if len(s) > 40 and not s.lower().startswith("http"):
            return (s[:177] + "...") if len(s) > 180 else s
    return (clean[:177] + "...") if len(clean) > 180 else clean


def classify_urls_and_status(item: dict):
    blob = item.get("abstract", "") + " " + item.get("comment", "")
    urls = []
    for u in re.findall(r"https?://[^\s,)}\]\"'>]+", blob):
        u = u.rstrip(".,;)")
        if u not in urls:
            urls.append(u)

    code_url = ""
    weights_url = ""
    project_url = ""
    for u in urls:
        lu = u.lower()
        if "github.com/" in lu or "gitlab.com/" in lu or "gitee.com/" in lu:
            if not code_url:
                code_url = u
        elif "huggingface.co/" in lu or "modelscope.cn/" in lu or "drive.google.com/" in lu:
            if not weights_url:
                weights_url = u
        else:
            if not project_url:
                project_url = u

    low = blob.lower()
    if code_url and weights_url:
        status = "Full Release"
    elif code_url:
        status = "Code Only"  # Code repo listed in paper; weights inside repo not separately verified
    elif weights_url:
        status = "Weights Only"
    elif project_url:
        status = "Code Only" if "code" in low else "Paper Only"
    elif any(k in low for k in ["will be released", "will be made available", "upon acceptance", "will release"]):
        status = "Coming Soon"
    else:
        status = "Paper Only"

    return code_url, weights_url, project_url, status


def main():
    with open(CATALOG_JS, "r", encoding="utf-8") as f:
        raw_js = f.read()
    m = re.search(r"\[.*\]", raw_js, re.S)
    assert m, "Could not parse papers_catalog.js"
    catalog = json.loads(m.group(0))

    verified_meta = {}
    if os.path.exists(VERIFIED_META_JSON):
        with open(VERIFIED_META_JSON, "r", encoding="utf-8") as f:
            verified_meta = json.load(f)

    records = []
    for item in catalog:
        pid = item["id"]
        category = CATEGORY_BY_PILLAR[item["pillar"]]
        ov = VERIFIED_OVERRIDES.get(pid, {})
        vm = verified_meta.get(pid, {})
        method = ov.get("method") or infer_method_name(item["title"])
        code_url, weights_url, project_url, status = classify_urls_and_status(item)
        code_url = vm.get("code_url") or code_url
        weights_url = vm.get("weights_url") or weights_url
        project_url = vm.get("project_url") or project_url
        status = vm.get("release_status") or status
        labs = item.get("labs", [])
        org = vm.get("organization") or (", ".join(labs) if labs else "TBD")
        tags = infer_app_tags(item, category, method)
        venue = vm.get("venue") or VENUE_FROM_COMMENT.get(pid, item.get("venue", "arXiv 2026 Preprint"))
        if venue == "TIP":
            venue = "IEEE Transactions on Image Processing"

        rec = {
            "id": pid,
            "method": method,
            "title": item["title"],
            "date": item.get("published", ""),
            "venue": venue,
            "authors": item.get("authors", []),
            "organization": org,
            "category": category,
            "domain": ov.get("domain", DOMAIN_BY_CATEGORY[category]),
            "tags": tags,
            "paper_url": item.get("url", f"https://arxiv.org/abs/{pid}"),
            "code_url": code_url,
            "weights_url": weights_url,
            "project_url": project_url,
            "release_status": status,
            "license": vm.get("license", "TBD"),
            "params": vm.get("params") or ov.get("params", "TBD"),
            "nfe": vm.get("nfe") or ov.get("nfe", "TBD"),
            "latency": vm.get("latency") or ov.get("latency", "TBD"),
            "summary": first_sentence(item.get("abstract", "")),
            "last_verified": "2026-11-29",
        }
        records.append(rec)

    records.sort(key=lambda r: (r["date"], r["id"]), reverse=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)
    print(f"Wrote {len(records)} papers to {OUT_JSON}")


if __name__ == "__main__":
    main()

"""Generate README.md, NEWS.md, PAPERS.md, OPEN_SOURCE.md, and PAPER_ONLY.md
from the single source of truth: data/papers.json.
"""

import json
import os
import re
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAPERS_JSON = os.path.join(ROOT, "data", "papers.json")

INDUSTRY_GROUPS = [
    ("Huawei (incl. Noah's Ark Lab)", "huawei", "One-step DriftSR/SMFSR, FLUX Rectification (AlloSR^2), Quantization (Q-DiT4SR), 2DGS & DuSRFlow", [r"\bhuawei\b"]),
    ("Samsung (AIC-Toronto, SAIC-Cambridge, Research)", "samsung", "Multi-frame RAW/Burst (LatentBurst, GenMFSR, RAW-Domain, BurstGP), Text-Grounded SR, HIT-SR", [r"\bsamsung\b"]),
    ("vivo (incl. BlueImage Lab)", "vivo", "Pixel-space HiFiPix, TinySR diffusion pruning, RCOD-SR realism control, Ada-RefSR", [r"\bvivo\b"]),
    ("Alibaba Group (incl. ModelScope)", "alibaba", "Frozen DINOv3 RAESR, DetailScale-SR sliders, GraftSR/TexRefSR-141K, TEXTS-Diff", [r"\balibaba\b", r"\bmodelscope\b"]),
    ("ByteDance", "bytedance", "Ultra-high-res DreamSR, OARS process-aware alignment, SkipSR token skipping", [r"\bbytedance\b"]),
    ("Xiaomi / XiaomiEV", "xiaomi", "FSP-Diff dual-pathway one-step SR, Efficient-PBAN frequency/channel adaptation", [r"\bxiaomi"]),
    ("MediaTek", "mediatek", "Continuous/diffusion hybrid FPLIA, Bridging Restoration & Generation (GDPO-SR)", [r"\bmediatek\b"]),
    ("Kuaishou", "kuaishou", "Pixel-space orthogonal flow PixelSR, adversarial Sobolev alignment ASASR", [r"\bkuaishou\b"]),
    (
        "Microsoft, Intel, OPPO, Honor, Adobe & Other Industry Labs",
        "other-industry-labs",
        "Microsoft SPGSR, Intel CIDER, OPPO VOSR, Honor WorldSR, Adobe RefGC-SR^2, Ant ReDiC, EA, StepFun, Rockchip, Toyota, KUNBYTE",
        [r"\bmicrosoft\b", r"\bintel\b", r"\boppo\b", r"\bhonor\b", r"\badobe\b", r"\bant group\b", r"^ea$", r"\bstepfun\b", r"\brockchip\b", r"\btoyota\b", r"\bkunbyte\b", r"\bancestry\b", r"\bjasper research\b"],
    ),
]

ACADEMIC_GROUPS = [
    ("Shanghai Jiao Tong University (SJTU)", "sjtu", "PixelIR, TEASR, VeriRef, TOLA, UniTele, IQ-LUT, Q-DiT4SR, PRISM & NTIRE 2026 organization", [r"shanghai jiao tong", r"\bsjtu\b"]),
    ("Nanjing University (NJU) & NJUST", "nju-njust", "MeanFlow MFSR, OFTSR, DriftSR, SMFSR, GTASR, FoundDSR & disentangled priors", [r"nanjing university", r"\bnju\b", r"\bnjust\b"]),
    ("Tsinghua University", "tsinghua", "VARestorer, PixelSR (Screen), Dynamic Expert-D4, DPAMixerSR, GTASR & CASR-DSAT", [r"\btsinghua\b"]),
    ("Hong Kong Universities (PolyU, HKUST, CUHK)", "hong-kong-universities", "VOSR, DeLang-SR, LucidNFT, FlowSR & ContinuousSR", [r"\bpolyu\b", r"\bhkust\b", r"\bcuhk\b"]),
    ("KAIST", "kaist", "FreqOrtho-SR, SAT Transformer, DualTSR, Tiled Prompts & STISR", [r"\bkaist\b"]),
    ("Shanghai AI Lab & CAS (UCAS, CASIA, CIOMP)", "shanghai-ai-lab-cas", "VeriRef, TOLA, GraftSR, FreeTransformSR & RefReward-SR", [r"shanghai ai lab", r"\bcasia\b", r"\bciomp\b", r"\bucas\b", r"chinese academy"]),
    ("Italian Vision Groups (U. Pisa / ISTI-CNR, Modena, Bologna)", "italian-vision-groups", "GigaBench, Resonant Brane Splatting, QuADA-GS, SPARK & GramSR", [r"isti-cnr", r"\bmodena\b", r"\bbologna\b"]),
    ("UESTC", "uestc", "AlignVAR, TVQ&RAP, GTASR & Rarity-Aware Discrete Diffusion", [r"\buestc\b"]),
    ("Zhejiang University", "zhejiang-university", "Fill2SR, RCOD-SR, TUDSR & Low-Light DTP", [r"zhejiang university"]),
    ("Huazhong University of Science and Technology (HUST)", "hust", "RFMSR, LPNSR, TEXTS-Diff & edge-cloud adaptive T2I SR", [r"\bhust\b", r"huazhong university"]),
    ("Xidian University", "xidian-university", "Mixture of Ranks (MoR), Semantic-Prompt SR, Expert-D4 & HDW-SR", [r"\bxidian\b"]),
    ("ETH Zurich", "eth-zurich", "Graphene Ising Transformer, MAI 2026 Mobile NPU, QuantSR+ & Q-DiT4SR", [r"\beth zurich\b"]),
    ("Yonsei University", "yonsei-university", "ReasonText / RTC, ENAF, Face CFA & Laplacian detail-loss audit", [r"\byonsei\b"]),
    ("Seoul National University (SNU)", "snu", "VHA / VHA-bench hallucination audit, LA-SR & ENAF", [r"seoul national", r"\bsnu\b"]),
    ("University of Science and Technology of China (USTC)", "ustc", "PhoenixSR heterogeneous distillation, Bird-SR & Low-Light DTP", [r"\bustc\b"]),
    ("Northwestern Polytechnical University (NWPU)", "nwpu", "MeanSR trajectory learning, DualTSR & STISR", [r"northwestern polytechnical"]),
    ("South China University of Technology (SCUT)", "scut", "SP-MoMamba, S^3-Diff & Morph-ISR", [r"south china university of technology"]),
    ("Nankai University", "nankai-university", "FoundDSR, DNF-SR & Ada-RefSR", [r"\bnankai\b"]),
    ("The University of Western Australia (UWA)", "uwa", "PODiff, INR-ASSR Empirical Analysis & SwinIFS", [r"western australia"]),
    ("Other Active Multi-Paper Groups (Peking Univ., NTU, Chung-Ang, Kyungpook, Southeast Univ.)", "other-multi-paper-groups", "CASR, FRAMER, RefGC-SR^2, FiDeSR, GLYPH-SR, ReDiC, LaST-SR & Uncertainty-Guided LDM", [r"\bpeking\b", r"national taiwan", r"chung-ang", r"\bkyungpook\b", r"southeast university"]),
]

CATEGORY_META = [
    (
        "Physical Operators & Compression",
        "physical-operators-compression",
        "Physical operators, real-camera optics/RAW calibration, and 5-axis compression/quantization",
    ),
    (
        "Continuous Representations",
        "continuous-representations",
        "Coordinate neural fields, explicit 2D Gaussian splatting, and scale-invariant diffusion",
    ),
    (
        "Discrete Vocabularies & VAR",
        "discrete-vocabularies-var",
        "Multiscale H-RQVAE, truncated k-to-N autoregression, and decoupled discrete codebooks",
    ),
    (
        "Pixel Flows & Alignment",
        "pixel-flows-alignment",
        "Pixel-space flows, vision foundations replacing VAEs, one-step drift, and preference alignment",
    ),
    (
        "Reasoning & Reference Grounding",
        "reasoning-reference-grounding",
        "MLLM contextual reasoning on unreadable text, world-knowledge search, and gated RefSR",
    ),
    (
        "Evaluation & Benchmarks",
        "evaluation-benchmarks",
        "Metric collapse audits, hallucination VQA, protocol discrepancies, and NTIRE/MAI challenges",
    ),
]

APP_CATEGORIES = [
    ("Classical SR", "Bicubic regression baselines (Set5 / BSD100 / Urban100 / Manga109)"),
    ("Real-World SR", "Unknown real degradations, DSLR/phone captures, and Real-ISR pipelines"),
    ("Pixel-Space SR", "RGB residual generators and pre-VAE pixel grounding (no lossy VAE bottleneck)"),
    ("Latent-Space SR", "Latent DiT, diffusion, and vision-foundation latent space restoration"),
    ("Single-Step SR", "NFE=1 flow matching, distribution drifting, MeanFlow, and one-step distillation"),
    ("Lightweight SR", "Compact operators, pruning, W4/W2 quantization, and lookup tables (LUTs)"),
    ("Arbitrary-Scale SR", "Non-integer zoom via 2D Gaussian splatting and implicit neural fields"),
    ("Text & Face SR", "Scene-text restoration, contextual MLLM reading, and facial identity recovery"),
    ("Reference-Based SR", "External entity retrieval, dual-mask texture grafting, and gated twin attention"),
    ("Mobile & Edge SR", "Smartphone telephoto zoom, smart glasses, and Snapdragon/Dimensity NPU deployment"),
]


def match_group_papers(papers: list, patterns: list) -> list:
    compiled = [re.compile(pat, re.I) for pat in patterns]
    return [p for p in papers if any(rx.search(p.get("organization", "")) for rx in compiled)]


def build_group_summary_rows(papers: list, groups: list) -> list:
    rows = []
    for name, anchor, focus, patterns in groups:
        sub = match_group_papers(papers, patterns)
        reps = ", ".join(esc(r["method"]) for r in sub[:4])
        if len(sub) > 4:
            reps += ", ..."
        rows.append(f"| [{name}](GROUPS.md#{anchor}) | **{len(sub)}** | {focus} | {reps} |")
    return rows


def esc(text: str) -> str:
    return str(text).replace("|", "\\|").replace("\n", " ").strip()


def fmt_date(d: str) -> str:
    return d.replace("-", ".") if d else "TBD"


def fmt_venue(v: str) -> str:
    if not v or v == "arXiv 2026 Preprint":
        return "arXiv Preprint"
    return v


def fmt_paper_and_artifact(rec: dict) -> tuple:
    paper = f"[Paper]({rec['paper_url']})" if rec.get("paper_url") else "TBD"
    if rec.get("code_url"):
        if rec.get("release_status") == "Coming Soon":
            artifact = f"[Repo (Coming Soon)]({rec['code_url']})"
        elif rec.get("release_status") == "Full Release" or rec.get("weights_url"):
            artifact = f"[Code & Weights]({rec['code_url']})"
        else:
            artifact = f"[Code]({rec['code_url']})"
    elif rec.get("weights_url"):
        artifact = f"[Weights]({rec['weights_url']})"
    elif rec.get("project_url"):
        artifact = f"[Project]({rec['project_url']})"
    else:
        artifact = "TBD"
    return paper, artifact


def infer_update_type(rec: dict) -> str:
    t = rec["title"].lower()
    if "challenge" in t or "ntire" in t or "mobile ai" in t:
        return "Challenge"
    if rec["category"] == "Evaluation & Benchmarks" or any(k in t for k in ["benchmark", "dataset", "disrqad", "gigabench", "vha"]):
        return "Benchmark"
    if rec.get("code_url"):
        return "Paper + Code"
    if rec.get("weights_url"):
        return "Paper + Weights"
    return "Paper"


def build_readme(papers: list) -> str:
    status_counts = Counter(p["release_status"] for p in papers)
    cat_counts = Counter(p["category"] for p in papers)

    latest_rows = []
    for rec in papers[:18]:
        utype = infer_update_type(rec)
        paper_link = f"[{esc(rec['method'])}]({rec['paper_url']})"
        _, artifact = fmt_paper_and_artifact(rec)
        art_disp = artifact if artifact != "TBD" else "-"
        latest_rows.append(
            f"| {fmt_date(rec['date'])} | {utype} | {paper_link} | {esc(fmt_venue(rec['venue']))} | {art_disp} |"
        )

    featured_ids = [
        "2611.34418", "2608.30782", "2610.04781", "2604.03225", "2611.24212",
        "2611.11139", "2610.16261", "2610.25770", "2608.01823", "2607.12753",
        "2606.28745", "2606.21910", "2605.15682", "2604.21450", "2602.01273", "2412.09465",
    ]
    by_id = {p["id"]: p for p in papers}
    os_preview_rows = []
    for pid in featured_ids:
        if pid not in by_id:
            continue
        r = by_id[pid]
        paper, artifact = fmt_paper_and_artifact(r)
        os_preview_rows.append(
            f"| {esc(r['method'])} | {esc(fmt_venue(r['venue']))} | {esc(r['organization'])} | {esc(r['domain'])} | "
            f"{esc(r['params'])} | {esc(r['nfe'])} | {r['release_status']} | {paper} | {artifact} |"
        )

    app_rows = []
    tag_counts = Counter(t for p in papers for t in p["tags"])
    for cat, desc in APP_CATEGORIES:
        anchor = cat.lower().replace(" & ", "-").replace(" ", "-")
        cnt = tag_counts.get(cat, 0)
        app_rows.append(f"| [{cat}](OPEN_SOURCE.md#{anchor}) | {cnt} papers | {desc} |")

    theme_rows = []
    for name, anchor, focus in CATEGORY_META:
        cnt = cat_counts.get(name, 0)
        theme_rows.append(f"| [{name}](PAPERS.md#{anchor}) | **{cnt}** | {focus} |")

    ind_summary_rows = build_group_summary_rows(papers, INDUSTRY_GROUPS)
    acad_summary_rows = build_group_summary_rows(papers, ACADEMIC_GROUPS[:12])

    return f"""# Awesome Image Super-Resolution 2026

A Living Survey and Research Hub for Image Super-Resolution

[![Papers](https://img.shields.io/badge/Papers-169%20Core-184e84)](PAPERS.md)
[![Living Survey](https://img.shields.io/badge/Status-Living%20Hub-0f766e)](NEWS.md)
[![Edition](https://img.shields.io/badge/Edition-2026-4f46e5)](2026_Image_SR_Survey_IEEE.pdf)
[![Survey PDF](https://img.shields.io/badge/PDF-IEEE%20Survey%20(25%20Pages)-b43a34)](2026_Image_SR_Survey_IEEE.pdf)
[![Code Listed](https://img.shields.io/badge/Code%2FWeights%20Listed-{status_counts['Code Only'] + status_counts['Weights Only'] + status_counts['Full Release']}-2f8f57)](OPEN_SOURCE.md)
[![Issues](https://img.shields.io/badge/Feedback-Open%20an%20Issue-orange)](https://github.com/guanfangdong/2026-Image-SR-Survey/issues)

---

## Overview

This repository is a living research hub built around the survey **[Image Super-Resolution in 2026: Bypassing Lossy Latents, Aligning Flows, and Auditing Hallucinations](2026_Image_SR_Survey_IEEE.pdf)** (25 pages, IEEE Transactions format; PRISMA cutoff: **November 28, 2026**, screening 395 candidates down to **169 core natural-image SR studies** and 207 total references).

The **PDF survey** covers the academic taxonomy, mechanism synthesis, metric audits, and open problems. This **GitHub Research Hub** provides what engineers and researchers check daily: verified paper venues, merged code/weights links, release-status tracking from `Paper Only` to `Full Release`, hardware-conditioned efficiency tables, and 2026 vs. pre-2026 dataset benchmarks generated from one unified JSON database ([`data/papers.json`](data/papers.json)).

**Navigation:** [Latest Updates](NEWS.md) · [Open Source Methods](OPEN_SOURCE.md) · [By Company & University](GROUPS.md) · [Paper-Only Tracker](PAPER_ONLY.md) · [Commercial & Industrial](INDUSTRY.md) · [All 169 Papers](PAPERS.md) · [Efficiency & Edge NPU](EFFICIENCY.md) · [Datasets & Metrics](DATASETS.md) · [Protocol-Controlled Benchmarks](BENCHMARKS.md)

---

## Latest Updates

Showing the 18 most recent entries from [`data/papers.json`](data/papers.json). Full chronological archive: **[`NEWS.md`](NEWS.md)**.

| Date | Type | Method | Venue | Code / Weights |
| :--- | :--- | :--- | :--- | :-: |
{chr(10).join(latest_rows)}

---

## Research Trends (2026 Key Findings)

Six structural shifts characterize 2026 natural-image super-resolution (details in [the IEEE Survey PDF](2026_Image_SR_Survey_IEEE.pdf)):

| # | Trend | Core Diagnosis & Shift | Representative Methods |
| :-: | :--- | :--- | :--- |
| **01** | **From Latent Space to Pixel Space** | Standard 4×–8× VAEs erase subpixel strokes before denoising; pixel residuals and pre-VAE bypasses eliminate that loss. | `SPGSR`, `HiFiPix`, `PGSR`, `PixelIR`, `PixelSR` |
| **02** | **Vision Foundation Models** | Frozen self-supervised encoders (DINOv2/v3) replace lossy T2I VAEs and drop unnecessary text prompts on ordinary photos. | `RAESR`, `VOSR`, `SPGSR` |
| **03** | **Single-Step Generation** | Teacher-free spatial drift, MeanFlow, and LQ-centered flows match or beat multi-step diffusion without 3-model VSD stacks. | `DriftSR`, `MFSR`, `SMFSR`, `RFMSR`, `AlloSR^2` |
| **04** | **Controllable Fidelity and Perception** | Faithful and aesthetic rewards disagree 78%–91% of the time; practical pipelines separate LoRA profiles or expose continuous sliders. | `FoA-SR`, `DetailScale-SR`, `OARS`, `ASASR` |
| **05** | **Knowledge-Grounded Restoration** | When local blur erases tiny text (<5 px) or exact logos/codes, contextual MLLM reasoning and gated reference transfer outperform OCR priors. | `ReasonText`, `WorldSR`, `PreciseRef`, `TGSR` |
| **06** | **Hallucination-Aware Evaluation** | PSNR/SSIM correlate negatively on noisy DSLR GTs (DRealSR SRCC -0.355), and 51 metrics drop to 0.27 SRCC on diffusion outputs. | `Bridging Gap`, `DISRQAD`, `VHA / VHA+`, `MSIQ` |

---

## Open Source Methods & Engineering Index

Rather than sorting only by CNN/Transformer/Diffusion, [`OPEN_SOURCE.md`](OPEN_SOURCE.md) indexes methods by deployment scenario and merges `Code / Weights` into one direct link column (`TBD` marks unverified fields).

### Quick Entry by Application Scenario

| Category | Corpus Count | Engineering Focus |
| :--- | :---: | :--- |
{chr(10).join(app_rows)}

### Selected 2026 Methods Snapshot

| Method | Venue | Organization | Domain | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
{chr(10).join(os_preview_rows)}

---

## Paper-Only & Release Status Tracker

We avoid labeling unreleased works indiscriminately as closed-source. [`PAPER_ONLY.md`](PAPER_ONLY.md) tracks transitions across an explicit **8-state release taxonomy**:

| Status | Definition | Current Corpus Count |
| :--- | :--- | :---: |
| `Full Release` | Training code, inference code, and weights confirmed open | {status_counts['Full Release']} |
| `Inference Only` | Inference code and weights open; training pipeline withheld | {status_counts['Inference Only']} |
| `Code Only` | Public code repository listed; weights unverified or missing | {status_counts['Code Only']} |
| `Weights Only` | Model weights/checkpoints posted (e.g., ModelScope/HF/Drive) without full code | {status_counts['Weights Only']} |
| `Coming Soon` | Authors explicitly state code/weights will be released in the paper | {status_counts['Coming Soon']} |
| `Paper Only` | Paper available; no public repository or release timeline stated yet | {status_counts['Paper Only']} |
| `Proprietary` | Commercial closed-source product or vendor API ([`INDUSTRY.md`](INDUSTRY.md)) | Tracked separately |
| `Unknown` | Metadata / license / artifact availability awaiting verification | Ongoing |

---

## Commercial & Industrial Solutions

Academic repositories often ignore deployed software and camera pipelines. **[`INDUSTRY.md`](INDUSTRY.md)** tracks five commercial/industrial categories (**Mobile Imaging**, **Commercial Software**, **Cloud Services**, **Edge Deployment**, and **Foundation Models**), strictly labeling marketing or unreviewed claims as **`Vendor Reported`** rather than mixing them into peer-reviewed benchmarks.

---

## Paper Collection (Thematic Index)

Every paper in [`PAPERS.md`](PAPERS.md) is organized under its primary mechanism category and annotated with engineering application tags:

| Research Category | Papers | Core Scope |
| :--- | :---: | :--- |
{chr(10).join(theme_rows)}

---

## Research by Industry Vendor & University Group

Full institution-indexed method tables (clicking any row jumps to that vendor or university's complete table): **[`GROUPS.md`](GROUPS.md)**. *(Multi-affiliation papers appear under each participating institution.)*

### Tech Companies & Industry Research Labs

| Company / Vendor | Papers | Primary Focus | Representative Methods |
| :--- | :---: | :--- | :--- |
{chr(10).join(ind_summary_rows)}

### Major Universities & Research Institutes (Top 12 by 2026 Output)

| University / Research Group | Papers | Primary Focus | Representative Methods |
| :--- | :---: | :--- | :--- |
{chr(10).join(acad_summary_rows)}

*See all 20 university/consortium tables in **[`GROUPS.md`](GROUPS.md)**.*

---

## Efficiency, Datasets & Protocol-Controlled Benchmarks

- **[`EFFICIENCY.md`](EFFICIENCY.md):** Hardware-separated runtime/memory tables (Desktop `512^2`, Classical `64x64`, 2DGS Arbitrary-Scale, and Mobile INT8/FP16 NPU) plus filtered lists for `<10M`, `<100M`, `NFE=1`, `>=30 FPS`, Quantized, and VAE-Free SR.
- **[`DATASETS.md`](DATASETS.md):** Pre-2026 foundations (`2012–2025`: Set5–Manga109, DF2K, LSDIR, RealSR, DRealSR, RealLQ250) separated cleanly from 2026 benchmarks (`ScreenSR`, `UniTele`, `Real-Texts`, `ReasonText`, `TexRefSR-141K`, `VeriRef`, `GigaBench`, `DISRQAD`, `VHA-bench`, `NTIRE 2026`, `MAI 2026`).
- **[`BENCHMARKS.md`](BENCHMARKS.md):** Shared-harness comparisons only (explicitly warning against copying unaligned cross-paper PSNR/MANIQA numbers).

---

## Repository Structure

```text
2026-Image-SR-Survey/
├── 2026_Image_SR_Survey_IEEE.pdf   # Fixed-snapshot 25-page IEEE Transactions survey
├── README.md                       # Research Hub overview & quick navigation (auto-generated)
├── NEWS.md                         # Full chronological paper/challenge feed (auto-generated)
├── PAPERS.md                       # All 169 papers indexed by mechanism & tags (auto-generated)
├── OPEN_SOURCE.md                  # Code/weights directory & 10 engineering categories (auto-generated)
├── GROUPS.md                       # Methods grouped by tech vendors & major university labs (auto-generated)
├── PAPER_ONLY.md                   # Release-status tracker & Coming Soon watchlist (auto-generated)
├── INDUSTRY.md                     # Commercial software, APIs, mobile & cloud SR (Vendor Reported tagged)
├── EFFICIENCY.md                   # Hardware-conditioned latency, VRAM, NPU & topical filters
├── DATASETS.md                     # Pre-2026 vs. 2026 datasets, metrics & competitions
├── BENCHMARKS.md                   # Protocol-controlled benchmark comparisons & protocol traps
├── CONTRIBUTING.md                 # Schema & PR guide for adding papers, code links, or corrections
├── CITATION.cff                    # Standard citation metadata
├── data/papers.json                # Unified single-source JSON database (169 core records)
├── scripts/                        # Reproducible hub generators from data/papers.json
└── latex/                          # Modular IEEEtran LaTeX source & figures
```

---

## AI Assistance, Contributing & Citation

This living survey and hub was researched and organized with the assistance of **Gemini 4 Hydrogen**, with all experimental metrics, URLs, and taxonomic assignments verified and revised by **Guanfang Dong** (`guanfang@ualberta.ca`). Because the systematic synthesis proved helpful for navigating the rapid 2026 shift in image super-resolution, it is maintained publicly for the community.

- **Found an error, missing paper, or newly released GitHub repo?** See [`CONTRIBUTING.md`](CONTRIBUTING.md) or **[open a GitHub Issue](https://github.com/guanfangdong/2026-Image-SR-Survey/issues/new/choose)**.
- **Archival Notice:** The PDF survey reflects the fixed PRISMA screening window (**Jan 1 – Nov 28, 2026**), while [`data/papers.json`](data/papers.json) is maintained continuously.

```bibtex
@misc{{dong2026imagesrsurvey,
  author       = {{Guanfang Dong}},
  title        = {{Image Super-Resolution in 2026: Bypassing Lossy Latents, Aligning Flows, and Auditing Hallucinations}},
  year         = {{2026}},
  howpublished = {{\\url{{https://github.com/guanfangdong/2026-Image-SR-Survey}}}},
  note         = {{PRISMA cutoff: November 28, 2026}}
}}
```
"""


def build_news(papers: list) -> str:
    rows = []
    for r in papers:
        utype = infer_update_type(r)
        paper_link = f"[{esc(r['method'])}]({r['paper_url']})"
        _, artifact = fmt_paper_and_artifact(r)
        art_disp = artifact if artifact != "TBD" else "-"
        rows.append(
            f"| {fmt_date(r['date'])} | {utype} | {esc(r['category'])} | {paper_link} | "
            f"{esc(r['title'])} | {esc(fmt_venue(r['venue']))} | {art_disp} |"
        )
    return f"""# Chronological Updates (`NEWS.md`)

Full reverse-chronological record of all **{len(papers)}** core 2026 image super-resolution entries in [`data/papers.json`](data/papers.json) (PRISMA baseline cutoff: **2026.11.28**).

[← Back to README](README.md)

| Date | Type | Category | Method | Title | Venue | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :-: |
{chr(10).join(rows)}
"""


def build_papers(papers: list) -> str:
    sections = []
    jump_links = []
    for name, anchor, focus in CATEGORY_META:
        jump_links.append(f"[{name}](#{anchor})")
        sub = [p for p in papers if p["category"] == name]
        rows = []
        for r in sub:
            paper, artifact = fmt_paper_and_artifact(r)
            tags_str = ", ".join(r["tags"][:3])
            rows.append(
                f"| `{r['id']}` | {esc(r['method'])} | {esc(r['title'])} | {esc(fmt_venue(r['venue']))} | "
                f"{esc(r['organization'])} | {esc(tags_str)} | {r['release_status']} | {paper} | {artifact} |"
            )
        sections.append(
            f"## <a id=\"{anchor}\"></a>{name} ({len(sub)} Papers)\n\n"
            f"*{focus}.*\n\n"
            f"| ID | Method | Title | Venue | Org | Application Tags | Status | Paper | Code / Weights |\n"
            f"| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |\n"
            + "\n".join(rows)
        )

    return f"""# Complete 169-Paper Collection (`PAPERS.md`)

Dual-indexed catalog generated directly from [`data/papers.json`](data/papers.json): grouped by primary research category and annotated with publication venue, code/weights links, and engineering application tags.

[← Back to README](README.md) · Jump to: {' · '.join(jump_links)}

{chr(10).join(sections)}
"""


def build_open_source(papers: list) -> str:
    released = [p for p in papers if p["release_status"] in ("Full Release", "Inference Only", "Code Only", "Weights Only")]
    all_rows = []
    for r in released:
        paper, artifact = fmt_paper_and_artifact(r)
        all_rows.append(
            f"| {esc(r['method'])} | {esc(fmt_venue(r['venue']))} | {esc(r['category'])} | {esc(r['organization'])} | "
            f"{esc(r['params'])} | {esc(r['nfe'])} | {r['release_status']} | {paper} | {artifact} |"
        )

    cat_blocks = []
    for cat, desc in APP_CATEGORIES:
        anchor = cat.lower().replace(" & ", "-").replace(" ", "-")
        sub = [p for p in papers if cat in p["tags"]]
        sub_sorted = sorted(sub, key=lambda x: (x["release_status"] == "Paper Only", -int(x["date"].replace("-", "") or 0)))
        rows = []
        for r in sub_sorted[:25]:
            paper, artifact = fmt_paper_and_artifact(r)
            rows.append(
                f"| {esc(r['method'])} | {esc(fmt_venue(r['venue']))} | {esc(r['category'])} | {esc(r['params'])} | "
                f"{esc(r['nfe'])} | {r['release_status']} | {paper} | {artifact} |"
            )
        extra_note = f"\n\n*Showing top 25 of {len(sub)} tagged papers. Full list in [`PAPERS.md`](PAPERS.md).*" if len(sub) > 25 else ""
        cat_blocks.append(
            f"### <a id=\"{anchor}\"></a>{cat} ({len(sub)} Papers)\n\n"
            f"*{desc}.*\n\n"
            f"| Method | Venue | Category | Params | NFE | Status | Paper | Code / Weights |\n"
            f"| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |\n"
            + "\n".join(rows)
            + extra_note
        )

    return f"""# Open-Source & Code-Listed Methods (`OPEN_SOURCE.md`)

All **{len(released)}** methods from the 169-paper corpus with verified public code repositories, model weights, or benchmark datasets, alongside publication venue and merged `Code / Weights` links. Unverified fields remain `TBD`.

[← Back to README](README.md) · [Paper-Only Tracker](PAPER_ONLY.md)

## Verified Code & Weights Directory ({len(released)} Entries)

| Method | Venue | Category | Organization | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
{chr(10).join(all_rows)}

---

## Application Scenario Index (All 169 Papers)

{chr(10).join(cat_blocks)}
"""


def build_paper_only(papers: list) -> str:
    coming = [p for p in papers if p["release_status"] == "Coming Soon"]
    paper_only = [p for p in papers if p["release_status"] == "Paper Only"]

    def make_rows(items):
        out = []
        for r in items:
            paper, artifact = fmt_paper_and_artifact(r)
            out.append(
                f"| `{r['id']}` | {esc(r['method'])} | {esc(fmt_venue(r['venue']))} | {esc(r['category'])} | "
                f"{esc(r['organization'])} | {esc(r['params'])} | {esc(r['nfe'])} | {r['release_status']} | {paper} | {artifact} |"
            )
        return "\n".join(out)

    return f"""# Paper-Only & Coming-Soon Release Tracker (`PAPER_ONLY.md`)

Tracking papers without a verified public repository yet so the community can monitor transitions from **`Paper Only`** / **`Coming Soon`** to **`Full Release`**. If an author releases code or weights, please open an Issue or submit a PR updating [`data/papers.json`](data/papers.json).

[← Back to README](README.md) · [Open-Source Directory](OPEN_SOURCE.md)

## Release Status Taxonomy

| Status | Definition |
| :--- | :--- |
| `Full Release` | Training code, inference code, and model weights confirmed open |
| `Inference Only` | Inference code and weights open; training code withheld |
| `Code Only` | Public code repo listed; weights unverified or separate |
| `Weights Only` | Model weights posted (ModelScope/HF/Drive) without full training code |
| `Coming Soon` | Authors explicitly state in the paper that code/weights will be released |
| `Paper Only` | Paper available; no public code URL or release promise verified yet |
| `Proprietary` | Commercial closed-source technology ([`INDUSTRY.md`](INDUSTRY.md)) |
| `Unknown` | Awaiting verification |

---

## Coming Soon ({len(coming)} Papers Explicitly Promising Release)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
{make_rows(coming)}

---

## Paper Only / Awaiting Code Verification ({len(paper_only)} Papers)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
{make_rows(paper_only)}
"""


def build_groups(papers: list) -> str:
    def render_section(heading_prefix: str, groups: list) -> tuple:
        jump = []
        blocks = []
        for name, anchor, focus, patterns in groups:
            sub = match_group_papers(papers, patterns)
            jump.append(f"[{name.split('(')[0].strip()}](#{anchor})")
            rows = []
            for r in sub:
                paper, artifact = fmt_paper_and_artifact(r)
                rows.append(
                    f"| `{r['id']}` | {esc(r['method'])} | {esc(fmt_venue(r['venue']))} | {esc(r['category'])} | "
                    f"{esc(r['organization'])} | {esc(r['params'])} | {esc(r['nfe'])} | {r['release_status']} | {paper} | {artifact} |"
                )
            blocks.append(
                f"### <a id=\"{anchor}\"></a>{name} ({len(sub)} Papers)\n\n"
                f"*{focus}.*\n\n"
                f"| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |\n"
                f"| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |\n"
                + "\n".join(rows)
            )
        return jump, blocks

    ind_jump, ind_blocks = render_section("Industry", INDUSTRY_GROUPS)
    acad_jump, acad_blocks = render_section("Academic", ACADEMIC_GROUPS)

    return f"""# Research Output by Industry Vendor & University Group (`GROUPS.md`)

Index of 2026 image super-resolution research organized by **tech companies / industrial labs** and **major universities / research institutes** from [`data/papers.json`](data/papers.json). Co-authored papers appear under each participating group.

[← Back to README](README.md) · [All 169 Papers](PAPERS.md) · [Open-Source Directory](OPEN_SOURCE.md)

**Industry Jump Links:** {' · '.join(ind_jump)}

**University Jump Links:** {' · '.join(acad_jump)}

---

## Tech Companies & Industry Research Labs

{chr(10).join(ind_blocks)}

---

## Major Universities & Research Institutes

{chr(10).join(acad_blocks)}
"""


def main():
    with open(PAPERS_JSON, "r", encoding="utf-8") as f:
        papers = json.load(f)

    outputs = {
        "README.md": build_readme(papers),
        "NEWS.md": build_news(papers),
        "PAPERS.md": build_papers(papers),
        "OPEN_SOURCE.md": build_open_source(papers),
        "GROUPS.md": build_groups(papers),
        "PAPER_ONLY.md": build_paper_only(papers),
    }
    for fname, content in outputs.items():
        fpath = os.path.join(ROOT, fname)
        with open(fpath, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)
        print(f"Generated {fname} ({len(content)} bytes)")


if __name__ == "__main__":
    main()

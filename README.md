# Awesome Image Super-Resolution 2026

A Living Survey and Research Hub for Image Super-Resolution

[![Preprint](https://img.shields.io/badge/Preprints.org-202612.0288-0b5fff)](https://www.preprints.org/manuscript/202612.0288)
[![Papers](https://img.shields.io/badge/Papers-169%20Core-184e84)](PAPERS.md)
[![PDF](https://img.shields.io/badge/PDF-IEEE%2025%20Pages-b43a34)](2026_Image_SR_Survey_IEEE.pdf)
[![Code Listed](https://img.shields.io/badge/Code%2FWeights-75-2f8f57)](OPEN_SOURCE.md)

---

## Overview

This repository is a living research hub built around the survey **[Image Super-Resolution in 2026: Bypassing Lossy Latents, Aligning Flows, and Auditing Hallucinations](https://www.preprints.org/manuscript/202612.0288)** (**Preprints.org**, DOI: [`10.20944/preprints202612.0288.v1`](https://doi.org/10.20944/preprints202612.0288.v1); also available as [local IEEE PDF](2026_Image_SR_Survey_IEEE.pdf), 25 pages; fixed PDF snapshot PRISMA cutoff: **November 28, 2026**, 169 core studies—updated in this Living Hub to **75 peer-reviewed + 94 preprints** as late-2026/2027 conference decisions roll in).

The **PDF survey** covers the academic taxonomy, mechanism synthesis, metric audits, and open problems. This **GitHub Research Hub** provides what engineers and researchers check daily: verified paper venues, merged code/weights links, release-status tracking from `Paper Only` to `Full Release`, hardware-conditioned efficiency tables, and 2026 vs. pre-2026 dataset benchmarks generated from one unified JSON database ([`data/papers.json`](data/papers.json)).

**Navigation:** [Latest Updates](NEWS.md) · [Open Source Methods](OPEN_SOURCE.md) · [By Company & University](GROUPS.md) · [Paper-Only Tracker](PAPER_ONLY.md) · [Commercial & Industrial](INDUSTRY.md) · [All 169 Papers](PAPERS.md) · [Efficiency & Edge NPU](EFFICIENCY.md) · [Datasets & Metrics](DATASETS.md) · [Protocol-Controlled Benchmarks](BENCHMARKS.md)

---

## Latest Updates

Showing recent **post-cutoff living updates (Dec 2026)**, major **2026 industry/conference talks**, and the latest entries from the 169-paper PRISMA baseline ([`data/papers.json`](data/papers.json)). Full archive: **[`NEWS.md`](NEWS.md)**.

| Date | Type | Method / News | Venue / Source | Code / Weights |
| :--- | :--- | :--- | :--- | :-: |
| 2026.12.22 | Paper + Code `[Post-Cutoff]` | [RestoreSteer](https://arxiv.org/abs/2612.30822) (Training-free adaptive flow control for 4× SR/restoration, Nanjing Univ.) | ICLR 2027 | [Code](https://github.com/JinwenRRRR/RestoreSteer) |
| 2026.12.22 | Industry / Benchmark | [Topaz `Starlight 2.7`, `Hyperion 3` & `UpscaleBench`](INDUSTRY.md#6-real-time-neural-rendering-graphics-upscaling--conference-keynotes-2026) (4K/5K video diffusion + blind human benchmark) | Topaz Labs (`Vendor Reported`) | [UpscaleBench](https://upscalebench.com/) |
| 2026.12.21 | Paper `[Post-Cutoff]` | [SegESR](https://arxiv.org/abs/2612.34731) (Segmentation-guided diffusion SR vs. hallucinations, Sapienza / KTH) | arXiv Preprint | - |
| 2026.12.21 | Benchmark + Code `[Post-Cutoff]` | [Blind SR Evaluation Audit](https://arxiv.org/abs/2612.34233) (Benchmark & protocol dissection, HCMUT) | ECML-PKDD 2026 | [Code](https://github.com/hpcc-hcmut/BlindSR-Benchmark) |
| 2026.12.20 | Paper `[Post-Cutoff]` | [Extreme Face SR](https://arxiv.org/abs/2612.32769) (Restoration-oriented prior representation learning) | arXiv Preprint | - |
| 2026.12.18 | Paper `[Post-Cutoff]` | [FAHA-SR](https://arxiv.org/abs/2612.31011) (Lightweight frequency-aware hybrid attention SR) | arXiv Preprint | - |
| 2026.12.18 | Paper + Code `[Post-Cutoff]` | [SwiftVR](https://arxiv.org/abs/2606.09516) `[Video]` (Real-time 1080p 1-step generative video restoration) | ICLR 2027 | [Code](https://github.com/H-oliday/SwiftVR) |
| 2026.12.16 | Corpus Venue Upgrade | [VHA / VHA-bench](https://arxiv.org/abs/2610.25770) (+ 7 PRISMA corpus papers confirmed peer-reviewed: `CUST`, `SMFSR`, `GTASR`, `CASR`, `TinySR`, `DTP`, `RBS`) | ICLR 2027 / CVPR / ECCV / NeurIPS | [Code & Weights](https://github.com/dhryougit/Hallucination-Assessment) |
| 2026.12.16 | Paper `[Post-Cutoff]` | [AKQ + UWE](https://arxiv.org/abs/2612.26217) (`ShiftLUT` adaptive knot LUT compression, `69%` smaller; `v2`) | AAAI 2027 | - |
| 2026.12.16 | Industry / Venue | [Windows 11 Streaming SR (NPU/GPU/CPU) + Auto SR `120 FPS`, ICLR 2027 & NTIRE 2027](INDUSTRY.md#6-real-time-neural-rendering-graphics-upscaling--conference-keynotes-2026) | Microsoft / Venues (`Vendor Reported`) | - |
| 2026.12.15 | Benchmark `[Post-Cutoff]` | [AVT-VSR-1 / AVT-VSR-2](https://arxiv.org/abs/2612.25423) `[Video]` (VQA metric reliability audit on VSR, RWTH / TU Ilmenau) | arXiv Preprint | - |
| 2026.12.15 | Paper `[Post-Cutoff]` | [GaMEnhancer](https://arxiv.org/abs/2612.24557) `[Video/STVSR]` (Content-adaptive Gaussian continuous STVSR, BJTU / NUS) | arXiv Preprint | [Project](https://w-shuoyan.github.io/GaMEnhancer/) |
| 2026.12.14 | Paper + Code `[Post-Cutoff]` | [MetaVSR](https://arxiv.org/abs/2612.23313) `[Video]` (Edge-metadata 1-step `2B` DiT beating `DOVE-5B`, Northwestern / TCL) | NeurIPS 2026 | [Code](https://github.com/GuoJiaqi-1020/MetaVSR) |
| 2026.12.11 | Paper `[Post-Cutoff]` | [IST (Info-Shared Transformer)](https://arxiv.org/abs/2612.18129) (Channel/spatial-shared efficient SR Transformer, BIT / SJTU) | IEEE TPAMI | - |
| 2026.12.10 | Paper `[Post-Cutoff]` | [LOB-SR / LOB-Gen](https://arxiv.org/abs/2612.15991) (Capture-time ROI context ISP + multi-stream DiT, UT Austin / Samsung; `v2`) | arXiv Preprint | - |
| 2026.12.09 | Paper `[Post-Cutoff]` | [StreamST](https://arxiv.org/abs/2612.14373) `[Video/STVSR]` (1-step streaming diffusion + KV cache, NJU / Alibaba) | arXiv Preprint | - |
| 2026.12.08 | Paper `[Post-Cutoff]` | [NAGDiff](https://arxiv.org/abs/2612.12848) (2-step pixel diffusion + null-space guidance, NJUST / OPPO) | arXiv Preprint | [Repo (Coming Soon)](https://github.com/Chanson94/NAGDiff) |
| 2026.12.08 | Paper `[Post-Cutoff]` | [ReViseSR](https://arxiv.org/abs/2612.12336) (Selective residual revision of localized hallucinations, NJUST / HNU) | arXiv Preprint | [Repo (Coming Soon)](https://github.com/cywang22/ReViseSR) |
| 2026.12.08 | Paper `[Post-Cutoff]` | [AGPOSR](https://arxiv.org/abs/2612.12319) (Token-wise expert orchestration & strength modulation, NJUST / OPPO) | arXiv Preprint | [Repo (Coming Soon)](https://github.com/JyChen9811/AGPOSR) |
| 2026.12.08 | Industry | [Google DeepMind Nano Banana 3 — Native 8K Upscaling](INDUSTRY.md#6-real-time-neural-rendering-graphics-upscaling--conference-keynotes-2026) (`8192×8192` pipeline) | Google DeepMind (`Vendor Reported`) | - |
| 2026.12.06–12 | Conference / Talks | [NeurIPS 2026 (Sydney): `SSFMs` Oral, `Flow Map Denoisers` (Rice/NVIDIA), `HalluciText` (Samsung/UofT), `NSARM` & Hardware Upscalers (`NDSR`, AMD)](INDUSTRY.md#6-real-time-neural-rendering-graphics-upscaling--conference-keynotes-2026) | NeurIPS / Vendor News | [Flow Map](https://arxiv.org/abs/2606.19802) · [NSARM Code](https://github.com/Xiangtaokong/NSARM) |
| 2026.12.04 | Paper + Code `[Post-Cutoff]` | [DeltaSR](https://arxiv.org/abs/2612.07397) `[Video]` (1.8M spiking ×4 live upscaler w/ alertness tuning) | arXiv Preprint | [Code & Weights](https://github.com/TarunTomar122/deltasr) |
| 2026.12.03 | Paper + Code `[Post-Cutoff]` | [Stably Wrong / TexFlux](https://arxiv.org/abs/2612.08166) (Temporal filtering vs. hallucination + Lean proofs, HKUST-GZ) | arXiv Preprint | [Code & Proofs](https://github.com/PLANCK234/TexFlux) |
| 2026.12.03 | Paper + Code `[Post-Cutoff]` | [CAMSR](https://arxiv.org/abs/2612.04965) (Lightweight content-aware Mamba SR, CSU / Shanghai AI Lab) | IEEE Trans. AI (TAI) | [Code](https://github.com/nathan66666/CAMSR) |
| 2026.12.02 | Preprint Release | [2026 Image SR Survey (Preprints.org)](https://www.preprints.org/manuscript/202612.0288) | Preprints (DOI: `10.20944/preprints202612.0288.v1`) | [PDF](2026_Image_SR_Survey_IEEE.pdf) |
| 2026.12.02 | Paper + Code `[Post-Cutoff]` | [ScaleSR](https://arxiv.org/abs/2612.01466) (Tiling-free 4K 1-step pixel diffusion, SYSU/TUM/NTU) | arXiv Preprint | [Code](https://github.com/W-JG/ScaleSR) |
| 2026.12.01 | Paper `[Post-Cutoff]` | [Dual-Camera Multi-Ref Smartphone SR](https://arxiv.org/abs/2611.41664) (177M, Huawei Noah's Ark) | SIGGRAPH Asia 2026 | [Project](https://dual-camera-multi-ref-sr.github.io/) |
| 2026 | Industry / GTC Talk | [NVIDIA DLSS 5 — 3D-Guided Neural Rendering](INDUSTRY.md#6-real-time-neural-rendering-graphics-upscaling--conference-keynotes-2026) (1-step pixel diffusion + G-buffers) | NVIDIA GTC / GDC / SIGGRAPH (`Vendor Reported`) | - |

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
| [Classical SR](OPEN_SOURCE.md#classical-sr) | 6 papers | Bicubic regression baselines (Set5 / BSD100 / Urban100 / Manga109) |
| [Real-World SR](OPEN_SOURCE.md#real-world-sr) | 91 papers | Unknown real degradations, DSLR/phone captures, and Real-ISR pipelines |
| [Pixel-Space SR](OPEN_SOURCE.md#pixel-space-sr) | 7 papers | RGB residual generators and pre-VAE pixel grounding (no lossy VAE bottleneck) |
| [Latent-Space SR](OPEN_SOURCE.md#latent-space-sr) | 73 papers | Latent DiT, diffusion, and vision-foundation latent space restoration |
| [Single-Step SR](OPEN_SOURCE.md#single-step-sr) | 42 papers | NFE=1 flow matching, distribution drifting, MeanFlow, and one-step distillation |
| [Lightweight SR](OPEN_SOURCE.md#lightweight-sr) | 31 papers | Compact operators, pruning, W4/W2 quantization, and lookup tables (LUTs) |
| [Arbitrary-Scale SR](OPEN_SOURCE.md#arbitrary-scale-sr) | 15 papers | Non-integer zoom via 2D Gaussian splatting and implicit neural fields |
| [Text & Face SR](OPEN_SOURCE.md#text-face-sr) | 23 papers | Scene-text restoration, contextual MLLM reading, and facial identity recovery |
| [Reference-Based SR](OPEN_SOURCE.md#reference-based-sr) | 12 papers | External entity retrieval, dual-mask texture grafting, and gated twin attention |
| [Mobile & Edge SR](OPEN_SOURCE.md#mobile-edge-sr) | 8 papers | Smartphone telephoto zoom, smart glasses, and Snapdragon/Dimensity NPU deployment |

### Selected 2026 Methods Snapshot

| Method | Venue | Organization | Domain | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| SPGSR | arXiv Preprint | Microsoft | Pixel | 31.8M (53.9M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.34418) | TBD |
| PixelIR | arXiv Preprint | Shanghai Jiao Tong University | Pixel | 32.9M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.30782) | TBD |
| RAESR | arXiv Preprint | UC Berkeley, Alibaba Group, University of Michigan | Feature | 415M dec (719M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04781) | TBD |
| VOSR | CVPR 2026 | OPPO, PolyU | Latent | 620.7M / 1.74B | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.03225) | [Code](https://github.com/cswry/VOSR) |
| DetailScale-SR | arXiv Preprint | Alibaba / ModelScope, SJTU | Latent | Qwen-Image 2.1 + LoRA | Multi / 1 | Weights Only | [Paper](https://arxiv.org/abs/2611.24212) | [Weights](https://modelscope.cn/models/DiffSynth-Studio/Qwen-Image-2.1-SR) |
| Graphene | arXiv Preprint | ETH Zurich | Physical | 13.0M | 1 | Full Release | [Paper](https://arxiv.org/abs/2611.11139) | [Code & Weights](https://github.com/skethz/Graphene) |
| TGQ-MambaSR | NeurIPS 2026 | Kookmin University | Quantized | W4A4 / W2A2 | 1 | Code Only | [Paper](https://arxiv.org/abs/2610.16261) | [Code](https://github.com/imaboybut/TGQ-MambaSR) |
| VHA / VHA-bench | ICLR 2027 | Seoul National University | Evaluation | 8,767M (VHA) / 85M (VHA+) | - | Full Release | [Paper](https://arxiv.org/abs/2610.25770) | [Code & Weights](https://github.com/dhryougit/Hallucination-Assessment) |
| K2N | ACM MM 2026 | Sun Yat-Sen University & Beijing Institute of Technology | Discrete | 1.21B | K-k | Full Release | [Paper](https://arxiv.org/abs/2608.01823) | [Code & Weights](https://github.com/BRL-SYSU/K2NSR) |
| RFMSR | arXiv Preprint | Huazhong University of Science and Technology (HUST) | Latent | 655.9M / 1.74B | 1-many | Full Release | [Paper](https://arxiv.org/abs/2607.12753) | [Code & Weights](https://github.com/Faze-Hsw/RFMSR) |
| FreqOrtho-SR | ECCV 2026 | KAIST | Physical+Latent | 1.30B | 1 | Full Release | [Paper](https://arxiv.org/abs/2606.28745) | [Code & Weights](https://github.com/sonhm3029/FreqOrtho-SR) |
| FPLIA | ECCV 2026 | MediaTek | Continuous | 98.4M total (2.2M SwinIR + 92.1M LDM) | 1 / Diff. | Full Release | [Paper](https://arxiv.org/abs/2606.21910) | [Code & Weights](https://github.com/XUSean0118/FPLIA) |
| DreamSR | arXiv Preprint | ByteDance | Latent | SDXL + ControlNet (DiT) | 1+16 | Coming Soon | [Paper](https://arxiv.org/abs/2605.15682) | [Repo (Coming Soon)](https://github.com/jerrydong0219/DreamSR) |
| VARestorer | ICLR 2026 | Tsinghua University | Discrete | 27.3M tuned | 1 | Full Release | [Paper](https://arxiv.org/abs/2604.21450) | [Code & Weights](https://github.com/EternalEvan/VARestorer) |
| Q-DiT4SR | ICML 2026 | Huawei, ETH Zurich, SJTU | Quantized | 465M (W4A4) | Multi / 1 | Full Release | [Paper](https://arxiv.org/abs/2602.01273) | [Code & Weights](https://github.com/xunzhang1128/Q-DiT4SR) |
| OFTSR | ICLR 2026 | NJU | Latent | 173.9M / 552.8M | 1 | Full Release | [Paper](https://arxiv.org/abs/2412.09465) | [Code & Weights](https://github.com/yuanzhi-zhu/OFTSR) |

---

## Paper-Only & Release Status Tracker

We avoid labeling unreleased works indiscriminately as closed-source. [`PAPER_ONLY.md`](PAPER_ONLY.md) tracks transitions across an explicit **8-state release taxonomy**:

| Status | Definition | Current Corpus Count |
| :--- | :--- | :---: |
| `Full Release` | Training code, inference code, and weights confirmed open | 38 |
| `Inference Only` | Inference code and weights open; training pipeline withheld | 0 |
| `Code Only` | Public code repository listed; weights unverified or missing | 32 |
| `Weights Only` | Model weights/checkpoints posted (e.g., ModelScope/HF/Drive) without full code | 5 |
| `Coming Soon` | Authors explicitly state code/weights will be released in the paper | 9 |
| `Paper Only` | Paper available; no public repository or release timeline stated yet | 85 |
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
| [Physical Operators & Compression](PAPERS.md#physical-operators-compression) | **31** | Physical operators, real-camera optics/RAW calibration, and 5-axis compression/quantization |
| [Continuous Representations](PAPERS.md#continuous-representations) | **14** | Coordinate neural fields, explicit 2D Gaussian splatting, and scale-invariant diffusion |
| [Discrete Vocabularies & VAR](PAPERS.md#discrete-vocabularies-var) | **8** | Multiscale H-RQVAE, truncated k-to-N autoregression, and decoupled discrete codebooks |
| [Pixel Flows & Alignment](PAPERS.md#pixel-flows-alignment) | **75** | Pixel-space flows, vision foundations replacing VAEs, one-step drift, and preference alignment |
| [Reasoning & Reference Grounding](PAPERS.md#reasoning-reference-grounding) | **27** | MLLM contextual reasoning on unreadable text, world-knowledge search, and gated RefSR |
| [Evaluation & Benchmarks](PAPERS.md#evaluation-benchmarks) | **14** | Metric collapse audits, hallucination VQA, protocol discrepancies, and NTIRE/MAI challenges |

---

## Research by Industry Vendor & University Group

Full institution-indexed method tables (clicking any row jumps to that vendor or university's complete table): **[`GROUPS.md`](GROUPS.md)**. *(Multi-affiliation papers appear under each participating institution.)*

### Tech Companies & Industry Research Labs

| Company / Vendor | Papers | Primary Focus | Representative Methods |
| :--- | :---: | :--- | :--- |
| [Huawei (incl. Noah's Ark Lab)](GROUPS.md#huawei) | **8** | One-step DriftSR/SMFSR, FLUX Rectification (AlloSR^2), Quantization (Q-DiT4SR), 2DGS & DuSRFlow | DuSRFlow, DriftSR, FlowSR, SMFSR, ... |
| [Samsung (AIC-Toronto, SAIC-Cambridge, Research)](GROUPS.md#samsung) | **6** | Multi-frame RAW/Burst (LatentBurst, GenMFSR, RAW-Domain, BurstGP), Text-Grounded SR, HIT-SR | TGSR, HIT-SR, BurstGP, LatentBurst, ... |
| [vivo (incl. BlueImage Lab)](GROUPS.md#vivo) | **4** | Pixel-space HiFiPix, TinySR diffusion pruning, RCOD-SR realism control, Ada-RefSR | HiFiPix, Ada-RefSR, RCOD-SR, TinySR |
| [Alibaba Group (incl. ModelScope)](GROUPS.md#alibaba) | **4** | Frozen DINOv3 RAESR, DetailScale-SR sliders, GraftSR/TexRefSR-141K, TEXTS-Diff | DetailScale-SR, RAESR, GraftSR / TexRefSR-141K, TEXTS-Diff |
| [ByteDance](GROUPS.md#bytedance) | **3** | Ultra-high-res DreamSR, OARS process-aware alignment, SkipSR token skipping | DreamSR, OARS, SkipSR |
| [Xiaomi / XiaomiEV](GROUPS.md#xiaomi) | **2** | FSP-Diff dual-pathway one-step SR, Efficient-PBAN frequency/channel adaptation | FSP-Diff, Efficient-PBAN |
| [MediaTek](GROUPS.md#mediatek) | **2** | Continuous/diffusion hybrid FPLIA, Bridging Restoration & Generation (GDPO-SR) | FPLIA, Bridging Restoration and |
| [Kuaishou](GROUPS.md#kuaishou) | **2** | Pixel-space orthogonal flow PixelSR, adversarial Sobolev alignment ASASR | PixelSR, ASASR |
| [Microsoft, Intel, OPPO, Honor, Adobe & Other Industry Labs](GROUPS.md#other-industry-labs) | **13** | Microsoft SPGSR, Intel CIDER, OPPO VOSR, Honor WorldSR, Adobe RefGC-SR^2, Ant ReDiC, EA, StepFun, Rockchip, Toyota, KUNBYTE | SPGSR, CIDER, ReDiC, 4K Facial Assets, ... |

### Major Universities & Research Institutes (Top 12 by 2026 Output)

| University / Research Group | Papers | Primary Focus | Representative Methods |
| :--- | :---: | :--- | :--- |
| [Shanghai Jiao Tong University (SJTU)](GROUPS.md#sjtu) | **15** | PixelIR, TEASR, VeriRef, TOLA, UniTele, IQ-LUT, Q-DiT4SR, PRISM & NTIRE 2026 organization | PreciseRef / VeriRef, DetailScale-SR, UniTele, TOLA, ... |
| [Nanjing University (NJU) & NJUST](GROUPS.md#nju-njust) | **8** | MeanFlow MFSR, OFTSR, DriftSR, SMFSR, GTASR, FoundDSR & disentangled priors | DriftSR, FoundDSR, Rarity-Aware Discrete Diffusion, SMFSR, ... |
| [Tsinghua University](GROUPS.md#tsinghua) | **6** | VARestorer, PixelSR (Screen), Dynamic Expert-D4, DPAMixerSR, GTASR & CASR-DSAT | DPAMixerSR, PixelSR, Efficient Difficulty-Aware Dynamic, VARestorer, ... |
| [Hong Kong Universities (PolyU, HKUST, CUHK)](GROUPS.md#hong-kong-universities) | **5** | VOSR, DeLang-SR, LucidNFT, FlowSR & ContinuousSR | DeLang-SR, FlowSR, VOSR, LucidNFT, ... |
| [KAIST](GROUPS.md#kaist) | **5** | FreqOrtho-SR, SAT Transformer, DualTSR, Tiled Prompts & STISR | Coupled Continuous-Discrete Generation, FreqOrtho-SR, SAT, DualTSR, ... |
| [Shanghai AI Lab & CAS (UCAS, CASIA, CIOMP)](GROUPS.md#shanghai-ai-lab-cas) | **5** | VeriRef, TOLA, GraftSR, FreeTransformSR & RefReward-SR | PreciseRef / VeriRef, TOLA, FreeTransformSR, GraftSR / TexRefSR-141K, ... |
| [Italian Vision Groups (U. Pisa / ISTI-CNR, Modena, Bologna)](GROUPS.md#italian-vision-groups) | **5** | GigaBench, Resonant Brane Splatting, QuADA-GS, SPARK & GramSR | GigaBench, SPARK, Resonant Brane Splatting, QuADA-GS, ... |
| [UESTC](GROUPS.md#uestc) | **4** | AlignVAR, TVQ&RAP, GTASR & Rarity-Aware Discrete Diffusion | Rarity-Aware Discrete Diffusion, AlignVAR, GTASR, TVQ&RAP |
| [Zhejiang University](GROUPS.md#zhejiang-university) | **4** | Fill2SR, RCOD-SR, TUDSR & Low-Light DTP | Fill2SR, TUDSR, DTP (Low-Light), RCOD-SR |
| [Huazhong University of Science and Technology (HUST)](GROUPS.md#hust) | **4** | RFMSR, LPNSR, TEXTS-Diff & edge-cloud adaptive T2I SR | RFMSR, LPNSR, TEXTS-Diff, Enhancing Text-to-Image Generation |
| [Xidian University](GROUPS.md#xidian-university) | **4** | Mixture of Ranks (MoR), Semantic-Prompt SR, Expert-D4 & HDW-SR | Semantic-Prompt SR, Efficient Difficulty-Aware Dynamic, Mixture of Ranks, HDW-SR |
| [ETH Zurich](GROUPS.md#eth-zurich) | **4** | Graphene Ising Transformer, MAI 2026 Mobile NPU, QuantSR+ & Q-DiT4SR | Graphene, MAI 2026 4K NPU (LiteRF), QuantSR+, Q-DiT4SR |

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
├── README.md                       # Research Hub overview & quick navigation
├── NEWS.md                         # Full chronological paper/challenge feed
├── PAPERS.md                       # All 169 papers indexed by mechanism & tags
├── OPEN_SOURCE.md                  # Code/weights directory & 10 engineering categories
├── GROUPS.md                       # Methods grouped by tech vendors & major university labs
├── PAPER_ONLY.md                   # Release-status tracker & Coming Soon watchlist
├── INDUSTRY.md                     # Commercial software, APIs, mobile & cloud SR (Vendor Reported tagged)
├── EFFICIENCY.md                   # Hardware-conditioned latency, VRAM, NPU & topical filters
├── DATASETS.md                     # Pre-2026 vs. 2026 datasets, metrics & competitions
├── BENCHMARKS.md                   # Protocol-controlled benchmark comparisons & protocol traps
├── CONTRIBUTING.md                 # Schema & PR guide for adding papers, code links, or corrections
├── CITATION.cff                    # Standard citation metadata
├── data/papers.json                # Unified single-source JSON database (169 core records)
└── latex/                          # Modular IEEEtran LaTeX source & figures
```

---

## AI Assistance, Contributing & Citation

This living survey and hub was researched and organized with the assistance of **Gemini 4 Hydrogen**, with all experimental metrics, URLs, and taxonomic assignments verified and revised by **Guanfang Dong** (`guanfang@ualberta.ca`). Because the systematic synthesis proved helpful for navigating the rapid 2026 shift in image super-resolution, it is maintained publicly for the community.

- **Found an error, missing paper, or newly released GitHub repo?** See [`CONTRIBUTING.md`](CONTRIBUTING.md) or **[open a GitHub Issue](https://github.com/guanfangdong/2026-Image-SR-Survey/issues/new/choose)**.
- **Archival Notice:** The PDF survey reflects the fixed PRISMA screening window (**Jan 1 – Nov 28, 2026**), while [`data/papers.json`](data/papers.json) is maintained continuously.

```bibtex
@article{dong2026imagesr,
  doi       = {10.20944/preprints202612.0288.v1},
  url       = {https://doi.org/10.20944/preprints202612.0288.v1},
  year      = {2026},
  month     = {December},
  publisher = {Preprints},
  author    = {Guanfang Dong},
  title     = {Image Super-Resolution in 2026: Bypassing Lossy Latents, Aligning Flows, and Auditing Hallucinations},
  journal   = {Preprints}
}
```

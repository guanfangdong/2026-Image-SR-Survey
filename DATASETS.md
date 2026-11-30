# Datasets, Benchmarks, Metrics & Competitions (`DATASETS.md`)

Separating legacy pre-2026 datasets (`2012–2025`) from newly released 2026 evaluation suites, alongside audited IQA metrics and official challenges.

[← Back to README](README.md) · [Protocol-Controlled Benchmarks](BENCHMARKS.md)

---

## 1. Pre-2026 Training Datasets & Standard Test Sets (2012–2025)

| Dataset / Test Set | Role | Scale & Modality | Acquisition / Degradation | 2026 Audit Finding / Utility |
| :--- | :--- | :--- | :--- | :--- |
| **Set5 / Set14 / BSD100 / Urban100 / Manga109** | Classical test sets | 5 / 14 / 100 / 100 / 109 images | Clean RGB, bicubic downsampling | Standard regression benchmark; Set5 and B100 saturate within 0.05–0.10 dB. |
| **DIV2K** & **Flickr2K (DF2K)** | Train, val & test | 800 / 100 / 100 (DIV2K) + 2,650 (Flickr2K) 2K images | Synthetic bicubic or BSRGAN/Real-ESRGAN pools | Primary DF2K training pool; crop lists vary widely across 2026 papers. |
| **LSDIR** | Large train & test | 84,991 train / 1,000 val / 1,000 test | Clean high-res photos + synthetic degradations | Powers `DIV2K_LSDIR` splits in NTIRE 2026 Efficient SR. |
| **RealSR** & **DRealSR** | Paired real camera | 559 scenes (100 test) / 769 scenes (93 ×4 test) | Multi-focal DSLR captures (Canon, Nikon, 5 cameras) | Ground-truth captures often score `<60` on KonIQ++, causing negative PSNR/SSIM correlation with human preference (`Bridging Gap`). |
| **RealLR200 / RealLQ250 / RealPhoto60** | Wild unpaired test | 200 / 250 / 60 wild LQ photos | Authentic unknown degradations (no GT) | Standard Real-ISR perceptual test sets; vulnerable to NR-IQA reward hacking. |
| **FFHQ / CelebA-HQ** | Face priors | 70,000 / 30,000 faces (`1024²`) | High-quality aligned portraits | Face restoration and identity-preservation benchmarks. |
| **TextZoom** | Scene text SR | 17,367 train / 4,373 test pairs (easy/med/hard) | Paired focal-length text crops | Isolated text crops lack full-scene context for reasoning-level recovery. |
| **CUFED5 / WR-SR** | Reference SR | 126 test pairs (CUFED5); web-retrieved pairs (WR-SR) | Target LR + reference HR images | Do not test robustness against wrong/distractor references or exact barcode decoding. |

---

## 2. Newly Released 2026 Datasets & Diagnostic Benchmarks

| Dataset / Benchmark | Origin Paper | Scale & Modality | Focus / Degradation | Key Advance Over Pre-2026 Sets | Link |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **ScreenSR** | `VOSR` (CVPR 26) | Paired natural & complex scenes | Camera-to-display re-photography | Cleaner HR references and wider scale variety than RealSR/DRealSR. | [Code](https://github.com/cswry/VOSR) |
| **UniTele Telephoto** | `UniTele` | 519 train / 60 held-out pairs (Huawei, Apple, vivo) | Max optical vs. native digital zoom on dual displays | Models device-specific ISP ringing and lens color shifts. | [arXiv:2610.39617](https://arxiv.org/abs/2610.39617) |
| **SA-Text** | `TeReDiff` (ICLR 26) | ~100K scene images w/ polygon text masks | Dense degraded scene text | Large-scale VLM-verified scene-text training and evaluation. | ICLR 2026 |
| **Real-Texts** | `TEXTS-Diff` (ICASSP 26) | 34,875 paired bilingual (EN/ZH) images | Real degraded scene text with full background | Balances glyph legibility without eroding natural background textures. | [arXiv:2601.17340](https://arxiv.org/abs/2601.17340) |
| **ReasonText** | `Reading the Unreadable` (NeurIPS 26) | 513 human-curated pairs (Level 1 vs. Level 2) | Locally legible vs. context-reasoning-required text | Exposes 9%–24.5% Level-2 collapse in standard SR; pairs with `GTTCA`. | [arXiv:2611.15449](https://arxiv.org/abs/2611.15449) |
| **TexRefSR-141K & Eval** | `GraftSR` | 141,000 tuples w/ dual SAM-3 masks | Identical-instance e-commerce reference SR | Supervises mask-guided texture grafting under severe misalignment. | [arXiv:2608.25334](https://arxiv.org/abs/2608.25334) |
| **VeriRef** | `PreciseRef` | Barcodes, QR codes, text, faces + distractors | Exact transfer & wrong-reference resistance | Exposes 0% barcode decoding and 21.82% digit leakage in prior RefSR. | [arXiv:2611.33455](https://arxiv.org/abs/2611.33455) |
| **GigaBench** | `GigaBench` (WACV 27/2026) | 10 lossless gigapixel images (1.00–1.19 GPx) | Panoramas, pathology, satellite, industrial, synth | Benchmarks implicit, hybrid, and explicit continuous models at gigapixel scale. | [Project](https://matteofusconi.github.io/GigaBench) |
| **DISRQAD** | `DISRQAD` | 14,000 MOS ratings across 14 models | 10 diffusion + 4 non-diffusion models at ×2/×4 | Shows 51 standard metrics drop from 0.65 to 0.27 SRCC on diffusion SR. | [arXiv:2610.09077](https://arxiv.org/abs/2610.09077) |
| **VHA-bench** | `VHA` | 540 SR outputs from 90 RealSR refs (200 raters) | Human semantic hallucination ratings | Audits invented/erased scene evidence and validates VHA/VHA+ (`0.659 ρ`). | [Code](https://github.com/dhryougit/Hallucination-Assessment) |
| **Bridging Gap 2AFC** | `Bridging the Perception Gap` (CVPR 26) | 2,496 dark-room 3K human pairwise judgments | Five datasets including RealSR & DRealSR | Reveals negative FR correlations (`-0.355` PSNR) and introduces `RQI`. | [arXiv:2503.13074](https://arxiv.org/abs/2503.13074) |
| **COMPASS-20K** | `OARS` | 19,200 labeled comparison tuples | Fidelity vs. perceptual gain process rewards | Trains process reward model reaching 83.1% SRIQA-Bench accuracy. | [arXiv:2603.12811](https://arxiv.org/abs/2603.12811) |
| **Smart-Glasses Real Set** | `ReDiC` | 200 real smart-glasses captures + HR VLM eval | Wearable blur affecting VLM assistance | Evaluates downstream VLM semantic fidelity vs. hallucination risk. | [arXiv:2611.23674](https://arxiv.org/abs/2611.23674) |

---

## 3. Evaluation Metrics Breakdown (2026 Empirical Audit)

| Category | Metrics | DRealSR Human SRCC (`Bridging Gap`) | Diffusion Cliff (`DISRQAD`) | Hallucination Corr. (`VHA-bench ρ`) | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fidelity (FR)** | PSNR / SSIM | `-0.355` / `-0.354` (Negative) | Stable on regression, fails on diffusion | `0.162` / `0.010` | Penalizes crisp textures when DSLR GT has sensor blur (`KonIQ++ < 60`). |
| **Perceptual (FR)** | LPIPS / DISTS / TOPIQ-FR | `-0.141` / `-0.102` (`0.529` w/ RQI) | `0.763→0.300` (LPIPS), `0.811→0.397` (TOPIQ) | `0.083` / `0.066` (`0.173` A-FINE) | VGG/CNN features miss semantic text/pattern substitutions. |
| **No-Reference / VLM** | MUSIQ / MANIQA / CLIPIQA / Q-Align | `0.268` (CLIPIQA), `0.284` (MANIQA) | 51-metric median `0.65→0.27`, Q-Align `0.81→0.42` | `-0.008` (MUSIQ), `0.168` (CLIPIQA) | Vulnerable to RL reward hacking; ignores faithfulness to LR input. |
| **Hallucination & Scale Audits** | `VHA` / `VHA+` / `GTTCA` / `MSIQ` | Targets content faithfulness directly | Task-specific semantic checks | **`0.618` (VHA) / `0.659` (VHA+)** | Bidirectional VQA (`VHA+`) still needs GT; `MSIQ` avoids forced resizing errors. |

---

## 4. Official 2026 Competitions

| Competition | Track & Dataset | Winner & Key Result | Paper / Code |
| :--- | :--- | :--- | :---: |
| **11th NTIRE 2026 Efficient SR** | `DIV2K_LSDIR_valid` & `_test` (~26.90/26.99 dB PSNR) | XiaomiMM (`SPANV2`): **4.810 ms**, 0.139M params, fused `span_attn_op` CUDA kernel | [arXiv:2604.03198](https://arxiv.org/abs/2604.03198) |
| **4th NTIRE 2026 ×4 SR** | Bicubic ×4 (Restoration & Perceptual tracks) | SamsungAICamera: **33.73 dB** PSNR / 4.7853 score (76.29 MUSIQ) | [Code](https://github.com/zhengchen1999/NTIRE2026_ImageSR_x4) |
| **1st NTIRE 2026 Mobile Real-SR** | Real unknown degradation ×4 on mobile | VIPSL: **113.85×** speedup over 1-step diffusion via trimmed UNet/TAESD | [Code](https://github.com/jiatongli2024/NTIRE2026_Mobile_RealWorld_ImageSR) |
| **Mobile AI 2026 4K NPU** | `DIV2K` 720p→4K (×3) INT8 & FP16 tracks | AntYSP (`LiteRF`): **4.33 ms** (54.9 KB INT8, Snapdragon 8E Gen 5); ZTE_cv: 110 ms FP16 | [arXiv:2611.00963](https://arxiv.org/abs/2611.00963) |

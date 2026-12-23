# Commercial & Industrial Solutions (`INDUSTRY.md`)

Tracking deployed super-resolution systems, smartphone computational photography pipelines, desktop tools, cloud APIs, and industrial foundation efforts across five categories.

> **Verification Policy:** Product capabilities without a peer-reviewed benchmark table are explicitly marked **`Vendor Reported`** and are **never** ranked inside academic comparison tables ([`BENCHMARKS.md`](BENCHMARKS.md)).

[← Back to README](README.md) · [Efficiency & Edge NPU](EFFICIENCY.md)

---

## 1. Mobile Imaging & Smartphone Telephoto Pipelines

| Organization / Product | Category | Release / Year | Public Paper / Code | Status | Technical Focus & Evidence Tag |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **Google Pixel** (`Zoom Enhance` / `Photo Unblur`) | Mobile Imaging | 2024–2026 | Background papers (`InDI`, `Power of Context`) | `Proprietary` | On-device region diffusion upscaling and deblurring in Google Photos (**Vendor Reported** product; research published separately in TMLR / CVPR 2025). |
| **StepFun & SJTU** (`UniTele`) | Smartphone Telephoto | 2026-10 | [arXiv:2610.39617](https://arxiv.org/abs/2610.39617) | `Paper Only` | Device-conditioned telephoto modeling across Huawei, Apple, and vivo; gains +2.43 dB paired PSNR on FLUX.2/Qwen-Image yet exposes wild-shot MUSIQ drop (65.60 → 58.27). |
| **Samsung AI Toronto** (`RAW-Domain`) | Camera Sensor Optics | 2026-03 | [arXiv:2603.12493](https://arxiv.org/abs/2603.12493) | `Paper Only` | Calibrates per-device optical PSF kernels and Bayer RAW noise, reaching 32.41 dB / 1.19 MTF50 on unseen Pixel 6 Main captures. |
| **Honor** (`WorldSR`) | Mobile / Cloud Retrieval SR | 2026-10 | [Project Page](https://gwanjyun.github.io/worldsr.github.io/) · [arXiv:2610.28423](https://arxiv.org/abs/2610.28423) | `Paper Only` | Entity-level web/gallery retrieval for logos, book covers, and faces (NeurIPS 2026; ~26 min offline runtime, ~72 GB RAM). |
| **vivo BlueImage & BUPT** (`HiFiPix`) | Smartphone Real-ISR | 2026-10 | [arXiv:2610.35515](https://arxiv.org/abs/2610.35515) | `Coming Soon` | One-step pixel-space HiDream-O1 restoration with wavelet discriminator (0.27 s at 512²; 29.62 dB DRealSR). |

---

## 2. Commercial Desktop Software

| Vendor & Product | Category | Deployment | Primary Use Case | Status | Evidence Tag |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Topaz Labs** (`Topaz Photo AI` / `Gigapixel`) | Commercial Software | Desktop App & Plugins | Natural photographic restoration, noise reduction, and Recovery/Redefine upscaling | `Proprietary` | **Vendor Reported** (closed desktop models; no shared DF2K/RealSR open weights). |
| **Adobe** (`Camera Raw / Photoshop Super Resolution`) | Commercial Software | Creative Cloud / Desktop | Fast 2× linear (4× pixel) raw mosaic upscaling integrated in ACR/Lightroom | `Proprietary` | **Vendor Reported** (closed raw-domain model). |

---

## 3. Cloud Services & Generative Upscaling APIs

| Platform / Service | Category | Workflow | Positioning | Status | Evidence Tag |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Magnific AI** | Cloud Services | Web App & API | Prompt-steered generative texture re-synthesis and creative detail injection | `Proprietary` | **Vendor Reported** (closed commercial cloud pipeline prioritizing aesthetic re-synthesis over pixel fidelity). |
| **SUPIR Cloud Ecosystem** | Cloud / Open Ecosystem | Hosted API / Local GPU | Context-aware wild restoration backed by large T2I priors | Open / Hosted | Open research codebase (`yu2024supir`) wrapped by third-party cloud APIs; benchmarked across 2026 audits ([`BENCHMARKS.md`](BENCHMARKS.md)). |

---

## 4. Edge Deployment & Mobile NPU Champions

| Organization / Method | Hardware Target | Precision | Reported Latency & Size | Paper / Code | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **AntYSP** (`LiteRF`, MAI 2026 Winner) | Snapdragon 8 Elite Gen 5 NPU | INT8 (QNN) | 4.33 ms for 720p→4K (×3), 54.9 KB, 29.96 dB | [arXiv:2611.00963](https://arxiv.org/abs/2611.00963) | `Paper Only` |
| **ZTE_cv** (MAI 2026 FP16 Winner) | MediaTek Dimensity 9500 NPU | FP16 (Neuron) | 110 ms for 720p→4K (×3), 30.91 dB | [arXiv:2611.00963](https://arxiv.org/abs/2611.00963) | `Paper Only` |
| **XiaomiMM** (`SPANV2`, NTIRE 2026 Efficient) | GPU (CUDA fused kernel) | FP16/FP32 | 4.810 ms (0.139M params, 9.11G FLOPs) | [arXiv:2604.03198](https://arxiv.org/abs/2604.03198) | `Paper Only` |
| **VIPSL** (NTIRE 2026 Mobile Real-SR) | Mobile GPU/NPU track | Distilled | 113.85× speedup vs. 1-step diffusion baseline | [Code](https://github.com/jiatongli2024/NTIRE2026_Mobile_RealWorld_ImageSR) | `Code Only` |

---

## 5. Industrial Lab Foundation & Generative SR Models (2026)

| Lab / Organization | Method | Date | Substrate / Paradigm | Paper / Code | Status |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **Microsoft** | `SPGSR` | 2026-11 | 31.8M RGB residual + frozen DINOv2 (1 step, 18.05 ms) | [arXiv:2611.34418](https://arxiv.org/abs/2611.34418) | `Paper Only` |
| **Alibaba / ModelScope** | `DetailScale-SR` | 2026-11 | Qwen-Image-2.1 continuous detail slider `s ∈ [0,1]` | [ModelScope Weights](https://modelscope.cn/models/DiffSynth-Studio/Qwen-Image-2.1-SR) | `Weights Only` |
| **Alibaba & UC Berkeley** | `RAESR` | 2026-10 | Frozen 23-layer DINOv3-L replacing VAE (37.2 ms) | [arXiv:2610.04781](https://arxiv.org/abs/2610.04781) | `Paper Only` |
| **Huawei Noah's Ark & NJU** | `DriftSR` | 2026-10 | Discriminator-free spatial feature drift (0.195 s) | [arXiv:2610.04819](https://arxiv.org/abs/2610.04819) | `Paper Only` |
| **ByteDance Seed** | `DreamSR` | 2026-05 | Dual-branch tiling for ≥4K without hallucinations (86 s) | [Repo (Coming Soon)](https://github.com/jerrydong0219/DreamSR) | `Coming Soon` |
| **Kuaishou & CASIA** | `ASASR` | 2026-05 | Sobolev Riemannian flow alignment (ICML 2026) | [arXiv:2605.23264](https://arxiv.org/abs/2605.23264) | `Full Release` |
| **OPPO & PolyU** | `VOSR` | 2026-04 | Vision-only DiT without T2I text priors (CVPR 2026) | [Code](https://github.com/cswry/VOSR) | `Code Only` |
| **Samsung AI Cambridge** | `HIT-SR` | 2026-05 | 300M hierarchical H-RQVAE + DPO (ICML 2026) | [arXiv:2605.14891](https://arxiv.org/abs/2605.14891) | `Paper Only` |

---

## 6. Real-Time Neural Rendering, Graphics Upscaling & Conference Keynotes (2026)

While academic image SR focuses on standalone photographs, 2026 real-time graphics keynotes, commercial AI suites, and conference showcases show a clear convergence toward **one-step pixel-space diffusion grounded in auxiliary geometry/G-buffers**, **hardware Tensor-Core spatial/temporal upscalers**, and **cloud/workstation 8K generative pipelines**:

| Organization / Platform | Event / Release | Date | Technical Architecture & Claims | Public Reference | Evidence Tag |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **Topaz Labs (`Starlight 2.7`, `Hyperion 3` & `UpscaleBench`)** | Dec Software / Model & Benchmark Drop | 2026-12 | Releases **Starlight 2.7** (4K/5K diffusion video upscaling with depth-of-field/motion-blur preservation and sharpness dial), **Hyperion 3** (`HDR` + `Bit-Depth` 8-bit→10/16-bit debanding), iOS/Android `Topaz Web Video`, and **UpscaleBench** (pre-registered blind test: 30 video pros, 260 comparisons across `Starlight 2.6`, `Magnific Precision`, `FLUX 3 Precise`). | [Topaz Labs](https://www.topazlabs.com/) · [UpscaleBench](https://upscalebench.com/) | `Vendor Reported` |
| **Microsoft (`Windows 11 Streaming SR & Auto SR`)** | Windows App SDK `2.6.6 exp.` / Applied Sciences | 2026-12 | Launches local NPU/GPU/CPU **Streaming Super Resolution** models (`FaceFocused`, `TextFocused`, `Gaming SR`, `Camera Stabilization`, 15–60 FPS) across Windows 11, plus **Auto SR** upgrades adding `1080p` native & **120 FPS** mode with battery/Auto HDR support. | [Microsoft Windows](https://www.microsoft.com/en-us/windows/) | `Vendor Reported` |
| **ICLR 2027 & NTIRE 2027 (`@ CVPR`)** | Conference Decisions / Challenge Launch | 2026-12 | **ICLR 2027** final decisions released (`2026-12-16`)—newly confirmed acceptances include corpus benchmark [**`VHA / VHA-bench`**](https://arxiv.org/abs/2610.25770), [**`RestoreSteer`**](https://arxiv.org/abs/2612.30822) (`FLUX.2`/`Qwen-Image-Edit` adaptive flow control), and [**`SwiftVR`**](https://arxiv.org/abs/2606.09516) (`1080p` 1-step video restoration); **NTIRE 2027** dev phase opens `2026-12-29` on Codabench. | [ICLR 2027](https://iclr.cc/) · [RestoreSteer](https://github.com/JinwenRRRR/RestoreSteer) · [SwiftVR](https://github.com/H-oliday/SwiftVR) | `Peer-Reviewed / Venue` |
| **NeurIPS 2026 (Sydney)** | Main Orals, Workshops & Showcase (ICC Sydney, Dec 6–12) | 2026-12 | Main Oral **`Strong Stochastic Flow Maps (SSFMs)`** & STODY Workshop Oral **`Normalizing Flow Maps`**; Rice & NVIDIA [**`Flow Map Denoisers`**](https://arxiv.org/abs/2606.19802) (single-model distortion-perception dial for inverse problems); Samsung/UofT **`HalluciText`** (CW-CFG + VLM test-time guidance vs. diffusion text hallucination); PolyU [**`NSARM`**](https://arxiv.org/abs/2510.00820) (next-scale AR Real-ISR); plus corpus posters `ReasonText / RTC`, `WorldSR`, `DeLang-SR`, `PGSR`, `TGQ-MambaSR`, and `SKILD`. | [NeurIPS 2026](https://neurips.cc/) · [Flow Map Denoisers](https://arxiv.org/abs/2606.19802) · [NSARM](https://github.com/Xiangtaokong/NSARM) | `Peer-Reviewed` |
| **Google DeepMind (`Nano Banana 3`)** | Gemini 3 Image Series Release | 2026-12 | Introduces native **8K (`8192×8192`)** image upscaling (`task: "upscale"` in Gemini API / AI Studio from 2K+ inputs), RGBA alpha channels, and layer decomposition alongside generative asset editing (released Dec 8, 2026). | [Google DeepMind](https://deepmind.google/) | `Vendor Reported` |
| **Nintendo (`Switch 2 NDSR`)** | Proprietary Tensor-Core Spatial Upscaler | 2026-12 | Technical breakdowns (OatmealDome) revealed an unannounced proprietary **Nintendo Deep Super Resolution (`NDSR`)** spatial upscaler on Switch 2 Tensor Cores (SMAA + 1.5×/2× neural pass, sometimes paired with DLSS for final 4K output in titles such as *Mario Kart World*). | Technical Analysis | `Vendor Reported` |
| **AMD (`FSR 4 / 4.1` & Neural Rendering)** | TGA Fireside Chat / Radeon Rollout | 2026-12 | Ahead of The Game Awards 2026, AMD SVP Jack Huynh confirmed AMD is developing **neural rendering** to rival DLSS 5 and expanding **FSR 4.1** support across both newer and previous-generation RDNA 2 / RDNA 3 hardware. | Vendor Announcements | `Vendor Reported` |
| **NVIDIA (`DLSS 5`)** | GTC 2026 Keynote + GDC / SIGGRAPH Talks | 2026 | Moves from DLSS 1–4 upscaling/frame-gen to **3D-Guided Neural Rendering**: a one-step pixel-space diffusion stage conditioned on game engine frame color, depth, surface normals, albedo, lighting, and motion vectors on RTX 50 Series GPUs (`NBA 2K27`, `Hogwarts Legacy`, etc.). Shares structural DNA with academic game G-buffer conditioning (`CIDER`) and pixel-space one-step SR (`SPGSR`, `HiFiPix`). | [NVIDIA DLSS](https://www.nvidia.com/en-us/geforce/technologies/dlss/) · [GTC](https://www.nvidia.com/en-us/gtc/) | `Vendor Reported` |
| **Intel (`XeSS`)** | Arc XMX + Cross-Vendor Shader Path | 2026 | Uses dedicated XMX matrix engines on Intel Arc GPUs with cross-vendor shader fallback (`DP4a`). | Vendor Announcements | `Vendor Reported` |
| **Adobe (`MAX 2026`) & Topaz Labs** | Adobe MAX 2026 (Nov, Miami) / Precision Updates | 2026-11 | Local workstation 4K/8K neural upscaling and smart proxy workflows (Premiere/Photoshop + ASUS ProArt); expanded local AMD/NVIDIA acceleration in Topaz Photo/Video Precision engines & Topaz for Web. | Adobe MAX 2026 / Topaz Releases | `Vendor Reported` |

# Research Output by Industry Vendor & University Group (`GROUPS.md`)

Index of 2026 image super-resolution research organized by **tech companies / industrial labs** and **major universities / research institutes** from [`data/papers.json`](data/papers.json). Co-authored papers appear under each participating group.

[← Back to README](README.md) · [All 169 Papers](PAPERS.md) · [Open-Source Directory](OPEN_SOURCE.md)

**Industry Jump Links:** [Huawei](#huawei) · [Samsung](#samsung) · [vivo](#vivo) · [Alibaba Group](#alibaba) · [ByteDance](#bytedance) · [Xiaomi / XiaomiEV](#xiaomi) · [MediaTek](#mediatek) · [Kuaishou](#kuaishou) · [Microsoft, Intel, OPPO, Honor, Adobe & Other Industry Labs](#other-industry-labs)

**University Jump Links:** [Shanghai Jiao Tong University](#sjtu) · [Nanjing University](#nju-njust) · [Tsinghua University](#tsinghua) · [Hong Kong Universities](#hong-kong-universities) · [KAIST](#kaist) · [Shanghai AI Lab & CAS](#shanghai-ai-lab-cas) · [Italian Vision Groups](#italian-vision-groups) · [UESTC](#uestc) · [Zhejiang University](#zhejiang-university) · [Huazhong University of Science and Technology](#hust) · [Xidian University](#xidian-university) · [ETH Zurich](#eth-zurich) · [Yonsei University](#yonsei-university) · [Seoul National University](#snu) · [University of Science and Technology of China](#ustc) · [Northwestern Polytechnical University](#nwpu) · [South China University of Technology](#scut) · [Nankai University](#nankai-university) · [The University of Western Australia](#uwa) · [Other Active Multi-Paper Groups](#other-multi-paper-groups)

---

## Tech Companies & Industry Research Labs

### <a id="huawei"></a>Huawei (incl. Noah's Ark Lab) (8 Papers)

*One-step DriftSR/SMFSR, FLUX Rectification (AlloSR^2), Quantization (Q-DiT4SR), 2DGS & DuSRFlow.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.14630` | DuSRFlow | IEEE Transactions on Multimedia | Reasoning & Reference Grounding | Tianjin University & Huawei | 5.02M (0.65M flow) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.14630) | TBD |
| `2610.04819` | DriftSR | arXiv Preprint | Pixel Flows & Alignment | Nanjing University, NJUST, Huawei | 1,777M loaded | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04819) | TBD |
| `2605.12377` | FlowSR | ICCV 2025 | Pixel Flows & Alignment | CUHK & Huawei Noah's Ark Lab | SD2.1 + LoRA (r=32) | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.12377) | [Code & Weights](https://github.com/jiaqixuac/FlowSR) |
| `2605.09328` | SMFSR | arXiv Preprint | Pixel Flows & Alignment | Huawei, NJU | 366.2M tuned (SD3.5-M) | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.09328) | [Code & Weights](https://github.com/wzhu121/SMFSR) |
| `2604.19238` | AlloSR^2 | ECCV 2026 | Pixel Flows & Alignment | East China Normal University & Huawei Noah's Ark Lab | FLUX.1-dev + LoRA | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.19238) | TBD |
| `2602.01273` | Q-DiT4SR | ICML 2026 | Pixel Flows & Alignment | Huawei, ETH Zurich, SJTU | 465M (W4A4) | Multi / 1 | Full Release | [Paper](https://arxiv.org/abs/2602.01273) | [Code & Weights](https://github.com/xunzhang1128/Q-DiT4SR) |
| `2511.16024` | Mixture of Ranks | AAAI 2026 | Pixel Flows & Alignment | Xidian University & Huawei Noah's Ark Lab | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2511.16024) | TBD |
| `2503.06617` | ContinuousSR | ICLR 2026 | Continuous Representations | Huawei, HKUST-GZ | TBD | 1 (2DGS) | Full Release | [Paper](https://arxiv.org/abs/2503.06617) | [Code & Weights](https://github.com/peylnog/ContinuousSR) |
### <a id="samsung"></a>Samsung (AIC-Toronto, SAIC-Cambridge, Research) (6 Papers)

*Multi-frame RAW/Burst (LatentBurst, GenMFSR, RAW-Domain, BurstGP), Text-Grounded SR, HIT-SR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.14281` | TGSR | arXiv Preprint | Reasoning & Reference Grounding | Samsung AI Center Toronto, AMD, University of Toronto, Vector Institute, York University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.14281) | TBD |
| `2605.14891` | HIT-SR | ICML 2026 | Discrete Vocabularies & VAR | Samsung AI | 310M | 1 pass | Paper Only | [Paper](https://arxiv.org/abs/2605.14891) | TBD |
| `2604.23508` | BurstGP | arXiv Preprint | Reasoning & Reference Grounding | Samsung AI Center Toronto & University of Toronto | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.23508) | TBD |
| `2604.23268` | LatentBurst | arXiv Preprint | Physical Operators & Compression | Samsung Research | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.23268) | TBD |
| `2603.19187` | GenMFSR | arXiv Preprint | Pixel Flows & Alignment | Samsung Research America & Purdue University | 1.31B (1,310M) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.19187) | TBD |
| `2603.12493` | RAW-Domain | CVPR 2026 | Pixel Flows & Alignment | Samsung AI Center Toronto | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12493) | TBD |
### <a id="vivo"></a>vivo (incl. BlueImage Lab) (4 Papers)

*Pixel-space HiFiPix, TinySR diffusion pruning, RCOD-SR realism control, Ada-RefSR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.35515` | HiFiPix | arXiv Preprint | Pixel Flows & Alignment | vivo | 207.1M tuned (7.77B HiDream-O1) | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2610.35515) | TBD |
| `2602.01864` | Ada-RefSR | ICLR 2026 | Reasoning & Reference Grounding | Nankai University (VCIP) & vivo | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2602.01864) | TBD |
| `2509.10122` | RCOD-SR | AAAI 2026 | Pixel Flows & Alignment | Zhejiang University, Westlake University, vivo | 9.5M / 35.5M tuned | 1 | Full Release | [Paper](https://arxiv.org/abs/2509.10122) | [Code & Weights](https://github.com/Zongliang-Wu/RCOD) |
| `2508.17434` | TinySR | arXiv Preprint | Pixel Flows & Alignment | vivo | 83% pruned | 1 | Full Release | [Paper](https://arxiv.org/abs/2508.17434) | [Code & Weights](https://github.com/Microtreei/TinySR) |
### <a id="alibaba"></a>Alibaba Group (incl. ModelScope) (4 Papers)

*Frozen DINOv3 RAESR, DetailScale-SR sliders, GraftSR/TexRefSR-141K, TEXTS-Diff.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.24212` | DetailScale-SR | arXiv Preprint | Pixel Flows & Alignment | Alibaba / ModelScope, SJTU | Qwen-Image 2.1 + LoRA | Multi / 1 | Weights Only | [Paper](https://arxiv.org/abs/2611.24212) | [Weights](https://modelscope.cn/models/DiffSynth-Studio/Qwen-Image-2.1-SR) |
| `2610.04781` | RAESR | arXiv Preprint | Pixel Flows & Alignment | UC Berkeley, Alibaba Group, University of Michigan | 415M dec (719M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04781) | TBD |
| `2608.25334` | GraftSR / TexRefSR-141K | arXiv Preprint | Reasoning & Reference Grounding | Alibaba Group & UCAS | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2608.25334) | [Code](https://github.com/Yuqifan1117/GraftSR) |
| `2601.17340` | TEXTS-Diff | ICASSP 2026 | Reasoning & Reference Grounding | Alibaba Group, Wuhan University, HUST | SD2.1 | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2601.17340) | TBD |
### <a id="bytedance"></a>ByteDance (3 Papers)

*Ultra-high-res DreamSR, OARS process-aware alignment, SkipSR token skipping.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2605.15682` | DreamSR | arXiv Preprint | Pixel Flows & Alignment | ByteDance | SDXL + ControlNet (DiT) | 1+16 | Coming Soon | [Paper](https://arxiv.org/abs/2605.15682) | [Repo (Coming Soon)](https://github.com/jerrydong0219/DreamSR) |
| `2603.12811` | OARS | arXiv Preprint | Pixel Flows & Alignment | ByteDance | TBD | Multi / 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12811) | TBD |
| `2510.08799` | SkipSR | arXiv Preprint | Pixel Flows & Alignment | ByteDance | 3B | Multi | Paper Only | [Paper](https://arxiv.org/abs/2510.08799) | [Project](https://rccchoudhury.github.io/skipsr/) |
### <a id="xiaomi"></a>Xiaomi / XiaomiEV (2 Papers)

*FSP-Diff dual-pathway one-step SR, Efficient-PBAN frequency/channel adaptation.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2608.09373` | FSP-Diff | ACM MM 2026 | Pixel Flows & Alignment | Xiaomi Corporation | 2.06B (2.44T FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.09373) | TBD |
| `2602.21482` | Efficient-PBAN | ICASSP 2026 | Physical Operators & Compression | Cardiff University, Alpen-Adria-Universität, XiaomiEV, University of Surrey | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2602.21482) | [Code](https://github.com/Lighting-YXLI/Efficient-PBAN) |
### <a id="mediatek"></a>MediaTek (2 Papers)

*Continuous/diffusion hybrid FPLIA, Bridging Restoration & Generation (GDPO-SR).*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2606.21910` | FPLIA | ECCV 2026 | Continuous Representations | MediaTek | 98.4M total (2.2M SwinIR + 92.1M LDM) | 1 / Diff. | Full Release | [Paper](https://arxiv.org/abs/2606.21910) | [Code & Weights](https://github.com/XUSean0118/FPLIA) |
| `2604.24136` | Bridging Restoration and | arXiv Preprint | Pixel Flows & Alignment | National Yang Ming Chiao Tung University & MediaTek | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.24136) | TBD |
### <a id="kuaishou"></a>Kuaishou (2 Papers)

*Pixel-space orthogonal flow PixelSR, adversarial Sobolev alignment ASASR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.27759` | PixelSR | arXiv Preprint | Pixel Flows & Alignment | China University of Petroleum (East China) & Kuaishou | 773.4M | 25 | Paper Only | [Paper](https://arxiv.org/abs/2610.27759) | TBD |
| `2605.23264` | ASASR | ICML 2026 | Pixel Flows & Alignment | Kuaishou | SD2.1 + 14.8M-29.5M adv. | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.23264) | [Code & Weights](https://github.com/wafer-bob/ASASR) |
### <a id="other-industry-labs"></a>Microsoft, Intel, OPPO, Honor, Adobe & Other Industry Labs (13 Papers)

*Microsoft SPGSR, Intel CIDER, OPPO VOSR, Honor WorldSR, Adobe RefGC-SR^2, Ant ReDiC, EA, StepFun, Rockchip, Toyota, KUNBYTE.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.34418` | SPGSR | arXiv Preprint | Pixel Flows & Alignment | Microsoft | 31.8M (53.9M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.34418) | TBD |
| `2611.26963` | CIDER | arXiv Preprint | Pixel Flows & Alignment | Intel | 291M deploy (378M student) | Distilled | Paper Only | [Paper](https://arxiv.org/abs/2611.26963) | TBD |
| `2611.23674` | ReDiC | arXiv Preprint | Reasoning & Reference Grounding | Southeast University, Fuzhou University, Ant Group, University of Michigan | Curriculum | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.23674) | TBD |
| `2611.21890` | 4K Facial Assets | SIGGRAPH Asia 2026 | Pixel Flows & Alignment | EA | LoRA | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.21890) | TBD |
| `2610.41258` | PBSR | New Generation Computing | Reasoning & Reference Grounding | Toyota Technological Institute & Toyota Motor Corp. | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.41258) | TBD |
| `2610.39617` | UniTele | arXiv Preprint | Pixel Flows & Alignment | StepFun, SJTU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.39617) | TBD |
| `2610.28423` | WorldSR | NeurIPS 2026 | Reasoning & Reference Grounding | Honor | TBD | Multi | Weights Only | [Paper](https://arxiv.org/abs/2610.28423) | [Weights](https://huggingface.co/datasets/gwanjyun/worldsr_results) |
| `2607.08896` | HAT Super-Resolution and | ICIP 2026 | Physical Operators & Compression | Ancestry & Independent Researcher | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.08896) | TBD |
| `2606.15158` | RefGC-SR$^2$ | arXiv Preprint | Reasoning & Reference Grounding | Chung-Ang University & Adobe Research | TBD | TBD | Code Only | [Paper](https://arxiv.org/abs/2606.15158) | [Code](https://github.com/CMLab-Korea/arXiv26-RefGC-SR2) |
| `2604.11470` | DASP-SR | arXiv Preprint | Pixel Flows & Alignment | KUNBYTE | 2,250.13M (2.25B) | Multi | Code Only | [Paper](https://arxiv.org/abs/2604.11470) | [Code](https://github.com/jiyang0315/DASP-SR.git) |
| `2604.07000` | IQ-LUT | arXiv Preprint | Physical Operators & Compression | Shanghai Jiao Tong University & Rockchip Electronics | 34 KB / 124 KB | 1 (LUT) | Paper Only | [Paper](https://arxiv.org/abs/2604.07000) | TBD |
| `2604.03225` | VOSR | CVPR 2026 | Pixel Flows & Alignment | OPPO, PolyU | 620.7M / 1.74B | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.03225) | [Code](https://github.com/cswry/VOSR) |
| `2601.16660` | Fast, faithful and | arXiv Preprint | Pixel Flows & Alignment | Jasper Research & École Polytechnique (CNRS) | TBD | 1-4 | Paper Only | [Paper](https://arxiv.org/abs/2601.16660) | TBD |

---

## Major Universities & Research Institutes

### <a id="sjtu"></a>Shanghai Jiao Tong University (SJTU) (15 Papers)

*PixelIR, TEASR, VeriRef, TOLA, UniTele, IQ-LUT, Q-DiT4SR, PRISM & NTIRE 2026 organization.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.33455` | PreciseRef / VeriRef | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | FLUX.1-Fill | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.33455) | TBD |
| `2611.24212` | DetailScale-SR | arXiv Preprint | Pixel Flows & Alignment | Alibaba / ModelScope, SJTU | Qwen-Image 2.1 + LoRA | Multi / 1 | Weights Only | [Paper](https://arxiv.org/abs/2611.24212) | [Weights](https://modelscope.cn/models/DiffSynth-Studio/Qwen-Image-2.1-SR) |
| `2610.39617` | UniTele | arXiv Preprint | Pixel Flows & Alignment | StepFun, SJTU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.39617) | TBD |
| `2609.29240` | TOLA | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | 2.46M tuned | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.29240) | TBD |
| `2608.30782` | PixelIR | arXiv Preprint | Pixel Flows & Alignment | Shanghai Jiao Tong University | 32.9M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.30782) | TBD |
| `2607.17612` | Rarity-Aware Discrete Diffusion | arXiv Preprint | Discrete Vocabularies & VAR | UESTC, Nanjing University, SJTU | 8,081M (8.08B) | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2607.17612) | TBD |
| `2606.16188` | TEASR | ECCV 2026 | Pixel Flows & Alignment | SJTU | 20B (Qwen-Image) | 1-30 | Code Only | [Paper](https://arxiv.org/abs/2606.16188) | [Code](https://github.com/MediaX-SJTU/TEASR) |
| `2605.22351` | QuantSR+ | arXiv Preprint | Physical Operators & Compression | ETH Zurich & Shanghai Jiao Tong University | 108K-161K (ZCU104) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.22351) | TBD |
| `2605.13027` | PRISM | arXiv Preprint | Reasoning & Reference Grounding | Shanghai Jiao Tong University | SD3 | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.13027) | [Code & Weights](https://github.com/faithxuz/PRISM) |
| `2604.17306` | NTIRE 2026 Mobile Real-SR | NTIRE 2026 | Evaluation & Benchmarks | NTIRE 2026 Challenge Consortium (SJTU et al.) | Trimmed UNet/TAESD | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.17306) | [Code](https://github.com/jiatongli2024/NTIRE2026_Mobile_RealWorld_ImageSR) |
| `2604.14558` | NTIRE 2026 x4 | NTIRE 2026 | Evaluation & Benchmarks | NTIRE 2026 Challenge Consortium (SJTU et al.) | Ensemble | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.14558) | [Code](https://github.com/zhengchen1999/NTIRE2026_ImageSR_x4) |
| `2604.07000` | IQ-LUT | arXiv Preprint | Physical Operators & Compression | Shanghai Jiao Tong University & Rockchip Electronics | 34 KB / 124 KB | 1 (LUT) | Paper Only | [Paper](https://arxiv.org/abs/2604.07000) | TBD |
| `2603.17408` | Joint Degradation-Aware Arbitrary-Scale | IEEE Trans. Broadcasting | Continuous Representations | Shanghai Jiao Tong University | TBD | 20 / 50 | Paper Only | [Paper](https://arxiv.org/abs/2603.17408) | TBD |
| `2603.11680` | UCAN-L | CVPR 2026 | Pixel Flows & Alignment | SJTU | 48.4G MACs | 1 | Full Release | [Paper](https://arxiv.org/abs/2603.11680) | [Code & Weights](https://github.com/hokiyoshi/UCAN) |
| `2602.01273` | Q-DiT4SR | ICML 2026 | Pixel Flows & Alignment | Huawei, ETH Zurich, SJTU | 465M (W4A4) | Multi / 1 | Full Release | [Paper](https://arxiv.org/abs/2602.01273) | [Code & Weights](https://github.com/xunzhang1128/Q-DiT4SR) |
### <a id="nju-njust"></a>Nanjing University (NJU) & NJUST (8 Papers)

*MeanFlow MFSR, OFTSR, DriftSR, SMFSR, GTASR, FoundDSR & disentangled priors.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.04819` | DriftSR | arXiv Preprint | Pixel Flows & Alignment | Nanjing University, NJUST, Huawei | 1,777M loaded | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04819) | TBD |
| `2609.32323` | FoundDSR | arXiv Preprint | Continuous Representations | NJUST, NUS, Nankai University, Nanjing University | 51.85M (-S) / 657.44M | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2609.32323) | [Repo (Coming Soon)](https://github.com/yanzq95/FoundDSR) |
| `2607.17612` | Rarity-Aware Discrete Diffusion | arXiv Preprint | Discrete Vocabularies & VAR | UESTC, Nanjing University, SJTU | 8,081M (8.08B) | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2607.17612) | TBD |
| `2605.09328` | SMFSR | arXiv Preprint | Pixel Flows & Alignment | Huawei, NJU | 366.2M tuned (SD3.5-M) | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.09328) | [Code & Weights](https://github.com/wzhu121/SMFSR) |
| `2603.20690` | MFSR | arXiv Preprint | Pixel Flows & Alignment | Nanjing University & NTU | DiT4SR (SD3.5) | 1-many | Paper Only | [Paper](https://arxiv.org/abs/2603.20690) | TBD |
| `2603.07430` | Disentangled Textual Priors | CVPR 2026 | Reasoning & Reference Grounding | Nanjing University | 10.5B | 50 | Code Only | [Paper](https://arxiv.org/abs/2603.07430) | [Code](https://github.com/JL6666JL/DTPSR) |
| `2602.24240` | GTASR | arXiv Preprint | Pixel Flows & Alignment | UESTC, Tsinghua University, Nanjing University | 172M | 1 | Full Release | [Paper](https://arxiv.org/abs/2602.24240) | [Code & Weights](https://github.com/Blazedengcy/GTASR) |
| `2412.09465` | OFTSR | ICLR 2026 | Pixel Flows & Alignment | NJU | 173.9M / 552.8M | 1 | Full Release | [Paper](https://arxiv.org/abs/2412.09465) | [Code & Weights](https://github.com/yuanzhi-zhu/OFTSR) |
### <a id="tsinghua"></a>Tsinghua University (6 Papers)

*VARestorer, PixelSR (Screen), Dynamic Expert-D4, DPAMixerSR, GTASR & CASR-DSAT.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2609.32705` | DPAMixerSR | arXiv Preprint | Physical Operators & Compression | Tsinghua University (SIGS) | 383K (24.7G MAdds) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.32705) | TBD |
| `2608.00646` | PixelSR | arXiv Preprint | Physical Operators & Compression | Tsinghua University | 1.7M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.00646) | TBD |
| `2607.15711` | Efficient Difficulty-Aware Dynamic | arXiv Preprint | Pixel Flows & Alignment | Xidian University & Tsinghua University | 1.63B (1.81T FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2607.15711) | TBD |
| `2604.21450` | VARestorer | ICLR 2026 | Discrete Vocabularies & VAR | Tsinghua University | 27.3M tuned | 1 | Full Release | [Paper](https://arxiv.org/abs/2604.21450) | [Code & Weights](https://github.com/EternalEvan/VARestorer) |
| `2604.06816` | Enhanced Self-Supervised Multi-Image | arXiv Preprint | Physical Operators & Compression | Tsinghua University & Fuzhou University | 14.45M | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.06816) | [Code](https://github.com/luffy5511/CASR-DSAT) |
| `2602.24240` | GTASR | arXiv Preprint | Pixel Flows & Alignment | UESTC, Tsinghua University, Nanjing University | 172M | 1 | Full Release | [Paper](https://arxiv.org/abs/2602.24240) | [Code & Weights](https://github.com/Blazedengcy/GTASR) |
### <a id="hong-kong-universities"></a>Hong Kong Universities (PolyU, HKUST, CUHK) (5 Papers)

*VOSR, DeLang-SR, LucidNFT, FlowSR & ContinuousSR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.10485` | DeLang-SR | NeurIPS 2026 | Reasoning & Reference Grounding | PolyU | SD3 + 4.48M LoRA | Multi | Full Release | [Paper](https://arxiv.org/abs/2611.10485) | [Code & Weights](https://github.com/moriyaya/DeLang-SR) |
| `2605.12377` | FlowSR | ICCV 2025 | Pixel Flows & Alignment | CUHK & Huawei Noah's Ark Lab | SD2.1 + LoRA (r=32) | 1 | Full Release | [Paper](https://arxiv.org/abs/2605.12377) | [Code & Weights](https://github.com/jiaqixuac/FlowSR) |
| `2604.03225` | VOSR | CVPR 2026 | Pixel Flows & Alignment | OPPO, PolyU | 620.7M / 1.74B | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.03225) | [Code](https://github.com/cswry/VOSR) |
| `2603.05947` | LucidNFT | arXiv Preprint | Pixel Flows & Alignment | HKUST(GZ) | TBD | Multi | Full Release | [Paper](https://arxiv.org/abs/2603.05947) | [Code & Weights](https://github.com/W2GenAI-Lab/LucidNFT) |
| `2503.06617` | ContinuousSR | ICLR 2026 | Continuous Representations | Huawei, HKUST-GZ | TBD | 1 (2DGS) | Full Release | [Paper](https://arxiv.org/abs/2503.06617) | [Code & Weights](https://github.com/peylnog/ContinuousSR) |
### <a id="kaist"></a>KAIST (5 Papers)

*FreqOrtho-SR, SAT Transformer, DualTSR, Tiled Prompts & STISR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2608.04525` | Coupled Continuous-Discrete Generation | arXiv Preprint | Continuous Representations | Northwestern Polytechnical University & KAIST | 203M | 4 | Paper Only | [Paper](https://arxiv.org/abs/2608.04525) | TBD |
| `2606.28745` | FreqOrtho-SR | ECCV 2026 | Pixel Flows & Alignment | KAIST | 1.30B | 1 | Full Release | [Paper](https://arxiv.org/abs/2606.28745) | [Code & Weights](https://github.com/sonhm3029/FreqOrtho-SR) |
| `2604.07994` | SAT | CVPR 2026 | Physical Operators & Compression | KAIST | 763K (light) / 19.5M | 1 | Code Only | [Paper](https://arxiv.org/abs/2604.07994) | [Code](https://github.com/PhuTran1005/SAT) |
| `2603.14207` | DualTSR | arXiv Preprint | Discrete Vocabularies & VAR | Northwestern Polytechnical University & KAIST | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2603.14207) | TBD |
| `2602.03342` | Tiled Prompts | arXiv Preprint | Reasoning & Reference Grounding | KAIST AI | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.03342) | [Project](https://bryanswkim.github.io/tiled-prompts/) |
### <a id="shanghai-ai-lab-cas"></a>Shanghai AI Lab & CAS (UCAS, CASIA, CIOMP) (5 Papers)

*VeriRef, TOLA, GraftSR, FreeTransformSR & RefReward-SR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.33455` | PreciseRef / VeriRef | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | FLUX.1-Fill | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.33455) | TBD |
| `2609.29240` | TOLA | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | 2.46M tuned | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.29240) | TBD |
| `2609.05912` | FreeTransformSR | arXiv Preprint | Pixel Flows & Alignment | CIOMP, Chinese Academy of Sciences | 653K | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.05912) | TBD |
| `2608.25334` | GraftSR / TexRefSR-141K | arXiv Preprint | Reasoning & Reference Grounding | Alibaba Group & UCAS | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2608.25334) | [Code](https://github.com/Yuqifan1117/GraftSR) |
| `2603.24198` | RefReward-SR | arXiv Preprint | Reasoning & Reference Grounding | CASIA (Chinese Academy of Sciences) | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2603.24198) | TBD |
### <a id="italian-vision-groups"></a>Italian Vision Groups (U. Pisa / ISTI-CNR, Modena, Bologna) (5 Papers)

*GigaBench, Resonant Brane Splatting, QuADA-GS, SPARK & GramSR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.31644` | GigaBench | WACV 2027 | Evaluation & Benchmarks | University of Bologna & Ca' Foscari University of Venice | TBD | - | Weights Only | [Paper](https://arxiv.org/abs/2610.31644) | [Weights](https://huggingface.co/datasets/Fusco6/GigaBench) |
| `2609.03813` | SPARK | arXiv Preprint | Pixel Flows & Alignment | University of Modena and Reggio Emilia | 274K tuned (frozen DiT) | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.03813) | TBD |
| `2606.29453` | Resonant Brane Splatting | arXiv Preprint | Continuous Representations | University of Pisa & ISTI-CNR | TBD | TBD | Full Release | [Paper](https://arxiv.org/abs/2606.29453) | [Code & Weights](https://github.com/GiulioFede/ResonantBraneSplatting) |
| `2606.29400` | QuADA-GS | arXiv Preprint | Continuous Representations | University of Pisa & ISTI-CNR | EDSR/RDN + 2DGS | 1 (2DGS) | Paper Only | [Paper](https://arxiv.org/abs/2606.29400) | TBD |
| `2604.25457` | GramSR | ICPR 2026 | Pixel Flows & Alignment | University of Modena and Reggio Emilia | TBD | 1 | Full Release | [Paper](https://arxiv.org/abs/2604.25457) | [Code & Weights](https://github.com/aimagelab/GramSR) |
### <a id="uestc"></a>UESTC (4 Papers)

*AlignVAR, TVQ&RAP, GTASR & Rarity-Aware Discrete Diffusion.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2607.17612` | Rarity-Aware Discrete Diffusion | arXiv Preprint | Discrete Vocabularies & VAR | UESTC, Nanjing University, SJTU | 8,081M (8.08B) | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2607.17612) | TBD |
| `2603.00589` | AlignVAR | CVPR 2026 | Discrete Vocabularies & VAR | UESTC | 1,056.5M | 10 | Paper Only | [Paper](https://arxiv.org/abs/2603.00589) | TBD |
| `2602.24240` | GTASR | arXiv Preprint | Pixel Flows & Alignment | UESTC, Tsinghua University, Nanjing University | 172M | 1 | Full Release | [Paper](https://arxiv.org/abs/2602.24240) | [Code & Weights](https://github.com/Blazedengcy/GTASR) |
| `2509.23774` | TVQ&RAP | ICLR 2026 | Discrete Vocabularies & VAR | UESTC | 57M | 1 | Full Release | [Paper](https://arxiv.org/abs/2509.23774) | [Code & Weights](https://github.com/CVL-UESTC/TVQ-RAP) |
### <a id="zhejiang-university"></a>Zhejiang University (4 Papers)

*Fill2SR, RCOD-SR, TUDSR & Low-Light DTP.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2609.33582` | Fill2SR | ECCV 2026 | Pixel Flows & Alignment | Zhejiang University | 0.65B tuned (FLUX.1-Fill) | Multi | Full Release | [Paper](https://arxiv.org/abs/2609.33582) | [Code & Weights](https://github.com/Xingfu-Yi/Fill2SR) |
| `2606.09608` | TUDSR | arXiv Preprint | Pixel Flows & Alignment | East China Normal University & Zhejiang University | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2606.09608) | [Repo (Coming Soon)](https://github.com/wuer5/TUDSR) |
| `2603.27301` | DTP (Low-Light) | arXiv Preprint | Pixel Flows & Alignment | Hefei University of Technology, USTC, Zhejiang University | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2603.27301) | [Code](https://github.com/JXVision/DTP) |
| `2509.10122` | RCOD-SR | AAAI 2026 | Pixel Flows & Alignment | Zhejiang University, Westlake University, vivo | 9.5M / 35.5M tuned | 1 | Full Release | [Paper](https://arxiv.org/abs/2509.10122) | [Code & Weights](https://github.com/Zongliang-Wu/RCOD) |
### <a id="hust"></a>Huazhong University of Science and Technology (HUST) (4 Papers)

*RFMSR, LPNSR, TEXTS-Diff & edge-cloud adaptive T2I SR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2607.12753` | RFMSR | arXiv Preprint | Pixel Flows & Alignment | Huazhong University of Science and Technology (HUST) | 655.9M / 1.74B | 1-many | Full Release | [Paper](https://arxiv.org/abs/2607.12753) | [Code & Weights](https://github.com/Faze-Hsw/RFMSR) |
| `2603.21045` | LPNSR | arXiv Preprint | Pixel Flows & Alignment | Huazhong University of Science and Technology (HUST) | TBD | TBD | Code Only | [Paper](https://arxiv.org/abs/2603.21045) | [Code](https://github.com/Faze-Hsw/LPNSR) |
| `2601.17340` | TEXTS-Diff | ICASSP 2026 | Reasoning & Reference Grounding | Alibaba Group, Wuhan University, HUST | SD2.1 | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2601.17340) | TBD |
| `2601.14741` | Enhancing Text-to-Image Generation | arXiv Preprint | Pixel Flows & Alignment | Huazhong University of Science and Technology (HUST) | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.14741) | TBD |
### <a id="xidian-university"></a>Xidian University (4 Papers)

*Mixture of Ranks (MoR), Semantic-Prompt SR, Expert-D4 & HDW-SR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.12025` | Semantic-Prompt SR | arXiv Preprint | Reasoning & Reference Grounding | Xidian University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2611.12025) | TBD |
| `2607.15711` | Efficient Difficulty-Aware Dynamic | arXiv Preprint | Pixel Flows & Alignment | Xidian University & Tsinghua University | 1.63B (1.81T FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2607.15711) | TBD |
| `2511.16024` | Mixture of Ranks | AAAI 2026 | Pixel Flows & Alignment | Xidian University & Huawei Noah's Ark Lab | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2511.16024) | TBD |
| `2511.13175` | HDW-SR | arXiv Preprint | Pixel Flows & Alignment | Xidian University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2511.13175) | TBD |
### <a id="eth-zurich"></a>ETH Zurich (4 Papers)

*Graphene Ising Transformer, MAI 2026 Mobile NPU, QuantSR+ & Q-DiT4SR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.11139` | Graphene | arXiv Preprint | Physical Operators & Compression | ETH Zurich | 13.0M | 1 | Full Release | [Paper](https://arxiv.org/abs/2611.11139) | [Code & Weights](https://github.com/skethz/Graphene) |
| `2611.00963` | MAI 2026 4K NPU (LiteRF) | arXiv Preprint | Evaluation & Benchmarks | MAI 2026 Challenge Consortium (ETH Zurich et al.) | 54.9 KB (INT8) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.00963) | TBD |
| `2605.22351` | QuantSR+ | arXiv Preprint | Physical Operators & Compression | ETH Zurich & Shanghai Jiao Tong University | 108K-161K (ZCU104) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.22351) | TBD |
| `2602.01273` | Q-DiT4SR | ICML 2026 | Pixel Flows & Alignment | Huawei, ETH Zurich, SJTU | 465M (W4A4) | Multi / 1 | Full Release | [Paper](https://arxiv.org/abs/2602.01273) | [Code & Weights](https://github.com/xunzhang1128/Q-DiT4SR) |
### <a id="yonsei-university"></a>Yonsei University (4 Papers)

*ReasonText / RTC, ENAF, Face CFA & Laplacian detail-loss audit.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.15449` | ReasonText / RTC | NeurIPS 2026 | Reasoning & Reference Grounding | Yonsei University | Gemma 4 31B | MLLM+SR | Code Only | [Paper](https://arxiv.org/abs/2611.15449) | [Code & Weights](https://github.com/jasonleex1995/TAISR_needs_Reasoning) |
| `2608.15349` | ENAF | WACV 2025 | Physical Operators & Compression | SNU / Yonsei | Dynamic (43%-77% FSRCNN FLOPs) | 1 | Full Release | [Paper](https://arxiv.org/abs/2608.15349) | [Code & Weights](https://github.com/nmduonggg/ENAF) |
| `2607.28130` | Collaborative Feature Aggregation | arXiv Preprint | Pixel Flows & Alignment | Yonsei University & Dongduk Women's University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.28130) | TBD |
| `2601.09410` | Detail Loss in | IET Image Processing | Evaluation & Benchmarks | Yonsei University | TBD | - | Full Release | [Paper](https://arxiv.org/abs/2601.09410) | [Code & Weights](https://github.com/sangjun7/LaUD) |
### <a id="snu"></a>Seoul National University (SNU) (3 Papers)

*VHA / VHA-bench hallucination audit, LA-SR & ENAF.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2610.25770` | VHA / VHA-bench | arXiv Preprint | Evaluation & Benchmarks | Seoul National University | 8,767M (VHA) / 85M (VHA+) | - | Full Release | [Paper](https://arxiv.org/abs/2610.25770) | [Code & Weights](https://github.com/dhryougit/Hallucination-Assessment) |
| `2608.15349` | ENAF | WACV 2025 | Physical Operators & Compression | SNU / Yonsei | Dynamic (43%-77% FSRCNN FLOPs) | 1 | Full Release | [Paper](https://arxiv.org/abs/2608.15349) | [Code & Weights](https://github.com/nmduonggg/ENAF) |
| `2606.31363` | Language-Assisted Super-Resolution from | arXiv Preprint | Reasoning & Reference Grounding | Seoul National University | 16.7M | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.31363) | TBD |
### <a id="ustc"></a>University of Science and Technology of China (USTC) (3 Papers)

*PhoenixSR heterogeneous distillation, Bird-SR & Low-Light DTP.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2609.30988` | PhoenixSR | arXiv Preprint | Pixel Flows & Alignment | University of Science and Technology of China (USTC) | Backbone-matched | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.30988) | TBD |
| `2603.27301` | DTP (Low-Light) | arXiv Preprint | Pixel Flows & Alignment | Hefei University of Technology, USTC, Zhejiang University | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2603.27301) | [Code](https://github.com/JXVision/DTP) |
| `2602.07069` | Bird-SR | arXiv Preprint | Pixel Flows & Alignment | University of Science and Technology of China (USTC) | 16.7M (light) / 2,716.8M (SD3.5) | 1 | Full Release | [Paper](https://arxiv.org/abs/2602.07069) | [Code & Weights](https://github.com/fanzh03/Bird-SR) |
### <a id="nwpu"></a>Northwestern Polytechnical University (NWPU) (3 Papers)

*MeanSR trajectory learning, DualTSR & STISR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2608.09405` | MeanSR | arXiv Preprint | Pixel Flows & Alignment | Northwestern Polytechnical University | 131.3M (46.2G FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.09405) | TBD |
| `2608.04525` | Coupled Continuous-Discrete Generation | arXiv Preprint | Continuous Representations | Northwestern Polytechnical University & KAIST | 203M | 4 | Paper Only | [Paper](https://arxiv.org/abs/2608.04525) | TBD |
| `2603.14207` | DualTSR | arXiv Preprint | Discrete Vocabularies & VAR | Northwestern Polytechnical University & KAIST | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2603.14207) | TBD |
### <a id="scut"></a>South China University of Technology (SCUT) (3 Papers)

*SP-MoMamba, S^3-Diff & Morph-ISR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2608.03664` | Morphology-Aware Implicit Super-Resolution | arXiv Preprint | Physical Operators & Compression | South China University of Technology | 0.83M | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2608.03664) | TBD |
| `2608.03540` | S$^3$-Diff | arXiv Preprint | Pixel Flows & Alignment | South China University of Technology | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.03540) | TBD |
| `2605.25892` | SP-MoMamba | arXiv Preprint | Pixel Flows & Alignment | South China University of Technology | 271K (-T) / 559K (-B) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.25892) | TBD |
### <a id="nankai-university"></a>Nankai University (3 Papers)

*FoundDSR, DNF-SR & Ada-RefSR.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2609.32323` | FoundDSR | arXiv Preprint | Continuous Representations | NJUST, NUS, Nankai University, Nanjing University | 51.85M (-S) / 657.44M | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2609.32323) | [Repo (Coming Soon)](https://github.com/yanzq95/FoundDSR) |
| `2609.15120` | DNF-SR | CVPR 2026 | Pixel Flows & Alignment | Nankai University | FLUX.1-Kontext + LoRA | 1 | Full Release | [Paper](https://arxiv.org/abs/2609.15120) | [Code & Weights](https://github.com/SHH-Han/DNF-SR) |
| `2602.01864` | Ada-RefSR | ICLR 2026 | Reasoning & Reference Grounding | Nankai University (VCIP) & vivo | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2602.01864) | TBD |
### <a id="uwa"></a>The University of Western Australia (UWA) (3 Papers)

*PODiff, INR-ASSR Empirical Analysis & SwinIFS.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2605.03399` | PODiff | ICML 2026 | Pixel Flows & Alignment | University of Western Australia | 0.20M (POD K=40) | Multi | Paper Only | [Paper](https://arxiv.org/abs/2605.03399) | TBD |
| `2601.17723` | Implicit Neural Representation-Based | arXiv Preprint | Evaluation & Benchmarks | The University of Western Australia | TBD | - | Code Only | [Paper](https://arxiv.org/abs/2601.17723) | [Code](https://github.com/tayyabnasir22/INR-ASSR-Emperical-Analysis) |
| `2601.01406` | SwinIFS | arXiv Preprint | Physical Operators & Compression | KFUPM & University of Western Australia | TBD | TBD | Full Release | [Paper](https://arxiv.org/abs/2601.01406) | [Code & Weights](https://github.com/Habiba123-stack/SwinIFS) |
### <a id="other-multi-paper-groups"></a>Other Active Multi-Paper Groups (Peking Univ., NTU, Chung-Ang, Kyungpook, Southeast Univ.) (10 Papers)

*CASR, FRAMER, RefGC-SR^2, FiDeSR, GLYPH-SR, ReDiC, LaST-SR & Uncertainty-Guided LDM.*

| ID | Method | Venue | Category | Full Affiliation | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.23674` | ReDiC | arXiv Preprint | Reasoning & Reference Grounding | Southeast University, Fuzhou University, Ant Group, University of Michigan | Curriculum | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.23674) | TBD |
| `2609.02063` | LaST-SR | arXiv Preprint | Pixel Flows & Alignment | Southeast University | 1,516K (1.52M) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.02063) | TBD |
| `2608.25998` | Uncertainty-Guided Latent Diffusion | ICIP 2026 | Pixel Flows & Alignment | National Taiwan University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.25998) | TBD |
| `2606.15158` | RefGC-SR$^2$ | arXiv Preprint | Reasoning & Reference Grounding | Chung-Ang University & Adobe Research | TBD | TBD | Code Only | [Paper](https://arxiv.org/abs/2606.15158) | [Code](https://github.com/CMLab-Korea/arXiv26-RefGC-SR2) |
| `2605.10470` | Adaptive Context Matters | arXiv Preprint | Physical Operators & Compression | Peking University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.10470) | TBD |
| `2603.02692` | FiDeSR | CVPR 2026 | Pixel Flows & Alignment | Kyungpook National University | 1.29B | 1 | Code Only | [Paper](https://arxiv.org/abs/2603.02692) | [Code](https://github.com/Ar0Kim/FiDeSR) |
| `2602.22159` | CASR | arXiv Preprint | Continuous Representations | BUPT & Peking University | TBD | TBD | Full Release | [Paper](https://arxiv.org/abs/2602.22159) | [Code & Weights](https://github.com/cvwhguo/CASR) |
| `2601.19157` | GTFMN | arXiv Preprint | Physical Operators & Compression | Tohoku University, Yale University, National Taiwan University, Academia Sinica | 8.78M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2601.19157) | TBD |
| `2512.01390` | FRAMER | CVPR 2026 | Pixel Flows & Alignment | Chung-Ang University (CMLab) | TBD | 1 | Code Only | [Paper](https://arxiv.org/abs/2512.01390) | [Code](https://github.com/cmlab-korea/FRAMER-arxiv) |
| `2510.26339` | GLYPH-SR | arXiv Preprint | Reasoning & Reference Grounding | Kyungpook National University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2510.26339) | TBD |

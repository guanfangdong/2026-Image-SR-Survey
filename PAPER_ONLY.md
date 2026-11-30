# Paper-Only & Coming-Soon Release Tracker (`PAPER_ONLY.md`)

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

## Coming Soon (6 Papers Explicitly Promising Release)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `2610.35515` | HiFiPix | arXiv Preprint | Pixel Flows & Alignment | vivo | TBD | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2610.35515) |
| `2609.15120` | DNF-SR | CVPR 2026 | Pixel Flows & Alignment | Nankai VCIP | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2609.15120) |
| `2608.03664` | Morphology-Aware Implicit Super-Resolution | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2608.03664) |
| `2607.17612` | Rarity-Aware Discrete Diffusion | arXiv Preprint | Discrete Vocabularies & VAR | TBD | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2607.17612) |
| `2603.24198` | RefReward-SR | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2603.24198) |
| `2601.17340` | TEXTS-Diff | ICASSP 2026 | Reasoning & Reference Grounding | TBD | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2601.17340) |

---

## Paper Only / Awaiting Code Verification (121 Papers)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `2611.34418` | SPGSR | arXiv Preprint | Pixel Flows & Alignment | Microsoft | 31.8M (53.9M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.34418) |
| `2611.33455` | PreciseRef / VeriRef | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | FLUX.1-Fill | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.33455) |
| `2611.31984` | WaveSR | IEEE Transactions on Multimedia | Physical Operators & Compression | TBD | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.31984) |
| `2611.26963` | CIDER | arXiv Preprint | Pixel Flows & Alignment | Intel | TBD | Distilled | Paper Only | [Paper](https://arxiv.org/abs/2611.26963) |
| `2611.23674` | ReDiC | arXiv Preprint | Reasoning & Reference Grounding | TBD | Curriculum | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.23674) |
| `2611.21890` | 4K Facial Assets | SIGGRAPH Asia 2026 | Pixel Flows & Alignment | EA | LoRA | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.21890) |
| `2611.15449` | ReasonText / RTC | NeurIPS 2026 | Reasoning & Reference Grounding | SNU / Yonsei | Gemma 4 31B | MLLM+SR | Paper Only | [Paper](https://arxiv.org/abs/2611.15449) |
| `2611.12025` | Semantic-Prompt SR | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2611.12025) |
| `2611.18690` | Weight-Space Prog. | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.18690) |
| `2611.00963` | MAI 2026 4K NPU (LiteRF) | arXiv Preprint | Evaluation & Benchmarks | TBD | 54.9 KB (INT8) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.00963) |
| `2610.41258` | PBSR | New Generation Computing | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.41258) |
| `2610.39617` | UniTele | arXiv Preprint | Pixel Flows & Alignment | StepFun, SJTU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.39617) |
| `2610.31644` | GigaBench | WACV 2027 | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.31644) |
| `2610.28423` | WorldSR | NeurIPS 2026 | Reasoning & Reference Grounding | Honor | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2610.28423) |
| `2610.27759` | PixelSR | arXiv Preprint | Pixel Flows & Alignment | TBD | 773.4M | 25 | Paper Only | [Paper](https://arxiv.org/abs/2610.27759) |
| `2610.14630` | DuSRFlow | IEEE Transactions on Multimedia | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.14630) |
| `2610.14281` | TGSR | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.14281) |
| `2610.09077` | DISRQAD | arXiv Preprint | Evaluation & Benchmarks | TBD | 14,000 MOS | - | Paper Only | [Paper](https://arxiv.org/abs/2610.09077) |
| `2610.04819` | DriftSR | arXiv Preprint | Pixel Flows & Alignment | Huawei, NJU | 1,777M loaded | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04819) |
| `2610.04781` | RAESR | arXiv Preprint | Pixel Flows & Alignment | Alibaba / ModelScope, NJU | 415M dec (719M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04781) |
| `2609.33582` | Fill2SR | ECCV 2026 | Pixel Flows & Alignment | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2609.33582) |
| `2609.32705` | DPAMixerSR | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.32705) |
| `2609.32323` | FoundDSR | arXiv Preprint | Continuous Representations | NJU, Nankai VCIP | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.32323) |
| `2609.30988` | PhoenixSR | arXiv Preprint | Pixel Flows & Alignment | TBD | Backbone-matched | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.30988) |
| `2609.29240` | TOLA | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.29240) |
| `2609.25429` | Directional Total Variation-Regularized | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.25429) |
| `2609.11201` | CEM-TUDASR | Biomed. Signal Process. Control 2027 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.11201) |
| `2609.06490` | OracleZoom | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.06490) |
| `2609.05912` | FreeTransformSR | arXiv Preprint | Pixel Flows & Alignment | TBD | 653K | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.05912) |
| `2609.03813` | SPARK | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.03813) |
| `2609.02063` | LaST-SR | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.02063) |
| `2609.02016` | Perceptually Regularized Diffusion | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.02016) |
| `2608.30782` | PixelIR | arXiv Preprint | Pixel Flows & Alignment | SJTU | 32.9M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.30782) |
| `2608.25998` | Uncertainty-Guided Latent Diffusion | ICIP 2026 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.25998) |
| `2608.25334` | GraftSR / TexRefSR-141K | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2608.25334) |
| `2608.17966` | SFMformer | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.17966) |
| `2608.09405` | MeanSR | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.09405) |
| `2608.09373` | FSP-Diff | ACM MM 2026 | Pixel Flows & Alignment | Xiaomi | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.09373) |
| `2608.09133` | PGSR | NeurIPS 2026 | Pixel Flows & Alignment | Dartmouth | TBD | 20 | Paper Only | [Paper](https://arxiv.org/abs/2608.09133) |
| `2608.08508` | Towards Adaptive Super-Resolution | ACM MM 2026 (Doctoral) | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.08508) |
| `2608.04525` | Coupled Continuous-Discrete Generation | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.04525) |
| `2608.03540` | S$^3$-Diff | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.03540) |
| `2608.00646` | PixelSR | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.00646) |
| `2607.28130` | Collaborative Feature Aggregation | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.28130) |
| `2607.15711` | Efficient Difficulty-Aware Dynamic | ICML 2026 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.15711) |
| `2607.08896` | HAT Super-Resolution and | ICIP 2026 | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.08896) |
| `2607.05702` | Robust Face Super-Resolution | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.05702) |
| `2606.31363` | Language-Assisted Super-Resolution from | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.31363) |
| `2606.29453` | Resonant Brane Splatting | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.29453) |
| `2606.29400` | QuADA-GS | arXiv Preprint | Continuous Representations | TBD | TBD | 1 (2DGS) | Paper Only | [Paper](https://arxiv.org/abs/2606.29400) |
| `2606.28039` | Mind the Gap | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.28039) |
| `2606.22353` | Interest Entanglement | arXiv Preprint | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.22353) |
| `2606.16188` | TEASR | ECCV 2026 | Pixel Flows & Alignment | SJTU | 20B-class DiT | 1-30 | Paper Only | [Paper](https://arxiv.org/abs/2606.16188) |
| `2606.15158` | RefGC-SR$^2$ | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.15158) |
| `2606.10275` | FoA-SR | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2606.10275) |
| `2606.09029` | Frequency Decoupled Framework | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.09029) |
| `2606.05068` | MaCo-GAN | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.05068) |
| `2606.01157` | HiTokSR | arXiv Preprint | Discrete Vocabularies & VAR | TBD | 339M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2606.01157) |
| `2606.00704` | VICR | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.00704) |
| `2605.26032` | SKILD | NeurIPS 2026 | Continuous Representations | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2605.26032) |
| `2605.25892` | SP-MoMamba | arXiv Preprint | Pixel Flows & Alignment | NJU, PolyU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.25892) |
| `2605.23264` | ASASR | ICML 2026 | Pixel Flows & Alignment | Kuaishou | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.23264) |
| `2605.22351` | QuantSR+ | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.22351) |
| `2605.17588` | MSIQ | arXiv Preprint | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.17588) |
| `2605.14891` | HIT-SR | ICML 2026 | Discrete Vocabularies & VAR | Samsung AI | 300M | 1 pass | Paper Only | [Paper](https://arxiv.org/abs/2605.14891) |
| `2605.14166` | You Only Landmark Once | IEEE AVSS 2026 | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.14166) |
| `2605.10470` | Adaptive Context Matters | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.10470) |
| `2605.09328` | SMFSR | arXiv Preprint | Pixel Flows & Alignment | Huawei, NJU | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.09328) |
| `2605.08173` | CASISR | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.08173) |
| `2605.03399` | PODiff | ICML 2026 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.03399) |
| `2605.01459` | SRGAN-CKAN | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.01459) |
| `2604.26244` | MetaSR | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.26244) |
| `2604.24136` | Bridging Restoration and | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.24136) |
| `2604.23508` | BurstGP | arXiv Preprint | Reasoning & Reference Grounding | Samsung AI | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.23508) |
| `2604.23268` | LatentBurst | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.23268) |
| `2604.21810` | Multiscale Super Resolution | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.21810) |
| `2604.20291` | Efficient INT8 Single-Image | CVPR 2026 | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.20291) |
| `2604.19238` | AlloSR^2 | ECCV 2026 | Pixel Flows & Alignment | Huawei | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.19238) |
| `2604.11564` | Training-Free Model Ensemble | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.11564) |
| `2604.07994` | SAT | CVPR 2026 | Physical Operators & Compression | TBD | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.07994) |
| `2604.07000` | IQ-LUT | arXiv Preprint | Physical Operators & Compression | TBD | 34 KB / 124 KB | 1 (LUT) | Paper Only | [Paper](https://arxiv.org/abs/2604.07000) |
| `2604.06816` | Enhanced Self-Supervised Multi-Image | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.06816) |
| `2604.03198` | NTIRE 2026 Efficient (SPANV2) | CVPR 2026 | Evaluation & Benchmarks | TBD | 0.139M (9.11G FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.03198) |
| `2603.24240` | InstanceRSR | ICASSP 2026 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.24240) |
| `2603.20690` | MFSR | arXiv Preprint | Pixel Flows & Alignment | NJU | TBD | 1-many | Paper Only | [Paper](https://arxiv.org/abs/2603.20690) |
| `2603.19187` | GenMFSR | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.19187) |
| `2603.17408` | Joint Degradation-Aware Arbitrary-Scale | IEEE Trans. Broadcasting | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.17408) |
| `2603.14207` | DualTSR | arXiv Preprint | Discrete Vocabularies & VAR | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2603.14207) |
| `2603.14112` | Revisiting the Perception-Distortion | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.14112) |
| `2603.12811` | OARS | arXiv Preprint | Pixel Flows & Alignment | ByteDance | TBD | Multi / 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12811) |
| `2603.12493` | RAW-Domain | CVPR 2026 | Pixel Flows & Alignment | Samsung AI | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12493) |
| `2603.11680` | UCAN-L | CVPR 2026 | Pixel Flows & Alignment | SJTU | 48.4G MACs | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.11680) |
| `2603.07430` | Disentangled Textual Priors | CVPR 2026 | Reasoning & Reference Grounding | NJU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.07430) |
| `2603.07234` | Single Image Super-Resolution | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.07234) |
| `2603.05947` | LucidNFT | arXiv Preprint | Pixel Flows & Alignment | HKUST-GZ | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2603.05947) |
| `2603.00589` | AlignVAR | CVPR 2026 | Discrete Vocabularies & VAR | TBD | 1,056.5M | 10 | Paper Only | [Paper](https://arxiv.org/abs/2603.00589) |
| `2602.22159` | CASR | arXiv Preprint | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.22159) |
| `2603.00118` | Efficient Image Super-Resolution | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.00118) |
| `2602.10744` | Self-Supervised Image Super-Resolution | arXiv Preprint | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.10744) |
| `2602.07251` | The Double-Edged Sword | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.07251) |
| `2602.04193` | Continuous Degradation Modeling | AAAI 2026 | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.04193) |
| `2602.03342` | Tiled Prompts | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.03342) |
| `2602.01864` | Ada-RefSR | ICLR 2026 | Reasoning & Reference Grounding | TBD | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2602.01864) |
| `2601.21069` | Any Orthogonal Transform | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.21069) |
| `2601.19157` | GTFMN | arXiv Preprint | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.19157) |
| `2601.17723` | Implicit Neural Representation-Based | arXiv Preprint | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.17723) |
| `2601.16660` | Fast, faithful and | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.16660) |
| `2601.16413` | A Cosine Network | IEEE Transactions on Image Processing | Physical Operators & Compression | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.16413) |
| `2601.14741` | Enhancing Text-to-Image Generation | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.14741) |
| `2601.09410` | Detail Loss in | IET Image Processing | Evaluation & Benchmarks | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.09410) |
| `2601.01202` | RefSR-Adv | arXiv Preprint | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.01202) |
| `2512.09115` | SuperF | ICLR 2026 | Continuous Representations | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2512.09115) |
| `2512.01390` | FRAMER | CVPR 2026 | Pixel Flows & Alignment | TBD | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2512.01390) |
| `2511.16024` | Mixture of Ranks | AAAI 2026 | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2511.16024) |
| `2511.13175` | HDW-SR | arXiv Preprint | Pixel Flows & Alignment | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2511.13175) |
| `2510.26339` | GLYPH-SR | ICLR 2026 | Reasoning & Reference Grounding | TBD | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2510.26339) |
| `2510.08799` | SkipSR | arXiv Preprint | Pixel Flows & Alignment | ByteDance | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2510.08799) |
| `2509.23774` | TVQ&RAP | ICLR 2026 | Discrete Vocabularies & VAR | TBD | 57M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2509.23774) |
| `2508.17434` | TinySR | arXiv Preprint | Pixel Flows & Alignment | vivo | 83% pruned | 1 | Paper Only | [Paper](https://arxiv.org/abs/2508.17434) |
| `2503.13074` | Bridging Gap / RQI | CVPR 2026 | Evaluation & Benchmarks | TBD | 2,496 2AFC | - | Paper Only | [Paper](https://arxiv.org/abs/2503.13074) |
| `2503.06617` | ContinuousSR | arXiv Preprint | Continuous Representations | Huawei, HKUST-GZ | TBD | 1 (2DGS) | Paper Only | [Paper](https://arxiv.org/abs/2503.06617) |

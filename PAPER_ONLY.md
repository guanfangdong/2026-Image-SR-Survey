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

## Coming Soon (9 Papers Explicitly Promising Release)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.31984` | WaveSR | IEEE Transactions on Multimedia | Physical Operators & Compression | TBD | 414K | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2611.31984) | [Repo (Coming Soon)](https://github.com/nathan66666/WaveSR) |
| `2610.35515` | HiFiPix | arXiv Preprint | Pixel Flows & Alignment | vivo | 207.1M tuned (7.77B HiDream-O1) | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2610.35515) | TBD |
| `2609.32323` | FoundDSR | arXiv Preprint | Continuous Representations | NJUST, NUS, Nankai University, Nanjing University | 51.85M (-S) / 657.44M | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2609.32323) | [Repo (Coming Soon)](https://github.com/yanzq95/FoundDSR) |
| `2608.03664` | Morphology-Aware Implicit Super-Resolution | arXiv Preprint | Physical Operators & Compression | South China University of Technology | 0.83M | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2608.03664) | TBD |
| `2607.17612` | Rarity-Aware Discrete Diffusion | arXiv Preprint | Discrete Vocabularies & VAR | UESTC, Nanjing University, SJTU | 8,081M (8.08B) | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2607.17612) | TBD |
| `2606.09608` | TUDSR | arXiv Preprint | Pixel Flows & Alignment | East China Normal University & Zhejiang University | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2606.09608) | [Repo (Coming Soon)](https://github.com/wuer5/TUDSR) |
| `2605.15682` | DreamSR | arXiv Preprint | Pixel Flows & Alignment | ByteDance | SDXL + ControlNet (DiT) | 1+16 | Coming Soon | [Paper](https://arxiv.org/abs/2605.15682) | [Repo (Coming Soon)](https://github.com/jerrydong0219/DreamSR) |
| `2603.24198` | RefReward-SR | arXiv Preprint | Reasoning & Reference Grounding | CASIA (Chinese Academy of Sciences) | TBD | TBD | Coming Soon | [Paper](https://arxiv.org/abs/2603.24198) | TBD |
| `2601.17340` | TEXTS-Diff | ICASSP 2026 | Reasoning & Reference Grounding | Alibaba Group, Wuhan University, HUST | SD2.1 | 1 | Coming Soon | [Paper](https://arxiv.org/abs/2601.17340) | TBD |

---

## Paper Only / Awaiting Code Verification (85 Papers)

| ID | Method | Venue | Category | Organization | Params | NFE | Status | Paper | Code / Weights |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `2611.34418` | SPGSR | arXiv Preprint | Pixel Flows & Alignment | Microsoft | 31.8M (53.9M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.34418) | TBD |
| `2611.33455` | PreciseRef / VeriRef | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | FLUX.1-Fill | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.33455) | TBD |
| `2611.26963` | CIDER | arXiv Preprint | Pixel Flows & Alignment | Intel | 291M deploy (378M student) | Distilled | Paper Only | [Paper](https://arxiv.org/abs/2611.26963) | TBD |
| `2611.23674` | ReDiC | arXiv Preprint | Reasoning & Reference Grounding | Southeast University, Fuzhou University, Ant Group, University of Michigan | Curriculum | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.23674) | TBD |
| `2611.21890` | 4K Facial Assets | SIGGRAPH Asia 2026 | Pixel Flows & Alignment | EA | LoRA | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.21890) | TBD |
| `2611.12025` | Semantic-Prompt SR | arXiv Preprint | Reasoning & Reference Grounding | Xidian University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2611.12025) | TBD |
| `2611.18690` | Weight-Space Prog. | arXiv Preprint | Pixel Flows & Alignment | Jinan University | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2611.18690) | TBD |
| `2611.00963` | MAI 2026 4K NPU (LiteRF) | arXiv Preprint | Evaluation & Benchmarks | MAI 2026 Challenge Consortium (ETH Zurich et al.) | 54.9 KB (INT8) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2611.00963) | TBD |
| `2610.41258` | PBSR | New Generation Computing | Reasoning & Reference Grounding | Toyota Technological Institute & Toyota Motor Corp. | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.41258) | TBD |
| `2610.39617` | UniTele | arXiv Preprint | Pixel Flows & Alignment | StepFun, SJTU | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.39617) | TBD |
| `2610.27759` | PixelSR | arXiv Preprint | Pixel Flows & Alignment | China University of Petroleum (East China) & Kuaishou | 773.4M | 25 | Paper Only | [Paper](https://arxiv.org/abs/2610.27759) | TBD |
| `2610.14630` | DuSRFlow | IEEE Transactions on Multimedia | Reasoning & Reference Grounding | Tianjin University & Huawei | 5.02M (0.65M flow) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.14630) | TBD |
| `2610.14281` | TGSR | arXiv Preprint | Reasoning & Reference Grounding | Samsung AI Center Toronto, AMD, University of Toronto, Vector Institute, York University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2610.14281) | TBD |
| `2610.04819` | DriftSR | arXiv Preprint | Pixel Flows & Alignment | Nanjing University, NJUST, Huawei | 1,777M loaded | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04819) | TBD |
| `2610.04781` | RAESR | arXiv Preprint | Pixel Flows & Alignment | UC Berkeley, Alibaba Group, University of Michigan | 415M dec (719M total) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2610.04781) | TBD |
| `2609.32705` | DPAMixerSR | arXiv Preprint | Physical Operators & Compression | Tsinghua University (SIGS) | 383K (24.7G MAdds) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.32705) | TBD |
| `2609.30988` | PhoenixSR | arXiv Preprint | Pixel Flows & Alignment | University of Science and Technology of China (USTC) | Backbone-matched | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.30988) | TBD |
| `2609.29240` | TOLA | arXiv Preprint | Reasoning & Reference Grounding | Shanghai AI Lab, SJTU | 2.46M tuned | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.29240) | TBD |
| `2609.25429` | Directional Total Variation-Regularized | arXiv Preprint | Continuous Representations | Islamic Azad University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.25429) | TBD |
| `2609.05912` | FreeTransformSR | arXiv Preprint | Pixel Flows & Alignment | CIOMP, Chinese Academy of Sciences | 653K | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.05912) | TBD |
| `2609.03813` | SPARK | arXiv Preprint | Pixel Flows & Alignment | University of Modena and Reggio Emilia | 274K tuned (frozen DiT) | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.03813) | TBD |
| `2609.02063` | LaST-SR | arXiv Preprint | Pixel Flows & Alignment | Southeast University | 1,516K (1.52M) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2609.02063) | TBD |
| `2609.02016` | Perceptually Regularized Diffusion | arXiv Preprint | Pixel Flows & Alignment | UNC Chapel Hill & Texas Tech University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2609.02016) | TBD |
| `2608.30782` | PixelIR | arXiv Preprint | Pixel Flows & Alignment | Shanghai Jiao Tong University | 32.9M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.30782) | TBD |
| `2608.25998` | Uncertainty-Guided Latent Diffusion | ICIP 2026 | Pixel Flows & Alignment | National Taiwan University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.25998) | TBD |
| `2608.17966` | SFMformer | arXiv Preprint | Pixel Flows & Alignment | Tamkang University | 987K (x4) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.17966) | TBD |
| `2608.09405` | MeanSR | arXiv Preprint | Pixel Flows & Alignment | Northwestern Polytechnical University | 131.3M (46.2G FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.09405) | TBD |
| `2608.09373` | FSP-Diff | ACM MM 2026 | Pixel Flows & Alignment | Xiaomi Corporation | 2.06B (2.44T FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.09373) | TBD |
| `2608.08508` | Towards Adaptive Super-Resolution | ACM MM 2026 (Doctoral) | Evaluation & Benchmarks | IIT Jammu | TBD | - | Paper Only | [Paper](https://arxiv.org/abs/2608.08508) | TBD |
| `2608.04525` | Coupled Continuous-Discrete Generation | arXiv Preprint | Continuous Representations | Northwestern Polytechnical University & KAIST | 203M | 4 | Paper Only | [Paper](https://arxiv.org/abs/2608.04525) | TBD |
| `2608.03540` | S$^3$-Diff | arXiv Preprint | Pixel Flows & Alignment | South China University of Technology | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2608.03540) | TBD |
| `2608.00646` | PixelSR | arXiv Preprint | Physical Operators & Compression | Tsinghua University | 1.7M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2608.00646) | TBD |
| `2607.28130` | Collaborative Feature Aggregation | arXiv Preprint | Pixel Flows & Alignment | Yonsei University & Dongduk Women's University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.28130) | TBD |
| `2607.15711` | Efficient Difficulty-Aware Dynamic | arXiv Preprint | Pixel Flows & Alignment | Xidian University & Tsinghua University | 1.63B (1.81T FLOPs) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2607.15711) | TBD |
| `2607.08896` | HAT Super-Resolution and | ICIP 2026 | Physical Operators & Compression | Ancestry & Independent Researcher | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2607.08896) | TBD |
| `2606.31363` | Language-Assisted Super-Resolution from | arXiv Preprint | Reasoning & Reference Grounding | Seoul National University | 16.7M | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.31363) | TBD |
| `2606.29400` | QuADA-GS | arXiv Preprint | Continuous Representations | University of Pisa & ISTI-CNR | EDSR/RDN + 2DGS | 1 (2DGS) | Paper Only | [Paper](https://arxiv.org/abs/2606.29400) | TBD |
| `2606.28039` | Mind the Gap | arXiv Preprint | Pixel Flows & Alignment | Wrocław University of Science and Technology | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.28039) | TBD |
| `2606.22353` | Interest Entanglement | arXiv Preprint | Evaluation & Benchmarks | Fudan University | TBD | - | Paper Only | [Paper](https://arxiv.org/abs/2606.22353) | TBD |
| `2606.10275` | FoA-SR | arXiv Preprint | Pixel Flows & Alignment | University of Kentucky | FLUX.2-dev + LoRA (r=64) | 16 | Paper Only | [Paper](https://arxiv.org/abs/2606.10275) | TBD |
| `2606.09029` | Frequency Decoupled Framework | arXiv Preprint | Continuous Representations | Anhui University | 26.60M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2606.09029) | TBD |
| `2606.05068` | MaCo-GAN | arXiv Preprint | Pixel Flows & Alignment | GIST (Korea) | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.05068) | TBD |
| `2606.01157` | HiTokSR | arXiv Preprint | Discrete Vocabularies & VAR | TBD | 339M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2606.01157) | TBD |
| `2606.00704` | VICR | arXiv Preprint | Reasoning & Reference Grounding | University of Macau, Nullmax, HFUT | 127M tuned | TBD | Paper Only | [Paper](https://arxiv.org/abs/2606.00704) | TBD |
| `2605.25892` | SP-MoMamba | arXiv Preprint | Pixel Flows & Alignment | South China University of Technology | 271K (-T) / 559K (-B) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.25892) | TBD |
| `2605.22351` | QuantSR+ | arXiv Preprint | Physical Operators & Compression | ETH Zurich & Shanghai Jiao Tong University | 108K-161K (ZCU104) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.22351) | TBD |
| `2605.14891` | HIT-SR | ICML 2026 | Discrete Vocabularies & VAR | Samsung AI | 310M | 1 pass | Paper Only | [Paper](https://arxiv.org/abs/2605.14891) | TBD |
| `2605.14166` | You Only Landmark Once | IEEE AVSS 2026 | Physical Operators & Compression | University of Padua | 7.1M / 7.3M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2605.14166) | TBD |
| `2605.10470` | Adaptive Context Matters | arXiv Preprint | Physical Operators & Compression | Peking University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.10470) | TBD |
| `2605.08173` | CASISR | arXiv Preprint | Continuous Representations | Yangzhou University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2605.08173) | TBD |
| `2605.03399` | PODiff | ICML 2026 | Pixel Flows & Alignment | University of Western Australia | 0.20M (POD K=40) | Multi | Paper Only | [Paper](https://arxiv.org/abs/2605.03399) | TBD |
| `2604.26244` | MetaSR | arXiv Preprint | Reasoning & Reference Grounding | Northwestern University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.26244) | TBD |
| `2604.24136` | Bridging Restoration and | arXiv Preprint | Pixel Flows & Alignment | National Yang Ming Chiao Tung University & MediaTek | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.24136) | TBD |
| `2604.23508` | BurstGP | arXiv Preprint | Reasoning & Reference Grounding | Samsung AI Center Toronto & University of Toronto | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.23508) | TBD |
| `2604.23268` | LatentBurst | arXiv Preprint | Physical Operators & Compression | Samsung Research | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.23268) | TBD |
| `2604.21810` | Multiscale Super Resolution | arXiv Preprint | Physical Operators & Compression | Brown University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.21810) | TBD |
| `2604.20291` | Efficient INT8 Single-Image | CVPR 2026 | Physical Operators & Compression | VNU Ho Chi Minh City | 82K (INT8) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.20291) | TBD |
| `2604.19238` | AlloSR^2 | ECCV 2026 | Pixel Flows & Alignment | East China Normal University & Huawei Noah's Ark Lab | FLUX.1-dev + LoRA | 1 | Paper Only | [Paper](https://arxiv.org/abs/2604.19238) | TBD |
| `2604.11564` | Training-Free Model Ensemble | arXiv Preprint | Pixel Flows & Alignment | Hefei University of Technology, HDU, Jinan University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2604.11564) | TBD |
| `2604.07000` | IQ-LUT | arXiv Preprint | Physical Operators & Compression | Shanghai Jiao Tong University & Rockchip Electronics | 34 KB / 124 KB | 1 (LUT) | Paper Only | [Paper](https://arxiv.org/abs/2604.07000) | TBD |
| `2603.24240` | InstanceRSR | ICASSP 2026 | Pixel Flows & Alignment | Tongji University & Western Sydney University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.24240) | TBD |
| `2603.20690` | MFSR | arXiv Preprint | Pixel Flows & Alignment | Nanjing University & NTU | DiT4SR (SD3.5) | 1-many | Paper Only | [Paper](https://arxiv.org/abs/2603.20690) | TBD |
| `2603.19187` | GenMFSR | arXiv Preprint | Pixel Flows & Alignment | Samsung Research America & Purdue University | 1.31B (1,310M) | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.19187) | TBD |
| `2603.17408` | Joint Degradation-Aware Arbitrary-Scale | IEEE Trans. Broadcasting | Continuous Representations | Shanghai Jiao Tong University | TBD | 20 / 50 | Paper Only | [Paper](https://arxiv.org/abs/2603.17408) | TBD |
| `2603.14207` | DualTSR | arXiv Preprint | Discrete Vocabularies & VAR | Northwestern Polytechnical University & KAIST | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2603.14207) | TBD |
| `2603.14112` | Revisiting the Perception-Distortion | arXiv Preprint | Reasoning & Reference Grounding | University of British Columbia & University of Copenhagen | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.14112) | [Project](https://hssmac.github.io/SpaSemSR_web/) |
| `2603.12811` | OARS | arXiv Preprint | Pixel Flows & Alignment | ByteDance | TBD | Multi / 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12811) | TBD |
| `2603.12493` | RAW-Domain | CVPR 2026 | Pixel Flows & Alignment | Samsung AI Center Toronto | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2603.12493) | TBD |
| `2603.07234` | Single Image Super-Resolution | arXiv Preprint | Pixel Flows & Alignment | University of Bristol | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.07234) | TBD |
| `2603.00589` | AlignVAR | CVPR 2026 | Discrete Vocabularies & VAR | UESTC | 1,056.5M | 10 | Paper Only | [Paper](https://arxiv.org/abs/2603.00589) | TBD |
| `2603.00118` | Efficient Image Super-Resolution | arXiv Preprint | Physical Operators & Compression | Zhejiang Gongshang University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2603.00118) | TBD |
| `2602.07251` | The Double-Edged Sword | arXiv Preprint | Physical Operators & Compression | Oak Ridge National Laboratory | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.07251) | TBD |
| `2602.03342` | Tiled Prompts | arXiv Preprint | Reasoning & Reference Grounding | KAIST AI | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2602.03342) | [Project](https://bryanswkim.github.io/tiled-prompts/) |
| `2602.01864` | Ada-RefSR | ICLR 2026 | Reasoning & Reference Grounding | Nankai University (VCIP) & vivo | TBD | Multi | Paper Only | [Paper](https://arxiv.org/abs/2602.01864) | TBD |
| `2601.21069` | Any Orthogonal Transform | arXiv Preprint | Physical Operators & Compression | Northeastern University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.21069) | TBD |
| `2601.19157` | GTFMN | arXiv Preprint | Physical Operators & Compression | Tohoku University, Yale University, National Taiwan University, Academia Sinica | 8.78M | 1 | Paper Only | [Paper](https://arxiv.org/abs/2601.19157) | TBD |
| `2601.16660` | Fast, faithful and | arXiv Preprint | Pixel Flows & Alignment | Jasper Research & École Polytechnique (CNRS) | TBD | 1-4 | Paper Only | [Paper](https://arxiv.org/abs/2601.16660) | TBD |
| `2601.16413` | A Cosine Network | IEEE Transactions on Image Processing | Physical Operators & Compression | Harbin Institute of Technology, Hunan University, University of Macau | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.16413) | TBD |
| `2601.14741` | Enhancing Text-to-Image Generation | arXiv Preprint | Pixel Flows & Alignment | Huazhong University of Science and Technology (HUST) | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.14741) | TBD |
| `2601.01202` | RefSR-Adv | arXiv Preprint | Reasoning & Reference Grounding | Shanghai University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2601.01202) | TBD |
| `2511.16024` | Mixture of Ranks | AAAI 2026 | Pixel Flows & Alignment | Xidian University & Huawei Noah's Ark Lab | TBD | 1 | Paper Only | [Paper](https://arxiv.org/abs/2511.16024) | TBD |
| `2511.13175` | HDW-SR | arXiv Preprint | Pixel Flows & Alignment | Xidian University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2511.13175) | TBD |
| `2510.26339` | GLYPH-SR | arXiv Preprint | Reasoning & Reference Grounding | Kyungpook National University | TBD | TBD | Paper Only | [Paper](https://arxiv.org/abs/2510.26339) | TBD |
| `2510.08799` | SkipSR | arXiv Preprint | Pixel Flows & Alignment | ByteDance | 3B | Multi | Paper Only | [Paper](https://arxiv.org/abs/2510.08799) | [Project](https://rccchoudhury.github.io/skipsr/) |
| `2503.13074` | Bridging Gap / RQI | CVPR 2026 | Evaluation & Benchmarks | Computer Vision Center (UAB) | 2,496 2AFC | - | Paper Only | [Paper](https://arxiv.org/abs/2503.13074) | TBD |

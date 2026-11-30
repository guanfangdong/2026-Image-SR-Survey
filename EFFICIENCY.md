# Efficiency, Runtime & Edge Deployment (`EFFICIENCY.md`)

> **Important Comparability Rule:** Inference latencies measured across different GPUs (RTX PRO 6000 vs. H20 vs. A100 vs. RTX 4090 vs. V100), input resolutions (`64×64` vs. `512×512` vs. `4K`), and precisions (FP32 vs. FP16 vs. INT8) are **never merged into one cross-hardware leaderboard**. Original test conditions are preserved verbatim below.

[← Back to README](README.md) · [Protocol-Controlled Benchmarks](BENCHMARKS.md)

---

## 1. Generative & Pixel-Space 512×512 Runtime Comparison

| Method | Substrate | Params | NFE | Reported Latency & Hardware | Link |
| :--- | :--- | :--- | :---: | :--- | :---: |
| `PixelIR` | RGB pixel pyramid | 32.9M (89.7G MACs) | 1 | 8.5 ms (`512×512`) | [arXiv:2608.30782](https://arxiv.org/abs/2608.30782) |
| `SPGSR` | RGB pixel + frozen DINOv2 | 31.8M gen (53.9M total) | 1 | 18.05 ms (RTX PRO 6000, `128→512`, FP16, 0.293 GiB) | [arXiv:2611.34418](https://arxiv.org/abs/2611.34418) |
| `TinySR` | Pruned TSD-SR + trimmed VAE | 83% fewer params | 1 | 26 ms (V100) | [arXiv:2508.17434](https://arxiv.org/abs/2508.17434) |
| `RAESR` | Frozen 23-layer DINOv3-L | 415M dec (719M total) | 1 | 37.2 ms (H20, `512×512`) | [arXiv:2610.04781](https://arxiv.org/abs/2610.04781) |
| `TVQ&RAP` | Texture-only VQ codebook | 57M | 1 | 38 ms (RTX 3090) | [arXiv:2509.23774](https://arxiv.org/abs/2509.23774) |
| `HiTokSR` | Channel-grouped sub-codebooks | 339M | 1 | 47 ms (RTX 4090) | [arXiv:2606.01157](https://arxiv.org/abs/2606.01157) |
| `VOSR` | Vision-only latent DiT | 620.7M / 1.74B | 1 | 94–95 ms (A100 FP16, `512×512`); 60.46 ms (RTX PRO 6000) | [Code](https://github.com/cswry/VOSR) |
| `DriftSR` | SD2.1 latent (feature drift) | 1,777M loaded | 1 | 0.195 s (`512×512`) | [arXiv:2610.04819](https://arxiv.org/abs/2610.04819) |
| `VARestorer` | Bidir. VAR adapter distill | 27.3M tuned (1.2%) | 1 | 0.23 s (`DIV2K-Val`) | [Code](https://github.com/EternalEvan/VARestorer) |
| `HiFiPix` | RGB pixel DiT (HiDream-O1) | Full DiT + CSWD | 1 | 0.27 s (`512×512`, 17.63 GB VRAM) | [arXiv:2610.35515](https://arxiv.org/abs/2610.35515) |
| `AlignVAR` | VAR + spatial consistency | 1,056.5M | 10 | 0.43 s | [arXiv:2603.00589](https://arxiv.org/abs/2603.00589) |
| `PGSR` | Pre-VAE + FLUX.1-dev | Sparse attn (`1792×1792`) | 20 | 1.95 s/step | [arXiv:2608.09133](https://arxiv.org/abs/2608.09133) |
| `DreamSR` | Dual-branch MM-ControlNet | Tiled 2560×1440 | Multi | 86 s (H20, vs. DiT4SR 228 s) | [Code](https://github.com/jerrydong0219/DreamSR) |

---

## 2. Classical DF2K/DIV2K ×4 Efficiency (64×64 Input)

| Model | Core Operator | Params | FLOPs / MACs | Latency / Peak Memory | Set5 / B100 / Urban100 / Manga109 (dB) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SwinIR` (baseline) | Shifted local-window attention | 11.9M | 107.7G FLOPs | 27.6 ms / 139.6 MiB | 32.92 / 27.92 / 27.45 / 32.03 |
| `HAT` (baseline) | Channel + overlapping cross-window | 20.8M | 208.4G FLOPs | 48.9 ms / 274.2 MiB | 33.04 / 28.00 / 27.97 / 32.48 |
| `IET` (ECCV 26) | Adaptive dynamic-candidate attn | 19.8M | 248.1G FLOPs | 229.1 ms / 1,732.4 MiB | 33.22 / 28.06 / 28.43 / 32.81 |
| `Graphene` | Ising signed mean field + HistAttn | 13.0M | 137.0G FLOPs | 49.6 ms / 415.2 MiB | 33.27 / 28.12 / n/a / n/a |
| `UCAN-L` (CVPR 26) | Hedgehog linear + LKD | Light | 48.4G MACs | Linear scaling | n/a / 27.79 / n/a / 31.63 |
| `IQ-L8C16` | Nonuniformly quantized LUT | 124 KB | Lookup only | On-device edge speed | 31.50 / 27.22 / 25.14 / 29.17 |

---

## 3. Arbitrary-Scale Continuous Rendering (Urban100)

| Method | Representation | Latency | Peak GPU Memory | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `ContinuousSR` | 2D Gaussian Splatting | 4.6 ms (×4, vs. CiaoSR 1,857.8 ms) | 2.48–2.54 GB (×4 to ×16) | LIIF and CiaoSR hit OOM past ×8 |
| `QuADA-GS` | Quadtree-densified 2DGS | 65 ms (×12, `720×720`, vs. CiaoSR 546 ms) | 14.7 GB (×3), 8.4 GB (×4) | Higher routing memory at low zoom |

---

## 4. Mobile NPU & Quantized Compression

| Method / Track | Hardware / Precision | Params / Footprint | Measured Speed & Accuracy |
| :--- | :--- | :--- | :--- |
| `LiteRF` (AntYSP, MAI 2026) | Snapdragon 8 Elite Gen 5 NPU (INT8) | 54.9 KB | **4.33 ms** for 720p→4K (×3), 29.96 dB (78.1× faster than CPU) |
| `ZTE_cv` (MAI 2026) | MediaTek Dimensity 9500 NPU (FP16) | Mobile CNN | **110 ms** for 720p→4K (×3), 30.91 dB |
| `SPANV2` (XiaomiMM, NTIRE 26) | GPU fused CUDA kernel | 0.139M (9.11G FLOPs) | **4.810 ms** test latency (~26.90/26.99 dB constraint) |
| `TGQ-MambaSR` (NeurIPS 26) | Jetson Orin Nano (W4A4 PTQ) | MambaIRv2-Light | 2.23× speedup, 25.39 dB Urban100 ×4 |
| `Q-DiT4SR` (ICML 26) | Latent DiT (W4A4 / W4A6) | 5.8× smaller, 6.14× less compute | W4A6 RealSR MUSIQ 70.36 (vs. 70.33 FP) |
| `HarmoQ` (AAAI 26) | SwinIR-light (2-bit PTQ) | W2 | 30.23 dB Set5 ×4 (vs. 29.53 2DQuant) |
| `IQ-LUT` | Embedded LUT (INT8) | 34 KB (`IQ-L8C8`) / 124 KB (`IQ-L8C16`) | 44.6× smaller than standard LUTs; 31.14 / 31.50 dB Set5 ×4 |

---

## 5. Thematic Fast Filters

- **Ultra-Lightweight (`<10M` / KB-scale):** `LiteRF` (54.9 KB INT8), `IQ-LUT` (34–124 KB), `SPANV2` (0.139M), `FreeTransformSR` (653K), `PMS-SR` (22% of 3× SwinIR-M).
- **Lightweight Generative SR (`<100M`):** `SPGSR` (31.8M generator / 53.9M total), `PixelIR` (32.9M), `TVQ&RAP` (57M), `VARestorer` (27.3M trainable adapters).
- **Single-Step (`NFE = 1`):** `PixelIR`, `SPGSR`, `RAESR`, `VOSR`, `DriftSR`, `HiFiPix`, `OFTSR`, `SMFSR`, `VARestorer`, `TVQ&RAP`, `HiTokSR`, `RSD`, `FreqOrtho-SR`, `FiDeSR`, `FRAMER`, `TOLA`, `LiteRF`, `SPANV2`.
- **Real-Time (`>= 30 FPS` / `< 33 ms`):** `LiteRF` (4.33 ms at 4K ×3 NPU), `ContinuousSR` (4.6 ms Urban100 ×4), `SPANV2` (4.81 ms), `PixelIR` (8.5 ms at 512²), `SPGSR` (18.05 ms at 512²), `TinySR` (26 ms V100).
- **Mobile Deployment (Hardware-Tested):** `LiteRF` (Snapdragon 8E Gen 5), `ZTE_cv` (Dimensity 9500), `TGQ-MambaSR` (Jetson Orin Nano), `SFMformer` (Raspberry Pi 5), `VIPSL` (NTIRE Mobile Real-SR).
- **Quantized SR:** `Q-DiT4SR` (W4A4/W4A6), `TGQ-MambaSR` (W4A4/W2A2), `HarmoQ` (W2/3/4), `CompSRT` (W2/3/4 audit), `QuantSR+` (2–4 bit QAT), `Efficient INT8` (CVPR 26, `2604.20291`), `IQ-LUT`, `LiteRF`.
- **VAE-Free SR:** `SPGSR`, `PixelIR`, `PixelSR`, `HiFiPix` (all RGB pixel space), `RAESR` (frozen DINOv3-L latent space), `ContinuousSR` / `QuADA-GS` (2DGS).

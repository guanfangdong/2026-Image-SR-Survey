# Protocol-Controlled Benchmarks & Experimental Traps (`BENCHMARKS.md`)

> **Rule of This Repository:** Identical baselines (`OSEDiff`, `PiSA-SR`, `StableSR`) fluctuate by **1–3 dB PSNR**, **0.20 LPIPS**, and **~0.19 MANIQA** across unaligned papers due to hidden evaluation mismatches. Never compare metrics copied from unrelated tables.

[← Back to README](README.md) · [Datasets & Metrics](DATASETS.md) · [Efficiency & Edge NPU](EFFICIENCY.md)

---

## 1. Five Verified Protocol Traps Distorting 2026 Papers

| Protocol Dimension | Variations Observed Across 2026 Manuscripts | Measured Distortion on Identical Checkpoints |
| :--- | :--- | :--- |
| **1. Cropping & Sample Set** | 3,000 `512²` DIV2K patches and `128→512` center crops (`OSEDiff`/`SPGSR`) vs. 100 random crops (`FoA-SR`) vs. full `1792²` (`PGSR`) vs. 250 full LSDIR (`VOSR`). | `OSEDiff` DIV2K-Val PSNR spans **18.86 dB** (`OARS`), **22.06 dB** (`VARestorer`), **23.16 dB** (`PGSR`), and **23.72 dB** (`RSD`). |
| **2. Degradation Seeds & Kernels** | Nominal "Real-ESRGAN 2nd-order" scripts vary in noise floor, JPEG compression floor, and multi-level averaging (`Fill2SR` vs. `RFMSR`). | `StableSR` DIV2K-Val LPIPS varies from **0.2272** to **0.4380** across synthetic runs. |
| **3. Color Space & Border Shave** | Classical SR evaluates YCbCr Y-channel shaved by scale 4; `OSEDiff`/`PixelIR` use unshaved Y; others compute full-RGB PSNR. | Y-channel vs. RGB shifts PSNR by **1.0–1.8 dB**; border shaving on `128²` crops adds **0.1–0.3 dB**. |
| **4. Metric Implementation & Weights** | Mixing PyIQA, IQA-PyTorch, legacy MATLAB, MANIQA weights (`Pipal` vs. `KonIQ`), and CLIPIQA vs. CLIPIQA+. | `OSEDiff`/`PiSA-SR` report MANIQA around **0.44** (`OARS`/`WorldSR`) vs. **0.63** (`HiFiPix`/`FiDeSR`). |
| **5. Hardware Timing Scope** | RTX PRO 6000 vs. H20 vs. RTX 4090/3090 vs. A100/V100 vs. NPUs; full end-to-end vs. DiT-step-only timing. | Latency varies **3–5×** across GPUs; omitting VAE/text-encoder runtime hides bottlenecks. |

---

## 2. Controlled Shared-Harness Results Summary

*(Each row below stays inside the verified matched harness of its source benchmark—do not merge metrics across sub-tables.)*

### A. Pre-VAE Pixel Grounding (`PGSR` DIV2K-Val Matched Harness)
| Variant / Baseline | PSNR (dB) ↑ | LPIPS ↓ |
| :--- | :---: | :---: |
| `PGSR` (full pre-VAE pixel grounding + FLUX.1-dev) | **25.89** | **0.2104** |
| `PGSR` (ablated, pixel grounding removed) | 23.68 | 0.2431 |
| `PiSA-SR` (matched table baseline) | 23.59 | - |
| `OSEDiff` (matched table baseline) | 23.16 | - |

### B. Preference Conflict Diagnostic (`FoA-SR` on FLUX.2-dev)
| Training / Adaptation Setting | Winner Disagreement (Faithful vs. Aesthetic) | PSNR (dB) ↑ | LPIPS ↓ |
| :--- | :---: | :---: | :---: |
| Faithful LoRA (`FoA-SR` separated profile) | 78.4%–90.8% rank conflict (`τ = -0.031 to -0.169`) | **24.86** | **0.2502** |
| Mixed Scalar Reward (`0.5 R_F + 0.5 R_A`) | Averages conflicting objectives | 22.64 | 0.3252 |

### C. ReasonText Scene-Text Reasoning (`Reading the Unreadable`, NeurIPS 2026)
| Model / Baseline | Level-1 GTTCA (Locally Readable) | Level-2 GTTCA (Context Required) |
| :--- | :---: | :---: |
| Standard Real-ISR (`Real-ESRGAN` / `DiffBIR` / `DiT4SR`) | 53%–73% | 9.0% / 18.8% / 24.5% |
| `SUPIR` / `DiT4SR` with Ground-Truth Text | - | 40.4% / 46.7% |
| Dedicated OCR (`PaddleOCR-VL-1.5` / `GLM-OCR`) | - | 31.0% / 42.6% recall |
| Contextual MLLM (`Gemma 4 31B` + `RTC`) | - | **70.38%** |

### D. Reference Grounding & Mismatch Safety (`VeriRef` in `PreciseRef`)
| Method | Character Accuracy ↑ | Exact Barcode Decoding ↑ | Wrong-Reference Digit Leakage ↓ |
| :--- | :---: | :---: | :---: |
| Prior RefSR (`SeeSR+ReFIR` / `Ada-RefSR`) | 17.4% | 0% | 21.82% (baseline pooling) |
| Frozen feature compressor ablation (on FLUX) | - | 6.3% | - |
| `PreciseRef` (ATA + Dual-Scale Gating) | **85.6%** | **76.3%** | **10.91%** |

# Contributing to Awesome Image Super-Resolution 2026

Thank you for helping keep this Living Research Hub accurate and up to date! Because all overview tables (`README.md`, `NEWS.md`, `PAPERS.md`, `OPEN_SOURCE.md`, `PAPER_ONLY.md`) are generated automatically from [`data/papers.json`](data/papers.json), contributions are clean and conflict-free.

## Ways to Contribute

1. **Report a Newly Released Code Repo or Model Weights** (upgrading an entry from `Paper Only` / `Coming Soon` → `Code Only` / `Full Release`)
2. **Submit a New 2026/2027 Image SR Paper, Dataset, or Commercial Solution**
3. **Flag a Factual Correction, Venue Acceptance Update, or Protocol Mismatch**

## Quick Contribution via GitHub Issues (No Code Needed)
Open an issue using our structured forms:
- **[Open an Issue](https://github.com/guanfangdong/2026-Image-SR-Survey/issues/new/choose)**
- Or email **Guanfang Dong** (`guanfang@ualberta.ca`) directly.

## Pull Request Workflow (`data/papers.json`)

1. Edit [`data/papers.json`](data/papers.json) (update `code_url`, `weights_url`, `release_status`, `license`, `params`, `nfe`, `latency`, `venue`, or add a new entry following the schema below).
2. Re-generate all Markdown tables deterministically:
   ```bash
   python scripts/build_hub.py
   ```
3. Verify `git diff` looks clean and submit a Pull Request!

### `data/papers.json` Schema Reference

```json
{
  "id": "2611.34418",
  "method": "SPGSR",
  "title": "Full paper title",
  "date": "2026-11-25",
  "venue": "arXiv 2026 Preprint | CVPR 2026 | ...",
  "authors": ["Author A", "Author B"],
  "organization": "Lab / University",
  "category": "Physical Operators & Compression | Continuous Representations | Discrete Vocabularies & VAR | Pixel Flows & Alignment | Reasoning & Reference Grounding | Evaluation & Benchmarks",
  "domain": "Pixel | Feature | Latent | Physical | Continuous | Discrete | Evaluation",
  "tags": ["Pixel-Space SR", "Single-Step SR"],
  "paper_url": "https://arxiv.org/abs/...",
  "code_url": "https://github.com/...",
  "weights_url": "https://huggingface.co/...",
  "project_url": "https://...",
  "release_status": "Full Release | Inference Only | Code Only | Weights Only | Coming Soon | Paper Only | Proprietary | Unknown",
  "license": "MIT | Apache-2.0 | Non-Commercial | TBD",
  "params": "31.8M",
  "nfe": "1",
  "latency": "18.05 ms (RTX PRO 6000, 512x512, FP16)",
  "summary": "One concise sentence summarizing the technical contribution.",
  "last_verified": "2026-11-29"
}
```

### Verification Standards
- **Never** mix timings across different GPUs/resolutions without stating hardware & resolution.
- **Never** invent unverified numbers, code URLs, or licenses—leave unconfirmed fields as `TBD` or `Unknown`.
- Commercial claims without peer-reviewed benchmarks must be tagged **`Vendor Reported`** in [`INDUSTRY.md`](INDUSTRY.md).

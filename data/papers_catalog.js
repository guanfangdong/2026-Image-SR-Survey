window.PAPERS_CATALOG = [
  {
    "id": "2611.34418",
    "title": "SPGSR: A Small Pixel-Space Generator for One-Step Super-Resolution",
    "published": "2026-11-25",
    "authors": [
      "Yun Yue",
      "Luming Liang",
      "Yiqi Zhong"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE"
    ],
    "labs": [
      "Microsoft"
    ],
    "abstract": "In one-step super-resolution (SR), vision-only models extract semantic cues directly from the low-resolution (LR) image, keeping those cues spatially aligned with the structures they help restore. Recent models achieve high restoration quality with generators of up to 1.4 billion parameters. Given how much structure the LR image already provides, could a much smaller generator achieve comparable quality? We introduce SPGSR, a vision-only framework that adds a learned RGB correction to the LR image. A frozen DINOv2 guides prediction, and a lightweight block refines the correction locally. SPGSR achieves higher PSNR/SSIM and lower LPIPS/DISTS than VOSR, a leading vision-only SR method, across three benchmarks. Its $31.8\\mathrm{M}$-parameter generator is just $6.5\\%$ the size of VOSR-0.5B's. SPGSR also achieves competitive quality against T2I-based SR methods. SPGSR's generator uses only $0.60\\%$ of the HR pixels used to train and distill VOSR's generator. For $512\\times512$ outputs, SPGSR achieves $2.80\\times$ and $3.35\\times$ GPU-pipeline speedups over VOSR-0.5B and VOSR-1.4B, respectively.",
    "url": "https://arxiv.org/abs/2611.34418"
  },
  {
    "id": "2611.33455",
    "title": "Recovering What Matters, Transferring Only What Is Reliable: Toward Precise Reference-Based Super-Resolution",
    "published": "2026-11-24",
    "authors": [
      "Sihan Ji",
      "Wenxin Chen",
      "Yue Shi",
      "Jiezhang Cao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "15 pages, 8 figures, 7 tables",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [
      "Shanghai AI Lab",
      "SJTU"
    ],
    "abstract": "Reference-based super-resolution (RefSR) aims to recover missing details from high-quality references. However, existing methods face two fundamental challenges. First, perceptual plausibility does not guarantee content fidelity. Existing methods often produce visually convincing details without faithfully recovering reference-specific information, such as text, codes, and identity cues. Second, faithful reference reading does not guarantee reliable information transfer. Increasing reference utilization also exposes the restoration process to misleading content, as global semantic relevance does not necessarily imply local correspondence consistency. To address these challenges, we propose PreciseRef, a reference-aware generative framework for faithful and reliable RefSR. At its core, Asymmetric Twin-Attention (ATA) allows target and reference images to participate in a unified attention space while the reference keeps its own shape. By letting their image tokens interact directly through joint attention, ATA facilitates fine-grained reference information retrieval without explicit image alignment. To ensure reliable information transfer, we introduce Dual-Scale Reference Gating (DRG), which combines Semantic Relevance Gating (SRG) to filter globally irrelevant reference context and Bidirectional Consistency Gating (BCG) to suppress unreliable local correspondences. Furthermore, we establish VeriRef, a benchmark evaluating exact reference-dependent content recovery and robustness to mismatched references. Extensive experiments show that our method achieves 85.6% character accuracy and 76.3% exact code decoding, compared with 17.4% and 0% for existing methods, while effectively suppressing erroneous reference transfer. It also achieves state-of-the-art perceptual quality on CUFED5 and WR-SR.",
    "url": "https://arxiv.org/abs/2611.33455"
  },
  {
    "id": "2611.31984",
    "title": "WaveSR: Physics-Inspired Wave Evolution Attention for Efficient Image Super-Resolution",
    "published": "2026-11-24",
    "authors": [
      "Xiaoyan Lei",
      "Biao Luo",
      "Wenlong Zhang",
      "Tingwen Huang",
      "Chunhua Yang",
      "Weihua Gui"
    ],
    "venue": "IEEE Transactions on Multimedia",
    "comment": "This paper has been accepted by IEEE Transactions on Multimedia",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Recently, physics-inspired neural networks have gained widespread attention due to their interpretability. The closed-form, frequency-time decoupled solution of the wave equation offers linear complexity and allows different frequency components to evolve independently, making it a potential alternative solution for efficient image super-resolution. Therefore, a physics-inspired wave evolution attention framework is proposed, namely WaveSR. The WaveSR framework involves two key modules, i.e., wave evolution attention (WEA) and Frequency-Adaptive Feed-Forward Network (FA-FFN). The WEA module achieves feature interactions through the analytical solution of the 2D wave equation in the Fast Fourier Transform (FFT) domain, enabling independent evolution of different frequency components with learnable wave speed \\(c\\) and damping coefficient \\(α\\). The FA-FFN module realizes adaptive frequency feature selection through learnable spectral modulation, effectively enhancing feature representation capability. Subsequently, we employ a two-stage training strategy with a hybrid objective that combines a spatial-domain pixel loss and a frequency-domain loss to improve reconstruction quality. Our method provides a preliminary exploration of physics-inspired neural networks for efficient image super-resolution.",
    "url": "https://arxiv.org/abs/2611.31984"
  },
  {
    "id": "2611.26963",
    "title": "Causal Diffusion for Extreme Super-Resolution in Interactive Games",
    "published": "2026-11-20",
    "authors": [
      "Christina Zhang",
      "Jenna Kang",
      "Colin Groth",
      "Akshay Jindal",
      "Stavros Diolatzis",
      "Qi Sun"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [
      "Intel"
    ],
    "abstract": "Existing game super-resolution methods typically operate at moderate upscaling factors, struggling to recover fine visual details from extremely low-resolution inputs (e.g., 120p). At such resolutions, super-resolution shifts from reconstructing existing information toward synthesizing missing visual details. While video diffusion models offer powerful generative priors for this challenging task, their dependence on future frames limits their applicability to interactive games. We present CIDER, a causal diffusion framework for extreme game super-resolution that synthesizes high-frequency details from current and past low-resolution frames, guided by G-buffers (depth and motion vectors) to preserve scene structure and temporal consistency. We collect data from two AAA games (Cyberpunk 2077 and Black Myth: Wukong). To reduce inference load, we develop a lightweight latent projection encoder tailored to ultra-low-resolution inputs, fine-tune a decoder (TAE) on our high-resolution outputs, and distill the diffusion model to reach interactive frame rates. Our experiments demonstrate high-fidelity 8$\\times$ upscaling from 120p to 960p at around 13 FPS, outperforming state-of-the-art game upscalers in visual quality and showing potential for 16$\\times$ magnification.",
    "url": "https://arxiv.org/abs/2611.26963"
  },
  {
    "id": "2611.24212",
    "title": "DetailScale-SR: Decoupling Restoration and Continuous Detail Control for Real-World Super-Resolution",
    "published": "2026-11-18",
    "authors": [
      "Shengchuan Gao",
      "Zhongjie Duan",
      "Yingda Chen",
      "Jingjing Chen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [
      "Alibaba / ModelScope",
      "SJTU"
    ],
    "abstract": "Real-world image super-resolution often seeks the most detailed plausible reconstruction, although more detail is not always desirable. The same degraded image may require restrained restoration, faithful reconstruction, or enhanced visual detail according to user intent. We present DetailScale-SR, a preference-conditioned framework that continuously controls reconstructed detail for a fixed low-resolution input without altering the scene being restored. Rather than relying on post-processing or repeatedly rewriting prompts, it learns a continuous family of reconstructions while separating content recovery from detail preference. This enables a smooth transition from conservative restoration to richly textured results under consistent input and semantic constraints. Its controllable range also extends beyond conventional restoration: DetailScale-SR can enhance high-frequency structures and generate perceptually richer textures than the paired high-resolution reference. Text restoration is another distinct strength. For text-rich scenes, especially Chinese posters and signs, it recovers more legible and character-faithful text than prior generative SR methods under matched textual guidance. DetailScale-SR therefore unifies continuous detail control, beyond-reference enhancement, and reliable recovery of semantically important content. Our model is available at https://modelscope.cn/models/DiffSynth-Studio/Qwen-Image-2.1-SR",
    "url": "https://arxiv.org/abs/2611.24212"
  },
  {
    "id": "2611.23674",
    "title": "Learning What to Degrade: A Recoverability-Aware Curriculum for Reliable Smart-Glasses Super-Resolution",
    "published": "2026-11-18",
    "authors": [
      "Yaopeng Wang",
      "Qingliang Wang",
      "Yilun Jin",
      "Xiujin Liu",
      "Han Yue",
      "Chen Xia"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Degradations in smart-glasses images obscure small text and fine-grained structures needed by vision-language models (VLMs) for visual assistance. We introduce an high-resolution (HR)-referenced semantic evaluation protocol that compares VLM outputs on restored images with those on corresponding HR references. Our evaluation reveals two failure modes: generative SR can synthesize misleading details, whereas restoration-oriented SR can leave critical evidence blurred or ambiguous. These findings motivate improving faithful detail recovery in restoration-oriented SR, where a key training challenge is to provide sufficiently difficult inputs while retaining recoverable visual information. We propose ReDiC (Recoverability-Difficulty Curriculum), which combines a model-independent recoverability proxy with model-relative restoration difficulty to adapt training degradation severity. ReDiC increases severity when inputs are recoverable and restoration is easy, maintains challenging but recoverable conditions, and reduces severity when estimated recoverability is low. It modifies only training degradation generation, leaving the SR architecture and reconstruction objective unchanged. Across NAFNet, SwinIR, and MambaIR, ReDiC improves average PSNR by approximately 2.5 dB and HR-referenced semantic scores by about 3 points over the corresponding baselines on synthetic benchmarks, with further gains confirmed by LLM-based and human evaluations on 200 real smart-glasses captures.",
    "url": "https://arxiv.org/abs/2611.23674"
  },
  {
    "id": "2611.21890",
    "title": "Domain-Tuned Diffusion Super-Resolution for 4K Facial Asset Maps",
    "published": "2026-11-16",
    "authors": [
      "Elly Akhoundi",
      "Mathieu Lamarre",
      "Thibault Goyallon",
      "Patrick Anderson",
      "Étienne Danvoye"
    ],
    "venue": "SIGGRAPH Asia 2026",
    "comment": "Accepted to SIGGRAPH Asia 2026 Technical Communications. 4 pages",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [
      "EA"
    ],
    "abstract": "Physically based facial assets require 4K albedo and displacement maps for cinematic close-ups, yet generative pipelines commonly produce them at only 1K. Naively applying photographic super-resolution is a poor fit: facial UV maps have domain-specific statistics, and displacement is a scalar height field whose errors directly distort geometry. We present a domain-tuned diffusion upscaler for 4x (1024 to 4096) facial asset super-resolution. Starting from a bilinearly upsampled map, we adapt a frozen SDXL backbone per modality with lightweight LoRA modules, while a Tile ControlNet preserves input structure as the diffusion prior restores pore- and wrinkle-scale detail. On held-out maps, our method produces sharper, more faithful detail than bilinear and off-the-shelf GAN and diffusion super-resolvers, reducing albedo LPIPS from 0.21 to 0.08 while avoiding misplaced or excessive displacement relief. These results show that lightweight domain adaptation can produce render-ready 4K facial asset maps without a custom super-resolution architecture.",
    "url": "https://arxiv.org/abs/2611.21890"
  },
  {
    "id": "2611.15449",
    "title": "Reading the Unreadable: Text-Aware Image Super-Resolution Needs Reasoning",
    "published": "2026-11-11",
    "authors": [
      "Jaeseong Lee",
      "Jinwoo Kim",
      "Jinho Jeong",
      "Seon Joo Kim"
    ],
    "venue": "NeurIPS 2026",
    "comment": "Accepted at NeurIPS 2026",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "SNU / Yonsei"
    ],
    "abstract": "Text-aware image super-resolution (TAISR) aims to recover high-resolution images from low-resolution inputs while preserving textual content. Existing methods treat this as a visual restoration problem, yet severely degraded text often cannot be read from local visual evidence alone. Humans instead read it by reasoning over image context, logical patterns, and prior knowledge. This raises a fundamental question: Does TAISR need reasoning? To answer this, we introduce two diagnostic tools. The first, ReasonText, is a human-curated benchmark that separates reasoning-required text from locally recoverable text. The second, Ground-Truth Text-Crop Accuracy (GTTCA), is a recognition-based metric that measures text restoration quality without text detection errors. Evaluating twelve recent super-resolution (SR) models, we find a consistent and substantial performance drop on reasoning-required text, revealing a systematic blind spot. Two observations point to a remedy. One is that text-conditioned SR models restore text substantially better when given ground-truth text. The other is that multimodal large language models (MLLMs) can read degraded text in low-resolution images through reasoning. We therefore propose Reasoning Transfer via Captioning (RTC), a training-free plug-in that uses an external MLLM to infer the degraded text and feeds the resulting caption to a text-conditioned SR model. RTC consistently improves all six text-conditioned SR models we evaluate, especially on reasoning-required text. Surprisingly, a real-world SR model with RTC can even outperform the TAISR model with RTC, suggesting that reasoning should be a core design axis for future TAISR.",
    "url": "https://arxiv.org/abs/2611.15449"
  },
  {
    "id": "2611.12025",
    "title": "Single Image Super-Resolution via Semantic Prompt and Cross-Modal Training on Content Area",
    "published": "2026-11-09",
    "authors": [
      "Xiao Tan"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "21 pages, 7 figures, 5 tables",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Enhancing image quality through super-resolution is crucial in image and video processing. While contemporary deep learning models, such as CNNs and Transformers, excel in pixel-level enhancements, they often overlook the rich semantic context within images. To address this, we introduce a novel approach that synergizes pixel intensity with semantic information for superior detail recovery. Our method involves extracting semantic data, including textual descriptors and spatial positioning, and encoding this information. We also present a Cross-Modal Feature Fusion module for generating semantic feature maps via multimodal training, and a Prompt Traction Head to augment the backbone network with semantic insights, thereby refining image details. Our empirical results across various datasets validate the superiority of our approach.",
    "url": "https://arxiv.org/abs/2611.12025"
  },
  {
    "id": "2611.11139",
    "title": "Graphene: A Lightweight Transformer with Ising Mean-Field Refinement for Image Super-Resolution",
    "published": "2026-11-08",
    "authors": [
      "Seungki Hong",
      "Taekwang Jang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [
      "ETH Zurich"
    ],
    "abstract": "This paper proposes Graphene, a lightweight image super-resolution architecture with two complementary feature refinement mechanisms: Ising-model-inspired local feature refinement using an Ising Refinement Block (IRB) and stage-history-based feature refinement using a History Attention (HistAttn) module. The IRB reuses attention output features and pre-softmax attention logits to construct signed pairwise token couplings within each local window, applies unrolled mean-field updates, and refines features through a gated residual correction. These signed couplings allow alignment and opposition between latent spins to modulate local feature refinement. HistAttn attends over the current stage output and earlier representations at the same token position and adaptively blends the current stage output with a history-weighted feature aggregate without adding spatial pairwise attention. On Urban100 at $\\times4$, Graphene and Graphene-light improve over IET and IET-light by 0.24 dB and 0.38 dB, respectively, with 34.3%/13.7% fewer parameters, 44.8%/44.4% fewer FLOPs, 83.9%/95.9% lower latency, and 63.7%/92.0% lower peak memory. Real-world SR comparisons further show that Graphene recovers fine details and preserves textures across diverse degradations. Code and reference checkpoints are available at https://github.com/skethz/Graphene",
    "url": "https://arxiv.org/abs/2611.11139"
  },
  {
    "id": "2611.10485",
    "title": "Decoupling Direction and Magnitude: Language-Steered Flow Matching for Super-Resolution in the Dark",
    "published": "2026-11-07",
    "authors": [
      "Jiaxin Gao",
      "Ziyu Yue",
      "Yaohua Liu",
      "Danchen Cui",
      "Zhihui Zhao",
      "Zhixun Su"
    ],
    "venue": "NeurIPS 2026",
    "comment": "Accepted at NeurIPS 2026 (poster). 25 pages, 12 figures, and 13 tables. Corrected PDF layout; technical content unchanged. Code and pretrained models: https://github.com/moriyaya/DeLang-SR",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "PolyU"
    ],
    "abstract": "Image super-resolution in the dark is fundamentally challenged by extreme spatial heterogeneity: severely underexposed and noisy regions demand aggressive generative enhancement to reconstruct missing details, while relatively well-exposed areas require conservative updates to prevent hallucinated textures. Standard diffusion and flow-matching models, however, rely on globally uniform integration trajectories, making them sub-optimal for such spatially varying degradations. In this paper, we propose DeLang-SR (Degradation-Language steered Super-Resolution), a one-step flow-matching framework that explicitly decouples the restoration direction and magnitude. Rather than treating low-light corruption as arbitrary latent features, DeLang-SR translates measurable physical statistics into structured degradation language, harnessing the semantic prior of pretrained text-to-image models. The degradation-language intent, complemented by image-specific visual tokens, steers the velocity field (direction) toward restoration-relevant manifolds. Simultaneously, a continuous spatial update-strength field acts as a locally varying Euler step-size field (magnitude), applying stronger integration steps in heavily degraded shadows while enforcing conservative updates in reliable regions. Experiments on paired and real dark images, together with ablations and diagnostic analyses, show that DeLang-SR provides an effective and interpretable one-step route to super-resolution in the dark. Code and pretrained models are available at https://github.com/moriyaya/DeLang-SR.",
    "url": "https://arxiv.org/abs/2611.10485"
  },
  {
    "id": "2611.18690",
    "title": "Perceptual Weight Space Programming for Diffusion Super-Resolution",
    "published": "2026-11-03",
    "authors": [
      "Chenzhi Zheng",
      "Zhuoran Zheng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "The authors have identified issues in the experimental evaluation that may affect the reported conclusions. The authors have identified methodological issues that require further investigation before the findings can be considered reliable",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion models for image super-resolution can recover scene content while producing distracting artifacts or unbalanced colors. We study whether a large language model (LLM) can improve perceptual quality by editing a small subset of existing U-Net weights without a clean reference image. The proposed framework provides the editor with architecture code, selected weights, activation summaries, and sampling previews. It permits up to 1,020 candidate trials while limiting accepted changes to three layers and fewer than 0.1\\% of model parameters. The evaluation protocol uses ResShift, SinSR, and SUPIR and compares GPT-6 Astra with a specified Qwen3-VL model under matched access. Feedback metrics guide editing, while separate quality metrics and blinded human comparisons evaluate the final weights. We also report an executed color calibration experiment using real photographs and two small residual networks. This experiment demonstrates correction of a fixed color shift and reveals that an improving feedback score can accompany worse performance on unseen scenes. A separate lightweight super-resolution experiment isolates modest changes in luminance detail while preserving color. The findings motivate restricted updates and independent evaluation of perceptual weight editing.",
    "url": "https://arxiv.org/abs/2611.18690"
  },
  {
    "id": "2611.03390",
    "title": "Progressive Multi-Scale Super-Resolution via Cascaded Bicubic Anchors and Inter-Scale Mutual Refinement",
    "published": "2026-11-02",
    "authors": [
      "Chun-An Lin",
      "Yu-Chia Chang",
      "Chi-Mao Fan",
      "Yen-Chieh Ouyang",
      "Tsung-Jung Liu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "14 pages, 7 figures, 6 tables. v2: related work extended and comparisons with more recent methods added (Tables I and II). Submitted to an IEEE journal. Code and pretrained models will be released at https://github.com/julian135707/PMS-SR upon acceptance",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Super-resolution networks are trained for one magnification factor, so several output resolutions require several models. We propose PMS-SR, a progressive single-input multiple-output network that produces x2, x4, and x8 results in one forward pass, with a Transformer backbone on the low-resolution grid. In Stage 1, each scale is predicted as a residual over the detached bicubic upsampling of the previous scale's prediction. With Dirac and zero initialization, training starts exactly from the bicubic cascade, and each head adds only the band the previous scale lacks. In Stage 2, inter-scale mutual refinement couples the scales in both directions through space-to-depth feedback, deformable alignment, and per-pixel fusion, so x8 features refine the x2 output. Trained on DF2K, the 7.95M-parameter model achieves a higher PSNR than every compared multi-scale method at x4 and x8 on all five standard benchmarks. At x8, it outperforms the x8-specific DRN-L on all of them, leads all compared methods on Urban100, and is within 0.13 dB of the best result elsewhere. Against three single-scale SwinIR-M models, PMS-SR uses 22% of the parameters, runs 2.9x faster on BSD100 inputs, and its outputs agree 6.7-12.4 dB more closely. Code and pretrained models will be released at https://github.com/julian135707/PMS-SR upon acceptance.",
    "url": "https://arxiv.org/abs/2611.03390"
  },
  {
    "id": "2611.00963",
    "title": "4K Image Super-Resolution on Mobile NPUs: Mobile AI 2026 Challenge Report",
    "published": "2026-10-31",
    "authors": [
      "Andrey Ignatov",
      "Georgy Perevozchikov",
      "Radu Timofte",
      "Fubin Ren",
      "Shihao Wang",
      "Liwen Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Image super-resolution is widely used on mobile devices for upscaling various types of image data. This creates a need for efficient deep learning-based models that are not only performant but can also be deployed on neural processing units (NPUs) present in the majority of mobile and IoT chipsets. In this Mobile AI challenge, we address this problem and propose the participants to design fast solutions that can upsample images from Full HD to 4K resolution while running on popular mobile NPUs from Qualcomm and MediaTek. For this, the participants were provided with the DIV2K dataset and trained models to do an efficient 3X image upscaling. The competition had two tracks: in the first track, the models had to be fully quantized (INT8), and the runtime of all models was evaluated on the Qualcomm Snapdragon 8 Elite Gen 5 NPU. In the second track, the participants were developing floating-point solutions that were evaluated on the MediaTek Dimensity 9500 NPU. Top solutions proposed in this challenge are able to reconstruct 4K images under 5 milliseconds while reaching a PSNR score of 30 dB. A comprehensive description of the models developed in the challenge is provided in this paper.",
    "url": "https://arxiv.org/abs/2611.00963"
  },
  {
    "id": "2610.41258",
    "title": "PBSR: Pseudo-Burst Super-Resolution via Zero-Shot Novel View Synthesis",
    "published": "2026-10-30",
    "authors": [
      "Yuki Kondo",
      "Norimichi Ukita"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted for publication in New Generation Computing. 17 pages, 10 figures, 3 tables",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Burst super-resolution (BSR) achieves higher reconstruction fidelity than single-image super-resolution (SISR) by aggregating sub-pixel information from multiple frames. However, it requires a burst of frames captured under near-static conditions, and such frames are unavailable for single photographs or archival images. We propose Pseudo-Burst Super-Resolution (PBSR), which brings BSR-style reconstruction to the single-image input setting by synthesizing pseudo-burst frames via zero-shot novel view synthesis (NVS). PBSR first generates pseudo-burst frames with realistic parallax using a viewpoint sampling strategy calibrated to the pixel-shift distribution of real burst datasets. The frames are then processed by a BSR backbone equipped with a geometry-aware alignment module that reuses the NVS camera parameters and estimated depth. While the NVS stage is zero-shot, the backbone is fine-tuned with an artifact-aware adaptation so that it can exploit the synthesized frames despite their generative artifacts. Experiments on the BurstSR dataset show that PBSR consistently improves in PSNR, SSIM, and LPIPS over the single-frame baseline with the same reconstruction backbone.",
    "url": "https://arxiv.org/abs/2610.41258"
  },
  {
    "id": "2610.39617",
    "title": "UniTele: Learning Device-Conditioned Degradations for Unified Smartphone Telephoto Super-Resolution",
    "published": "2026-10-29",
    "authors": [
      "Yuchen Zhang",
      "Aojie Li",
      "Wei Cheng",
      "Xianfang Zeng",
      "Runxing Liu",
      "haixin hao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "StepFun",
      "SJTU"
    ],
    "abstract": "Super-telephoto imaging on mobile phones suffers from complex, device-dependent degradations that are poorly captured by conventional handcrafted pipelines. Collecting large-scale aligned training pairs across different phones and diverse scenes, however, is both costly and difficult to scale. We therefore study whether device-specific degradations can be learned from only a small number of physical captures and transferred for training a unified super-resolution (SR) model. Our key idea is to factor degradation learning into two learnable components: one captures the device-specific imaging characteristics under well-resolved conditions, while the other captures the additional information loss and artifacts that arise in super-telephoto imaging. We build a paired benchmark across three phone brands (Huawei, Apple, and vivo) by photographing the same content at two display sizes and zoom settings. The larger displayed image is captured at the phone's maximum optical zoom setting, while the smaller image is photographed directly at the phone's highest native zoom setting through the phone's native imaging pipeline. The benchmark contains 519 training and 60 held-out pairs. We use the benchmark to learn device-specific degradation, then apply it to external images to synthesize thousands of additional pairs to train our UniTele SR model. Relative to the pretrained Qwen and FLUX backbones before adaptation, the full UniTele training recipe substantially improves paired restoration fidelity and perceptual similarity on the held-out benchmark and yields markedly more stable and visually faithful restorations.",
    "url": "https://arxiv.org/abs/2610.39617"
  },
  {
    "id": "2610.35515",
    "title": "HiFiPix: Bringing High-Fidelity Real-World Super-Resolution Back to Pixel Space",
    "published": "2026-10-26",
    "authors": [
      "Wenjie Li",
      "Du Chen",
      "Hui Wang",
      "Linlong Fan",
      "Youwei Lv",
      "Zeyi Chen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [
      "vivo"
    ],
    "abstract": "Diffusion-based real-world image super-resolution suffers from limited reconstruction fidelity due to information loss in VAE-based latent representations. Recently, pixel-space diffusion models offer a promising high-faithfulness alternative by avoiding latent compression, but adapting them to Real-ISR remains challenging due to inherent patch boundary artifacts and degraded generative capability. To address the issues and maximize the potential of pretrained pixel-space diffusion models, we propose HiFiPix, a pixel-space Real-ISR framework capable of ultra high-fidelity reconstruction and fine-grained visual generation effects. To suppress patch boundary artifacts, we penalize unrealistic high-frequency periodic components with a Cross-Scale Wavelet Discriminator (CWSD) for image-level supervision, and Mixup Contrastive Self-Distillation (MixCSD) for intermediate representation regularization. Furthermore, we uncover a heterogeneous generation-fidelity trade-off across low-rank adapters (LoRA) and propose Selective LoRA Pruning (LoRA-SP) to adaptively prune LoRA layers, enhancing generative capability with minimal deterioration of reconstruction fidelity. Extensive experiments demonstrate that HiFiPix consistently outperforms existing state-of-the-art latent space methods in terms of both restoration accuracy and perceptual quality by a large margin. Code and models will be released.",
    "url": "https://arxiv.org/abs/2610.35515"
  },
  {
    "id": "2610.31644",
    "title": "GigaBench: Benchmarking Learnable Representations for Gigapixel Image Compression and Super-Resolution",
    "published": "2026-10-22",
    "authors": [
      "Matteo Fusconi",
      "Alex Costanzino",
      "Pierluigi Zama Ramirez",
      "Luigi Di Stefano"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Project page at https://matteofusconi.github.io/GigaBench Accepted at WACV2027",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Learnable Representations (LRs) can fit parametric families of functions to diverse kinds of signals. These emergent neural-native data formats are gathering interest in the scientific community due to their compactness, resolution-agnosticism and amenability to direct neural processing. On the other hand, gigapixel images are becoming increasingly widespread across a variety of scientific, cultural, and industrial domains. In this paper, we present GigaBench, the first benchmark and experimental evaluation focused on deploying LRs with gigapixel imagery. GigaBench includes images collected, acquired, and synthetically rendered across diverse domains, and addresses image compression and super-resolution. We adapt a representative set of LRs, spanning Implicit, Hybrid, and Explicit methods, so as to operate reliably at the gigapixel scale on consumer hardware. Through systematic evaluation across reconstruction quality, model size, compression and inference times, we identify consistent trends across methods and suggest actionable guidance for future investigation.",
    "url": "https://arxiv.org/abs/2610.31644"
  },
  {
    "id": "2610.28423",
    "title": "WorldSR: Harnessing World Knowledge Search for Grounded Image Super-Resolution",
    "published": "2026-10-20",
    "authors": [
      "Junyuan Deng",
      "Xinyi Wu",
      "Zhenyao Wu",
      "Song Wang",
      "Yu Wang",
      "Congchao Zhu"
    ],
    "venue": "NeurIPS 2026",
    "comment": "Accepted at NeurIPS 2026. Project Page: https://gwanjyun.github.io/worldsr.github.io/",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Honor"
    ],
    "abstract": "Generative-prior-based super-resolution (SR) methods leverage implicit knowledge learned from large-scale models to enhance low-resolution inputs. However, such priors are inherently stochastic and optimized for diverse generation, conflicting with the deterministic, high-fidelity reconstruction required for SR. It is also tied to the base model, costly to update, and prone to hallucinations as real-world data evolves. To address these limitations, we introduce WorldSR, a novel framework that augments SR with explicit, entity-aligned visual world knowledge. WorldSR automatically decomposes the input into semantic entities and performs entity-wise retrieval of structurally and semantically aligned images from a large-scale external corpus. For efficiency and reliability, we incorporate a memory mechanism to reuse previously retrieved results and a multi-step filtering process to refine candidate references. The selected references as world knowledge are then integrated through a novel multi-reference super-resolution model, which provides fine-grained constraints for detail synthesis and structural recovery. Experiments on real-world SR benchmarks show that WorldSR consistently improves structural fidelity and visual quality, outperforming existing generative super-resolution methods. Our results suggest that entity-level grounding in external visual world knowledge provides a simple and effective complement to model-bound generative priors.",
    "url": "https://arxiv.org/abs/2610.28423"
  },
  {
    "id": "2610.27759",
    "title": "PixelSR: Pixel-Space Orthogonal Flow Decoupling for Real-World Image Super-Resolution",
    "published": "2026-10-20",
    "authors": [
      "Xiang Lv",
      "Kai Zhao",
      "Qiang Wang",
      "Qiao Mo",
      "Chao Zhou",
      "Mingwen Shao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "21 pages, 11 figures. Submission under review",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Latent diffusion models have recently achieved remarkable progress in Real-world Image Super-Resolution (Real-SR). However, existing methods consistently exhibit a persistent seesaw effect: enhancing perceptual realism compromises structural fidelity. This effect, we argue, is not intrinsic to diffusion models, but largely stems from the architectural constraints of prevailing two-stage frameworks. To address this challenge, we propose PixelSR, a novel single-stage Pixel Diffusion Transformer for Real-SR that operates directly in pixel space. Specifically, PixelSR consists of two core designs: Pixel-space Conditional Diffusion and Orthogonal Flow Decoupling. The former establishes an effective pixel-space restoration framework by integrating spatially aligned LR conditioning, visual semantic guidance, and lightweight texture refinement, thereby bypassing VAE compression and enabling end-to-end optimization directly in RGB space. Complementarily, the latter decomposes the asymmetric flow target into a low-rank semantic component and a noise-free orthogonal texture component. By routing these components to specialized branches, it achieves decoupled optimization with reduced mutual interference. Benefiting from these designs, our PixelSR restores perceptually realistic details while faithfully preserving structural content. Extensive experiments across multiple benchmarks demonstrate that PixelSR not only achieves competitive performance, but also effectively mitigates the fidelity--realism seesaw effect.",
    "url": "https://arxiv.org/abs/2610.27759"
  },
  {
    "id": "2610.25770",
    "title": "VHA: VQA-based Hallucination Assessment for Generative Image Super-Resolution",
    "published": "2026-10-19",
    "authors": [
      "Donghun Ryou",
      "Inju Ha",
      "Jaeyoo Park",
      "Bohyung Han"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Project page: https://dhryougit.github.io/Hallucination-Assessment-pages/",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [
      "SNU / Yonsei"
    ],
    "abstract": "Generative image super-resolution produces visually realistic high-resolution images, but may also introduce hallucinations by adding unsupported content or altering existing details. Because existing super-resolution metrics fail to measure whether generated details remain grounded in the reference image, we present a hallucination assessment technique based on bidirectional visual question answering (VQA), which we term VQA-based Hallucination Assessment (VHA). The proposed approach uses a vision-language model (VLM) to determine whether the semantic content and low-level visual evidence in a super-resolved image are supported by its ground-truth counterpart. To this end, it constructs question--answer pairs from each image and evaluates them on both images. Discrepancies between the resulting scores in both directions reveal missing or altered ground-truth information and unsupported additions. However, obtaining these scores requires computationally expensive VLM inference. We therefore develop VHA+, a learned, lightweight model that directly predicts VHA scores from ground-truth and super-resolved image pairs. We construct a hallucination benchmark, VHA-bench, through a human study and show that both VHA and VHA+ correlate highly with human judgments of hallucination. The code, benchmark, and model weights are available at https://github.com/dhryougit/Hallucination-Assessment",
    "url": "https://arxiv.org/abs/2610.25770"
  },
  {
    "id": "2610.16261",
    "title": "Hardware-Friendly Token-Group Activation Quantization for Low-Bit Mamba Super-Resolution",
    "published": "2026-10-12",
    "authors": [
      "Jinwoo Chung",
      "Jangho Kim"
    ],
    "venue": "NeurIPS 2026",
    "comment": "Accepted to NeurIPS 2026. 32 pages, 6 figures. Code: https://github.com/imaboybut/TGQ-MambaSR",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Mamba-based super-resolution models are efficient alternatives to Transformer-based restoration backbones, but their low-bit post-training quantization remains challenging because selective scan, Mamba's input-dependent state-space operator, induces different activation ranges across spatial tokens. Thus, a single layer-wise clipping range poorly matches all tokens. We propose Token-Group Quantization, a hardware-friendly activation PTQ framework that statically approximates a hardware-unfriendly post-scan grouping oracle, where tokens with similar preferred clipping ranges are assigned to the same group. To avoid runtime post-scan grouping in static low-bit inference, a lightweight predictor infers the groups from pre-scan features available before the quantized scan path. During calibration, we form pseudo-labels by clustering post-scan activation descriptors that capture similar rounding--clipping behavior. At inference, the frozen predictor maps pre-scan features to groups and selects entries from offline-calibrated group-wise clipping-bound tables, without runtime statistics collection, dynamic clipping updates, or post-scan group assignment. To address low-bit restoration degradation, we further introduce a Frequency-Preserving Refinement (FPR) objective for clipping-bound calibration. FPR aligns Fourier amplitude and phase between full-precision teacher and quantized student outputs to preserve high-frequency structures. Across PTQ protocols, bit-widths, backbones, and tasks, our method consistently outperforms prior Mamba and SR PTQ baselines, transfers to Transformer SR and Vision Mamba classification, composes with rotation-based quantization, and achieves 2.23x speedup on Jetson Orin Nano over FP16. Code is available here.",
    "url": "https://arxiv.org/abs/2610.16261"
  },
  {
    "id": "2610.14630",
    "title": "DuSRFlow: Dual-Lens Super-Resolution via Parallax-Aware Flow Estimation and Complementary Reference Warping",
    "published": "2026-10-10",
    "authors": [
      "Fangpu Zhang",
      "Huanjing Yue",
      "Zifan Cui",
      "Shaoxiong Tu",
      "Qirui Yang",
      "Jingyu Yang"
    ],
    "venue": "IEEE Transactions on Multimedia",
    "comment": "Accepted by IEEE Transactions on Multimedia (TMM)",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Dual-lens super-resolution (DuSR) aims to enhance a wide-angle low-resolution (LR) image by exploiting a telephoto reference (Ref) image. A central challenge in DuSR is reliable reference utilization under large parallax, occlusion, and cross-camera imaging discrepancies. Existing methods often employ off-the-shelf monocular optical flow models to provide geometric priors. However, their assumptions of photometric consistency and smooth motion are violated in dual-lens scenarios, leading to unreliable alignment and degraded reference-based reconstruction. To address these issues, we propose DuSRFlow, a dual-lens super-resolution framework that improves reference utilization from both correspondence learning and reference aggregation. First, we introduce DuFlowNet, a dedicated dual-lens flow estimator for robust cross-view alignment. To train DuFlowNet without ground-truth flow annotations, we develop a real--synthetic data fusion strategy that composites synthetic foreground objects onto real dual-lens image pairs, generating controllable large-parallax samples while preserving realistic cross-camera imaging characteristics. Second, we observe that reference reliability is highly spatially uneven in DuSR, where unreliable local reference responses may suppress the utilization of reliable cues. We therefore propose a Complementary Reference Warping strategy that coordinates patch-based warping and kernel-free-guided deformable warping according to local reference reliability, producing a more reliable reference representation before LR--Ref fusion. In addition, we construct DuSR-RealV2, a challenging real-world benchmark with complex depth variations, large parallax, and occlusion. Extensive experiments on multiple DuSR benchmarks demonstrate that DuSRFlow achieves state-of-the-art performance in reconstruction quality, perceptual quality, and cross-dataset generalization.",
    "url": "https://arxiv.org/abs/2610.14630"
  },
  {
    "id": "2610.14281",
    "title": "TGSR: Text-Grounded Diffusion for Faithful Image Super-Resolution",
    "published": "2026-10-09",
    "authors": [
      "Zhiming Hu",
      "Ran Zhang",
      "Angela Ye",
      "Raghav Goyal",
      "Faraz Ali",
      "Tristan Ty Aumentado-Armstrong"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "22 pages, 9 figures, 12 tables",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Diffusion models have achieved remarkable success in image super-resolution (SR) by leveraging strong generative priors to enhance perceptual quality. However, for textual content, these priors often produce text hallucinations: non-existent or distorted text, which alter scene semantics and compromise model reliability. While recent methods focus on enhancing text generation, they do so indiscriminately, leaving hallucinations fundamentally unresolved. We argue the core problem is a lack of selective control. Therefore, we reformulate text SR as a selective generation problem: text is resolved only when reliable generation is expected, while other scene content is fully super-resolved. We introduce TGSR (Text-Grounded Super-Resolution), a test-time framework that progressively identifies and suppresses likely hallucinated text regions during generation. To enable this, we train dedicated detectors on a large-scale dataset curated from diverse diffusion-based SR outputs. TGSR consistently improves text fidelity across multiple backbones, increasing recognition precision by up to 17.68 points without degrading perceptual quality, underscoring the value of selective control in generative SR.",
    "url": "https://arxiv.org/abs/2610.14281"
  },
  {
    "id": "2610.09077",
    "title": "DISRQAD: Diffusion Image Super-Resolution Quality Assessment Dataset and Benchmark",
    "published": "2026-10-06",
    "authors": [
      "Nikita Kukuzei",
      "Artem Borisov",
      "Evgeney Bogatyrev",
      "Khaled Abud",
      "Egor Chistov",
      "Dmitriy Vatolin"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based image super-resolution (SR) can create visually plausible detail that is not supported by the low-resolution input. We introduce DISRQAD, a subjective-quality dataset and diagnostic benchmark for this setting. It contains mean opinion scores (MOS) for 14,000 SR outputs from ten diffusion and four non-diffusion methods, spanning four low-resolution degradation conditions and x2/x4 upscaling. We evaluate 51 standard full-reference and no-reference metric configurations and 11 adapted variants. Agreement with MOS is substantially weaker on diffusion outputs: the strongest standard no-reference baseline reaches 0.431 SRCC on diffusion SR versus 0.813 on non-diffusion SR. As a case study in benchmark use, a pruned and distilled Q-ReAlign-mini student reaches 0.496 SRCC on diffusion SR. DISRQAD measures perceived output quality, not faithfulness to the input; it enables analysis of metric behavior across generator families and input conditions. Our findings reveal a substantial gap in the assessment of diffusion-based SR and provide a basis for developing quality models sensitive to diffusion-specific artifacts.",
    "url": "https://arxiv.org/abs/2610.09077"
  },
  {
    "id": "2610.04819",
    "title": "DriftSR: One-Step Real-World Image Super-Resolution via Distribution Drifting",
    "published": "2026-10-03",
    "authors": [
      "Wei Zhu",
      "Kai Zhang",
      "Yu Zheng",
      "Zhaopeng Yang",
      "Lei Luo",
      "Yong Guo"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [
      "Huawei",
      "NJU"
    ],
    "abstract": "One-step real-world image super-resolution (Real-ISR) offers efficient inference, but recovering realistic and perceptually rich details often relies on score distillation or adversarial learning, introducing additional trainable components and making optimization more cumbersome. To this end, we propose DriftSR, a one-step Real-ISR framework that leverages pretrained diffusion priors through distribution drifting. Specifically, we perform drifting in the frozen intermediate representation space of a pretrained diffusion model, without introducing an additional task-specific feature encoder. Building on this space, we introduce Spatial Feature Drifting, which treats spatial features rather than entire images as distributional samples, enabling denser supervision for distribution alignment. To mitigate structural deviations, we further introduce Structure-Modulated Guidance, which adaptively refines drifting guidance according to local structural consistency with the LQ input. Consequently, DriftSR optimizes only the one-step generator, without auxiliary distillation branches or adversarial discriminators. Extensive experiments on three real-world benchmarks demonstrate that DriftSR delivers high-quality super-resolution reconstruction with efficient one-step inference.",
    "url": "https://arxiv.org/abs/2610.04819"
  },
  {
    "id": "2610.04781",
    "title": "Super-Resolution in The Right Latent Space: A Frozen Vision-Foundation Substrate",
    "published": "2026-10-03",
    "authors": [
      "Wanzhou Lei",
      "Cuifeng Shen",
      "Yanjin He",
      "Maohua Li",
      "Hua Yuan",
      "Per-Olof Persson"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE",
      "Real-World/Blind"
    ],
    "labs": [
      "Alibaba / ModelScope",
      "NJU"
    ],
    "abstract": "In an image latent space, the embeddings of high-resolution, natural, and sharp images form a manifold. Degradation of high-resolution images pushes their embeddings off this manifold. Real-world super-resolution (SR) then becomes the task of mapping the degraded embedding back onto this manifold --- not anywhere on the manifold, but to the point that preserves what the input still carries, both its semantics and pixel details. Every published method implements this mapping in a reconstruction-oriented latent space or pixel space. We claim these spaces are the wrong substrates for SR. Low-resolution and degraded images are embedded far from the manifold, making the mapping difficult and expensive. The lack of semantic information in these substrates also makes it difficult to navigate to the faithful point on the manifold, causing severe hallucination when degradation is heavy. Thus, restoring in a suitable latent space is crucial to the SR task. We show that the latent space of 23 fused layers of a frozen DINOv3-L is one such space that makes the SR task easier. Degraded images are embedded near the manifold. Moreover, this substrate contains a hierarchy of information, from pixel record to degradation robust semantics, guiding the model to find the faithful point on the manifold. On this substrate, a 415M decoder is trained under reconstruction and adversarial objectives to map the degraded embeddings back and decode to pixel space in one pass. The resulting model, RAESR, attains the best fidelity--perception trade-off among state-of-the-art adversarial and diffusion-based restorers on RealSR, DRealSR, LSDIR and DIV2K-Val, at 37 ms per 512 by 512 image on a single H20 GPU. Swapping the substrate for a VAE latent under an identical recipe loses on every metric.",
    "url": "https://arxiv.org/abs/2610.04781"
  },
  {
    "id": "2609.33582",
    "title": "Fill2SR: Repurposing Inpainting Diffusion Transformers for Real-World Super-Resolution",
    "published": "2026-09-27",
    "authors": [
      "Xingfu Yi",
      "Xiaoxue Yu"
    ],
    "venue": "ECCV 2026",
    "comment": "ECCV 2026. 26 pages, 12 figures, including an 8-page appendix with additional visual results",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Recent real-world image super-resolution (SR) methods often adapt text-to-image (T2I) backbones with ControlNet-style branches or spatial conditioning tokens, which increases memory and computes with resolution and often constrains training to a fixed scale. We propose Fill2SR, which repurposes a masked-inpainting Diffusion Transformer for SR without extra spatial branches. Our Inpainting-Interface Evidence Adapter (IIEA) writes the low-quality (LQ) observation into the native masked-image slot under a full-image mask, turning inpainting into a reverse-degradation conditional rectified flow trained with LoRA-only tuning. We further introduce RCDT, an offline pipeline that distills degradation descriptors from unpaired real images and transfers them onto clean targets using frozen open-source models. Fill2SR supports mixed-resolution training up to QHD and yields stable performance across $512/1024/2048$ outputs. On synthetic benchmarks, our base model with IIEA achieves the best LPIPS on DIV2K and LSDIR; adding RCDT trades a small LPIPS drop for consistently stronger no-reference quality on RealLQ250 and RealPhoto60. Fill2SR remains memory-predictable, running $1536^2$ inference on a single 32GB GPU and extending to multi-megapixel outputs via tiled restoration.",
    "url": "https://arxiv.org/abs/2609.33582"
  },
  {
    "id": "2609.32705",
    "title": "DPAMixerSR: An Efficient Degradation-Pattern-Aware Model for Image Super-Resolution",
    "published": "2026-09-26",
    "authors": [
      "Song-Li Wu",
      "Haonan Jiang",
      "Jixuan Fan",
      "Yufei Huo",
      "Chubin Zhang",
      "Yansong Tang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "PRCV2026",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "While content-adaptive schemes have delivered notable advances in image super-resolution (SR), existing approaches typically focus on texture complexity and ignore intrinsic degradation factors (e.g., blur kernels or noise patterns), leading to suboptimal computation allocation and reconstruction performance. To remedy this, we propose DPAMixerSR, a degradation-pattern-aware framework that enables efficient SR through adaptive sparse computation. We design a lightweight Perceptual Degradation Ranking (PDR) module partitions the image into severely and mildly degraded patches, which are routed to the Adaptive Sparse Processing (ASP) and a lightweight convolutional branch, respectively. ASP performs structure-aligned, multi-scale sparse propagation and bidirectional refinement, while the convolutional branch enhances efficiency in mildly degraded regions. By coupling degradation-driven routing with structure-aligned sparse processing, DPAMixerSR establishes a self-regulating framework that dynamically balances computational efficiency and reconstruction fidelity. Extensive experiments on various SR tasks demonstrate that our DPAMixerSR achieves superior structural restoration and perceptual fidelity with markedly reduced computational overhead, providing a novel and scalable framework for degradation-aware, resource-efficient SR.",
    "url": "https://arxiv.org/abs/2609.32705"
  },
  {
    "id": "2609.32323",
    "title": "FoundDSR: A Generalizable Foundation Model with Guided 2D Gaussian Splatting for Depth Super-Resolution",
    "published": "2026-09-26",
    "authors": [
      "Zhengxue Wang",
      "Zhiqiang Yan",
      "Yuan Wu",
      "Guangwei Gao",
      "Xiang Li",
      "Jian Yang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [
      "NJU",
      "Nankai VCIP"
    ],
    "abstract": "We introduce FoundDSR, a generalizable foundation model for robust depth reconstruction across unseen data distributions using RGB-D pairs. FoundDSR begins with a guided 2D Gaussian Splatting strategy to model depth representations with Gaussian primitives. This strategy employs high-resolution RGB as prompts to optimize the Gaussian parameters, thereby encouraging each Gaussian primitive to anisotropically deform along high-frequency structural directions. The resulting Gaussian-upsampled representations are then mapped to high-resolution depth through an effective depth reconstruction branch. Furthermore, to mitigate training instability and bias toward dominant sources caused by distribution gaps in large-scale heterogeneous data, we introduce heterogeneous federated learning that allocates each data source to an independent client for local optimization and global aggregation. This design effectively endows FoundDSR with stable scalability to diverse and large-scale training data. Extensive zero-shot evaluations on synthetic, real-world, arbitrary-scale, and noisy conditions demonstrate that FoundDSR consistently outperforms existing state-of-the-art approaches, confirming its strong robustness and generalization to unknown scenes.",
    "url": "https://arxiv.org/abs/2609.32323"
  },
  {
    "id": "2609.30988",
    "title": "PhoenixSR: Generative Heterogeneous Distillation Unleashes Efficient Models for Real-World Super-Resolution",
    "published": "2026-09-25",
    "authors": [
      "Xin Di",
      "Mingyu Shi",
      "Yuanfei Bao",
      "Long Peng",
      "Yue Zhao",
      "Jiaming Guo"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world image super-resolution (SR) requires recovering perceptually realistic high-resolution images from complex low-resolution observations while preserving faithful content. Diffusion-based SR benefits from strong generative priors but incurs substantial computational overhead, whereas feed-forward CNN and Transformer SR models are efficient yet often struggle to recover realistic high-frequency details. This motivates a natural question: can diffusion priors be transferred to existing diffusion-free SR networks without introducing diffusion components at inference time? To this end, we propose PhoenixSR, a generative heterogeneous distillation framework that transfers diffusion priors to independently designed feed-forward SR networks through score-based distribution matching. Rather than aligning heterogeneous features or imitating sampled diffusion outputs, PhoenixSR uses the pretrained diffusion model as distribution-level supervision, while paired SR supervision preserves reconstruction fidelity. To make distribution matching effective for fidelity-sensitive SR, we introduce Heterogeneous Distribution Adaptation, which adapts the target score to the SR domain, improves tracking of the evolving student distribution, and anchors training with paired supervision. We further employ Directional Reliability Weighting, a lightweight residual-consistency-based reweighting strategy that reduces unstable distributional guidance. All diffusion-related components are removed after training, leaving the original student architecture and inference cost unchanged. Experiments on three SR benchmarks and six feed-forward backbones, including SwinIR, HAT, Real-ESRGAN, and SeeMoRe, show consistent perceptual improvements with largely preserved reconstruction fidelity.",
    "url": "https://arxiv.org/abs/2609.30988"
  },
  {
    "id": "2609.29240",
    "title": "TOLA: Text-aware One-Step Latent Adaptation for Diffusion-based Text Image Super-Resolution",
    "published": "2026-09-24",
    "authors": [
      "Yike Xu",
      "Yue Shi",
      "Yong Guo",
      "Jiezhang Cao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "18 pages, 11 figures, including appendices",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Shanghai AI Lab",
      "SJTU"
    ],
    "abstract": "Text image super-resolution (TSR) aims to recover visually faithful and readable text under unknown degradations. Existing diffusion-based methods typically rely on multi-step prediction of either the high-resolution image or its text prior, resulting in prohibitive computational cost and inference latency. More critically, an erroneous text prior may be repeatedly injected into the denoising process, causing image and text predictions to reinforce each other and progressively amplify an early recognition error into a sharp yet semantically incorrect character. To address these limitations, we propose TOLA, a Text-aware One-step Latent Adaptation framework without iterative image-text diffusion. TOLA consists of two key modules. First, a confidence-weighted text conditioning module constructs the semantic condition only once and suppresses unreliable OCR predictions before they contaminate image reconstruction. Second, a lightweight latent residual correction module explicitly estimates and corrects the structured residual errors to recover missing or distorted stroke details. Extensive experiments demonstrate our state-of-the-art performance across all evaluation metrics on both CTR-TSR-Test ($\\times 4$) and RealCE-200 benchmarks. It is worth noting that our TOLA consistently surpasses existing diffusion-based TSR methods by at least 2.72 dB in PSNR on CTR-TSR-Test.",
    "url": "https://arxiv.org/abs/2609.29240"
  },
  {
    "id": "2609.25429",
    "title": "Directional Total Variation-Regularized Implicit Neural Representations (DTV-INR) for Continuous Super-Resolution in Degraded Imaging Domains",
    "published": "2026-09-21",
    "authors": [
      "Mahmoud Saeedi Kelishami"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "18 pages, 8 figures, 3 tables",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "In this paper, we introduce the Directional Total Variation-Regularized Implicit Neural Representation (DTV-INR), an advanced variational paradigm that synergistically integrates coordinate-driven implicit neural networks with an anisotropic, structure-tensor-informed total variation regularizer tailored for resolution-agnostic image super-resolution. Casting the continuous-to-discrete acquisition process into an ill-posed inverse problem framework, our formulation equips a SIREN-architected coordinate network with a dynamic Riemannian metric tensor field D(x). By leveraging its spectral decomposition, the proposed regularizer preferentially directs diffusion parallel to dominant structural contours while penalizing cross-edge dissipation, successfully circumventing the classical staircasing artifacts inherent to scalar total variation schemes. We rigorously prove the well-posedness of this formulation in H^1(Omega) by establishing the existence, uniqueness, and metric stability of the variational minimizer, and realize this via an alternating projected optimization algorithm that decouples network parameter tuning from adaptive tensor field updates. Comprehensive experiments conducted on clinical brain magnetic resonance imaging (MRI) and biomedical transmission electron microscopy confirm substantial quantitative and qualitative improvements, yielding PSNR enhancements reaching +5.05 dB over baseline unregularized INRs and +1.71-2.85 dB over isotropic TV-INR across continuous (non-integer) upsampling factors, alongside remarkable noise robustness up to sigma_eta = 0.10 and monotonic preconditioned convergence behavior.",
    "url": "https://arxiv.org/abs/2609.25429"
  },
  {
    "id": "2609.15120",
    "title": "DNF-SR: Dual-Input and Negative-Aware Feature Fine-Tuning for Real-World Image Super-Resolution",
    "published": "2026-09-14",
    "authors": [
      "Shuhao Han",
      "Wenjie Liao",
      "Hayden Vance",
      "Hang Dong",
      "Rui Zhang",
      "Chun-Le Guo"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted by CVPR 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Nankai VCIP"
    ],
    "abstract": "Benefiting from the powerful generative priors of diffusion models, diffusion-based real-world image super-resolution (Real-ISR) methods have demonstrated impressive performance.To achieve efficient Real-ISR, several recent works have designed one-step diffusion-based models.Howerver, unmediatedly feeding LR into a diffusion model creates a distributional gap with the model's original input.A straightforward approach to reduce the distribution gap is to introduce noise to the LR latents. However, directly adding noise inevitably corrupts the content of the LR images.In this study, we propose DNF-SR, a Dual-input and Negative-aware Feature fine-tuning method for Real-ISR.Specifically, we use a dual-input strategy that concatenates the original LR image with the noisy LR input and feeds them into a diffusion-based image editing model, ensuring both high-fidelity one-step super-resolution and improved perceptual and content consistency.Additionally, the noise present in the noisy LR input introduces randomness and diversity into the outputs. We exploit this property and propose a post-training optimization method, Negative-aware Feature Fine-Tuning (NF2T), which guides the model toward producing higher-quality results.NF^2T classifies multiple outputs into positive and negative subsets and then defines implicit policy improvement directions in both the image and feature spaces, thereby further enhancing the stability of the optimization.Extensive experiments show that DNF-SR outperforms other methods.Code will be released.",
    "url": "https://arxiv.org/abs/2609.15120"
  },
  {
    "id": "2609.11201",
    "title": "CEM-TUDASR: Computationally efficient multi-modality transformer based unsupervised domain adaptive super-resolution approach",
    "published": "2026-09-10",
    "authors": [
      "Anjali Sarvaiya",
      "Jay Kadel",
      "Kishor Upla",
      "Kiran Raja"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Published in Biomedical Signal Processing and Control, Volume 129, 2027, Article 111315",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Wireless Capsule Endoscopy (WCE) enables non-invasive visualization of the gastrointestinal tract, but its miniaturized optics, sensor limitations, and wireless transmission constraints result in low-resolution images with reduced visibility of diagnostically important structures. This paper proposes CEM-TUDASR, a computationally efficient unsupervised Transformer-based super-resolution framework for WCE image enhancement without paired low-resolution (LR) and high-resolution (HR) training data. A domain-adaptive degradation network synthesizes realistic WCE-like LR images from HR conventional endoscopy images, reducing the domain gap and enabling effective unpaired learning. The SR generator integrates Deep Attention Blocks (DABs) and a Fusion Attention Block (FAB) to capture long-range contextual dependencies and fine local structures while preserving perceptual and structural fidelity. The model is trained on a curated dataset derived from Kvasir Capsule and evaluated on KID and GIANA for cross-dataset generalization. No-reference quality metrics, including BRISQUE, PIQE, NIQE, and the domain-specific EndoQM, show that CEM-TUDASR consistently outperforms existing unsupervised SR methods. Qualitative results further demonstrate improved restoration of mucosal textures, vascular patterns, and clinically relevant anatomical details. Cross-domain experiments on retinal images additionally demonstrate the adaptability of the framework. With only 2.67 million parameters and 169.94 GFLOPs, CEM-TUDASR achieves high-quality reconstruction while maintaining computational efficiency, making it suitable for resource-constrained clinical and embedded endoscopic applications.",
    "url": "https://arxiv.org/abs/2609.11201"
  },
  {
    "id": "2609.06490",
    "title": "OracleZoom: Reference-Constrained Recursive Image Super-Resolution Beyond Ground Truth",
    "published": "2026-09-06",
    "authors": [
      "Shubhashis Roy Dipta",
      "Nobin Sarwar",
      "Md Rizwan Parvez"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Project page: https://dipta007.github.io/OracleZoom/",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Recursive image Super-Resolution (SR) reaches extreme magnification by feeding each prediction back into the same model, like zooming into an image again and again. Real ground truth for deep zooms is impractical to capture (a full $256\\times$ target would be a 52 GB image), so predictions at deeper zooms have no supervision. Yet the last ground-truth image still contains the region that every deeper zoom magnifies. OracleZoom turns this region into a training signal. Inspired by on-policy self-distillation, the model trains on its own prediction for one recursive step ($4\\times \\rightarrow 16\\times$), and a cross-scale loss projects each $16\\times$ prediction back to the last ground truth at $4\\times$. This projection can verify only coarse content, so a no-reference quality objective guides the remaining fine detail, and a latent prior stops this objective from adding hallucinated artifacts. On seven datasets, OracleZoom achieves the highest CLIPIQA at every zoom depth (mean 0.713 vs. 0.621 for Chain-of-Zoom), with the largest gains at the deepest zooms, even though training stops at $16\\times$ and optimizes a different quality metric. Pooled over two ground-truth-anchored judges, this added detail comes at the same hallucination rate as Chain-of-Zoom at $16\\times$ and a lower rate at $4\\times$, and removing the cross-scale loss raises hallucination at $16\\times$.",
    "url": "https://arxiv.org/abs/2609.06490"
  },
  {
    "id": "2609.05912",
    "title": "FreeTransformSR: Efficient Lightweight Image Super-Resolution via Free Low-Rank Learnable Transform",
    "published": "2026-09-05",
    "authors": [
      "Hongji Li",
      "Yunhui Li",
      "Jianing Wang",
      "Xiaodong Wan"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "16 pages, 2 figures",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Single image super-resolution aims to reconstruct high-resolution images from low-resolution inputs. This paper proposes FreeTransformSR, a novel lightweight super-resolution network based on a channel-wise free low-rank learnable transform. The transform learns task-adaptive basis functions in a data-driven manner, enabling adaptive feature modulation with minimal parameter overhead. To further enhance high-frequency detail recovery, we in-troduce a local feature modulation branch that complements transform-domain processing with depthwise convolu-tion. In addition, a soft complexity adaptive module dynamically fuses the outputs of local convolution and window self-attention branches through a lightweight gating network, adaptively adjusting the fusion ratio based on regional texture characteristics. An adaptive intensity modulation strategy is also incorporated to adjust transform-domain response strength at the sample level, enabling the network to dynamically adjust processing intensity according to input features. Extensive experiments on five benchmark datasets demonstrate that FreeTransformSR achieves competitive PSNR/SSIM performance with significantly fewer parameters and FLOPs. Specifically, FreeTransformSR achieves 32.41 dB on BSD100 (X2, 634K parameters) and 27.00 dB on Urban100 (X4, 653K parameters), while delivering faster inference speed than competing methods, making it well-suited for deployment in resource-constrained scenarios.",
    "url": "https://arxiv.org/abs/2609.05912"
  },
  {
    "id": "2609.03813",
    "title": "SPARK: Input-Conditioned Sparse Activation Modulation for Frozen DiT-based Super-Resolution",
    "published": "2026-09-03",
    "authors": [
      "Federico Putamorsi",
      "Leonardo Zini",
      "Marcella Cornia",
      "Lorenzo Baraldi"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world image super-resolution (SR) increasingly relies on Diffusion Transformer (DiT) backbones, whose internal activations can be dominated by a small number of massive channels. Yet improving perceptual quality in these models still typically requires fine-tuning the network or attaching additional adapters, leaving this structured activation space largely unexplored for adaptation. We investigate whether dominant channels can instead serve as a compact adaptation interface for frozen DiT-based SR models. We first characterize their behavior in pretrained SR backbones and show through controlled interventions that they strongly affect reconstruction quality. Building on this observation, we introduce SPARK, a lightweight input-conditioned controller that predicts bounded per-channel affine transformations for only the selected channels, while keeping the SR backbone and VAE frozen. Dominant channels are identified through an online activation-ranking procedure, and only a small predictor conditioned on the low-resolution VAE latent is optimized. Experiments on three DiT-based SR backbones across DIV2K, RealSR, and DRealSR show consistent gains in both fidelity and perceptual quality while modulating only eight channels per stream and block. Controlled comparisons further show that these gains cannot be explained by parameter budget or access to the selected channels alone.",
    "url": "https://arxiv.org/abs/2609.03813"
  },
  {
    "id": "2609.02063",
    "title": "LaST-SR: Laplace-Inspired Steady-Transient Complex-Frequency Decomposition for Single Image Super-Resolution",
    "published": "2026-09-02",
    "authors": [
      "Linhao Li",
      "Zhaojie Pan",
      "Langkun Chen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "16 pages, 3 figures, 3 tables",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Single-image super-resolution (SISR) requires global context modeling for structurally consistent reconstruction. Fourier operators are increasingly adopted for global feature modeling. However, their periodic spectral bases constrain the representation of localized aperiodic variations, limiting the recovery of irregular structures and fine details. In dynamical systems, the Laplace neural operator extends Fourier modes to complex frequencies and decomposes the output signal into complementary steady-state and transient responses to jointly model periodic and aperiodic information. We derive, for the first time, an approximate steady-transient decomposition for two-dimensional feature maps, providing an analytical basis for the proposed complex-frequency decomposition. Accordingly, we propose LaST-SR, centered on a Complex-Frequency Decomposition module that couples a global full-spectrum Fourier branch for image-wide dependencies and long-range structural consistency with a window-conditioned local complex-frequency branch for localized, content-dependent aperiodic variations. To fuse the resulting features, we further design a Steady-Transient Collaborative Aggregation module for cross-branch interaction and joint aggregation. Experiments on five benchmarks show that LaST-SR achieves the best PSNR/SSIM among the compared methods for $\\times2$ and $\\times4$ SISR. Ablation studies further validate the effectiveness of the proposed architecture and its key modeling mechanisms.",
    "url": "https://arxiv.org/abs/2609.02063"
  },
  {
    "id": "2609.02016",
    "title": "Perceptually Regularized Diffusion Model for Image Super-Resolution",
    "published": "2026-09-02",
    "authors": [
      "Chuxiangbo Wang",
      "Pavithra Venkatachalapathy",
      "Ying Liang",
      "Min Wang",
      "Jing Qin",
      "Yifei Lou"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Image super-resolution, which aims to reconstruct high-resolution images from their low-resolution observations, is fundamental to medical imaging, remote sensing, surveillance, microscopy, and scientific visualization. Traditional model-based methods formulate super-resolution as an inverse problem with hand-crafted regularization priors. While interpretable and theoretically grounded, they rely on fixed assumptions and require computationally intensive iterative solvers. Deep learning methods offer data-driven flexibility by learning nonlinear mappings from low- to high-resolution images, among which diffusion models have achieved particularly impressive perceptual quality. However, the standard diffusion training objective is a pixel-domain noise-prediction loss that does not explicitly enforce perceptual fidelity, which can lead to oversmoothing and loss of fine image structure. To address these limitations, we propose a perceptually regularized diffusion framework that incorporates prior knowledge through perceptual-loss-based regularization, improving training convergence and encouraging the recovery of meaningful image features. Experiments on benchmark datasets demonstrate improved perceptual quality and competitive distortion metrics, highlighting the effectiveness of regularization for diffusion-based super resolution.",
    "url": "https://arxiv.org/abs/2609.02016"
  },
  {
    "id": "2608.30782",
    "title": "PixelIR: Fidelity-Perception Decoupling via Pixel-Space Image-Residual Flow Matching for Efficient One-Step Real-World Super-Resolution",
    "published": "2026-08-31",
    "authors": [
      "Bingtian Qiao",
      "Yue Shi",
      "Yong Guo",
      "Wenjun Zhang",
      "Jiezhang Cao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE",
      "Real-World/Blind"
    ],
    "labs": [
      "SJTU"
    ],
    "abstract": "Real-world image super-resolution (Real-ISR) aims to preserve structures supported by the degraded observation while reconstructing perceptually realistic details. However, existing Real-ISR methods largely optimize fidelity and perceptual quality within a shared network, causing the two objectives to interfere throughout training and making their balance difficult to control. Recent one-step methods reduce sampling steps, yet often inherit both this coupled optimization behavior and the expensive high-resolution backbone of their multi-step predecessors. We argue that efficient Real-ISR requires not only a shorter sampling trajectory, but also specialized modeling of faithful reconstruction and perceptual detail synthesis. Based on this insight, we propose PixelIR, a fidelity-perception decoupling framework built upon pixel-space image-residual flow matching. PixelIR first learns an image flow that maps the degraded observation to a faithful reconstruction. Then, a residual flow synthesizes the missing perceptual details from noise without repeatedly relearning or overwriting the complete restoration solution. We further distill the teacher into a deployment-oriented one-step student within a coarse-to-fine pyramid architecture. Extensive experiments show that PixelIR achieves leading PSNR, SSIM, and LPIPS on both RealSR and DRealSR. The final model completes pixel-space restoration in a single evaluation with only 32.9M parameters, 89.7G MACs, and 8.5ms latency, demonstrating a strong practical fidelity-perception-efficiency balance.",
    "url": "https://arxiv.org/abs/2608.30782"
  },
  {
    "id": "2608.25998",
    "title": "Uncertainty-Guided Latent Diffusion Models for Faithful Super Resolution",
    "published": "2026-08-26",
    "authors": [
      "Ren Wang",
      "Yung-Yu Chuang"
    ],
    "venue": "ICIP 2026",
    "comment": "ICIP 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "The perception-distortion trade-off poses a fundamental challenge in single-image super-resolution (SR). Although diffusion-based SR methods excel at generating perceptually realistic images, achieving high fidelity remains a key limitation. Recent advances in diffusion-based SR have shown promise in improving fidelity, but these methods often compromise perceptual quality due to their high reliance on a high-fidelity image. To address this, we introduce UGDiff, a novel diffusion guidance paradigm designed to further improve the perception-distortion balance. In particular, we first estimate the reconstruction uncertainty of the latent features corresponding to a high-fidelity image. This uncertainty is then used to guide the diffusion process to selectively restore high-frequency details in high-uncertainty regions, while preserving fidelity elsewhere. Furthermore, our guidance method adaptively identifies the high-uncertainty regions by considering not only the estimated uncertainty but also the posterior variance of the diffusion sampler at each timestep. This relaxes the reliance on the high-fidelity image in the later stages of sampling, thereby achieving a better perception-distortion balance. Extensive experimental results demonstrate that our method performs favorably against state-of-the-art diffusion-based SR methods.",
    "url": "https://arxiv.org/abs/2608.25998"
  },
  {
    "id": "2608.25334",
    "title": "GraftSR: Grafting Authentic Textures for Real-World Image Super-Resolution via Identical-Instance Guidance",
    "published": "2026-08-26",
    "authors": [
      "Qifan Yu",
      "Haoran Bai",
      "Zongyao He",
      "Weijie He",
      "Sibin Deng",
      "Honggang Qi"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "15 pages, 12 figures",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based real-world image super-resolution (SR) achieves impressive perceptual quality but inherently suffers from severe texture hallucination. To overcome this limitation, we propose GraftSR, a texture-reference-guided generative SR framework that leverages reference images of the identical instance to anchor the restoration of authentic textures. However, severe spatial misalignment between low-quality inputs and their references poses significant challenges, often leading to ambiguous transfer targets and background feature leakage. To address these issues, GraftSR employs a novel dual-mask reference guidance mechanism that systematically decouples the cross-view texture injection process. By explicitly isolating what authentic textures to extract from the reference and precisely localizing where to apply them within the target, GraftSR achieves robust texture transfer without relying on brittle spatial alignment. Furthermore, to bridge the critical gap in appropriate training data, we construct TexRefSR-141K, the first large-scale dataset providing high-quality reference tuples equipped with complementary spatial masks. Extensive experiments on our newly established benchmark, TexRefSR-Eval, demonstrate that GraftSR sets a new state-of-the-art. Notably, it reduces LPIPS by 20.2\\% over top-performing baselines, achieving superior reference-faithful restoration.",
    "url": "https://arxiv.org/abs/2608.25334"
  },
  {
    "id": "2608.17966",
    "title": "SFMformer: A Spatial-Frequency Modulation Transformer for Lightweight Image Super-Resolution",
    "published": "2026-08-18",
    "authors": [
      "Chih-Hsiang Yang",
      "Chia-Min Lin",
      "Ching-Yu Tsai",
      "Yung-Che Wang",
      "Jen-Shiun Chiang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "20 pages, 13 figures, 5 tables",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Sparse attention mechanisms, which score all token pairs but propagate only the strongest, now underpin the most efficient Transformers for lightweight image super-resolution. This paper observes that sparsification changes what it means to improve such a network. A dense attention layer has one place where representation quality matters: the aggregation of attended features. A sparse layer has two, because the top-k operator first decides which tokens survive and only then decides what to do with them, and a token discarded at the selection stage cannot be recovered downstream. Selection quality and aggregation quality are therefore separable targets, addressed by modules placed before and after the attention respectively. We test this by pairing a dual-branch spatial enhancement on the input of a progressive focused attention with a wavelet-domain modulation on its output, forming SFMformer. Measuring each module alone and jointly over all fifteen benchmark-scale pairs, we find their gains are not additive: the joint gain exceeds the sum of the individual gains on nine pairs, and the sign of the discrepancy is predicted by how much the weaker module contributes on its own (r = -0.72), so the two compound when they relieve different constraints and overlap when they relieve the same one. Enabling spectral modulation once per block rather than once per layer retains the effect at roughly one-sixth of its cost, keeping the model below one million parameters at every scale. SFMformer ranks first on 28 of 30 PSNR/SSIM entries across five benchmarks and three upscaling factors. We report the cases where the pairing does not help, and deploy the model on a Raspberry Pi 5 to confirm the design is practical under tight resource budgets.",
    "url": "https://arxiv.org/abs/2608.17966"
  },
  {
    "id": "2608.15349",
    "title": "ENAF: A Multi-Exit Network with an Adaptive Patch Fusion for Large Image Super Resolution",
    "published": "2026-08-15",
    "authors": [
      "Duong M. Nguyen",
      "Tuan Nghia Nguyen",
      "Xuan Truong Nguyen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted at WACV 2025",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [
      "SNU / Yonsei"
    ],
    "abstract": "To accelerate single image super-resolution (SISR) networks on large images (2K-8K), many recent approaches decompose an image into small patches and dynamically determine an execution path according to its difficulty (referred to as a dynamic network). To quantify the hardness of a patch, they mainly rely on a handcrafted assessment score, e.g., edge, which weakly associates a patch's texture with the computational complexity of a SISR model. To address the problem, we introduce ENAF - a dynamic network for SISR with an adaptive patch fusion. Built on top of a backbone, ENAF incorporates multiple early exits (EEs) to tackle the over-parameterized SISR model. More importantly, ENAF plugs a tiny network that estimates PSNR to associate data texture with a computation cost at an EE. Based on the scores, ENAF effectively assigns image patches to an exit, enhancing the quality-complexity trade-off. Extensive experiments on common datasets with popular SISR backbones demonstrate the effectiveness of ENAF in various settings. The source code is provided in https://github.com/nmduonggg/ENAF",
    "url": "https://arxiv.org/abs/2608.15349"
  },
  {
    "id": "2608.09405",
    "title": "MeanSR: Restoration Trajectory Learning for One-Step Perceptual Super-Resolution",
    "published": "2026-08-10",
    "authors": [
      "Axi Niu",
      "Jiawei Kou",
      "Kang Zhang",
      "Qingsen Yan",
      "Jinqiu Sun",
      "Yanning Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "7 pages, 8 figures. Submitted to AAAI 2027",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based super-resolution (SR) achieves strong perceptual quality but requires costly iterative denoising. Existing one-step distillation methods reduce inference time but depend on expensive pretrained teachers, whereas CTMSR avoids distillation through PF-ODE consistency training yet does not explicitly model the restoration dynamics from low-resolution (LR) inputs to high-resolution (HR) images. We propose MeanSR, a one-step perceptual SR method that learns an LR-conditioned average velocity field to directly capture the finite-time transition from degraded or noisy inputs to plausible HR outputs. We further reformulate distribution trajectory matching for average-velocity generation and introduce a Stage-Aware Temporal Sampling strategy to improve trajectory learning. Experiments on synthetic and real-world benchmarks show that MeanSR outperforms CTMSR on CLIPIQA, MUSIQ, and MANIQA while substantially reducing FLOPs and inference latency. MeanSR also reconstructs sharper structures and more realistic textures with fewer perceptual artifacts.",
    "url": "https://arxiv.org/abs/2608.09405"
  },
  {
    "id": "2608.09373",
    "title": "Preserve More Details: Mitigating Content Drift in Real-World Image Super-Resolution",
    "published": "2026-08-10",
    "authors": [
      "Chunxiao Liu",
      "Wei Liu",
      "Anbin Xiong",
      "Erli Meng"
    ],
    "venue": "ACM MM 2026",
    "comment": "Accepted to ACM MM 2026. This is the author's accepted version. The definitive version is published in the Proceedings of ACM MM 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Xiaomi"
    ],
    "abstract": "Real-world image super-resolution (Real-ISR) aims to reconstruct high-quality (HQ) images from low-quality (LQ) inputs subject to diverse real-world degradations. Recent advances have leveraged the LQ inputs and natural image priors learned by Stable Diffusion models to achieve impressive results. However, existing methods often overlook insufficient clarity of LQ inputs inevitably induce content drift in the generated HQ images. This manifests primarily as visual detail degradation and textual semantic shift, severely compromising both fidelity and perceptual quality. To address this challenge, we propose FSP-Diff, a novel one-step diffusion model featuring a dual-pathway architecture. This architecture comprises a Detail-Conditioned Pathway for injecting structured details to recover fine structures, and a Detail-Modulated Semantic Pathway that refines semantic guidance using structured details to mitigate semantic deviations. Extensive experiments on standard Real-ISR benchmarks demonstrate that FSP-Diff surpasses existing one-step diffusion methods in both quantitative and qualitative metrics.",
    "url": "https://arxiv.org/abs/2608.09373"
  },
  {
    "id": "2608.09133",
    "title": "When Latents Forget Pixels: Restoring Fidelity in Diffusion Transformer Super-Resolution",
    "published": "2026-08-10",
    "authors": [
      "Yu Shi",
      "Yuyao Zhang",
      "Yu-Wing Tai"
    ],
    "venue": "NeurIPS 2026",
    "comment": "The paper is accepted at NeurIPS 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE"
    ],
    "labs": [
      "Dartmouth"
    ],
    "abstract": "Image super-resolution (SR) with large generative models has recently achieved remarkable perceptual quality, yet maintaining fidelity to the LR observation remains challenging. In particular, we observe that diffusion transformers (DiTs) built on latent representations suffer from a critical limitation: the compression bottleneck of the VAE weakens fine-grained spatial information, leading to hallucinated details that are weakly grounded in the input image. In this work, we revisit generative SR from a representation perspective and propose a pixel-grounded super-resolution (PGSR) framework that preserves LR-observed pixel evidence before VAE compression and reuses it throughout restoration. Instead of relying solely on the compressed latent condition, PGSR extracts pre-VAE pixel evidence from the upsampled LR image and reuses it at two stages. First, Condition-Side Trajectory Guidance fuses LR-derived pixel evidence with the latent LR condition to guide the latent restoration trajectory. Second, Decoder-Side Pixel Grounding injects multi-scale pixel features into the frozen VAE decoder to ground the final rendering with LR-observed cues. To efficiently adapt large pretrained DiT models, we keep the latent autoencoder and main flow-matching backbone frozen, and train only lightweight restoration modules. We further study an efficient local-window attention variant for improved high-resolution efficiency and scalability. Extensive experiments demonstrate that PGSR improves the realism--fidelity trade-off and produces more faithful, visually convincing results than existing latent generative SR approaches.",
    "url": "https://arxiv.org/abs/2608.09133"
  },
  {
    "id": "2608.08508",
    "title": "Towards Adaptive Super-Resolution and Quality Assessment via Test-Time Adaptation",
    "published": "2026-08-09",
    "authors": [
      "Ajeet Kumar Verma"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "5 pages, 5 figures, 4 tables, 34th ACM International Conference on Multimedia, Accepted as Doctoral Symposium Track",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "This paper presents doctoral research on adaptive video super-resolution and perceptual quality modeling under real-world conditions. Existing video super-resolution (VSR) methods struggle to generalize under unknown degradations arising from heterogeneous devices, codecs, and network environments. We address this challenge through test-time adaptation (TTA), a unified paradigm that improves robustness and perceptual quality without retraining or high-quality supervision. Specifically, we: 1) propose a TTA-based framework for no-reference video quality assessment (VQA), where adapted quality predictions provide perceptual guidance for VSR under unseen distortions; 2) develop a transformer-based architecture for screen-content super-resolution that preserves text clarity and structural fidelity; and 3) introduce a region-aware TTA strategy that selectively refines text and non-text regions without requiring high-resolution ground truth. Experimental results across diverse benchmarks demonstrate consistent improvements in perceptual quality and readability. We also outline ongoing work toward fully adaptive video enhancement systems capable of generalizing across unseen domains.",
    "url": "https://arxiv.org/abs/2608.08508"
  },
  {
    "id": "2608.04525",
    "title": "Coupled Continuous-Discrete Generation for Scene Text Image Super-Resolution",
    "published": "2026-08-05",
    "authors": [
      "Axi Niu",
      "Knag Zhang",
      "Qingsen Yan",
      "Hao Jin",
      "Jinqiu Sun",
      "Yanning Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Scene text image super-resolution (STISR) aims to recover visually plausible appearance while preserving character semantics from degraded inputs. Existing STISR systems often rely on externally generated priors or separate image and text models, resulting in error propagation and costly multi-stage inference. We present DualTSR, a unified framework that formulates STISR as coupled continuous-discrete generation. Conditional flow matching restores continuous image latents, while absorbing-state discrete diffusion reconstructs text tokens. Both processes share a multimodal transformer backbone, allowing the evolving image and text states to interact throughout generation without an external OCR prior at inference. On CTR-TSR, DualTSR achieves the best FID, LPIPS, ACC, and NED among the compared methods at both X2 and X4. On an aligned RealCE subset, it obtains the best FID, ACC, and NED with competitive LPIPS. Compared with DiffTSR at X4, DualTSR improves ACC by 12.78 percentage points while reducing the parameter count from 1.23B to 203M and end-to-end latency from 13.3s to 132ms. These results establish DualTSR as an accurate and efficient method for STISR.",
    "url": "https://arxiv.org/abs/2608.04525"
  },
  {
    "id": "2608.03664",
    "title": "Morphology-Aware Implicit Super-Resolution Network for Pathological Images",
    "published": "2026-08-04",
    "authors": [
      "Jiaming Liang",
      "QiHui Han",
      "Haolin Chen",
      "Chengxin Ye",
      "Jiawen Liu",
      "Jiazhou Chen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Accurate diagnosis in Digital Pathology (DP) relies on high-resolution whole-slide images, yet clinical deployment is often limited by hardware costs. Super-Resolution (SR) offers a promising alternative by computationally enhancing low-resolution acquisitions. However, existing SR methods frequently struggle to preserve fine-grained cellular morphology, leading to texture oversmoothing and blurred structural boundaries under complex tissue variability. To address this issue, we propose Morph-ISR, a morphology-aware implicit super-resolution framework for DP that restores diagnostically relevant details with sub-pixel precision. Morph-ISR reformulates SR as a continuous coordinate-based reconstruction problem and integrates an Implicit Position-aware Kernel Generator (IPKG) to adaptively model spatially varying tissue morphology. To further enhance structural fidelity, a Morphological Fidelity Prior (MFP) is introduced, leveraging semantic guidance from a pre-trained cell segmentation network to enforce boundary-preserving and region-aware reconstruction, thereby improving the representation of critical cellular boundaries and nuclear textures. Experiments on TCGA and SurGen datasets show that Morph-ISR achieves the best LPIPS and ST-LPIPS among the evaluated methods, reducing them by up to 38.37% and 39.55%, respectively, over the second-best methods while maintaining strong PSNR and SSIM. These results demonstrate superior preservation of diagnostically relevant cellular boundaries and nuclear textures, while compact parameterization and high throughput support efficient edge deployment. Code and trained models will be released upon publication.",
    "url": "https://arxiv.org/abs/2608.03664"
  },
  {
    "id": "2608.03540",
    "title": "S$^3$-Diff: Structural Semantic Synergy Diffusion Model for High Fidelity Super Resolution of Pathological Images",
    "published": "2026-08-04",
    "authors": [
      "Jiaming Liang",
      "QiHui Han",
      "Guangye Ou",
      "Jiawen Liu",
      "Haolin Chen",
      "Xi Zhong"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Digital pathology relies on high-resolution whole slide images for accurate diagnosis, yet limitations in imaging devices, storage, and transmission often make lower-resolution pathology images more common in clinical workflows. Current super-resolution techniques often tend to smooth diagnostically relevant morphology, leading to over-smoothed textures and semantic drift that compromise downstream clinical interpretation. To this end, we develop the Structural Semantic Synergy Diffusion Model (S3-Diff), a diffusion framework for high-fidelity super-resolution of pathological images. The core of S3-Diff is Specimen-aware Structural Anchoring (SSA), which combines prognosis-aware tissue support extracted by a fixed SAM with LR-HR gradient discrepancies to generate a specimen-specific structural anchor to preserve pathological morphology. Concurrently, we introduce Structure-guided Semantic Fidelity Tuning (SSFT) to adapt DINOv3 representations using SSA-derived structural supervision. SSFT combines the adapted semantic energy with LR-derived edge and grayscale cues. The resulting control guides denoising to suppress stochastic artifacts and maintain structural consistency. Extensive experimental results demonstrate that S3-Diff consistently outperforms state-of-the-art methods in both reconstruction quality and downstream survival analysis performance. The source code will be made public.",
    "url": "https://arxiv.org/abs/2608.03540"
  },
  {
    "id": "2608.01823",
    "title": "Detail Continuation over a Trustworthy Coarse Scale for Autoregressive Super-Resolution",
    "published": "2026-08-03",
    "authors": [
      "Hongyi Fang",
      "Jiahui Wu",
      "Yichen Yue",
      "Benjia Zhou",
      "Dan Zeng"
    ],
    "venue": "ACM MM 2026",
    "comment": "Accepted by ACM Multimedia 2026",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Hallucination remains a persistent challenge in generative super-resolution (GSR), where reconstructed results may contain visually plausible yet weakly supported content, structural deviations, or unnatural textures with respect to the low-resolution (LR) input. Existing GSR methods have extensively explored the trade-off between perceptual realism and reconstruction fidelity, but the division between preserving reliable coarse-scale information and restoring more uncertain fine details is often handled implicitly within the overall restoration process. Visual autoregressive (VAR) modeling provides a natural opportunity to revisit this issue, as its coarse-to-fine next-scale prediction offers an explicit scale-wise generation interface. However, existing VAR-based SR methods still inherit the original full 1-to-$N$ autoregressive generation path, even though, for super-resolution, coarse-scale information in LR is often relatively more reliable, while long autoregressive chains may accumulate prediction errors. Motivated by these observations, we propose \\textbf{K2N}, which reformulates VAR-based SR from full-path generation into a $k$-to-$N$ detail continuation process. Specifically, early coarse-scale states are established directly from LR, while only the remaining finer scales are restored autoregressively. Experimental results show that K2N remains competitive with the VARSR baseline on standard SR metrics, while exhibiting clearer advantages on hallucination-focused evaluation. These findings suggest that explicitly rethinking the generation path in a scale-wise manner can be a promising direction for improving the reliability of generative super-resolution. Our code will be released soon at https://github.com/BRL-SYSU/K2NSR.",
    "url": "https://arxiv.org/abs/2608.01823"
  },
  {
    "id": "2608.00646",
    "title": "PixelSR: Efficient Screen Content Super-Resolution via Pixel Classification",
    "published": "2026-08-01",
    "authors": [
      "Zhiheng Li",
      "Lei Chen",
      "Jie Zhou",
      "Jiwen Lu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Screen content images are generally composed of texts and graphics. Compared to natural images, these man-made images contain a large quantity of sharp but repetitive structures. However, existing works in screen content super-resolution underutilize the special characteristics of screen content, leaving a large room to improve model performance and speed up. In this paper, we propose PixelSR, a simple yet effective method to improve super-resolution performance but with faster inference speed. To improve model performance, we classify pixels via pixel binning to compute content attention in the training phase. Specifically, after binning pixels into content-dependent groups, content attention is aggregated from pixel features within each group to introduce a content-dependent and non-local receptive field for every pixel. In the testing phase, we utilize the properties of self-repetitiveness and redundancy in screen content to speed up inference without the loss of model performance. We divide targeted high-resolution pixels into three types, which are unique pixels, repeated pixels, and background pixels for each test image. We conduct conventional network processing on unique pixels and cache their predictions in the on-the-fly lookup table. For repeated pixels which have appeared in unique pixels, we directly retrieve prediction results from the lookup table without network processing. For background pixels, we use the nearest neighbor algorithm to generate high-resolution pixels. The on-the-fly lookup table is cleaned and repeats the procedure above for the next test image. Experiments show our PixelSR achieves state-of-the-art performance with shorter inference time in screen content super-resolution.",
    "url": "https://arxiv.org/abs/2608.00646"
  },
  {
    "id": "2607.28130",
    "title": "Collaborative Feature Aggregation for Face Super-Resolution and Robust Re-Identification",
    "published": "2026-07-30",
    "authors": [
      "Juheon Hwang",
      "Taewan Kim",
      "Jiwoo Kang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "We propose a novel collaborative approach for face super-resolution (SR) and robust person re-identification from sequential or multi-view facial images. Traditional SR methods often suffer from blurring and distortion in faces recovered from poor-quality images due to low resolution. Image- and video-based facial SR methods using facial landmarks or segmentation also have similar challenges. To overcome these limitations, we leverage multiple correlated facial observations, across time or viewpoints, by introducing a transformer-based collaborative feature aggregation method that unifies identity features from multi-sequence or multi-view data. This allows faces in multiple sequences of an individual to contribute to accurately estimating common facial features. Furthermore, we propose a cascade SR network to progressively restore the high-resolution image of the target's face with gradual facial feature unification. The unified identity representation is further utilized in person re-identification scenarios, enabling accurate matching even under severe image degradation. The exhaustive experimental results and comparisons show that our method outperforms other state-of-the-art methods, demonstrating consistent improvements in both face super-resolution and re-identification performance. Our work highlights the effectiveness of joint identity reconstruction and progressive image restoration from multiple facial inputs in enhancing downstream visual recognition tasks.",
    "url": "https://arxiv.org/abs/2607.28130"
  },
  {
    "id": "2607.17612",
    "title": "Rarity-Aware Discrete Diffusion with Spatially Consistent Decoding for Photo-Realistic Image Super-Resolution",
    "published": "2026-07-20",
    "authors": [
      "Ao Li",
      "Yapeng Du",
      "Yi Xin",
      "Lei Zhu",
      "Le Zhang",
      "Guangtao Zhai"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "5 tables, 6 figures",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Continuous diffusion models have become the dominant paradigm for photo-realistic image Super-Resolution (SR), but they typically formulate reconstruction as continuous signal-level denoising and incorporate semantic priors through external conditioning modules. This makes it less direct to exploit the unified token-based scaling paradigm of modern multimodal models. Autoregressive models provide a more native semantic representation by modeling images as discrete visual tokens, yet their causal decoding is inefficient for high-resolution reconstruction. Discrete diffusion offers a promising middle ground by enabling non-causal, parallel prediction over visual tokens. However, directly adapting discrete diffusion to SR remains non-trivial due to two task-specific challenges: (1) the long-tailed distribution of visual tokens, which under-represents rare but perceptually critical textures; and (2) spatially inconsistent parallel decoding, which may introduce isolated artifacts. To address these issues, we propose DiMOO-SR, a rarity-aware multimodal discrete diffusion framework for photo-realistic image SR. During training, Inverse Frequency Sampling (IFS) prioritizes under-represented but information-rich tokens. During inference, Spatial Consistency Ranking (SCR) refines token confidence using local neighborhood agreement to improve structural coherence. Extensive experiments on widely used real-world SR benchmarks demonstrate that DiMOO-SR achieves competitive perceptual quality with only a few parallel decoding steps, highlighting the potential of discrete diffusion for generative image super-resolution. The code will be released upon publication.",
    "url": "https://arxiv.org/abs/2607.17612"
  },
  {
    "id": "2607.15711",
    "title": "Efficient Difficulty-Aware Dynamic Routing for Diffusion-Based Real-World Image Super-Resolution",
    "published": "2026-07-17",
    "authors": [
      "Xue Wu",
      "Kang Zhao",
      "Kafeng Wang",
      "Jianfei Chen",
      "Jingwei Xin",
      "Nannan Wang"
    ],
    "venue": "ICML 2026",
    "comment": "ICML 2026 under review",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based methods have achieved impressive performance in real-world image super-resolution (Real-ISR) by leveraging large pre-trained stable diffusion (SD) models as powerful generative priors. However, these methods still face two key limitations. First, existing SD-based one-step and multi-step Real-ISR approaches adopt a unified processing paradigm for all input samples, ignoring the varying restoration difficulty across images. Second, the aggressive resolution reduction of the VAE in SD models (e.g., 8x downsampling) leads to irreversible loss of fine-scale details, which cannot be recovered by the subsequent diffusion process. To address these limitations, we propose a Difficulty-aware Dynamic Routing (DDR) strategy that overcomes the rigid, one-size-fits-all processing paradigm. Specifically, we first design a difficulty estimator to predict the restoration cost of each input image, enabling automatic assignment to a network of appropriate capacity. Then, we construct a set of Real-ISR networks with varying model capacities by modulating the spatial downsampling ratio of the VAE in the SD backbone, thereby preserving more high-frequency information for challenging cases while maintaining efficiency for simpler inputs. Extensive experiments have demonstrated the superior efficiency and effectiveness of the proposed model compared to recent state-of-the-art methods.",
    "url": "https://arxiv.org/abs/2607.15711"
  },
  {
    "id": "2607.12753",
    "title": "RFMSR: Residual Flow Matching for Image Super-Resolution",
    "published": "2026-07-14",
    "authors": [
      "Shuwei Huang",
      "Tianyao Luo",
      "Jicheng Liu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Generative image super-resolution (ISR) methods typically sample from a standard Gaussian prior and transport the sample to the data distribution, where the low-quality (LQ) input serves only as an external condition. However, the LQ image already carries rich structural information about the target high-quality (HQ) image, which makes a distribution approximating the LQ image a more suitable starting point, an idea that has been validated by a series of diffusion-based restoration methods. In contrast, recent flow-matching-based ISR methods still adopt the standard Gaussian prior and thereby discard such structural priors; moreover, existing single-step acceleration techniques, such as distillation and consistency training, either depend on an additional teacher or sacrifice the model's multi-step inference capability. In this paper, we propose Residual Flow Matching for Image Super-Resolution (RFMSR), which defines the source distribution as a Gaussian centered at the LQ latent, so that the flow starts from the LQ image rather than from pure noise and preserves the structural priors already present in the input. To achieve high-quality single-step generation, we further propose a simple yet effective training strategy that combines the supervision loss on the single-step output with the conditional flow matching (CFM) loss, enabling high-quality restoration with an arbitrary number of steps without resorting to distillation or other acceleration techniques. Extensive experiments show that RFMSR achieves competitive results against state-of-the-art methods. The source code is available at https://github.com/Faze-Hsw/RFMSR.",
    "url": "https://arxiv.org/abs/2607.12753"
  },
  {
    "id": "2607.11088",
    "title": "CUST: Clustered Unit-level Similarity Transformer for Lightweight Image Super-Resolution",
    "published": "2026-07-13",
    "authors": [
      "Jeongsoo Kim"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "15 pages, 7 figures",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Recently, Vision Transformer (ViT)-based models have exhibited remarkable performance in image super-resolution. However, the quadratic computational complexity of ViTs with respect to spatial resolution severely constrains their efficiency, leading to high latency and massive memory consumption. To alleviate this, various window-based attention mechanisms have been proposed; yet, they inherently compromise the long-range dependency modeling that is the primary advantage of ViTs. To overcome these limitations, we propose the Clustered Unit-level Similarity Transformer (CUST), a novel architecture that efficiently integrates global and local information. Specifically, CUST enables each patch to aggregate and attend to similar patches within a broadened regional scope outside its local window, thereby capturing extensive contextual understanding. Furthermore, it employs overlapping attention windows to capture local dependencies, while explicitly extracting high-frequency details by computing the residual difference between the original features and their downsampled-upsampled counterparts. Comprehensive experiments demonstrate that our proposed model achieves a practical balance between computational efficiency and restoration performance. It achieves a lower memory footprint and faster inference speed compared to recent global context or lightweight models under realistic constraints. Code is available at [https://github.com/jwgdmkj/CUST].",
    "url": "https://arxiv.org/abs/2607.11088"
  },
  {
    "id": "2607.11025",
    "title": "Reference-Based Face Super-Resolution Using the Spatial Transformer",
    "published": "2026-07-13",
    "authors": [
      "Varun Ramesh Jois",
      "Antonella DiLillo",
      "James Storer"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Face super-resolution is the task of increasing the resolution of an image containing a face thereby adding finer detail. It is a ubiquitous task in many computer vision applications and quite often the user isn't even aware that it is being performed. However, doing it with high fidelity is challenging as it is an ill-posed problem. In this paper we present a reference-based solution for face super-resolution that uses higher resolution reference images to aid in the task. We show an alignment module based on the spatial transformer that is considerably more stable than the popular deformable convolutions. We also show an aggregation function that can take good quality information from the reference images when available or suppress the function when such information is unavailable. Finally, we show that our relatively smaller model can achieve state of the art results on multiple datasets. The source code is available at https://github.com/varun-jois/FSRST.",
    "url": "https://arxiv.org/abs/2607.11025"
  },
  {
    "id": "2607.09351",
    "title": "Simon-SR: Spatially Adaptive Modulation and Visual Prompt Adaptation for Text-Reinforced Super-Resolution",
    "published": "2026-07-10",
    "authors": [
      "Haotong Cheng",
      "Yuxuan Li",
      "Zijie Cui"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Multi-modal Single Image Super-Resolution",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Severe downsampling makes single image super-resolution (SISR) an ill-posed problem, in which the language-guided multi-modal methods are especially vulnerable to erroneous priors and require costly textual annotations. To address these issues, we propose Simon-SR, a multi-modal SISR framework leveraging learnable prompts for efficient semantic mining and robust text-image fusion. Simon-SR treats textual semantics as learnable latent variables. Specifically, the Contrastive Prompt Learning (CPL) mines instance-level semantics from unannotated images with frozen CLIP encoders, and Prompt-Guided Spatially Adaptive Refinement (PSAR) injects them through attention-gated multi-modal fusion. On CUB and COCO2017 at $\\times4$ and $\\times16$, Simon-SR gains up to 0.50 dB PSNR and 0.0133 SSIM over current SOTA. The project is available at https://github.com/CHT05017/ICAIS26-SimonSR",
    "url": "https://arxiv.org/abs/2607.09351"
  },
  {
    "id": "2607.08896",
    "title": "HAT Super-Resolution and a PARSeq+CLIP4STR Voting Ensemble for Extreme In-the-Wild License Plate Recognition",
    "published": "2026-07-09",
    "authors": [
      "Karthik Sivarama Krishnan",
      "Koushik Sivarama Krishnan"
    ],
    "venue": "ICIP 2026",
    "comment": "2 pages, 1 figure, 1 table. Accepted at the IEEE ICIP 2026 Grand Challenge on Extreme In-the-Wild License Plate Super-Resolution (XLPSR). Top-8 finalist",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "We describe our entry to the ICIP 2026 Grand Challenge on Extreme In-the-Wild License Plate Super-Resolution (XLPSR), which scored 9.73 wECR on the public validation leaderboard. The system pairs a Hybrid Attention Transformer super-resolution (HAT) front-end with an ensemble of two scene-text recognisers (PARSeq-S and CLIP4STR-B) and a confidence-weighted character-voting scheme that abstains on uncertain positions. We treat XLPSR as a recognition task gated by image legibility: the SR step exists to lift characters out of sub-pixel territory, and the asymmetric scoring rule (+2 / -1 / 0) is exploited explicitly through abstention. Our pipeline runs in 1.7 s per sequence on RTX 3090 (max 2.7 s, p99 2.4 s), well under the 60 s/sequence Docker budget.",
    "url": "https://arxiv.org/abs/2607.08896"
  },
  {
    "id": "2607.05702",
    "title": "Robust Face Super-Resolution and Recognition Through Multi-Feature Aggregation in Diffusion Models",
    "published": "2026-07-06",
    "authors": [
      "Marcelo dos Santos",
      "Rayson Laroca",
      "João Carlos Raposo Neves",
      "David Menotti"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Images acquired in surveillance environments often suffer from conditions such as low resolution, variations in pose, irregular illumination, and occlusions. Due to the low quality of these images, face recognition algorithms often struggle. This major limitation can be addressed by employing super-resolution techniques that enhance the details of the image. However, due to the high degree of difficulty of the problem, most super-resolution algorithms tend to cause distortions in the image and in the individual's identity. Thus, additional information must be incorporated into the processing to improve recognition robustness. In this regard, surveillance cameras can capture multiple images, even at low quality, and the data extracted from these images, such as consecutive video frames, can significantly enhance both super-resolution and facial recognition. In this work, we introduce FASR++, a diffusion-model-based super-resolution algorithm. It leverages a reference low-resolution image and features extracted from multiple auxiliary low-quality images to generate a super-resolved output, minimizing distortions in the individual's identity. Our approach recovers facial features without explicitly providing soft attributes or computing a function gradient to guide the reconstruction process. FASR++ generates high-quality images that can considerably improve performance in face recognition tasks when used as a pre-processing step. We validate our approach on two standard face recognition datasets and attain state-of-the-art results for verification, face recognition, and image quality metrics such as PSNR, SSIM, and LPIPS.",
    "url": "https://arxiv.org/abs/2607.05702"
  },
  {
    "id": "2606.31363",
    "title": "Language-Assisted Super-Resolution from Real-World Low-Resolution Patches",
    "published": "2026-06-30",
    "authors": [
      "Joonkyu Park",
      "Kyoung Mu Lee"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "19 pages",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Single image super-resolution aims to reconstruct high-resolution (HR) images from low-resolution (LR) inputs. Training SR models typically requires paired HR-LR data, which is difficult to obtain in reality. As a result, most methods synthesize LR images by artificially degrading HR images with handcrafted kernels or camera ISP adjustments. However, these synthetic degradations fail to capture the complexity of real LR images, leading to poor generalization in practice. To address this, we observe that even within a single high-quality image, regions at different depths exhibit varying resolutions, where distant regions act as LR patches and closer ones as HR patches. This allows the extraction of real, degradation-induced LR patches from real images. Since these LR patches lack paired HR counterparts, we propose LA-SR (Language Assistant for SR), a novel framework for unpaired SR. The key idea of LA-SR is to redefine unpaired SR in the language space, using vision-language models to bridge the LR-HR gap. LA-SR projects images into a semantically rich space representing both content and quality, and applies two language-guided losses: linguistic content loss to preserve semantic fidelity, and linguistic quality loss to enhance perceptual realism. With this alignment, LA-SR effectively super-resolves real LR inputs, producing realistic outputs that overcome the limitations of synthetic-data-trained methods.",
    "url": "https://arxiv.org/abs/2606.31363"
  },
  {
    "id": "2606.29453",
    "title": "Resonant Brane Splatting for Arbitrary-Scale Super-Resolution",
    "published": "2026-06-28",
    "authors": [
      "Giulio Federico",
      "Giuseppe Amato",
      "Claudio Gennaro",
      "Fabio Carrara",
      "Marco Di Benedetto"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Arbitrary-Scale Super-Resolution (ASR) reconstructs images at continuous magnification factors. Recent methods accelerate inference by replacing computationally heavy implicit neural decoders with explicit 2D Gaussian Splatting (GS). However, since standard Gaussians are smooth low-pass primitives, modeling edges and fine textures requires multiple overlapping, well-aligned splats, which creates severe bottlenecks during rasterization. To address this, we introduce Resonant Brane Splatting (RBS), a feed-forward ASR framework. RBS replaces flat Gaussians with Branes: expressive primitives that emit spatially varying colors to natively model local contrast and complex textures within a single footprint. We achieve this by augmenting the standard Gaussian envelope with internal Gaussian-Hermite modes, assigning a distinct color coefficient to each. The zero-order mode recovers standard GS, while higher-order modes capture high frequencies. We predict Brane parameters directly from low-resolution features. Because Branes provide a mathematically richer formulation than simple Gaussians, far fewer primitives need to overlap to reconstruct a given target pixel. To exploit this, we introduce an efficient fully differentiable rasterizer with a precise culling strategy based on the classical quantum turning point. This allows us to safely skip negligible regions, drastically reducing the rendering overhead. Experiments on standard ASR benchmarks show that RBS improves reconstruction quality over implicit and GS baselines, while achieving superior speed-quality trade-off than prior GS methods.",
    "url": "https://arxiv.org/abs/2606.29453"
  },
  {
    "id": "2606.29400",
    "title": "Adaptive Densification for High-Fidelity and Efficient Sparse Gaussian Splatting in Arbitrary-Scale Super-Resolution",
    "published": "2026-06-28",
    "authors": [
      "Giulio Federico",
      "Giuseppe Amato",
      "Claudio Gennaro",
      "Fabio Carrara",
      "Marco Di Benedetto"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Arbitrary-Scale Super-Resolution (ASR) aims to reconstruct high-resolution images at any continuous magnification. While 2D Gaussian Splatting (GS) has recently shown great promise for ASR, current methods struggle to balance visual quality and computational cost. Approaches targeting high fidelity rely on powerful backbones and uniform, highly dense Gaussian grids, leading to prohibitive memory and inference costs. Conversely, methods prioritizing efficiency aggressively simplify their architectures, severely compromising visual quality. To bridge this gap, we observe that a core capability of GS remains largely underexplored in ASR: the potential for dynamic densification, i.e., the spatially adaptive allocation of Gaussians based on image content. Unlike standard scene fitting, where densification is guided by a known ground truth, applying this to ASR is highly non-trivial because the high-resolution target is exactly what the model must predict. To address this challenge, we propose QuADA-GS, an approach that retains a powerful representational backbone but autonomously predicts where to allocate Gaussians relying strictly on the low-resolution input. By adopting a sparse approach, QuADA-GS refines features and increases Gaussian density strictly where structural complexity demands it. Because this adaptive allocation produces a non-uniform hierarchical topology, we introduce a novel, highly efficient communication mechanism to process these sparse features, bypassing standard dense bottlenecks. Extensive experiments indicate that our approach successfully balances visual quality and computational requirements, providing an improved and competitive trade-off for ASR.",
    "url": "https://arxiv.org/abs/2606.29400"
  },
  {
    "id": "2606.28745",
    "title": "FreqOrtho-SR: Frequency-Guided Orthogonal Expert Learning for Real-World Image Super-Resolution",
    "published": "2026-06-27",
    "authors": [
      "Minh Son Hoang",
      "Dinh Phu Tran",
      "Quyen Nguyen Duc",
      "Dam Hoang Phuong",
      "Daeyoung Kim"
    ],
    "venue": "ECCV 2026",
    "comment": "Accepted at ECCV 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion prior-based methods have shown impressive results in real-world image super-resolution (ISR), yet two key challenges persist: balancing pixel-level fidelity with semantic quality, and adapting to diverse degradations. Existing dual-branch approaches freeze the pixel module during semantic training, but the semantic branch can still expand capacity within the pixel subspace, precluding genuine perceptual improvement. Moreover, using a single static adapter cannot generalize across heterogeneous real-world corruptions. To address both issues, we propose FreqOrtho-SR, which comprises: $\\textbf{Freq}$uency-guided Mixture of LoRA Experts (FreqMoE), it routes inputs to specialized experts via a non-parametric FFT-based degradation-feature extractor that encodes frequency-domain signatures, enabling stable and interpretable specialization across corruption types; and $\\textbf{Ortho}$gonal Gradient Projection (OGP), which reframes the dual-objective optimization as a subspace-constrained problem: by extracting the pixel-fidelity subspace via SVD on combined expert weight deltas and projecting semantic gradients onto its null space, OGP guarantees orthogonality between the two objectives, enabling genuinely complementary learning without mutual interference. Experiments show that FreqOrtho-SR achieves competitive overall performance and a strong fidelity-perception trade-off across multiple benchmarks with efficient single-step inference. The source code of our method can be found at $\\href{https://github.com/sonhm3029/FreqOrtho-SR}{\\texttt{sonhm3029/FreqOrtho-SR}}$.",
    "url": "https://arxiv.org/abs/2606.28745"
  },
  {
    "id": "2606.28039",
    "title": "Mind the Gap: Quantifying the Domain Gap in Cross-Sensor Diffusion Super-Resolution",
    "published": "2026-06-26",
    "authors": [
      "Dawid Kopeć",
      "Katarzyna Jabłońska",
      "Wojciech Kozłowski",
      "Maciej Zięba"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "26th International Conference on Computational Science",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Demand for high-resolution satellite imagery has increased interest in super-resolution (SR) to bridge the spatial resolution gap between freely available missions such as Sentinel-2 and commercial systems like PlanetScope. Because no sensor provides true paired low- and high-resolution observations, SR models are usually trained on synthetically degraded data, creating a domain gap on real cross-sensor imagery. In this work, we provide the first systematic study of how this synthetic-to-real mismatch affects the performance of modern diffusion-based SR models. Using a large, geometrically and temporally aligned dataset of Sentinel-2 and PlanetScope imagery, we evaluate five state-of-the-art diffusion architectures under controlled experimental settings. We also introduce LPIPS-Sat, a domain-adapted perceptual metric based on Sentinel-2 self-supervised features. Our results show two persistent challenges: synthetically trained models degrade sharply on real pairs, while models trained on real cross-sensor data exhibit optimisation difficulties and struggle to adapt to the physical and radiometric diversity. These findings highlight a key limitation of current SR and motivate methods that disentangle super-resolution from domain adaptation.",
    "url": "https://arxiv.org/abs/2606.28039"
  },
  {
    "id": "2606.22353",
    "title": "Interest Entanglement: The Hidden Barrier to Blind Super-Resolution Optimization",
    "published": "2026-06-21",
    "authors": [
      "Junxiong Lin",
      "Xinji Mai",
      "Qianyu Guo",
      "Haoran Wang",
      "Zeng Tao",
      "Xuan Tong"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Fidelity and perceptual quality are two inherently competing and conflicting objectives in the image super-resolution (SR) task. Different loss functions focus on these objectives to varying extents. Regression losses enhance the model's fidelity but lack sufficient attention to high-frequency details, resulting in a loss of fine details. In contrast, perception losses improve the model's visual quality but may introduce undesirable artifacts. Balancing these two optimization goals can be viewed as a Multi-Objective Optimization problem. Existing methods are limited to cautiously adjusting weight parameters between these losses, overlooking the underlying Interest Entanglement problem. To address this problem, we explore the inherent frequency-domain conflict between the regression objective and the perceptual objective, and analyze the causes of Interest Entanglement in SR tasks. According to our findings, we propose the Shared-Feature-Representation based Super-Resolution framework (SFR), which decouples the learning process of different optimization objectives, allowing the model to explore a common optimization direction for both goals and achieve an effective balance between them. To better leverage shared features, we also proposed the InfoSqueeze module, which filters redundant information through a dimensionality reduction and expansion process, effectively transforming features into a consistent space. Quantitative and qualitative experiments across five representative datasets affirm the superiority of SFR.",
    "url": "https://arxiv.org/abs/2606.22353"
  },
  {
    "id": "2606.21910",
    "title": "Fidelity- and Perception-Aware Local Implicit Attention for Arbitrary-Scale Image Super-Resolution",
    "published": "2026-06-20",
    "authors": [
      "Yu-Syuan Xu",
      "Hao-Lun Sun",
      "Hao-Wei Chen",
      "Hsien-Kai Kuo",
      "Chun-Yi Lee"
    ],
    "venue": "ECCV 2026",
    "comment": "ECCV 2026",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [
      "MediaTek"
    ],
    "abstract": "Arbitrary-scale image super-resolution (ASISR) aims to reconstruct high-resolution images from low-resolution inputs over a continuous range of upscaling factors. While traditional pixel-regression approaches often produce overly smooth results that lack realistic details, recent diffusion methods can produce sharper and more realistic textures. However, these diffusion techniques frequently introduce the risk of structural hallucinations. To address these issues, we propose Fidelity- and Perception-Aware Local Implicit Attention (FPLIA), a framework that effectively integrates fidelity-oriented features into a diffusion pipeline to produce realistic and faithful reconstructions for ASISR. We introduce a Fidelity and Perception Attention Module (FPAM), which applies both self-attention and cross-attention to fidelity-oriented and perceptual features to enhance representational capacity. To further exploit their complements, we design a Fidelity and Perception Select Module (FPSM) that adaptively selects the most representative features for RGB values prediction. We conduct extensive experiments to validate the effectiveness of these components. Both qualitative and quantitative results show that FPLIA delivers superior perceptual realism while maintaining reconstruction accuracy on standard ASISR benchmarks. The source code is accessible at the following repository: https://github.com/XUSean0118/FPLIA.",
    "url": "https://arxiv.org/abs/2606.21910"
  },
  {
    "id": "2606.19901",
    "title": "Linear Recurrent Unit with Semantic Modulation for Image Super-Resolution",
    "published": "2026-06-18",
    "authors": [
      "Mingyu Choi",
      "Woo Kyoung Han",
      "Sunghoon Im",
      "Kyong Hwan Jin"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR 2026 Findings",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Linear recurrent unit (LRU), designed with a principled formulation for stable linear recurrence, has demonstrated promising accuracy and robustness on long-range dependency tasks. However, its static parameterization and single-scan method limits its applicability to 2D vision tasks. In this study, we propose a LRU-based restoration network with a semantic modulating unit (SMU) to achieve a harmonious balance between performance and efficiency in single-image super-resolution. The SMU plays three key roles: LRU modulation, spatial categorization, and feature enhancement through learned prototype. Extensive experiments demonstrate that our method quantitatively and qualitatively surpasses recent state-of-the-art methods. Notably, our approach achieves superior performance with computational complexity on par with existing methods. The source code and models are available at https://github.com/MingyuChoi-run/LSM",
    "url": "https://arxiv.org/abs/2606.19901"
  },
  {
    "id": "2606.16188",
    "title": "TEASR: Training-Efficient Any-Step Diffusion Transformer for Real-World Image Super-Resolution",
    "published": "2026-06-15",
    "authors": [
      "Xiang Gao",
      "Chenxin Zhu",
      "Yushun Fang",
      "Qiang Hu",
      "Xiaoyun Zhang"
    ],
    "venue": "ECCV 2026",
    "comment": "Accepted by ECCV26",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "SJTU"
    ],
    "abstract": "Diffusion models excel in Real-World Image Super-Resolution (Real-ISR) due to their powerful generative priors but suffer from slow iterative sampling. Although existing one-step distillation methods accelerate inference, they typically require auxiliary teacher models that inflate training memory and restrict scalability to large-scale architectures. Furthermore, these fixed-step models lack the flexibility to trade off speed for quality. In this paper, we propose TEASR, a training-efficient any-step diffusion framework for Real-ISR that enables both one-step and multi-step restoration within a unified model. Our key idea is to perform self-adversarial distillation within a single diffusion model, eliminating the need for auxiliary teachers or discriminators. Specifically, we propose a timestep-aware rectification strategy that stabilizes one-step generation across noise levels. These two designs further enables the distillation of 20B-parameter diffusion models on a single GPU, significantly improving training efficiency. Moreover, we introduce a dual-branch diffusion transformer with decoupled timestep condition to separate the current noise state and the denoising target to enhance sampling quality. Extensive experiments demonstrate that TEASR supports seamless any-step sampling and consistently outperforms state-of-the-art methods across multiple datasets.",
    "url": "https://arxiv.org/abs/2606.16188"
  },
  {
    "id": "2606.15158",
    "title": "RefGC-SR$^2$: Reference-guided Super-Resolution and Refinement of AI Generated Content",
    "published": "2026-06-13",
    "authors": [
      "Jeahun Sung",
      "Dahyeon Kye",
      "Soo Ye Kim",
      "Jihyong Oh"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "The first two authors contributed equally to this work. The last two authors are co-corresponding authors. Please visit our project page at https://cmlab-korea.github.io/RefGC-SR2/",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Reference-guided generation (e.g., object compositing, customization) has progressed rapidly, yet current pipelines share a fundamental limitation: the object-centric high-resolution reference image (HRRI) provided by users is downsampled to a fixed low-resolution (LR) before being fed into the model, so the fine-grained details are discarded before the output is even produced. In addition, the generation step then introduces its own artifacts (e.g., identity distortion) on top of this loss. Existing reference-guided generated content refinement (RefGCR) methods can correct some of these artifacts but still operate in the LR domain; reference-guided super-resolution (RefSR) methods recover resolution but assume natural-image degradations and ignore the artifact distribution of generative pipelines. To address both gaps in a single formulation, we introduce a new task: reference-guided generated content super-resolution-refinement (RefGC-SR$^2$), where the original HRRI is reused at the post-processing stage to recover lost details, refine generative artifacts, and upscale the output simultaneously. We construct the first real-world triplet data generation pipeline for this RefGC-SR$^2$ task, training a diptych-conditioned generator to synthesize paired low-quality anchors that public pretrained models cannot provide. We further present a frequency-aware diffusion transformer model for RefGC-SR$^2$ that selectively injects fine details from the HRRI while removing generative artifacts. Extensive experiments demonstrate that our RefGC-SR$^2$ model successfully (i) refines the object identity faithfully with respect to the reference, and (ii) recovers high-resolution details, so that the final result is significantly higher quality and practically more usable compared to existing RefGCR and RefSR baselines.",
    "url": "https://arxiv.org/abs/2606.15158"
  },
  {
    "id": "2606.10275",
    "title": "FoA-SR: Faithful or Aesthetic? Profile-Aware Preference Optimization for Real-World Image Super-Resolution",
    "published": "2026-06-09",
    "authors": [
      "Amjad Mahdi Alqarni",
      "Peizhong Ju"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "17 pages, 6 figures, 9 tables. Preprint",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world image super-resolution (SR) is often designed with a single restoration objective, despite the current capacity of generative models to produce multiple high-quality reconstructions for the same input. In this paper, we argue that the best restoration strategy is subject to the specific restoration profile: a Faithful restoration prioritizes reference consistency, structure preservation, and hallucination suppression, whereas an Aesthetic restoration prioritizes visually pleasing and natural-looking details. We propose FoA-SR, a novel preference optimization approach to real-world SR based on profiles. To achieve this goal, FoA-SR starts with our supervised FLUX.2-based SR adapter (Flux2SR) trained with LR latent conditioning, flow matching, and image-space reconstruction losses for paired LR-to-HR image super-resolution. Following the development of the shared supervised super-resolution adapter, FoA-SR generates a shared stochastic candidate pool for each input image and ranks the same candidates using profile-specific Faithful and Aesthetic rewards to mine winner-loser pairs. These pairs are used to fine-tune separate LoRA adapters while keeping the base model frozen. Experiments on RealSR and DIV2K show that FoA-SR can steer the same SR adapter towards distinct restoration objectives: a Faithful adapter improves reference-consistent metrics while an Aesthetic adapter boosts metrics that measure perceptual quality without reference. Our candidate-pool analysis shows that Faithful and Aesthetic rewards frequently select different winners, and a Hybrid-LoRA ablation shows that collapsing both profiles into one reward yields an implicit compromise rather than explicit profile control.",
    "url": "https://arxiv.org/abs/2606.10275"
  },
  {
    "id": "2606.09608",
    "title": "TUDSR: Twice Upsampling-Diffusion for Higher Super-Resolution",
    "published": "2026-06-08",
    "authors": [
      "Zhiqiang Wu",
      "Yitong Dong",
      "Xian Wei"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based generative models have achieved remarkable success in real-world image super-resolution (SR). With tiled diffusion techniques, these models can produce high-resolution images that exceed their native-supported resolution. However, the quality of such high-resolution (e.g $2048^2$) outputs often remains extremely poor, primarily due to two factors we consider: the image upsampling ratio (e.g $\\times8$) exceeding the model's native-supported upsampling ratio (e.g $\\times4$), and the model's native-supported resolution. In practice, training a native high-resolution model requires larger architectures, which incur significant computational overhead and GPU memory costs, making it hard on limited-resource equipment. Thus, we present TUDSR, a Twice Upsampling-Diffusion framework for higher SR. The TUDSR framework mainly consists of two stages: the first involves training at $R$-resolution, and the second introduces a looped chunk-based training strategy at $NR$-resolution. Each stage adapts a one-step GAN architecture comprising a generator and a discriminator. Based on SD2.1-base, we develop TUDSR-S, which achieves state-of-the-art performance across multiple benchmarks. Extensive experiments further demonstrate that TUDSR-S generates high-quality images at the resolutions of $1024^2$ and even $2048^2$, significantly outperforming existing approaches. Code is available at https://github.com/wuer5/TUDSR.",
    "url": "https://arxiv.org/abs/2606.09608"
  },
  {
    "id": "2606.09029",
    "title": "Frequency Decoupled Framework for Screen Content Image Super-Resolution",
    "published": "2026-06-08",
    "authors": [
      "Xufei Wang",
      "Qicheng Zhang",
      "Qi Wu",
      "Ziyang Gu",
      "Shizhuang Weng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "13pages;11figures",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Methods based on implicit neural representations have demonstrated superior performance in Screen Content Image Super-Resolution (SCISR) . However, they overlooked the inherent frequency characteristics, leading to suboptimal performance. We propose a frequency decoupled framework (FDF) that rethinks SCISR from a phasor perspective by capturing structured energy in amplitude and relational continuity in phase, and jointly exploiting them with bespoke implicit representations to faithfully recover the regular textures and global configuration of Screen Content Image (SCI). Amplitude-Phase Factorization Network (APFN) first separates images into amplitude and phase streams, where Amplitude Clustering Module (ACM) organizes sparse yet high-energy amplitude responses into representative prototypes for periodic pattern extraction, while Phase Consistency Self-Attention (PCSA) progressively reinforces configuration through continuous consistency propagation. And Oscillation-Anharmonic Implicit Fitting Network (OAIF-Net) integrates periodic and coherent implicit representations for efficient exploitation of the periodic patterns and coherent context embedded in SCI. Experimental results show FDF achieves state-of-the-art SCISR performance at multiple scales across four public SCI datasets. Ablation experiments further demonstrate the effectiveness of each component in extracting and exploiting periodic patterns and coherent context.",
    "url": "https://arxiv.org/abs/2606.09029"
  },
  {
    "id": "2606.05068",
    "title": "MaCo-GAN: Manifold-Contrastive Adversarial Learning for Single Image Super-Resolution",
    "published": "2026-06-03",
    "authors": [
      "Daeyoung Han",
      "Seongmin Hwang",
      "Moongu Jeon"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Conventional Generative Adversarial Networks (GANs) for Single Image Super-Resolution (SISR) often struggle with hallucinated artifacts, largely because standard discriminators evaluate overall image naturalness rather than strict conditional realism. To address this, we propose MaCo-GAN, a novel manifold-contrastive GAN framework that replaces the conventional adversarial loss with a supervised contrastive objective. A core component of our method is a dynamic fake sample synthesizer that transforms ground truth (GT) data into a spectrum of challenging, perceptually plausible fake images that strictly maintain low-resolution (LR) correspondence. Utilizing these synthesized samples, we establish a robust contrastive minimax game: the generator is trained to attract its predictions toward on-manifold fakes (low distortion) and repel them from off-manifold fakes (high distortion), while the discriminator optimizes the exact opposite. By simply replacing the adversarial loss of a baseline SR model with our proposed objective, we demonstrate consistent improvements in the perception-distortion trade-off across various benchmarks. Extensive ablation studies validate the effectiveness of our framework and provide deep insights into the dynamics of this conditional contrastive game.",
    "url": "https://arxiv.org/abs/2606.05068"
  },
  {
    "id": "2606.01157",
    "title": "HiTokSR: A Coarse-to-Fine Tokenizer with Hierarchical Codebooks for High-Fidelity Real-World Image Super-Resolution",
    "published": "2026-05-31",
    "authors": [
      "Mingxi Li"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Vector-quantized (VQ) generative models have shown promising results in real-world image super-resolution (Real-ISR). However, existing methods typically rely on a monolithic latent space that entangles low-frequency structures with high-frequency textures. This entanglement forces a single codebook to capture a combinatorially complex set of structure-texture pairings, which constrains representational capacity and limits codebook utilization. To address this issue, we present HiTokSR, a hierarchical token prediction framework. Instead of using a single codebook, HiTokSR partitions the latent space along the channel dimension into frequency-aware groups, quantizing each with an independent sub-codebook. This coarse-to-fine design disentangles global structures from fine details, enhancing combinatorial expressiveness while circumventing the optimization instability of high-dimensional nearest-neighbor lookups. To further improve semantic consistency, our generator integrates priors from a vision foundation model via adaptive feature modulation, multi-scale class tokens, and a representation alignment loss. Additionally, we introduce an index-level perturbation strategy during decoder fine-tuning to bridge the train-test discrepancy in discrete token prediction. Extensive experiments on real-world benchmarks demonstrate that HiTokSR achieves state-of-the-art performance in both perceptual quality and reconstruction fidelity.",
    "url": "https://arxiv.org/abs/2606.01157"
  },
  {
    "id": "2606.00704",
    "title": "VICR: Visual In-Context Restoration for Real-World Image Super-Resolution",
    "published": "2026-05-30",
    "authors": [
      "Qichang Zhang",
      "Hailong Wang",
      "Baiang Li",
      "Linhao Wang",
      "Rong Fu",
      "Erkang Cheng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "28 pages, 11 figures, 9 tables",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world image super-resolution (Real-ISR) requires balancing structural fidelity to degraded observations with realistic detail synthesis. However, existing generative Real-ISR methods often rely on entangled conditioning mechanisms, leading to structural drift or semantically inconsistent details. To address this issue, we propose Visual In-Context Restoration (VICR), a Diffusion Transformer (DiT)-based framework that formulates Real-ISR as image completion. Specifically, we introduce a decoupled visual prior injection mechanism that derives local and global cues from the low-quality (LQ) image: local cues help recover image structures and support high-frequency detail synthesis, while global cues guide overall generation and promote semantic consistency. For ambiguous regions under severe degradation, VICR employs an inference-time agent to refine semantic prompts using visual evidence from the LQ input while keeping model parameters fixed. Experiments show that VICR achieves state-of-the-art performance across multiple Real-ISR benchmarks with only 127M trainable parameters.",
    "url": "https://arxiv.org/abs/2606.00704"
  },
  {
    "id": "2605.26032",
    "title": "Everything at Every Scale: Scale-Invariant Diffusion with Continuous Super-Resolution",
    "published": "2026-05-25",
    "authors": [
      "Zixin Jessie Chen",
      "Zhuo Chen",
      "Archer Wang",
      "Jeff Gore",
      "William T. Freeman",
      "Congyue Deng"
    ],
    "venue": "NeurIPS 2026",
    "comment": "39 pages, 18 figures, NeurIPS 2026",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Creating images from noise is image generation; reconstructing fine details from coarse inputs is super-resolution. Despite their practical differences, both can be understood as reversing information loss across scales. We introduce $\\textbf{SKILD}$, a $\\textbf{S}$cale-invariant $\\textbf{K}$-Space $\\textbf{I}$mage $\\textbf{L}$earning $\\textbf{D}$iffusion model that unifies generation and continuous super-resolution within a single unconditional framework. Both natural images and critical physical systems exhibit scale invariance, and we leverage it to design a forward process that attenuates image content from fine to coarse scales while injecting spectrum-matched Gaussian noise, making scale an explicit coordinate of the diffusion dynamics. The same trained reverse process performs generation and continuous super-resolution by varying only the starting timestep: $\\textit{no task-specific architecture, no conditioning branch, no classifier-free guidance, no retraining per scale factor}$. Empirically, SKILD reaches FID $2.61$ and Inception Score $9.65$ on unconditional CIFAR-10, performs $2\\times$--$8\\times$ super-resolution on ImageNet from a single unconditional checkpoint while outperforming conditional models across perceptual metrics, and reconstructs critical Ising models whose connected four-point correlations closely track the ground truth.",
    "url": "https://arxiv.org/abs/2605.26032"
  },
  {
    "id": "2605.25892",
    "title": "SP-MoMamba: Superpixel-driven Mixture of State Space Experts for Efficient Image Super-Resolution",
    "published": "2026-05-25",
    "authors": [
      "Wenbin Zou",
      "Yawen Cui",
      "Yi Wang",
      "Lap-Pui Chau",
      "Liang Chen",
      "Jinshan Pan"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "22 pages, 17 figures",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [
      "NJU",
      "PolyU"
    ],
    "abstract": "State space models (SSMs) have emerged as an efficient paradigm for single-image super-resolution (SR) due to their linear complexity and long-range modeling capabilities. However, existing visual SSMs mainly focus on improving how densely represented image features are traversed, while the construction of the visual sequence itself remains largely tied to predefined spatial layouts. Inspired by Gestalt perceptual grouping, we propose SP-MoMamba, a superpixel-driven mixture of state space experts for efficient SR. Instead of performing state-space modeling over densely serialized pixel features, the proposed Superpixel-driven State Space Model (SP-SSM) organizes spatially coherent features into compact region-level tokens and performs global sequence modeling over these content-aware representations, reducing redundant computation while facilitating long-range structural interaction. To accommodate image structures with varying representation granularities, we further develop a Multi-Scale Superpixel Mixture of State Space Experts (MSS-MoE), where scale-specific SP-SSM experts model region-level representations at different granularities and a sparse router dynamically selects an appropriate modeling scale. In addition, a Local Spatial Modulation Expert (LSME) complements region-level global modeling by refining local high-frequency details. Extensive experiments demonstrate that SP-MoMamba achieves strong reconstruction performance with a favorable trade-off among model size, computational cost, and inference efficiency.",
    "url": "https://arxiv.org/abs/2605.25892"
  },
  {
    "id": "2605.23264",
    "title": "Coloring the Noise: Adversarial Sobolev Alignment for Faithful Image Super Resolution",
    "published": "2026-05-22",
    "authors": [
      "Hongbo Wang",
      "Huaibo Huang",
      "Pin Wang",
      "Jinhua Hao",
      "Chao Zhou",
      "Ran He"
    ],
    "venue": "ICML 2026",
    "comment": "Accepted to ICML 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Spectral/Frequency"
    ],
    "labs": [
      "Kuaishou"
    ],
    "abstract": "Generative priors in Image Super-Resolution (SR) often compromise faithful restoration, we attribute this limitation to a fundamental spectral misalignment between isotropic objectives and the intrinsic natural image manifold. While Direct Preference Optimization offers a path to alignment, its reliance on spectrally flat Gaussian noise fails to distinguish authentic high-frequency details from hallucinations. To bridge this geometric gap, we propose ASASR, a theoretically grounded framework that recasts the generative flow into a Sobolev-induced Riemannian geometry by explicitly coloring the noise transition kernel to mirror natural spectral decay. Driving this geometric alignment, we integrate a parametric adversary grounded in the Riesz Representation Theorem, which synthesizes targeted negative samples equivalent to worst-case Sobolev gradients to direct optimization along the tangent space of plausible structural failures. Extensive evaluations demonstrate that ASASR outperforms leading generative baselines, particularly in preserving spectral consistency and structural fidelity, offering a robust solution that effectively mitigates artifacts.",
    "url": "https://arxiv.org/abs/2605.23264"
  },
  {
    "id": "2605.22351",
    "title": "QuantSR+: Pushing the Limit of Quantized Image Super-Resolution Networks",
    "published": "2026-05-21",
    "authors": [
      "Haotong Qin",
      "Xudong Ma",
      "Xianglong Liu",
      "Jie Luo",
      "Jinyang Guo",
      "Michele Magno"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Low-bit quantization is widely used to compress super-resolution (SR) models and reduce storage and computation costs for deployment on resource-limited devices. However, when SR models are pushed to ultra-low precision (2-4 bits), performance can drop sharply due to diminished representational capacity and the detail-sensitive nature of SR. To address these issues, we propose QuantSR+, a unified framework that improves quantization operators, network design, and training optimization, achieving better trade-offs between accuracy and efficiency than prior low-bit SR methods. QuantSR+ mainly relies on three technical contributions: (1) Redistribution-driven Bit Determination (RBD), which reshapes quantization distributions in both forward and backward passes to preserve representation fidelity; (2) Quantized Slimmable Architecture (QSA), which begins with an over-parameterized model and progressively prunes less critical blocks to meet efficiency budgets while pushing the accuracy performance; and (3) Slimming-guided Function-localized Distillation (SFD), which enforces block-aware feature alignment via a direct loss and a progressive, function-local training schedule to capture quantization effects better and speed up convergence. Extensive experiments show that QuantSR+ achieves state-of-the-art performance against both specialized quantized SR methods and generic quantization approaches. For SwinIR-S on Urban100 (x4), it improves PSNR by 0.29 dB over the 2-bit SOTA baseline. Meanwhile, it delivers strong efficiency gains at 2-bit, reducing operations by up to 87.9% and storage by 89.4%. QuantSR+ is effective for both convolutional and transformer-based SR models, indicating broad applicability.",
    "url": "https://arxiv.org/abs/2605.22351"
  },
  {
    "id": "2605.17588",
    "title": "MSIQ: Moment-based Scale-Invariant Quality Measure for Single Image Super-Resolution",
    "published": "2026-05-17",
    "authors": [
      "Leonid Bedratyuk"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "23 pages",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Assessing the quality of single image super-resolution (SISR) results remains an open methodological problem. Common full-reference metrics (PSNR, SSIM, LPIPS) do not explicitly evaluate the preservation of the geometric structure of images, which is critical for the correctness of scale-based reconstruction. In addition, they require the forced alignment of images to the same size (\\textit{forced resizing}), which introduces an external interpolation error into the evaluation process. This paper proposes a diagnostic scale-invariant quality measure, MSIQ (\\textit{Moment-based Scale-Invariant Quality}), based on the comparison of normalized central geometric moments of two images. MSIQ enables direct comparison of images with different spatial resolutions without resizing, is mathematically deterministic (\\textit{model-free}), and has an analytical form. To provide a theoretical basis for the approach, we introduce a conceptual distinction between the ability of metrics to monotonically track degradation (\\textit{tracking ability}) and their geometric selectivity (\\textit{geometric specificity}). The experimental validation confirmed the stability of MSIQ under uniform scaling and, at the same time, revealed the high sensitivity of traditional metrics to the choice of interpolation method. The results show that MSIQ has pronounced geometric selectivity: the proposed measure effectively separates geometric deformations from non-geometric artifacts, in particular JPEG compression, unlike pixel-based and perceptual metrics. It is also shown that the response of MSIQ to structural perturbations remains stable across different classes of SR algorithms, including DNN models with different architectures. The proposed measure is a complementary diagnostic tool for domains where geometric fidelity has priority, in particular medical imaging and remote sensing.",
    "url": "https://arxiv.org/abs/2605.17588"
  },
  {
    "id": "2605.17470",
    "title": "EchoSR: Efficient Context Harnessing for Lightweight Image Super-Resolution",
    "published": "2026-05-17",
    "authors": [
      "Hanli Zhao",
      "Binhao Wang",
      "Shihao Zhao",
      "Tao Wang",
      "Kaihao Zhang",
      "Wanglong Lu"
    ],
    "venue": "Information Fusion",
    "comment": "Accepted by Information Fusion; 20 pages, 17 figures",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Image super-resolution (SR) aims to reconstruct high-quality, high-resolution (HR) images from low-resolution (LR) inputs and plays a critical role in various downstream applications. Despite recent advancements, balancing reconstruction fidelity and computational efficiency remains a fundamental challenge, particularly in resource-constrained scenarios. While existing lightweight methods attempt to expand receptive fields, many of them either incur substantial computational overhead, naively scale up kernel sizes, or lack mechanisms for coherent multi-scale integration, limiting their overall effectiveness and scalability. To address these limitations, we propose EchoSR, an efficient context-harnessing framework for lightweight image super-resolution, which unifies multi-scale receptive field modeling and hierarchical context fusion. EchoSR decouples feature learning into disentangled local, multi-scale, and global modeling stages through an efficient context-harnessing strategy, and further promotes seamless cross-scale integration via a cross-scale overlapping fusion mechanism. Extensive experiments have shown that EchoSR consistently outperforms state-of-the-art lightweight super-resolution methods across multiple benchmarks, while also achieving a faster speed $(\\sim 2\\times)$. The source code is available at https://github.com/funnyWang-Echoes/EchoSR.",
    "url": "https://arxiv.org/abs/2605.17470"
  },
  {
    "id": "2605.15682",
    "title": "DreamSR: Towards Ultra-High-Resolution Image Super-Resolution via a Receptive-Field Enhanced Diffusion Transformer",
    "published": "2026-05-15",
    "authors": [
      "Qingji Dong",
      "Hang Dong",
      "Mingqin Chen",
      "Rui Zhang",
      "Yitong Wang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [
      "ByteDance"
    ],
    "abstract": "Large-scale pre-trained diffusion models have been extensively adopted for real-world image Super-Resolution because of their powerful generative priors through textual guidance. However, when super-resolving high-resolution images with patch-wise inference strategy, most existing diffusion-based SR methods tend to suffer from over-generation, due to the misalignment between the global prompt from LR image and the incomplete semantic information of local patches during each inference step. On the other hand, most existing methods also failed to generate detailed texture in local patches due to the overemphasis on global generation capabilities in network designs and training strategies. To address this issue, we present DreamSR, a novel SR model that suppresses local over-generation and improves fine-detail synthesis, thereby achieving visually faithful results with ultra-high-quality details. Specifically, we propose a dual-branch MM-ControlNet, where the ControlNet generates local textual feature with patch-level prompts while the pre-trained DiT provides global textual feature with global prompts, thereby mitigating over-generation and ensuring semantic consistency across patches. We also design a comprehensive training strategy with stage-specific data processing pipelines and a Receptive-Field Enhancement strategy, enhancing the model's capability to capture patch information and effectively restore local textures. Extensive experiments demonstrate that DreamSR outperforms state-of-the-art methods, providing high-quality SR results. Code and model are available at https://github.com/jerrydong0219/DreamSR.",
    "url": "https://arxiv.org/abs/2605.15682"
  },
  {
    "id": "2605.14891",
    "title": "Hierarchical Image Tokenization for Multi-Scale Image Super Resolution",
    "published": "2026-05-14",
    "authors": [
      "Isma Hadji",
      "Enrique Sanchez",
      "Adrian Bulat",
      "Brais Martinez",
      "Georgios Tzimiropoulos"
    ],
    "venue": "ICML 2026",
    "comment": "Accepted for publication at ICML 2026. *Joint first authorship (alphabetical order). arXiv admin note: substantial text overlap with arXiv:2506.04990",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [
      "Samsung AI"
    ],
    "abstract": "We introduce a multi-scale Image Super Resolution (ISR) method building on recent advances in Visual Auto-Regressive (VAR) modeling. VAR models break image tokenization into additive, gradually increasing scales, using Residual Quantization (RQ), an approach that aligns perfectly with our target ISR task. Previous works taking advantage of this synergy suffer from two main shortcomings. First, due to the limitations in RQ, they only generate images at a predefined fixed scale, failing to map intermediate outputs to the corresponding image scales. They also rely on large backbones or a large corpus of annotated data to achieve better performance. To address both shortcomings, we introduce two novel components to the VAR training for ISR, aiming at increasing its flexibility and reducing its complexity. In particular, we introduce a) a \\textbf{Hierarchical Image Tokenization (HIT)} approach that progressively represents images at different scales while enforcing token overlap across scales, and b) a \\textbf{Direct Preference Optimization (DPO) regularization term} that, relying solely on the (LR,HR) pair, encourages the transformer to produce the latter over the former. Our proposed HIT acts as a strong inductive bias for the VAR training, resulting in a small model (300M params vs 1B params of VARSR), that achieves state-of-the-art results without external training data, and that delivers multi-scale outputs with a single forward pass.",
    "url": "https://arxiv.org/abs/2605.14891"
  },
  {
    "id": "2605.14166",
    "title": "You Only Landmark Once: Lightweight U-Net Face Super Resolution with YOLO-World Landmark Heatmaps",
    "published": "2026-05-13",
    "authors": [
      "Riccardo Carraro",
      "Anna Briotto",
      "Endi Hysa",
      "Marco Fiorucci",
      "Lamberto Ballan"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted for publication at IEEE AVSS 2026 (Notification date: June 5, 2026)",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Face image super-resolution aims to recover high-resolution facial images from severely degraded inputs. Under extreme upscaling factors, fine facial details are often lost, making accurate reconstruction challenging. Existing methods typically rely on heavy network architectures, adversarial training schemes, or separate alignment networks, increasing model complexity and computational cost. To address these issues, we propose a lightweight U-Net based-architecture designed to reconstructs $128{ \\times }128$ facial images from severely degraded $16{ \\times }16$ inputs, achieving an $8 \\times $ magnification. A key contribution is a novel auxiliary-training-free supervision strategy that leverages heatmaps generated by YOLO-World, an open-vocabulary object detector, to localize key facial features such as eyes, nose, and mouth. These heatmaps are converted into spatial weights to form a heatmap-guided loss that emphasizes reconstruction errors in semantically important regions. Unlike prior methods that require dedicated landmark or alignment networks, our approach directly reuses detector outputs as supervision, maintaining an efficient training and inference pipeline. Experiments on the aligned CelebA dataset demonstrate that the proposed loss consistently improves quantitative metrics and produces sharper, more realistic reconstructions. Overall, our results show that lightweight networks can effectively exploit detection-driven priors for perceptually convincing extreme upscaling, without adversarial training or increased computational cost.",
    "url": "https://arxiv.org/abs/2605.14166"
  },
  {
    "id": "2605.13027",
    "title": "PRISM: Prior Rectification and Uncertainty-Aware Structure Modeling for Diffusion-Based Text Image Super-Resolution",
    "published": "2026-05-13",
    "authors": [
      "Zihang Xu",
      "Xiaoyang Liu",
      "Zheng Chen",
      "Yulun Zhang",
      "Xiaokang Yang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Code is available at https://github.com/faithxuz/PRISM",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Text image super-resolution (Text-SR) requires more than visually plausible detail synthesis: slight errors in stroke topology may alter character identity and break readability. Existing methods improve text fidelity with stronger recognition-based or generative priors, yet they still face two unresolved challenges under severe degradation: the text condition extracted from low-quality inputs can itself be unreliable, and a plausible global prior does not fully determine fine-grained stroke boundaries. We present PRISM, a single-step diffusion-based Text-SR framework that addresses these two challenges through Flow-Matching Prior Rectification (FMPR) and a Structure-guided Uncertainty-aware Residual Encoder (SURE). FMPR constructs a privileged training-time prior from paired low-quality/high-quality latents and learns a flow matching that transports degraded embeddings toward this restoration-oriented prior space, yielding more accurate and reliable global text guidance. SURE further predicts uncertainty-aware structural residuals to selectively absorb reliable local boundary evidence while suppressing ambiguous stroke cues. Together, these components enable explicit global prior rectification and local structure refinement within a single diffusion restoration pass. Experiments on both synthetic and real-world benchmarks show that PRISM achieves state-of-the-art performance with millisecond-level inference. Our dataset and code will be available at https://github.com/faithxuz/PRISM.",
    "url": "https://arxiv.org/abs/2605.13027"
  },
  {
    "id": "2605.12377",
    "title": "Fast Image Super-Resolution via Consistency Rectified Flow",
    "published": "2026-05-12",
    "authors": [
      "Jiaqi Xu",
      "Wenbo Li",
      "Haoze Sun",
      "Fan Li",
      "Zhixin Wang",
      "Long Peng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted by ICCV 2025; Code: https://github.com/jiaqixuac/FlowSR",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion models (DMs) have demonstrated remarkable success in real-world image super-resolution (SR), yet their reliance on time-consuming multi-step sampling largely hinders their practical applications. While recent efforts have introduced few- or single-step solutions, existing methods either inefficiently model the process from noisy input or fail to fully exploit iterative generative priors, compromising the fidelity and quality of the reconstructed images. To address this issue, we propose FlowSR, a novel approach that reformulates the SR problem as a rectified flow from low-resolution (LR) to high-resolution (HR) images. Our method leverages an improved consistency learning strategy to enable high-quality SR in a single step. Specifically, we refine the original consistency distillation process by incorporating HR regularization, ensuring that the learned SR flow not only enforces self-consistency but also converges precisely to the ground-truth HR target. Furthermore, we introduce a fast-slow scheduling strategy, where adjacent timesteps for consistency learning are sampled from two distinct schedulers: a fast scheduler with fewer timesteps to improve efficiency, and a slow scheduler with more timesteps to capture fine-grained texture details. Extensive experiments demonstrate that FlowSR achieves outstanding performance in both efficiency and image quality. Code: \\href{https://github.com/jiaqixuac/FlowSR}{this https URL}.",
    "url": "https://arxiv.org/abs/2605.12377"
  },
  {
    "id": "2605.10470",
    "title": "Adaptive Context Matters: Towards Provable Multi-Modality Guidance for Super-Resolution",
    "published": "2026-05-11",
    "authors": [
      "Jinyi Luo",
      "Minghao Liu",
      "Yifan Li",
      "Zejia Fan",
      "Jiaying Liu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Super-resolution (SR) is a severely ill-posed problem with inherent ambiguity, as widely recognized in both empirical and theoretical studies. Although recent semantic-guided and multi-modal SR methods exploit large models or external priors to enhance semantic alignment, the fusion of heterogeneous modalities remains insufficiently understood in practice and theory. In this work, we provide the first theoretical modeling of multi-modal SR, revealing that prior methods are bottlenecked by sub-optimal modality utilization. Our analysis shows that the generalization risk bound can be improved by strengthening the alignment between modality weights and their effective contributions, while reducing representation complexity. This theoretical insight inspires us to propose the novel Multi-Modal Mixture-of-Experts Super-Resolution framework (M$^3$ESR) that employs generalization-oriented dynamic modality fusion for accurate risk control and modality contribution optimization. In detail, we propose a novel spatially dynamic modality weighting module and a temporally adaptive modality temperature scheduling mechanism, enabling flexible and adaptive spatial-temporal modality weighting for effective risk control. Extensive experiments demonstrate that our M$^3$ESR significantly boosts generalization and semantic consistency performances, which confirms our superiority.",
    "url": "https://arxiv.org/abs/2605.10470"
  },
  {
    "id": "2605.09328",
    "title": "Noise-Started One-Step Real-World Super-Resolution via LR-Conditioned SplitMeanFlow and GAN Refinement",
    "published": "2026-05-10",
    "authors": [
      "Wei Zhu",
      "Kai Zhang",
      "Yu Zheng",
      "Lei Luo",
      "Yong Guo",
      "Jian Yang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Huawei",
      "NJU"
    ],
    "abstract": "Pre-trained text-to-image (T2I) diffusion models have shown strong potential for real-world image super-resolution (Real-ISR), owing to their noise-started generation process that enables realistic texture synthesis and captures the one-to-many nature of super-resolution. However, diffusion-based Real-ISR methods still face a fundamental efficiency-quality trade-off. Multi-step methods generate high-quality results by iteratively denoising random Gaussian noise under LR conditioning, but suffer from slow sampling. Recent one-step methods greatly improve efficiency, yet they typically replace noise-started generation with direct LR-to-HR restoration, which weakens stochasticity and limits realistic detail synthesis. To address this issue, we propose SMFSR, a noise-started one-step Real-ISR framework via LR-conditioned SplitMeanFlow and GAN refinement. SMFSR preserves the random-noise starting point of diffusion models and learns a direct noise-to-HR mapping conditioned on the LR image. To this end, Interval Splitting Consistency distills the multi-step generative trajectory into a single average-velocity prediction, enabling efficient one-step generation. To compensate for the reduced opportunity for progressive refinement, we further introduce a GAN refinement stage, where a DINOv3-based discriminator enhances realistic texture synthesis and variational score distillation aligns the generated outputs with the natural image distribution under a frozen diffusion teacher. Extensive experiments demonstrate that SMFSR achieves state-of-the-art perceptual quality among one-step diffusion-based Real-ISR methods while retaining fast single-step inference.",
    "url": "https://arxiv.org/abs/2605.09328"
  },
  {
    "id": "2605.03399",
    "title": "PODiff: Latent Diffusion in Proper Orthogonal Decomposition Space for Scientific Super-Resolution",
    "published": "2026-05-05",
    "authors": [
      "Onkar Jadhav",
      "Tim French",
      "Matthew Rayson",
      "Nicole L. Jones"
    ],
    "venue": "ICML 2026",
    "comment": "Accepted at ICML 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Pixel-Space/Pre-VAE"
    ],
    "labs": [],
    "abstract": "Probabilistic super-resolution of high-dimensional spatial fields using diffusion models is often computationally prohibitive due to the cost of operating directly in pixel space. We propose PODiff, a structured conditional generative framework that performs diffusion in a fixed, variance-ordered Proper Orthogonal Decomposition (POD) coefficient space, exploiting the orthogonality of POD modes to impose an interpretable, variance-ordered latent geometry. This design enables efficient ensemble generation, preserves dominant spatial structure, and yields spatially interpretable, well-calibrated uncertainty at substantially lower computational cost. We evaluate PODiff on sea surface temperature downscaling over the West Australian coast and on a controlled advection-diffusion benchmark. PODiff achieves reconstruction accuracy comparable to pixel-space diffusion while requiring significantly less memory and producing more reliable uncertainty estimates than deterministic and Monte Carlo Dropout baselines.",
    "url": "https://arxiv.org/abs/2605.03399"
  },
  {
    "id": "2605.08173",
    "title": "CASISR: Circular Arbitrary-Scale Image Super-Resolution",
    "published": "2026-05-05",
    "authors": [
      "Honggui Li",
      "Zhengyang Zhang",
      "Dingtai Li",
      "Sinan Chen",
      "Nahid Md Lokman Hossain",
      "Xinfeng Xu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "The generalization performance (GP) of deep learning-based arbitrary-scale image super-resolution (ASISR) methods is subject to limited training datasets and unlimited testing datasets. It is vitally significant to enhance the GP of the pretrained ASISR models by making full use of the testing samples. The ASISR models usually employ an open-loop architecture from low-resolution (LR) images to super-resolution (SR) images. The degradation model from SR samples to LR samples is known bicubic down-sampling for the classical ASISR, is supposed down-sampling with additive random noise for the blind ASISR, and is learnable for the real-world ASISR. Combining the ASISR and degradation models, it is potentially possible to adopt a closed-loop architecture based on the automatic control theory for strengthening the GP of the ASISR methods. Therefore, this paper proposes a closed-loop architecture, circular ASISR (CASISR), to lift the capability of image reconstruction. A mathematical nonlinear loop equation is established to describe the CASISR, the reasonability of the CASISR is proven by conditional probability theory, and the stability of the CASISR is proven by Taylor series approximation. The first-order and second-order absolute difference images are defined to compare the image reconstruction performance of the ASISR and the CASISR methods. Comprehensive simulation experiments show that the proposed CASISR approach outperforms the eight state-of-the-art ASISR approaches in the quality of image reconstruction. Especially, the proposed CASISR is extraordinarily suitable for fractional SR scale factors and is extremely effective for text and stripe images with drastically changed edges.",
    "url": "https://arxiv.org/abs/2605.08173"
  },
  {
    "id": "2605.01459",
    "title": "SRGAN-CKAN: Expressive Super-Resolution with Nonlinear Functional Operators under Minimal Resources",
    "published": "2026-05-02",
    "authors": [
      "Roberto Isai Navaro-Aviña",
      "Eduardo Said Merin-Martinez",
      "Andres Mendez-Vazquez",
      "Eduardo Rodriguez-Tello"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Single-Image Super-Resolution (SISR) aims to reconstruct a High-Resolution (HR) image from a Low-Resolution (LR) observation, a fundamentally ill-posed problem where high-frequency details are severely degraded at large upscaling factors. Recent advances have been driven by transformer-based architectures and diffusion models improve global context modeling and perceptual quality at the cost of increased computational complexity. In contrast, this work focuses on enhancing the expressivity of local operators under minimal resources. We propose SRGAN--CKAN, a hybrid super-resolution framework that integrates Convolutional Kolmogorov--Arnold Networks (CKAN) into an adversarial learning setting reformulating convolution as a nonlinear patch-based transformation. The proposed operator replaces linear local mappings with spline-based functional representations, allowing expressive modeling of complex local structures and high-frequency textures using minimal hardware resources. Experimental results demonstrate that the proposed approach improves perceptual quality while preserving reconstruction fidelity, achieving a favorable balance between distortion-based and perceptual metrics. These results are obtained under constrained computational settings, highlighting the efficiency of the proposed formulation. Overall, this work introduces a complementary direction to existing approaches by improving the representational power of local transformations, providing an efficient and scalable alternative to globally intensive architectures.",
    "url": "https://arxiv.org/abs/2605.01459"
  },
  {
    "id": "2604.26244",
    "title": "MetaSR: Content-Adaptive Metadata Orchestration for Generative Super-Resolution",
    "published": "2026-04-29",
    "authors": [
      "Jiaqi Guo",
      "Mingzhen Li",
      "Haohong Wang",
      "Aggelos K. Katsaggelos"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "We study generative super-resolution (SR) in real-world scenarios where content and degradations vary across domains, genres, and segments. For example, images and videos may alternate between text overlays, fast motion, smooth cartoons, and low-light faces, each benefiting from different forms of side information. Existing metadata-guided SR methods typically use a fixed conditioning design, which is suboptimal when useful cues are content dependent and transmission budgets are limited. We propose MetaSR, a Diffusion Transformer (DiT)-based framework that selects and injects task-relevant metadata to guide SR under resource constraints. Specifically, we use the DiT's own VAE and transformer backbone to fuse heterogeneous metadata, and adopt an efficient distillation strategy that enables one-step diffusion inference. Experiments across diverse content buckets and degradation regimes show that MetaSR outperforms reference solutions by up to 1.0~dB PSNR while achieving up to 50\\% transmission bitrate saving at matched quality. We assess these gains under a rate--distortion optimization (RDO) framework that jointly accounts for sender-side bitrate and receiver/display quality metrics (e.g., PSNR and SSIM).",
    "url": "https://arxiv.org/abs/2604.26244"
  },
  {
    "id": "2604.25457",
    "title": "GramSR: Visual Feature Conditioning for Diffusion-Based Super-Resolution",
    "published": "2026-04-28",
    "authors": [
      "Fabio D'Oronzio",
      "Federico Putamorsi",
      "Leonardo Zini",
      "Marcella Cornia",
      "Lorenzo Baraldi"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted at the 28th International Conference on Pattern Recognition",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Despite recent advances, single-image super-resolution (SR) remains challenging, especially in real-world scenarios with complex degradations. Diffusion-based SR methods, particularly those built on Stable Diffusion, leverage strong generative priors but commonly rely on text conditioning derived from semantic captioning. Such textual descriptions provide only high-level semantics and lack the spatially aligned visual information required for faithful restoration, leading to a representation gap between abstract semantics and spatially aligned visual details. To address this limitation, we propose GramSR, a one-step diffusion-based SR framework that replaces text conditioning with dense visual features extracted from the low-resolution input using a pre-trained DINOv3 encoder. GramSR adopts a three-stage LoRA architecture, where pixel-level, semantic-level, and texture-level LoRA modules are trained sequentially. The pixel-level module focuses on degradation removal using $\\ell_2$ loss, the semantic-level module enhances perceptual details via LPIPS and CSD losses, and the texture-level module enforces feature correlation consistency through a Gram matrix loss computed from DINOv3 features. At inference, independent guidance scales enable flexible control over degradation removal, semantic enhancement, and texture preservation. Extensive experiments on standard SR benchmarks demonstrate that GramSR consistently outperforms existing one-step diffusion-based methods, achieving superior structural fidelity and texture realism. The code for this work is available at: https://github.com/aimagelab/GramSR.",
    "url": "https://arxiv.org/abs/2604.25457"
  },
  {
    "id": "2604.24136",
    "title": "Bridging Restoration and Generation in One-step Diffusion for Real-World Image Super-Resolution",
    "published": "2026-04-27",
    "authors": [
      "Shyang-En Weng",
      "Yi-Cheng Liao",
      "Yu-Syuan Xu",
      "Chia-Hung Yuan",
      "Wei-Chen Chiu",
      "Ching-Chun Huang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Pretrained diffusion models have revolutionized real-world image super-resolution (Real-ISR), but their iterative sampling is computationally prohibitive, driving efforts to distill it into a single step. General one-step methods fine-tune the generative prior into a deterministic mapping, restoring efficiency but discarding its stochastic nature. Conversely, recent attempts re-engage generation by shifting the timestep or injecting random noise, adjusting either the position or the state while the other stays fixed. Because only one side is controlled, the two align at isolated preset timesteps but drift apart once steered, leaving generation unstable. To address this, we present one-step diffusion via Inversion and Degradation-aware Sampling for Real-ISR (IDaS-SR), a one-step framework that bridges deterministic restoration and stochastic generation. At its core, Manifold Anchoring grounds the low-quality latent on the pretrained trajectory through two operations jointly estimated by the Manifold Inversion Noise Estimator (MINE): positioning declares where the latent lies and how it deviates from the clean state, while inversion aligns the latent to the declared position. Upon the anchor, CHARIOT reintroduces controlled stochasticity by jointly rescheduling the trajectory and interpolating the noise, enabling a single scalar to smoothly navigate the fidelity-realism trade-off. Extensive experiments demonstrate that IDaS-SR effectively unleashes the generative prior, achieving state-of-the-art performance under explicit control in a single inference step.",
    "url": "https://arxiv.org/abs/2604.24136"
  },
  {
    "id": "2604.23508",
    "title": "BurstGP: Enhancing Raw Burst Image Super Resolution with Generative Priors",
    "published": "2026-04-26",
    "authors": [
      "Dong Huo",
      "Tristan Aumentado-Armstrong",
      "Samrudhdhi B. Rangrej",
      "Maitreya Suin",
      "Angela Ning Ye",
      "Zhiming Hu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "37 pages, 13 figures",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Samsung AI"
    ],
    "abstract": "Burst image super resolution (BISR) aims to construct a single high-resolution (HR) image by aggregating information from multiple low-resolution (LR) frames, relying on temporal redundancy and spatial coherence across the burst. While conventional methods achieve impressive results, they often struggle with complex textures and oversmoothing. Diffusion models, particularly those pretrained on high-quality data, have shown remarkable capability in generating realistic details for image and video super-resolution. However, their potential remains largely under-explored in BISR, where existing approaches typically rely on task-specific diffusion models trained from scratch and operate on single-frame reconstructions. In this work, we propose BurstGP, a novel diffusion-based solution for BISR, which leverages generative priors of recent foundation models to overcome these issues. In particular, we build a multiframe-aware diffusion model on top of a conventional BISR approach, which boosts image quality with minimal loss to fidelity. Further, we introduce (i) a novel degradation-aware conditioning mechanism, which controls synthesis of fine details based on the estimated degradation in the input, and (ii) a robust sRGB-to-lRGB inverter, enabling us to utilize generative multiframe (video) sRGB priors, while operating with raw input and lRGB output images. Empirically, we demonstrate that BurstGP outperforms the existing state of the art, both quantitatively (especially with respect to perceptual metrics, including MUSIQ and LPIPS) and qualitatively. In particular, our proposed method excels at recovering richer textures and finer structural details, highlighting the potential of video priors for BISR over traditional methods.",
    "url": "https://arxiv.org/abs/2604.23508"
  },
  {
    "id": "2604.23268",
    "title": "LatentBurst: A Fast and Efficient Multi Frame Super-Resolution for Hexadeca-Bayer Pattern CIS images",
    "published": "2026-04-25",
    "authors": [
      "Sangwook Baek",
      "Vin Van Duong",
      "Karam Park",
      "Pilkyu Park"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "This paper introduces a novel multi frame super-resolution network (MFSR) for burst hexadeca Bayer pattern Contact Image Sensor (CIS) images, which includes demosaicing, denoising, multi-frame fusion, and super-resolution. Designing a high-quality reconstruction network poses several challenges as follows: 1) Unlike the Bayer color filter array (CFA) pattern, it is hard to interpolate hexadeca-Bayer pattern since the pixel distance between the same color groups increases; 2) Due to large object motion and camera movements, the final fusion result usually suffers the misalignment resulting a blurry image or ghosting artifacts; 3) The proposed network should be fast and efficient enough to operate in real-time on mobile devices. To overcome these challenges, we propose a novel network, called LatentBurst, which contains: 1) a pyramid align and fusion approach in latent feature to deal with large motion scenario; 2) an efficient UNet-based structure which can run efficiently on mobile device; 3) fine-tuned optical flow estimation and two-step knowledge distillation to reduce domain-gap more effectively. Experimental results in various scenarios demonstrate the effectiveness of our proposed method compared with other state-of-the-art methods.",
    "url": "https://arxiv.org/abs/2604.23268"
  },
  {
    "id": "2604.21810",
    "title": "Multiscale Super Resolution without Image Priors",
    "published": "2026-04-23",
    "authors": [
      "Daniel Fu",
      "Gabby Litterio",
      "Pedro Felzenszwalb",
      "Rashid Zia"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "We address the ambiguities in the super-resolution problem under translation. We demonstrate that combinations of low-resolution images at different scales can be used to make the super-resolution problem well posed. Such differences in scale can be achieved using sensors with different pixel sizes (as demonstrated here) or by varying the effective pixel size through changes in optical magnification (e.g., using a zoom lens). We show that images acquired with pairwise coprime pixel sizes lead to a system with a stable inverse, and furthermore, that super-resolution images can be reconstructed efficiently using Fourier domain techniques or iterative least squares methods. Our mathematical analysis provides an expression for the expected error of the least squares reconstruction for large signals assuming i.i.d. noise that elucidates the noise-resolution tradeoff. These results are validated through both one- and two-dimensional experiments that leverage charge-coupled device (CCD) hardware binning to explore reconstructions over a large range of effective pixel sizes. Finally, two-dimensional reconstructions for a series of targets are used to demonstrate the advantages of multiscale super-resolution, and implications of these results for common imaging systems are discussed.",
    "url": "https://arxiv.org/abs/2604.21810"
  },
  {
    "id": "2604.21450",
    "title": "VARestorer: One-Step VAR Distillation for Real-World Image Super-Resolution",
    "published": "2026-04-23",
    "authors": [
      "Yixuan Zhu",
      "Shilin Ma",
      "Haolin Wang",
      "Ao Li",
      "Yanzhe Jing",
      "Yansong Tang"
    ],
    "venue": "ICLR 2026",
    "comment": "Accepted in ICLR 2026. Code is available at https://github.com/EternalEvan/VARestorer",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Recent advancements in visual autoregressive models (VAR) have demonstrated their effectiveness in image generation, highlighting their potential for real-world image super-resolution (Real-ISR). However, adapting VAR for ISR presents critical challenges. The next-scale prediction mechanism, constrained by causal attention, fails to fully exploit global low-quality (LQ) context, resulting in blurry and inconsistent high-quality (HQ) outputs. Additionally, error accumulation in the iterative prediction severely degrades coherence in ISR task. To address these issues, we propose VARestorer, a simple yet effective distillation framework that transforms a pre-trained text-to-image VAR model into a one-step ISR model. By leveraging distribution matching, our method eliminates the need for iterative refinement, significantly reducing error propagation and inference time. Furthermore, we introduce pyramid image conditioning with cross-scale attention, which enables bidirectional scale-wise interactions and fully utilizes the input image information while adapting to the autoregressive mechanism. This prevents later LQ tokens from being overlooked in the transformer. By fine-tuning only 1.2\\% of the model parameters through parameter-efficient adapters, our method maintains the expressive power of the original VAR model while significantly enhancing efficiency. Extensive experiments show that VARestorer achieves state-of-the-art performance with 72.32 MUSIQ and 0.7669 CLIPIQA on DIV2K dataset, while accelerating inference by 10 times compared to conventional VAR inference.",
    "url": "https://arxiv.org/abs/2604.21450"
  },
  {
    "id": "2604.20291",
    "title": "Efficient INT8 Single-Image Super-Resolution via Deployment-Aware Quantization and Teacher-Guided Training",
    "published": "2026-04-22",
    "authors": [
      "Pham Phuong Nam Nguyen",
      "Nam Tien Le",
      "Thi Kim Trang Vo",
      "Nhu Tinh Anh Nguyen"
    ],
    "venue": "CVPR 2026",
    "comment": "10 pages, 4 figures. Accepted at the Mobile AI (MAI) 2026 Workshop at CVPR 2026",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Efficient single-image super-resolution (SISR) requires balancing reconstruction fidelity, model compactness, and robustness under low-bit deployment, which is especially challenging for x3 SR. We present a deployment-oriented quantized SISR framework based on an extract-refine-upsample design. The student performs most computation in the low-resolution space and uses a lightweight re-parameterizable backbone with PixelShuffle reconstruction, yielding a compact inference graph. To improve quality without significantly increasing complexity, we adopt a three-stage training pipeline: Stage 1 learns a basic reconstruction mapping with spatial supervision; Stage 2 refines fidelity using Charbonnier loss, DCT-domain supervision, and confidence-weighted output-level distillation from a Mamba-based teacher; and Stage 3 applies quantization-aware training directly on the fused deploy graph. We further use weight clipping and BatchNorm recalibration to improve quantization stability. On the MAI 2026 Quantized 4K Image Super-Resolution Challenge test set, our final AIO MAI submission achieves 29.79 dB PSNR and 0.8634 SSIM, obtaining a final score of 1.8 under the target mobile INT8 deployment setting. Ablation on Stage 3 optimization shows that teacher-guided supervision improves the dynamic INT8 TFLite reconstruction from 29.91 dB/0.853 to 30.0003 dB/0.856, while the fixed-shape deployable INT8 TFLite artifact attains 30.006 dB/0.857.",
    "url": "https://arxiv.org/abs/2604.20291"
  },
  {
    "id": "2604.19238",
    "title": "Allo{SR}$^2$: Rectifying One-Step Super-Resolution to Stay Real via Allomorphic Generative Flows",
    "published": "2026-04-21",
    "authors": [
      "Zihan Wang",
      "Xudong Huang",
      "Junbo Qiao",
      "Wei Li",
      "Jie Hu",
      "Xinghao Chen"
    ],
    "venue": "ECCV 2026",
    "comment": "Accepted to ECCV 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Huawei"
    ],
    "abstract": "Real-world image super-resolution (Real-SR) has been revolutionized by leveraging the powerful generative priors from Diffusion Models (DMs) and Flow Matching (FM). However, existing one-step methods typically replace Gaussian noise with degraded low-resolution (LR) latents at initialization, introducing a substantial distribution shift that further leads to trajectory deviation and prior collapse under extreme acceleration. To overcome these limitations, we propose Allo{SR}$^2$, a novel FM-based framework that rectifies one-step SR flows via allomorphic generative flows to maintain high-fidelity generative realism. Specifically, we utilize SNR-Guided Trajectory Initialization to identify a statistically aligned intermediate state along the pre-trained path to integrate LR representations into the generative flow. To ensure a stable, low-curvature path for one-step inference, we propose Flow-Anchored Trajectory Consistency (FATC), which explicitly regularizes the velocity field of the underlying probability flow. Furthermore, we develop Allomorphic Trajectory Matching (ATM), a self-adversarial distillation strategy that jointly models the SR flow and the generative flow within a unified velocity field, enabling one-step Real-SR while preserving the generative prior. Extensive experiments on both synthetic and real-world benchmarks demonstrate that Allo{SR}$^2$ achieves state-of-the-art performance in one-step Real-SR, offering a superior balance between fidelity and realism while maintaining extreme efficiency.",
    "url": "https://arxiv.org/abs/2604.19238"
  },
  {
    "id": "2604.17306",
    "title": "The First Challenge on Mobile Real-World Image Super-Resolution at NTIRE 2026: Benchmark Results and Method Overview",
    "published": "2026-04-19",
    "authors": [
      "Jiatong Li",
      "Zheng Chen",
      "Kai Liu",
      "Jingkai Wang",
      "Zihan Zhou",
      "Xiaoyang Liu"
    ],
    "venue": "NTIRE 2026",
    "comment": "NTIRE 2026 webpage: https://cvlai.net/ntire/2026/. Code: https://github.com/jiatongli2024/NTIRE2026_Mobile_RealWorld_ImageSR",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "This paper provides a review of the NTIRE 2026 challenge on mobile real-world image super-resolution, highlighting the proposed solutions and the resulting outcomes. The challenge aims to recover high-resolution (HR) images from low-resolution (LR) counterparts generated through unknown degradations with a x4 scaling factor while ensuring the models remain executable on mobile devices. The objective is to develop effective and efficient network designs or solutions that achieve state-of-the-art real-world image super-resolution performance. The track of the challenge evaluates performance using a weighted combination of image quality assessment (IQA) score and speedup ratios. The competition attracted 108 registrants, with 16 teams achieving a valid score in the final ranking. This collaborative effort advances the performance of mobile real-world image super-resolution while offering an in-depth overview of the latest trends in the field.",
    "url": "https://arxiv.org/abs/2604.17306"
  },
  {
    "id": "2604.14558",
    "title": "The Fourth Challenge on Image Super-Resolution ($\\times$4) at NTIRE 2026: Benchmark Results and Method Overview",
    "published": "2026-04-16",
    "authors": [
      "Zheng Chen",
      "Kai Liu",
      "Jingkai Wang",
      "Xianglong Yan",
      "Jianze Li",
      "Ziqing Zhang"
    ],
    "venue": "NTIRE 2026",
    "comment": "NTIRE 2026 webpage: https://cvlai.net/ntire/2026. Code: https://github.com/zhengchen1999/NTIRE2026_ImageSR_x4",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "This paper presents the NTIRE 2026 image super-resolution ($\\times$4) challenge, one of the associated competitions of the NTIRE 2026 Workshop at CVPR 2026. The challenge aims to reconstruct high-resolution (HR) images from low-resolution (LR) inputs generated through bicubic downsampling with a $\\times$4 scaling factor. The objective is to develop effective super-resolution solutions and analyze recent advances in the field. To reflect the evolving objectives of image super-resolution, the challenge includes two tracks: (1) a restoration track, which emphasizes pixel-wise fidelity and ranks submissions based on PSNR; and (2) a perceptual track, which focuses on visual realism and evaluates results using a perceptual score. A total of 194 participants registered for the challenge, with 31 teams submitting valid entries. This report summarizes the challenge design, datasets, evaluation protocol, main results, and methods of participating teams. The challenge provides a unified benchmark and offers insights into current progress and future directions in image super-resolution.",
    "url": "https://arxiv.org/abs/2604.14558"
  },
  {
    "id": "2604.11564",
    "title": "Training-Free Model Ensemble for Single-Image Super-Resolution via Strong-Branch Compensation",
    "published": "2026-04-13",
    "authors": [
      "Gengjia Chang",
      "Xining Ge",
      "Weijun Yuan",
      "Zhan Li",
      "Qiurong Song",
      "Luen Zhu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Single-image super-resolution has progressed from deep convolutional baselines to stronger Transformer and state-space architectures, yet the corresponding performance gains typically come with higher training cost, longer engineering iteration, and heavier deployment burden. In many practical settings, multiple pretrained models with partially complementary behaviors are already available, and the binding constraint is no longer architectural capacity but how effectively their outputs can be combined without additional training. Rather than pursuing further architectural redesign, this paper proposes a training-free output-level ensemble framework. A dual-branch pipeline is constructed in which a Hybrid attention network with TLC inference provides stable main reconstruction, while a MambaIRv2 branch with geometric self-ensemble supplies strong compensation for high-frequency detail recovery. The two branches process the same low-resolution input independently and are fused in the image space via a lightweight weighted combination, without updating any model parameters or introducing an additional trainable module. As our solution to the NTIRE 2026 Image Super-Resolution ($\\times 4$) Challenge, the proposed design consistently improves over the base branch and slightly exceeds the pure strong branch in PSNR at the best operating point under a unified DIV2K bicubic $\\times 4$ evaluation protocol. Ablation studies confirm that output-level compensation provides a low-overhead and practically accessible upgrade path for existing super-resolution systems.",
    "url": "https://arxiv.org/abs/2604.11564"
  },
  {
    "id": "2604.11470",
    "title": "Degradation-Aware and Structure-Preserving Diffusion for Real-World Image Super-Resolution",
    "published": "2026-04-13",
    "authors": [
      "Yang Ji",
      "Zonghao Chen",
      "Zhihao Xue",
      "Junqin Hu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world image super-resolution is particularly challenging for diffusion models because real degradations are complex, heterogeneous, and rarely modeled explicitly. We propose a degradation-aware and structure-preserving diffusion framework for real-world SR. Specifically, we introduce Degradation-aware Token Injection, which encodes lightweight degradation statistics from low-resolution inputs and fuses them with semantic conditioning features, enabling explicit degradation-aware restoration. We further propose Spatially Asymmetric Noise Injection, which modulates diffusion noise with local edge strength to better preserve structural regions during training. Both modules are lightweight add-ons to the adopted diffusion SR framework, requiring only minor modifications to the conditioning pipeline. Experiments on DIV2K and RealSR show that our method delivers competitive no-reference perceptual quality and visually more realistic restoration results than recent baselines, while maintaining a favorable perception--distortion trade-off. Ablations confirm the effectiveness of each module and their complementary gains when combined. The code and model are publicly available at https://github.com/jiyang0315/DASP-SR.git.",
    "url": "https://arxiv.org/abs/2604.11470"
  },
  {
    "id": "2604.07994",
    "title": "SAT: Selective Aggregation Transformer for Image Super-Resolution",
    "published": "2026-04-09",
    "authors": [
      "Dinh Phu Tran",
      "Thao Do",
      "Saad Wazir",
      "Seongah Kim",
      "Seon Kwon Kim",
      "Daeyoung Kim"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR2026 (Findings Track)",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Transformer-based approaches have revolutionized image super-resolution by modeling long-range dependencies. However, the quadratic computational complexity of vanilla self-attention mechanisms poses significant challenges, often leading to compromises between efficiency and global context exploitation. Recent window-based attention methods mitigate this by localizing computations, but they often yield restricted receptive fields. To mitigate these limitations, we propose Selective Aggregation Transformer (SAT). This novel transformer efficiently captures long-range dependencies, leading to an enlarged model receptive field by selectively aggregating key-value matrices (reducing the number of tokens by 97\\%) via our Density-driven Token Aggregation algorithm while maintaining the full resolution of the query matrix. This design significantly reduces computational costs, resulting in lower complexity and enabling scalable global interactions without compromising reconstruction fidelity. SAT identifies and represents each cluster with a single aggregation token, utilizing density and isolation metrics to ensure that critical high-frequency details are preserved. Experimental results demonstrate that SAT outperforms the state-of-the-art method PFT by up to 0.22dB, while the total number of FLOPs can be reduced by up to 27\\%.",
    "url": "https://arxiv.org/abs/2604.07994"
  },
  {
    "id": "2604.07000",
    "title": "IQ-LUT: interpolated and quantized LUT for efficient image super-resolution",
    "published": "2026-04-08",
    "authors": [
      "Yuxuan Zhang",
      "Zhikai Dong",
      "Xinning Chai",
      "Xiangyun Zhou",
      "Yi Xu",
      "Zhengxue Cheng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Lookup table (LUT) methods demonstrate considerable potential in accelerating image super-resolution inference. However, pursuing higher image quality through larger receptive fields and bit-depth triggers exponential growth in the LUT's index space, creating a storage bottleneck that limits deployment on resource-constrained devices. We introduce IQ-LUT, which achieves a reduction in LUT size while simultaneously enhancing super-resolution quality. First, we integrate interpolation and quantization into the single-input, multiple-output ECNN, which dramatically reduces the index space and thereby the overall LUT size. Second, the integration of residual learning mitigates the dependence on LUT bit-depth, which facilitates training stability and prioritizes the reconstruction of fine-grained details for superior visual quality. Finally, guided by knowledge distillation, our non-uniform quantization process optimizes the quantization levels, thereby reducing storage while also compensating for quantization loss. Extensive benchmarking demonstrates our approach substantially reduces storage costs (by up to 50x compared to ECNN) while achieving superior super-resolution quality.",
    "url": "https://arxiv.org/abs/2604.07000"
  },
  {
    "id": "2604.06816",
    "title": "Enhanced Self-Supervised Multi-Image Super-Resolution for Camera Array Images",
    "published": "2026-04-08",
    "authors": [
      "Yating Chen",
      "Feng Huang",
      "Xianyu Wu",
      "Jing Wu",
      "Ying Shen"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Conventional multi-image super-resolution (MISR) methods, such as burst and video SR, rely on sequential frames from a single camera. Consequently, they suffer from complex image degradation and severe occlusion, increasing the difficulty of accurate image restoration. In contrast, multi-aperture camera-array imaging captures spatially distributed views with sampling offsets forming a stable disk-like distribution, which enhances the non-redundancy of observed data. Existing MISR algorithms fail to fully exploit these unique properties. Supervised MISR methods tend to overfit the degradation patterns in training data, and current self-supervised learning (SSL) techniques struggle to recover fine-grained details. To address these issues, this paper thoroughly investigates the strengths, limitations and applicability boundaries of multi-image-to-single-image (Multi-to-Single) and multi-image-to-multi-image (Multi-to-Multi) SSL methods. We propose the Multi-to-Single-Guided Multi-to-Multi SSL framework that combines the advantages of Multi-to-Single and Multi-to-Multi to generate visually appealing and high-fidelity images rich in texture details. The Multi-to-Single-Guided Multi-to-Multi SSL framework provides a new paradigm for integrating deep neural network with classical physics-based variational methods. To enhance the ability of MISR network to recover high-frequency details from aliased artifacts, this paper proposes a novel camera-array SR network called dual Transformer suitable for SSL. Experiments on synthetic and real-world datasets demonstrate the superiority of the proposed method.",
    "url": "https://arxiv.org/abs/2604.06816"
  },
  {
    "id": "2604.03225",
    "title": "VOSR: A Vision-Only Generative Model for Image Super-Resolution",
    "published": "2026-04-03",
    "authors": [
      "Rongyuan Wu",
      "Lingchen Sun",
      "Zhengqiang Zhang",
      "Xiangtao Kong",
      "Jixin Zhao",
      "Shihao Wang"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted by CVPR2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "OPPO",
      "PolyU"
    ],
    "abstract": "Most of the recent generative image super-resolution (SR) methods rely on adapting large text-to-image (T2I) diffusion models pretrained on web-scale text-image data. While effective, this paradigm starts from a generic T2I generator, despite that SR is fundamentally a low-resolution (LR) input-conditioned image restoration task. In this work, we investigate whether an SR model trained purely on visual data can rival T2I-based ones. To this end, we propose VOSR, a Vision-Only generative framework for SR. We first extract semantically rich and spatially grounded features from the LR input using a pretrained vision encoder as visual semantic guidance. We then revisit classifier-free guidance for training generative models and show that the standard unconditional branch is ill-suited to restoration models trained from scratch. We therefore replace it with a restoration-oriented guidance strategy that preserves weak LR anchors. Built upon these designs, we first train a multi-step VOSR model from scratch and then distill it into a one-step model for efficient inference. VOSR requires less than one-tenth of the training cost of representative T2I-based SR methods, yet in both multi-step and one-step settings, it achieves competitive or even better perceptual quality and efficiency, while producing more faithful structures with fewer hallucinations on both synthetic and real-world benchmarks. Our results, for the first time, show that high-quality generative SR can be achieved without multimodal pretraining. The code and models can be found at https://github.com/cswry/VOSR.",
    "url": "https://arxiv.org/abs/2604.03225"
  },
  {
    "id": "2604.03198",
    "title": "The Eleventh NTIRE 2026 Efficient Super-Resolution Challenge Report",
    "published": "2026-04-03",
    "authors": [
      "Bin Ren",
      "Hang Guo",
      "Yan Shu",
      "Jiaqi Ma",
      "Ziteng Cui",
      "Shuhong Liu"
    ],
    "venue": "CVPR 2026",
    "comment": "CVPR 2026 NTIRE Workshop Paper, Efficient Super Resolution Technical Report",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "This paper reviews the NTIRE 2026 challenge on efficient single-image super-resolution with a focus on the proposed solutions and results. The aim of this challenge is to devise a network that reduces one or several aspects, such as runtime, parameters, and FLOPs, while maintaining PSNR of around 26.90 dB on the DIV2K_LSDIR_valid dataset, and 26.99 dB on the DIV2K_LSDIR_test dataset. The challenge had 95 registered participants, and 15 teams made valid submissions. They gauge the state-of-the-art results for efficient single-image super-resolution.",
    "url": "https://arxiv.org/abs/2604.03198"
  },
  {
    "id": "2603.27301",
    "title": "Dual-Path Learning based on Frequency Structural Decoupling and Regional-Aware Fusion for Low-Light Image Super-Resolution",
    "published": "2026-03-28",
    "authors": [
      "Ji-Xuan He",
      "Jia-Cheng Zhao",
      "Feng-Qi Cui",
      "Jinyang Huang",
      "Yang Liu",
      "Sirui Zhao"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Low-light image super-resolution (LLISR) is essential for restoring fine visual details and perceptual quality under insufficient illumination conditions with ubiquitous low-resolution devices. Although pioneer methods achieve high performance on single tasks, they solve both tasks in a serial manner, which inevitably leads to artifact amplification, texture suppression, and structural degradation. To address this, we propose Decoupling then Perceive (DTP), a novel frequency-aware framework that explicitly separates luminance and texture into semantically independent components, enabling specialized modeling and coherent reconstruction. Specifically, to adaptively separate the input into low-frequency luminance and high-frequency texture subspaces, we propose a Frequency-aware Structural Decoupling (FSD) mechanism, which lays a solid foundation for targeted representation learning and reconstruction. Based on the decoupled representation, a Semantics-specific Dual-path Representation (SDR) learning strategy that performs targeted enhancement and reconstruction for each frequency component is further designed, facilitating robust luminance adjustment and fine-grained texture recovery. To promote structural consistency and perceptual alignment in the reconstructed output, building upon this dual-path modeling, we further introduce a Cross-frequency Semantic Recomposition (CSR) module that selectively integrates the decoupled representations. Extensive experiments on the most widely used LLISR benchmarks demonstrate the superiority of our DTP framework, improving $+$1.6\\% PSNR, $+$9.6\\% SSIM, and $-$48\\% LPIPS compared to the most state-of-the-art (SOTA) algorithm. Codes are released at https://github.com/JXVision/DTP.",
    "url": "https://arxiv.org/abs/2603.27301"
  },
  {
    "id": "2603.24240",
    "title": "InstanceRSR: Real-World Super-Resolution via Instance-Aware Representation Alignment",
    "published": "2026-03-25",
    "authors": [
      "Zixin Guo",
      "Kai Zhao",
      "Luyan Zhang"
    ],
    "venue": "ICASSP 2026",
    "comment": "4 pages, 4 figures, 2 tables. Accepted by ICASSP 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Existing real-world super-resolution (RSR) methods based on generative priors have achieved remarkable progress in producing high-quality and globally consistent reconstructions. However, they often struggle to recover fine-grained details of diverse object instances in complex real-world scenes. This limitation primarily arises because commonly adopted denoising losses (e.g., MSE) inherently favor global consistency while neglecting instance-level perception and restoration. To address this issue, we propose InstanceRSR, a novel RSR framework that jointly models semantic information and introduces instance-level feature alignment. Specifically, we employ low-resolution (LR) images as global consistency guidance while jointly modeling image data and semantic segmentation maps to enforce semantic relevance during sampling. Moreover, we design an instance representation learning module to align the diffusion latent space with the instance latent space, enabling instance-aware feature alignment, and further incorporate a scale alignment mechanism to enhance fine-grained perception and detail recovery. Benefiting from these designs, our approach not only generates photorealistic details but also preserves semantic consistency at the instance level. Extensive experiments on multiple real-world benchmarks demonstrate that InstanceRSR significantly outperforms existing methods in both quantitative metrics and visual quality, achieving new state-of-the-art (SOTA) performance.",
    "url": "https://arxiv.org/abs/2603.24240"
  },
  {
    "id": "2603.24198",
    "title": "RefReward-SR: LR-Conditioned Reward Modeling for Preference-Aligned Super-Resolution",
    "published": "2026-03-25",
    "authors": [
      "Yushuai Song",
      "Weize Quan",
      "Weining Wang",
      "Jiahui Sun",
      "Jing Liu",
      "Meng Li"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Recent advances in generative super-resolution (SR) have greatly improved visual realism, yet existing evaluation and optimization frameworks remain misaligned with human perception. Full-Reference and No-Reference metrics often fail to reflect perceptual preference, either penalizing semantically plausible details due to pixel misalignment or favoring visually sharp but inconsistent artifacts. Moreover, most SR methods rely on ground-truth (GT)-dependent distribution matching, which does not necessarily correspond to human judgments. In this work, we propose RefReward-SR, a low-resolution (LR) reference-aware reward model for preference-aligned SR. Instead of relying on GT supervision or NR evaluation, RefReward-SR assesses high-resolution (HR) reconstructions conditioned on their LR inputs, treating the LR image as a semantic anchor. Leveraging the visual-linguistic priors of a Multimodal Large Language Models (MLLM), it evaluates semantic consistency and plausibility in a reasoning-aware manner. To support this paradigm, we construct RefSR-18K, the first large-scale LR-conditioned preference dataset for SR, providing pairwise rankings based on LR-HR consistency and HR naturalness. We fine-tune the MLLM with Group Relative Policy Optimization (GRPO) using LR-conditioned ranking rewards, and further integrate GRPO into SR model training with RefReward-SR as the core reward signal for preference-aligned generation. Extensive experiments show that our framework achieves substantially better alignment with human judgments, producing reconstructions that preserve semantic consistency while enhancing perceptual plausibility and visual naturalness. Code, models, and datasets will be released upon paper acceptance.",
    "url": "https://arxiv.org/abs/2603.24198"
  },
  {
    "id": "2603.21045",
    "title": "LPNSR: Learnable Noise Prediction for Diffusion-Based Image Super-Resolution",
    "published": "2026-03-22",
    "authors": [
      "Shuwei Huang",
      "Shizhuo Liu",
      "Zijun Wei"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Diffusion-based image super-resolution (SR) aims to reconstruct high-resolution (HR) images from low-resolution (LR) observations. A key property of diffusion models is that, once the starting point of the reverse chain and the denoising network are fixed, the quality of the generated image is dictated by the noise maps sampled at the intermediate steps, which are drawn from an unconstrained standard Gaussian distribution in conventional pipelines. This property raises a natural question: does there exist a noise sampling distribution better than the standard Gaussian that improves the quality of the generated images? To this end, we use a parameterized deep neural network to predict the mean and the variance of the Gaussian noise sampling distribution at each intermediate step, and design two training schemes, one supervised by the quality of the final generated image and the other by aligning each reverse step with the forward posterior. Experiments show that, compared with the standard Gaussian distribution, the learnable noise sampling distribution improves the quality of the generated images. The source code of our method can be found at https://github.com/Faze-Hsw/LPNSR.",
    "url": "https://arxiv.org/abs/2603.21045"
  },
  {
    "id": "2603.20690",
    "title": "MFSR: MeanFlow Distillation for One Step Real-World Image Super Resolution",
    "published": "2026-03-21",
    "authors": [
      "Ruiqing Wang",
      "Kai Zhang",
      "Yuanzhi Zhu",
      "Hanshu Yan",
      "Shilin Lu",
      "Jian Yang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "NJU"
    ],
    "abstract": "Diffusion- and flow-based models have advanced Real-world Image Super-Resolution (Real-ISR), but their multi-step sampling makes inference slow and hard to deploy. One-step distillation alleviates the cost, yet often degrades restoration quality and removes the option to refine with more steps. We present Mean Flows for Super-Resolution (MFSR), a new distillation framework that produces photorealistic results in a single step while still allowing an optional few-step path for further improvement. Our approach uses MeanFlow as the learning target, enabling the student to approximate the average velocity between arbitrary states of the Probability Flow ODE (PF-ODE) and effectively capture the teacher's dynamics without explicit rollouts. To better leverage pretrained generative priors, we additionally improve original MeanFlow's Classifier-Free Guidance (CFG) formulation with teacher CFG distillation strategy, which enhances restoration capability and preserves fine details. Experiments on both synthetic and real-world benchmarks demonstrate that MFSR achieves efficient, flexible, and high-quality super-resolution, delivering results on par with or even better than multi-step teachers while requiring much lower computational cost.",
    "url": "https://arxiv.org/abs/2603.20690"
  },
  {
    "id": "2603.19187",
    "title": "GenMFSR: Generative Multi-Frame Image Restoration and Super-Resolution",
    "published": "2026-03-19",
    "authors": [
      "Harshana Weligampola",
      "Joshua Peter Ebenezer",
      "Weidi Liu",
      "Abhinau K. Venkataramanan",
      "Sreenithy Chandran",
      "Seok-Jun Lee"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Camera pipelines receive raw Bayer-format frames that need to be denoised, demosaiced, and often super-resolved. Multiple frames are captured to utilize natural hand tremors and enhance resolution. Multi-frame super-resolution is therefore a fundamental problem in camera pipelines. Existing adversarial methods are constrained by the quality of ground truth. We propose GenMFSR, the first Generative Multi-Frame Raw-to-RGB Super Resolution pipeline, that incorporates image priors from foundation models to obtain sub-pixel information for camera ISP applications. GenMFSR can align multiple raw frames, unlike existing single-frame super-resolution methods, and we propose a loss term that restricts generation to high-frequency regions in the raw domain, thus preventing low-frequency artifacts.",
    "url": "https://arxiv.org/abs/2603.19187"
  },
  {
    "id": "2603.17408",
    "title": "Joint Degradation-Aware Arbitrary-Scale Super-Resolution for Variable-Rate Extreme Image Compression",
    "published": "2026-03-18",
    "authors": [
      "Xinning Chai",
      "Zhengxue Cheng",
      "Xin Li",
      "Rong Xie",
      "Li Song"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted by IEEE Transactions on BroadCasting",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Recent diffusion-based extreme image compression methods have demonstrated remarkable performance at ultra-low bitrates. However, most approaches require training separate diffusion models for each target bitrate, resulting in substantial computational overhead and hindering practical deployment. Meanwhile, recent studies have shown that joint super-resolution can serve as an effective approach for enhancing low-bitrate reconstruction. However, when moving toward ultra-low bitrate regimes, these methods struggle due to severe information loss, and their reliance on fixed super-resolution scales prevents flexible adaptation across diverse bitrates. To address these limitations, we propose ASSR-EIC, a novel image compression framework that leverages arbitrary-scale super-resolution (ASSR) to support variable-rate extreme image compression (EIC). An arbitrary-scale downsampling module is introduced at the encoder side to provide controllable rate reduction, while a diffusion-based, joint degradation-aware ASSR decoder enables rate-adaptive reconstruction within a single model. We exploit the compression- and rescaling-aware diffusion prior to guide the reconstruction, yielding high fidelity and high realism restoration across diverse compression and rescaling settings. Specifically, we design a global compression-rescaling adaptor that offers holistic guidance for rate adaptation, and a local compression-rescaling modulator that dynamically balances generative and fidelity-oriented behaviors to achieve fine-grained, bitrate-adaptive detail restoration. To further enhance reconstruction quality, we introduce a dual semantic-enhanced design. Extensive experiments demonstrate that ASSR-EIC delivers state-of-the-art performance in extreme image compression while simultaneously supporting flexible bitrate control and adaptive rate-dependent reconstruction.",
    "url": "https://arxiv.org/abs/2603.17408"
  },
  {
    "id": "2603.14207",
    "title": "DualTSR: Unified Dual-Diffusion Transformer for Scene Text Image Super-Resolution",
    "published": "2026-03-15",
    "authors": [
      "Axi Niu",
      "Kang Zhang",
      "Qingsen Yan",
      "Hao Jin",
      "Jinqiu Sun",
      "Yanning Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Scene Text Image Super-Resolution (STISR) aims to restore high-resolution details in low-resolution text images, which is crucial for both human readability and machine recognition. Existing methods, however, often depend on external Optical Character Recognition (OCR) models for textual priors or rely on complex multi-component architectures that are difficult to train and reproduce. In this paper, we introduce DualTSR, a unified end-to-end framework that addresses both issues. DualTSR employs a single multimodal transformer backbone trained with a dual diffusion objective. It simultaneously models the continuous distribution of high-resolution images via Conditional Flow Matching and the discrete distribution of textual content via discrete diffusion. This shared design enables visual and textual information to interact at every layer, allowing the model to infer text priors internally instead of relying on an external OCR module. Compared with prior multi-branch diffusion systems, DualTSR offers a simpler end-to-end formulation with fewer hand-crafted components. Experiments on synthetic Chinese benchmarks and a curated real-world evaluation protocol show that DualTSR achieves strong perceptual quality and text fidelity.",
    "url": "https://arxiv.org/abs/2603.14207"
  },
  {
    "id": "2603.14112",
    "title": "Revisiting the Perception-Distortion Trade-off with Spatial-Semantic Guided Super-Resolution",
    "published": "2026-03-14",
    "authors": [
      "Dan Wang",
      "Haiyan Sun",
      "Shan Du",
      "Z. Jane Wang",
      "Zhaochong An",
      "Serge Belongie"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Image super-resolution (SR) aims to reconstruct high resolution images with both high perceptual quality and low distortion, but is fundamentally limited by the perception-distortion trade-off. GAN-based SR methods reduce distortion but still struggle with realistic fine-grained textures, whereas diffusion-based approaches synthesize rich details but often deviate from the input, hallucinating structures and degrading fidelity. This tension raises a key challenge: how to exploit the powerful generative priors of diffusion models without sacrificing fidelity. To address this, we propose SpaSemSR, a spatial-semantic guided diffusion framework with two complementary guidances. First, spatial-grounded textual guidance integrates object-level spatial cues with semantic prompts, aligning textual and visual structures to reduce distortion. Second, semantic-enhanced visual guidance with a multi-encoder design and semantic degradation constraints unifies multimodal semantic priors, improving perceptual realism under severe degradations. These complementary guidances are adaptively fused into the diffusion process via spatial-semantic attention, suppressing distortion and hallucination while retaining the strengths of diffusion models. Extensive experiments on multiple benchmarks show that SpaSemSR achieves a superior perception-distortion balance, producing both realistic and faithful restorations.",
    "url": "https://arxiv.org/abs/2603.14112"
  },
  {
    "id": "2603.12811",
    "title": "OARS: Process-Aware Online Alignment for Generative Real-World Image Super-Resolution",
    "published": "2026-03-13",
    "authors": [
      "Shijie Zhao",
      "Xuanyu Zhang",
      "Bin Chen",
      "Weiqi Li",
      "Qunliang Xing",
      "Kexin Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Super-Resolution, Reinforcement Learning",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [
      "ByteDance"
    ],
    "abstract": "Aligning generative real-world image super-resolution models with human visual preference is challenging due to the perception--fidelity trade-off and diverse, unknown degradations. Prior approaches rely on offline preference optimization and static metric aggregation, which are often non-interpretable and prone to pseudo-diversity under strong conditioning. We propose OARS, a process-aware online alignment framework built on COMPASS, a MLLM-based reward that evaluates the LR to SR transition by jointly modeling fidelity preservation and perceptual gain with an input-quality-adaptive trade-off. To train COMPASS, we curate COMPASS-20K spanning synthetic and real degradations, and introduce a three-stage perceptual annotation pipeline that yields calibrated, fine-grained training labels. Guided by COMPASS, OARS performs progressive online alignment from cold-start flow matching to full-reference and finally reference-free RL via shallow LoRA optimization for on-policy exploration. Extensive experiments and user studies demonstrate consistent perceptual improvements while maintaining fidelity, achieving state-of-the-art performance on Real-ISR benchmarks.",
    "url": "https://arxiv.org/abs/2603.12811"
  },
  {
    "id": "2603.12493",
    "title": "RAW-Domain Degradation Models for Realistic Smartphone Super-Resolution",
    "published": "2026-03-12",
    "authors": [
      "Ali Mosleh",
      "Faraz Ali",
      "Fengjia Zhang",
      "Stavros Tsogkas",
      "Junyong Lee",
      "Alex Levinshtein"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "This paper has been accepted to The IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Samsung AI"
    ],
    "abstract": "Digital zoom on smartphones relies on learning-based super-resolution (SR) models that operate on RAW sensor images, but obtaining sensor-specific training data is challenging due to the lack of ground-truth images. Synthetic data generation via ``unprocessing'' pipelines offers a potential solution by simulating the degradations that transform high-resolution (HR) images into their low-resolution (LR) counterparts. However, these pipelines can introduce domain gaps due to incomplete or unrealistic degradation modeling. In this paper, we demonstrate that principled and carefully designed degradation modeling can enhance SR performance in real-world conditions. Instead of relying on generic priors for camera blur and noise, we model device-specific degradations through calibration and unprocess publicly available rendered images into the RAW domain of different smartphones. Using these image pairs, we train a single-image RAW-to-RGB SR model and evaluate it on real data from a held-out device. Our experiments show that accurate degradation modeling leads to noticeable improvements, with our SR model outperforming baselines trained on large pools of arbitrarily chosen degradations.",
    "url": "https://arxiv.org/abs/2603.12493"
  },
  {
    "id": "2603.11680",
    "title": "UCAN: Unified Convolutional Attention Network for Expansive Receptive Fields in Lightweight Super-Resolution",
    "published": "2026-03-12",
    "authors": [
      "Cao Thien Tan",
      "Phan Thi Thu Trang",
      "Do Nghiem Duc",
      "Ho Ngoc Anh",
      "Hanyang Zhuang",
      "Nguyen Duc Dung"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [
      "SJTU"
    ],
    "abstract": "Hybrid CNN-Transformer architectures achieve strong results in image super-resolution, but scaling attention windows or convolution kernels significantly increases computational cost, limiting deployment on resource-constrained devices. We present UCAN, a lightweight network that unifies convolution and attention to expand the effective receptive field efficiently. UCAN combines window-based spatial attention with a Hedgehog Attention mechanism to model both local texture and long-range dependencies, and introduces a distillation-based large-kernel module to preserve high-frequency structure without heavy computation. In addition, we employ cross-layer parameter sharing to further reduce complexity. On Manga109 ($4\\times$), UCAN-L achieves 31.63 dB PSNR with only 48.4G MACs, surpassing recent lightweight models. On BSDS100, UCAN attains 27.79 dB, outperforming methods with significantly larger models. Extensive experiments show that UCAN achieves a superior trade-off between accuracy, efficiency, and scalability, making it well-suited for practical high-resolution image restoration.",
    "url": "https://arxiv.org/abs/2603.11680"
  },
  {
    "id": "2603.09125",
    "title": "QUSR: Quality-Aware and Uncertainty-Guided Image Super-Resolution Diffusion Model",
    "published": "2026-03-10",
    "authors": [
      "Junjie Yin",
      "Jiaju Li",
      "Hanfa Xing"
    ],
    "venue": "ICASSP 2026",
    "comment": "This paper has been accepted by ICASSP 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based image super-resolution (ISR) has shown strong potential, but it still struggles in real-world scenarios where degradations are unknown and spatially non-uniform, often resulting in lost details or visual artifacts. To address this challenge, we propose a novel super-resolution diffusion model, QUSR, which integrates a Quality-Aware Prior (QAP) with an Uncertainty-Guided Noise Generation (UNG) module. The UNG module adaptively adjusts the noise injection intensity, applying stronger perturbations to high-uncertainty regions (e.g., edges and textures) to reconstruct complex details, while minimizing noise in low-uncertainty regions (e.g., flat areas) to preserve original information. Concurrently, the QAP leverages an advanced Multimodal Large Language Model (MLLM) to generate reliable quality descriptions, providing an effective and interpretable quality prior for the restoration process. Experimental results confirm that QUSR can produce high-fidelity and high-realism images in real-world scenarios. The source code is available at https://github.com/oTvTog/QUSR.",
    "url": "https://arxiv.org/abs/2603.09125"
  },
  {
    "id": "2603.07430",
    "title": "Disentangled Textual Priors for Diffusion-based Image Super-Resolution",
    "published": "2026-03-08",
    "authors": [
      "Lei Jiang",
      "Xin Liu",
      "Xinze Tong",
      "Zhiliang Li",
      "Jie Liu",
      "Jie Tang"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted by CVPR 2026",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [
      "NJU"
    ],
    "abstract": "Image Super-Resolution (SR) aims to reconstruct high-resolution images from degraded low-resolution inputs. While diffusion-based SR methods offer powerful generative capabilities, their performance heavily depends on how semantic priors are structured and integrated into the generation process. Existing approaches often rely on entangled or coarse-grained priors that mix global layout with local details, or conflate structural and textural cues, thereby limiting semantic controllability and interpretability. In this work, we propose DTPSR, a novel diffusion-based SR framework that introduces disentangled textual priors along two complementary dimensions: spatial hierarchy (global vs. local) and frequency semantics (low- vs. high-frequency). By explicitly separating these priors, DTPSR enables the model to simultaneously capture scene-level structure and object-specific details with frequency-aware semantic guidance. The corresponding embeddings are injected via specialized cross-attention modules, forming a progressive generation pipeline that reflects the semantic granularity of visual content, from global layout to fine-grained textures. To support this paradigm, we construct DisText-SR, a large-scale dataset containing approximately 95,000 image-text pairs with carefully disentangled global, low-frequency, and high-frequency descriptions. To further enhance controllability and consistency, we adopt a multi-branch classifier-free guidance strategy with frequency-aware negative prompts to suppress hallucinations and semantic drift. Extensive experiments on synthetic and real-world benchmarks show that DTPSR achieves high perceptual quality, competitive fidelity, and strong generalization across diverse degradation scenarios.",
    "url": "https://arxiv.org/abs/2603.07430"
  },
  {
    "id": "2603.07234",
    "title": "Single Image Super-Resolution via Bivariate `A Trous Wavelet Diffusion",
    "published": "2026-03-07",
    "authors": [
      "Maryam Heidari",
      "Nantheera Anantrasirichai",
      "Alin Achim"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "17 pages",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "The effectiveness of super resolution (SR) models hinges on their ability to recover high frequency structure without introducing artifacts. Diffusion based approaches have recently advanced the state of the art in SR. However, most diffusion based SR pipelines operate purely in the spatial domain, which may yield high frequency details that are not well supported by the underlying low resolution evidence. On the other hand, unlike supervised SR models that may inject dataset specific textures, single image SR relies primarily on internal image statistics and can therefore be less prone to dataset-driven hallucinations; nevertheless, ambiguity in the LR observation can still lead to inconsistent high frequency details. To tackle this problem, we introduce BATDiff, an unsupervised Bivariate A trous Wavelet Diffusion model designed to provide structured cross scale guidance during the generative process. BATDiff employs an a Trous wavelet transform that constructs an undecimated multiscale representation in which high frequency components are progressively revealed while the full spatial resolution is preserved. As the core inference mechanism, BATDiff includes a bivariate cross scale module that models parent child dependencies between adjacent scales. It improves high frequency coherence and reduces mismatch artifacts in diffusion based SR. Experiments on standard benchmarks demonstrate that BATDiff produces sharper and more structurally consistent reconstructions than existing diffusion and non diffusion baselines, achieving improvements in fidelity and perceptual quality.",
    "url": "https://arxiv.org/abs/2603.07234"
  },
  {
    "id": "2603.05947",
    "title": "LucidNFT: LR-Anchored Multi-Reward Preference Optimization for Flow-Based Real-World Super-Resolution",
    "published": "2026-03-06",
    "authors": [
      "Song Fei",
      "Tian Ye",
      "Sixiang Chen",
      "Zhaohu Xing",
      "Jianyu Lai",
      "Lei Zhu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [
      "HKUST-GZ"
    ],
    "abstract": "Generative real-world image super-resolution (Real-ISR) can synthesize visually convincing details from severely degraded low-resolution (LR) inputs, but stochastic sampling can introduce semantic or structural hallucinations unsupported by the LR evidence. Sampling multiple outputs per LR input exposes trade-offs between perceptual quality and faithfulness that reinforcement learning (RL) can optimize beyond paired supervision. Effective alignment is limited by the lack of a degradation-robust LR-referenced faithfulness signal, the loss of per-objective reward contrasts when rewards are combined before normalization in Diffusion Negative-aware FineTuning (DiffusionNFT), and limited coverage of real degradations. We propose LucidNFT, a multi-reward RL framework for flow-matching Real-ISR. LucidNFT introduces LucidConsistency, a degradation-invariant LR-referenced evaluator trained with content-consistent degradation pools and hard negatives created by inpainting to detect localized hallucinations. Its decoupled reward normalization strategy normalizes each reward within each LR-conditioned rollout group before fusion, preserving per-objective contrasts across candidates. LucidLR provides a large-scale collection of real-world degraded images for RL fine-tuning. Experiments show that LucidNFT improves perceptual quality on strong flow-based Real-ISR baselines while generally maintaining LR-referenced consistency across diverse real-world scenarios. In a reward-independent human study, LucidNFT outputs were judged more faithful to the LR inputs in 72.5 percent of comparisons.",
    "url": "https://arxiv.org/abs/2603.05947"
  },
  {
    "id": "2603.02692",
    "title": "FiDeSR: High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution",
    "published": "2026-03-03",
    "authors": [
      "Aro Kim",
      "Myeongjin Jang",
      "Chaewon Moon",
      "Youngjin Shin",
      "Jinwoo Jeong",
      "Sang-hyo Park"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based approaches have recently driven remarkable progress in real-world image super-resolution (SR). However, existing methods still struggle to simultaneously preserve fine details and ensure high-fidelity reconstruction, often resulting in suboptimal visual quality. In this paper, we propose FiDeSR, a high-fidelity and detail-preserving one-step diffusion super-resolution framework. During training, we introduce a detail-aware weighting strategy that adaptively emphasizes regions where the model exhibits higher prediction errors. During inference, low- and high-frequency adaptive enhancers further refine the reconstruction without requiring model retraining, enabling flexible enhancement control. To further improve the reconstruction accuracy, FiDeSR incorporates a residual-in-residual noise refinement, which corrects prediction errors in the diffusion noise and enhances fine detail recovery. FiDeSR achieves superior real-world SR performance compared to existing diffusion-based methods, producing outputs with both high perceptual quality and faithful content restoration. The source code will be released at: https://github.com/Ar0Kim/FiDeSR.",
    "url": "https://arxiv.org/abs/2603.02692"
  },
  {
    "id": "2603.00589",
    "title": "AlignVAR: Towards Globally Consistent Visual Autoregression for Image Super-Resolution",
    "published": "2026-02-28",
    "authors": [
      "Cencen Liu",
      "Dongyang Zhang",
      "Wen Yin",
      "Jielei Wang",
      "Tianyu Li",
      "Ji Guo"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR 2026 Findings",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Visual autoregressive (VAR) models have recently emerged as a promising alternative for image generation, offering stable training, non-iterative inference, and high-fidelity synthesis through next-scale prediction. This encourages the exploration of VAR for image super-resolution (ISR), yet its application remains underexplored and faces two critical challenges: locality-biased attention, which fragments spatial structures, and residual-only supervision, which accumulates errors across scales, severely compromises global consistency of reconstructed images. To address these issues, we propose AlignVAR, a globally consistent visual autoregressive framework tailored for ISR, featuring two key components: (1) Spatial Consistency Autoregression (SCA), which applies an adaptive mask to reweight attention toward structurally correlated regions, thereby mitigating excessive locality and enhancing long-range dependencies; and (2) Hierarchical Consistency Constraint (HCC), which augments residual learning with full reconstruction supervision at each scale, exposing accumulated deviations early and stabilizing the coarse-to-fine refinement process. Extensive experiments demonstrate that AlignVAR consistently enhances structural coherence and perceptual fidelity over existing generative methods, while delivering over 10x faster inference with nearly 50% fewer parameters than leading diffusion-based approaches, establishing a new paradigm for efficient ISR.",
    "url": "https://arxiv.org/abs/2603.00589"
  },
  {
    "id": "2602.24240",
    "title": "Joint Geometric and Trajectory Consistency Learning for One-Step Real-World Super-Resolution",
    "published": "2026-02-27",
    "authors": [
      "Chengyan Deng",
      "Zhangquan Chen",
      "Li Yu",
      "Kai Zhang",
      "Xue Zhou",
      "Wang Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based Real-World Image Super-Resolution (Real-ISR) achieves impressive perceptual quality but suffers from high computational costs due to iterative sampling. While recent distillation approaches leveraging large-scale Text-to-Image (T2I) priors have enabled one-step generation, they are typically hindered by prohibitive parameter counts and the inherent capability bounds imposed by teacher models. As a lightweight alternative, Consistency Models offer efficient inference but struggle with two critical limitations: the accumulation of consistency drift inherent to transitive training, and a phenomenon we term \"Geometric Decoupling\" - where the generative trajectory achieves pixel-wise alignment yet fails to preserve structural coherence. To address these challenges, we propose GTASR (Geometric Trajectory Alignment Super-Resolution), a simple yet effective consistency training paradigm for Real-ISR. Specifically, we introduce a Trajectory Alignment (TA) strategy to rectify the tangent vector field via full-path projection, and a Dual-Reference Structural Rectification (DRSR) mechanism to enforce strict structural constraints. Extensive experiments verify that GTASR delivers superior performance over representative baselines while maintaining minimal latency. The code and model will be released at https://github.com/Blazedengcy/GTASR.",
    "url": "https://arxiv.org/abs/2602.24240"
  },
  {
    "id": "2602.23890",
    "title": "DACESR: Degradation-Aware Conditional Embedding for Real-World Image Super-Resolution",
    "published": "2026-02-27",
    "authors": [
      "Xiaoyan Lei",
      "Wenlong Zhang",
      "Biao Luo",
      "Hui Liang",
      "Weifeng Cao",
      "Qiuting Lin"
    ],
    "venue": "TIP",
    "comment": "Accepted by TIP",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Multimodal large models have shown excellent ability in addressing image super-resolution in real-world scenarios by leveraging language class as condition information, yet their abilities in degraded images remain limited. In this paper, we first revisit the capabilities of the Recognize Anything Model (RAM) for degraded images by calculating text similarity. We find that directly using contrastive learning to fine-tune RAM in the degraded space is difficult to achieve acceptable results. To address this issue, we employ a degradation selection strategy to propose a Real Embedding Extractor (REE), which achieves significant recognition performance gain on degraded image content through contrastive learning. Furthermore, we use a Conditional Feature Modulator (CFM) to incorporate the high-level information of REE for a powerful Mamba-based network, which can leverage effective pixel information to restore image textures and produce visually pleasing results. Extensive experiments demonstrate that the REE can effectively help image super-resolution networks balance fidelity and perceptual quality, highlighting the great potential of Mamba in real-world applications. The source code of this work will be made publicly available at: https://github.com/nathan66666/DACESR.git",
    "url": "https://arxiv.org/abs/2602.23890"
  },
  {
    "id": "2602.22159",
    "title": "CASR: A Robust Cyclic Framework for Arbitrary Large-Scale Super-Resolution with Distribution Alignment and Self-Similarity Awareness",
    "published": "2026-02-25",
    "authors": [
      "Wenhao Guo",
      "Zhaoran Zhao",
      "Peng Lu",
      "Sheng Li",
      "Qian Qiao",
      "DeRui Li"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Arbitrary-Scale SR (ASISR) remains fundamentally limited by cross-scale distribution shift: once the inference scale leaves the training range, noise, blur, and artifacts accumulate sharply. We revisit this challenge from a cross-scale distribution transition perspective and propose CASR, a simple yet highly efficient cyclic SR framework that reformulates ultra-magnification as a sequence of in-distribution scale transitions. This design ensures stable inference at arbitrary scales while requiring only a single model. CASR tackles two major bottlenecks: distribution drift across iterations and patch-wise diffusion inconsistencies. The proposed SSAM module aligns structural distributions via superpixel aggregation, preventing error accumulation, while SARM module restores high-frequency textures by enforcing correlation-guided consistency and preserving self-similarity structure through correlation alignment. Despite using only a single model, our approach significantly reduces distribution drift, preserves long-range texture consistency, and achieves superior generalization even at extreme magnification.",
    "url": "https://arxiv.org/abs/2602.22159"
  },
  {
    "id": "2602.21513",
    "title": "Deep Unfolding Real-Time Super-Resolution Using Subpixel-Shift Twin Image and Convex Self-Similarity Prior",
    "published": "2026-02-25",
    "authors": [
      "Chia-Hsiang Lin",
      "Wei-Chih Liu",
      "Yu-En Chiu",
      "Jhao-Ting Lin"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "15 pages, 9 figures, IEEE Transactions on Geoscience and Remote Sensing",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Multi-image super-resolution (MISR) is a critical technique for satellite remote sensing. In the perspective of information, twin-image super-resolution (TISR) is regarded as the most challenging MISR scenario, having crucial applications like the SPOT-5 supermode imaging. In TISR, an image is super-resolved by its subpixel-shift counterpart (i.e., twin image), where the two images are typically offset by half a pixel both horizontally and vertically. We formulate the less investigated TISR using a convex criterion, which is implemented using a novel deep unfolding network. In the unfolding, an embedded simple shift operator trickily addresses the coupled TISR data-fitting terms, and a transformer trained with a convex self-similarity loss function elegantly implements the proximal mapping induced by the TISR regularizer. The proposed convex self-similarity unfolding supermode super-resolution (COSUP) algorithm is interpretable and achieves state-of-the-art performance with very fast millisecond-level computational time. COSUP is also tested on real-world data, for which the subpixel shifts would not be spatially uniform, with results showing great superiority over the official CNES supermode imaging product in terms of credible metrics (e.g., natural image quality evaluator, NIQE). Source codes: https://github.com/IHCLab/COSUP.",
    "url": "https://arxiv.org/abs/2602.21513"
  },
  {
    "id": "2602.21482",
    "title": "Perceptual Quality Optimization of Image Super-Resolution",
    "published": "2026-02-25",
    "authors": [
      "Wei Zhou",
      "Yixiao Li",
      "Hadi Amirpour",
      "Xiaoshuai Hao",
      "Jiang Liu",
      "Peng Wang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "6 pages, 2 figures, accepted in ICASSP 26",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "Single-image super-resolution (SR) has achieved remarkable progress with deep learning, yet most approaches rely on distortion-oriented losses or heuristic perceptual priors, which often lead to a trade-off between fidelity and visual quality. To address this issue, we propose an \\textit{Efficient Perceptual Bi-directional Attention Network (Efficient-PBAN)} that explicitly optimizes SR towards human-preferred quality. Unlike patch-based quality models, Efficient-PBAN avoids extensive patch sampling and enables efficient image-level perception. The proposed framework is trained on our self-constructed SR quality dataset that covers a wide range of state-of-the-art SR methods with corresponding human opinion scores. Using this dataset, Efficient-PBAN learns to predict perceptual quality in a way that correlates strongly with subjective judgments. The learned metric is further integrated into SR training as a differentiable perceptual loss, enabling closed-loop alignment between reconstruction and perceptual assessment. Extensive experiments demonstrate that our approach delivers superior perceptual quality. Code is publicly available at https://github.com/Lighting-YXLI/Efficient-PBAN.",
    "url": "https://arxiv.org/abs/2602.21482"
  },
  {
    "id": "2602.19736",
    "title": "InfScene-SR: Seamless Super-Resolution of Arbitrarily Large Remote-Sensing Scenes via Variance-Preserving Joint Denoising",
    "published": "2026-02-23",
    "authors": [
      "Shoukun Sun",
      "Zhe Wang",
      "Xiang Que",
      "Jiyin Zhang",
      "Xiaogang Ma"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Diffusion models now give the best perceptual quality in super-resolution (SR), but their architecture and training confine them to small fixed crops. Operational remote sensing needs seamless scenes orders of magnitude larger. Joint denoising fuses overlapping tiles at every reverse step and lets text-to-image diffusion generate beyond its training crop, but it assumes deterministic ODE samplers. With the stochastic sampler of SR models such as SR3, the averaging also partly cancels independent per-tile noise. This known variance erosion blurs the detail SR should recover and must be corrected. We carry variance-corrected fusion to conditional SR and derive Spatially-Decoupled Variance Correction (SDVC), an exact reformulation that replaces per-step global normalization with independent per-tile contributions accumulated in one additive pass. SDVC turns the coupled per-step computation into independent tile-local work, so the resulting pipeline, InfScene-SR, runs in parallel across GPUs and makes SR of arbitrarily large scenes feasible. On a 5$\\times$ SR task built from NAIP aerial imagery, we evaluate whole scenes with fidelity, perceptual, seam-continuity, and faithfulness metrics. Under one backbone, InfScene-SR is the only fusion strategy that is seamless and sharp at once, the closest to the low-resolution observation among those that synthesize detail, and within 0.003 IoU of native high-resolution imagery on downstream invasive-plant segmentation. Code is available at https://github.com/TitorX/infscene-sr.",
    "url": "https://arxiv.org/abs/2602.19736"
  },
  {
    "id": "2603.00118",
    "title": "Efficient Image Super-Resolution with Multi-Scale Spatial Adaptive Attention Networks",
    "published": "2026-02-22",
    "authors": [
      "Sushi Rao",
      "Jingwei Li"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "This paper introduces a lightweight image super-resolution (SR) network, termed the Multi-scale Spatial Adaptive Attention Network (MSAAN), to address the common dilemma between high reconstruction fidelity and low model complexity in existing SR methods. The core of our approach is a novel Multi-scale Spatial Adaptive Attention Module (MSAA), designed to jointly model fine-grained local details and long-range contextual dependencies. The MSAA comprises two synergistic components: a Global Feature Modulation Module (GFM) that learns coherent texture structures through differential feature extraction, and a Multi-scale Feature Aggregation Module (MFA) that adaptively fuses features from local to global scales using pyramidal processing. To further enhance the network's capability, we propose a Local Enhancement Block (LEB) to strengthen local geometric perception and a Feature Interactive Gated Feed-Forward Module (FIGFF) to improve nonlinear representation while reducing channel redundancy. Extensive experiments on standard benchmarks (Set5, Set14, B100, Urban100, Manga109) across $\\times2$, $\\times3$, and $\\times4$ scaling factors demonstrate that both our lightweight (MSAAN-light) and standard (MSAAN) versions achieve superior or competitive performance in terms of PSNR and SSIM, while maintaining significantly lower parameters and computational costs than state-of-the-art methods. Ablation studies validate the contribution of each component, and visual results show that MSAAN reconstructs sharper edges and more realistic textures.",
    "url": "https://arxiv.org/abs/2603.00118"
  },
  {
    "id": "2602.18822",
    "title": "Robust Self-Supervised Cross-Modal Super-Resolution against Real-World Misaligned Observations",
    "published": "2026-02-21",
    "authors": [
      "Xiaoyu Dong",
      "Jiahuan Li",
      "Ziteng Cui",
      "Naoto Yokoya"
    ],
    "venue": "ECCV 2026",
    "comment": "ECCV 2026. Supp: https://drive.google.com/file/d/1fqTYuSY7Qp7PFHiHViZs7y6lz6Bws7ws/view?usp=sharing",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Cross-modal super-resolution (SR) on real-world misaligned data is challenging, as only unlabeled low-resolution (LR) source and high-resolution (HR) guide images with complex spatial misalignment are available. Previous methods either rely on simulated training data or adopt suboptimal alignment strategies that overlook cross-modal dependencies, limiting their practical performance. To address these issues, we propose RobSelf, a self-supervised model that jointly optimizes a misalignment-aware feature translator and a content-aware reference filter online. The translator resolves unsupervised cross-modal and cross-resolution alignment via weakly-supervised, misalignment-aware translation, yielding an aligned guide feature. Guided by this feature, the filter performs reference-based discriminative self-enhancement on the source, enabling SR prediction with high resolution and high fidelity. Experiments on synthesized data and collected real-world data demonstrate that RobSelf achieves state-of-the-art performance, outperforming existing self-supervised and supervised methods. Moreover, it achieves superior efficiency, being up to 15.3$\\times$ faster than prior self-supervised methods.",
    "url": "https://arxiv.org/abs/2602.18822"
  },
  {
    "id": "2602.10744",
    "title": "Self-Supervised Image Super-Resolution Quality Assessment based on Content-Free Multi-Model Oriented Representation Learning",
    "published": "2026-02-11",
    "authors": [
      "Kian Majlessi",
      "Amir Masoud Soltani",
      "Mohammad Ebrahim Mahdavi",
      "Aurelien Gourrier",
      "Peyman Adibi"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Super-resolution (SR) applied to real-world low-resolution (LR) images often results in complex, irregular degradations that stem from the inherent complexity of natural scene acquisition. In contrast to SR artifacts arising from synthetic LR images created under well-defined scenarios, those distortions are highly unpredictable and vary significantly across different real-life contexts. Consequently, assessing the quality of SR images (SR-IQA) obtained from realistic LR, remains a challenging and underexplored problem. In this work, we introduce a no-reference SR-IQA approach tailored for such highly ill-posed realistic settings. The proposed method enables domain-adaptive IQA for real-world SR applications, particularly in data-scarce domains. We hypothesize that degradations in super-resolved images are strongly dependent on the underlying SR algorithms, rather than being solely determined by image content. To this end, we introduce a self-supervised learning (SSL) strategy that first pretrains multiple SR model oriented representations in a pretext stage. Our contrastive learning framework forms positive pairs from images produced by the same SR model and negative pairs from those generated by different methods, independent of image content. The proposed approach S3 RIQA, further incorporates targeted preprocessing to extract complementary quality information and an auxiliary task to better handle the various degradation profiles associated with different SR scaling factors. To this end, we constructed a new dataset, SRMORSS, to support unsupervised pretext training; it includes a wide range of SR algorithms applied to numerous real LR images, which addresses a gap in existing datasets. Experiments on real SR-IQA benchmarks demonstrate that S3 RIQA consistently outperforms most state-of-the-art relevant metrics.",
    "url": "https://arxiv.org/abs/2602.10744"
  },
  {
    "id": "2602.07251",
    "title": "The Double-Edged Sword of Data-Driven Super-Resolution: Adversarial Super-Resolution Models",
    "published": "2026-02-06",
    "authors": [
      "Haley Duba-Sullivan",
      "Steven R. Young",
      "Emma J. Reid"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Data-driven super-resolution (SR) methods are often integrated into imaging pipelines as preprocessing steps to improve downstream tasks such as classification and detection. However, these SR models introduce a previously unexplored attack surface into imaging pipelines. In this paper, we present AdvSR, a framework demonstrating that adversarial behavior can be embedded directly into SR model weights during training, requiring no access to inputs at inference time. Unlike prior attacks that perturb inputs or rely on backdoor triggers, AdvSR operates entirely at the model level. By jointly optimizing for reconstruction quality and targeted adversarial outcomes, AdvSR produces models that appear benign under standard image quality metrics while inducing downstream misclassification. We evaluate AdvSR on three SR architectures (SRCNN, EDSR, SwinIR) paired with a YOLOv11 classifier and demonstrate that AdvSR models can achieve high attack success rates with minimal quality degradation. These findings highlight a new model-level threat for imaging pipelines, with implications for how practitioners source and validate models in safety-critical applications.",
    "url": "https://arxiv.org/abs/2602.07251"
  },
  {
    "id": "2602.07069",
    "title": "Bird-SR: Bidirectional Reward-Guided Diffusion for Real-World Image Super-Resolution",
    "published": "2026-02-05",
    "authors": [
      "Zihao Fan",
      "Xin Lu",
      "Yidi Liu",
      "Jie Huang",
      "Dong Li",
      "Xueyang Fu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Powered by multimodal text-to-image priors, diffusion-based super-resolution excels at synthesizing intricate details; however, models trained on synthetic low-resolution (LR) and high-resolution (HR) image pairs often degrade when applied to real-world LR images due to significant distribution shifts. We propose Bird-SR, a bidirectional reward-guided diffusion framework that formulates super-resolution as trajectory-level preference optimization via reward feedback learning (ReFL), jointly leveraging synthetic LR-HR pairs and real-world LR images. For structural fidelity easily affected in ReFL, the model is directly optimized on synthetic pairs at early diffusion steps, which also facilitates structure preservation for real-world inputs under smaller distribution gap in structure levels. For perceptual enhancement, quality-guided rewards are applied to both synthetic and real LR images at the later trajectory phase. To mitigate reward hacking, the rewards for synthetic results are formulated in a relative advantage space bounded by their ground-truth counterparts, while real-world optimization is regularized via a semantic alignment constraint. Furthermore, to balance structural and perceptual learning, we introduce a dynamic fidelity-perception weighting strategy that emphasizes structure preservation at early stages and progressively shifts focus toward perceptual optimization at later diffusion steps. Extensive experiments on real-world SR benchmarks demonstrate that Bird-SR consistently outperforms state-of-the-art methods in perceptual quality while preserving structural consistency, validating its effectiveness for real-world super-resolution. Our code can be obtained at https://github.com/fanzh03/Bird-SR.",
    "url": "https://arxiv.org/abs/2602.07069"
  },
  {
    "id": "2602.04193",
    "title": "Continuous Degradation Modeling via Latent Flow Matching for Real-World Super-Resolution",
    "published": "2026-02-04",
    "authors": [
      "Hyeonjae Kim",
      "Dongjin Kim",
      "Eugene Jin",
      "Tae Hyun Kim"
    ],
    "venue": "AAAI 2026",
    "comment": "AAAI 2026",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "While deep learning-based super-resolution (SR) methods have shown impressive outcomes with synthetic degradation scenarios such as bicubic downsampling, they frequently struggle to perform well on real-world images that feature complex, nonlinear degradations like noise, blur, and compression artifacts. Recent efforts to address this issue have involved the painstaking compilation of real low-resolution (LR) and high-resolution (HR) image pairs, usually limited to several specific downscaling factors. To address these challenges, our work introduces a novel framework capable of synthesizing authentic LR images from a single HR image by leveraging the latent degradation space with flow matching. Our approach generates LR images with realistic artifacts at unseen degradation levels, which facilitates the creation of large-scale, real-world SR training datasets. Comprehensive quantitative and qualitative assessments verify that our synthetic LR images accurately replicate real-world degradations. Furthermore, both traditional and arbitrary-scale SR models trained using our datasets consistently yield much better HR outcomes.",
    "url": "https://arxiv.org/abs/2602.04193"
  },
  {
    "id": "2602.03342",
    "title": "Tiled Prompts: Overcoming Prompt Misguidance in Image and Video Super-Resolution",
    "published": "2026-02-03",
    "authors": [
      "Bryan Sangwoo Kim",
      "Jonghyun Park",
      "Jong Chul Ye"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "29 pages, 8 figures",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Text-conditioned diffusion models have advanced image and video super-resolution by using prompts as semantic priors, and modern super-resolution pipelines typically rely on latent tiling to scale to high resolutions. In practice, a single global caption is used with the latent tiling, often causing prompt misguidance. Specifically, a coarse global prompt often misses localized details (errors of omission) and provides locally irrelevant guidance (errors of commission) which leads to substandard results at the tile level. To solve this, we propose Tiled Prompts, a unified framework for image and video super-resolution that generates a tile-specific prompt for each latent tile and performs super-resolution under locally text-conditioned posteriors to resolve prompt misguidance with minimal overhead. Our experiments on high resolution real-world images and videos show that tiled prompts bring consistent gains in perceptual quality and fidelity, while reducing hallucinations and tile-level artifacts that can be found in global-prompt baselines. Project Page: https://bryanswkim.github.io/tiled-prompts/.",
    "url": "https://arxiv.org/abs/2602.03342"
  },
  {
    "id": "2602.01864",
    "title": "Trust but Verify: Adaptive Conditioning for Reference-Based Diffusion Super-Resolution via Implicit Reference Correlation Modeling",
    "published": "2026-02-02",
    "authors": [
      "Yuan Wang",
      "Yuhao Wan",
      "Siming Zheng",
      "Bo Li",
      "Qibin Hou",
      "Peng-Tao Jiang"
    ],
    "venue": "ICLR 2026",
    "comment": "26 pages, 19 figures. Accepted to ICLR 2026",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Recent works have explored reference-based super-resolution (RefSR) to mitigate hallucinations in diffusion-based image restoration. A key challenge is that real-world degradations make correspondences between low-quality (LQ) inputs and reference (Ref) images unreliable, requiring adaptive control of reference usage. Existing methods either ignore LQ-Ref correlations or rely on brittle explicit matching, leading to over-reliance on misleading references or under-utilization of valuable cues. To address this, we propose Ada-RefSR, a single-step diffusion framework guided by a \"Trust but Verify\" principle: reference information is leveraged when reliable and suppressed otherwise. Its core component, Adaptive Implicit Correlation Gating (AICG), employs learnable summary tokens to distill dominant reference patterns and capture implicit correlations with LQ features. Integrated into the attention backbone, AICG provides lightweight, adaptive regulation of reference guidance, serving as a built-in safeguard against erroneous fusion. Experiments on multiple datasets demonstrate that Ada-RefSR achieves a strong balance of fidelity, naturalness, and efficiency, while remaining robust under varying reference alignment.",
    "url": "https://arxiv.org/abs/2602.01864"
  },
  {
    "id": "2602.01273",
    "title": "Q-DiT4SR: Exploration of Detail-Preserving Diffusion Transformer Quantization for Real-World Image Super-Resolution",
    "published": "2026-02-01",
    "authors": [
      "Xun Zhang",
      "Kaicheng Yang",
      "Hongliang Lu",
      "Haotong Qin",
      "Yong Guo",
      "Yulun Zhang"
    ],
    "venue": "ICML 2026",
    "comment": "Accepted to ICML 2026. Our code and models will be available at https://github.com/xunzhang1128/Q-DiT4SR",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "Huawei",
      "ETH Zurich",
      "SJTU"
    ],
    "abstract": "Recently, Diffusion Transformers (DiTs) have emerged in Real-World Image Super-Resolution (Real-ISR) to generate high-quality textures, yet their heavy inference burden hinders real-world deployment. While Post-Training Quantization (PTQ) is a promising solution for acceleration, existing methods in super-resolution mostly focus on U-Net architectures, whereas generic DiT quantization is typically designed for text-to-image tasks. Directly applying these methods to DiT-based super-resolution models leads to severe degradation of local textures. Therefore, we propose Q-DiT4SR, the first PTQ framework specifically tailored for DiT-based Real-ISR. We propose H-SVD, a hierarchical SVD that integrates a global low-rank branch with a local block-wise rank-1 branch under a matched parameter budget. We further propose Variance-aware Spatio-Temporal Mixed Precision: VaSMP allocates cross-layer weight bit-widths in a data-free manner based on rate-distortion theory, while VaTMP schedules intra-layer activation precision across diffusion timesteps via dynamic programming (DP) with minimal calibration. Experiments on multiple real-world datasets demonstrate that our Q-DiT4SR achieves SOTA performance under both W4A6 and W4A4 settings. Notably, the W4A4 quantization configuration reduces model size by 5.8$\\times$ and computational operations by 6.14$\\times$. Our code and models will be available at https://github.com/xunzhang1128/Q-DiT4SR.",
    "url": "https://arxiv.org/abs/2602.01273"
  },
  {
    "id": "2601.21069",
    "title": "Any Orthogonal Transform Will Do: Range Reduction Explains Rotation-Based Quantization for Super-Resolution",
    "published": "2026-01-28",
    "authors": [
      "Dorsa Zeinali",
      "Hailing Wang",
      "Yitian Zhang",
      "Yun Fu"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Rotation-based quantization -- multiplying weights and activations by a Hadamard matrix before quantizing -- is now standard, but why it works is explained informally, via incoherence, the central limit theorem, or kurtosis, and rarely tested directly. We ask which property of the post-rotation distribution drives the gain, using paired hypothesis tests on the weights and activations of an image super-resolution transformer. Three candidate properties separate cleanly. Range reduction replicates under every orthogonal transform we tried -- Sylvester Hadamard, QuIP#-Paley, DCT-II, and random orthogonal matrices -- and transfers to a state-space backbone and to CNN weights. Improved normality also replicates. The increased mass near zero, by contrast, is significant only under the zero-padded Sylvester construction and disappears under unpadded transforms, so we attribute it to the padding, not the transform. The end task follows the same pattern: over a grid of three scale factors, three bitwidths and five benchmarks, rotation improves PSNR in all 45 configurations against an otherwise identical un-rotated quantizer at the same nominal bitwidth (the rotated arm carries 0.267 bits/parameter of Sylvester padding at 4 bits and stays ahead in every cell when charged for it), while substituting DCT-II or a random orthogonal matrix costs only 0.06-0.07 dB, less than the padding the Hadamard is charged for. The choice of kernel is therefore an implementation decision: the Hadamard's advantage is its +/-1 entries and O(n log n) butterflies. We package the recipe as CompSRT, which improves on 2DQuant in 44 of 45 configurations at equal nominal bitwidth -- charged for its padding that edge holds at 3 and 2 bits but not at 4. CondiQuant remains ahead at every operating point by 0.03-1.40 dB, which we report.",
    "url": "https://arxiv.org/abs/2601.21069"
  },
  {
    "id": "2601.19157",
    "title": "GTFMN: Guided Texture and Feature Modulation Network for Low-Light Image Enhancement and Super-Resolution",
    "published": "2026-01-27",
    "authors": [
      "Yongsong Huang",
      "Tzu-Hsuan Peng",
      "Tomo Miyazaki",
      "Xiaofeng Liu",
      "Chun-Ting Chou",
      "Ai-Chun Pang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "\\c{opyright} 2026 IEEE. Personal use of this material is permitted. Permission from IEEE must be obtained for all other uses, in any current or future media, including reprinting/republishing this material for advertising or promotional purposes, creating new collective works, for resale or redistribution to servers or lists, or reuse of any copyrighted component of this work in other works",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Low-light image super-resolution (LLSR) is a challenging task due to the coupled degradation of low resolution and poor illumination. To address this, we propose the Guided Texture and Feature Modulation Network (GTFMN), a novel framework that decouples the LLSR task into two sub-problems: illumination estimation and texture restoration. First, our network employs a dedicated Illumination Stream whose purpose is to predict a spatially varying illumination map that accurately captures lighting distribution. Further, this map is utilized as an explicit guide within our novel Illumination Guided Modulation Block (IGM Block) to dynamically modulate features in the Texture Stream. This mechanism achieves spatially adaptive restoration, enabling the network to intensify enhancement in poorly lit regions while preserving details in well-exposed areas. Extensive experiments demonstrate that GTFMN achieves the best performance among competing methods on the OmniNormal5 and OmniNormal15 datasets, outperforming them in both quantitative metrics and visual quality.",
    "url": "https://arxiv.org/abs/2601.19157"
  },
  {
    "id": "2601.17723",
    "title": "Implicit Neural Representation-Based Continuous Single Image Super-Resolution: An Empirical Benchmark",
    "published": "2026-01-25",
    "authors": [
      "Tayyab Nasir",
      "Daochang Liu",
      "Ajmal Mian"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Implicit neural representation (INR) has become the standard approach for arbitrary-scale image super-resolution (ASSR). However, no systematic empirical study has examined the effectiveness of existing methods under consistent conditions, nor investigated the effects of different training recipes, such as objective design, optimization strategies, and scaling behavior. A rigorous empirical analysis is essential not only for benchmarking performance and revealing true gains but also for establishing the current state of ASSR, identifying saturation limits, and highlighting promising directions. We fill this gap by training 6 INR-based ASSR methods under 9 controlled training recipes and evaluating them across 7 datasets and 7 image quality assessment (IQA) metrics, presenting aggregated performance results through a unified ranking framework that enables more reliable interpretation of performance comparisons and evaluation claims. Furthermore, we investigate the impact of carefully controlled training configurations on perceptual image quality and analyze the role of auxiliary objectives in preserving edges, textures, and fine details during training. Our analysis yields the following insights, previously overlooked: (1) Recent, more complex INR methods provide only marginal improvements over earlier methods, indicating architectural saturation on existing benchmarks. (2) Model performance is strongly correlated with training configurations, a factor neglected in prior comparisons. (3) Auxiliary objectives consistently enhance texture fidelity across architectures compared to standard L1-Loss, emphasizing the role of objective design for targeted perceptual gains. (4) INR-based ASSR exhibits consistent, monotonic scaling behavior across model capacity, training compute, and data diversity, though with diminishing returns as complexity grows.",
    "url": "https://arxiv.org/abs/2601.17723"
  },
  {
    "id": "2601.17340",
    "title": "TEXTS-Diff: TEXTS-Aware Diffusion Model for Real-World Text Image Super-Resolution",
    "published": "2026-01-24",
    "authors": [
      "Haodong He",
      "Xin Zhan",
      "Yancheng Bai",
      "Rui Lan",
      "Lei Sun",
      "Xiangxiang Chu"
    ],
    "venue": "ICASSP 2026",
    "comment": "Accepted by ICASSP 2026",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-world text image super-resolution aims to restore overall visual quality and text legibility in images suffering from diverse degradations and text distortions. However, the scarcity of text image data in existing datasets results in poor performance on text regions. In addition, datasets consisting of isolated text samples limit the quality of background reconstruction. To address these limitations, we construct Real-Texts, a large-scale, high-quality dataset collected from real-world images, which covers diverse scenarios and contains natural text instances in both Chinese and English. Additionally, we propose the TEXTS-Aware Diffusion Model (TEXTS-Diff) to achieve high-quality generation in both background and textual regions. This approach leverages abstract concepts to improve the understanding of textual elements within visual scenes and concrete text regions to enhance textual details. It mitigates distortions and hallucination artifacts commonly observed in text regions, while preserving high-quality visual scene fidelity. Extensive experiments demonstrate that our method achieves state-of-the-art performance across multiple evaluation metrics, exhibiting superior generalization ability and text restoration accuracy in complex scenarios. All the code, model, and dataset will be released.",
    "url": "https://arxiv.org/abs/2601.17340"
  },
  {
    "id": "2601.16660",
    "title": "Fast, faithful and photorealistic diffusion-based image super-resolution with enhanced Flow Map models",
    "published": "2026-01-23",
    "authors": [
      "Maxence Noble",
      "Gonzalo Iñaki Quintana",
      "Benjamin Aubin",
      "Clément Chadebec"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Technical report",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based image super-resolution (SR) has recently attracted significant attention by leveraging the expressive power of large pre-trained text-to-image diffusion models (DMs). A central practical challenge is resolving the trade-off between reconstruction faithfulness and photorealism. To address inference efficiency, many recent works have explored knowledge distillation strategies specifically tailored to SR, enabling one-step diffusion-based approaches. However, these teacher-student formulations are inherently constrained by information compression, which can degrade perceptual cues such as lifelike textures and depth of field, even with high overall perceptual quality. In parallel, self-distillation DMs, known as Flow Map models, have emerged as a promising alternative for image generation tasks, enabling fast inference while preserving the expressivity and training stability of standard DMs. Building on these developments, we propose FlowMapSR, a novel diffusion-based framework for image super-resolution explicitly designed for efficient inference. Beyond adapting Flow Map models to SR, we introduce two complementary enhancements: (i) positive-negative prompting guidance, based on a generalization of classifier free-guidance paradigm to Flow Map models, and (ii) adversarial fine-tuning using Low-Rank Adaptation (LoRA). Among the considered Flow Map formulations (Eulerian, Lagrangian, and Shortcut), we find that the Shortcut variant consistently achieves the best performance when combined with these enhancements. Extensive experiments show that FlowMapSR achieves a better balance between reconstruction faithfulness and photorealism than recent state-of-the-art methods for both x4 and x8 upscaling, while maintaining competitive inference time. Notably, a single model is used for both upscaling factors, without any scale-specific conditioning or degradation-guided mechanisms.",
    "url": "https://arxiv.org/abs/2601.16660"
  },
  {
    "id": "2601.16413",
    "title": "A Cosine Network for Image Super-Resolution",
    "published": "2026-01-23",
    "authors": [
      "Chunwei Tian",
      "Chengyuan Zhang",
      "Bob Zhang",
      "Zhiwu Li",
      "C. L. Philip Chen",
      "David Zhang"
    ],
    "venue": "IEEE Transactions on Image Processing",
    "comment": "in IEEE Transactions on Image Processing (2025)",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Deep convolutional neural networks can use hierarchical information to progressively extract structural information to recover high-quality images. However, preserving the effectiveness of the obtained structural information is important in image super-resolution. In this paper, we propose a cosine network for image super-resolution (CSRNet) by improving a network architecture and optimizing the training strategy. To extract complementary homologous structural information, odd and even heterogeneous blocks are designed to enlarge the architectural differences and improve the performance of image super-resolution. Combining linear and non-linear structural information can overcome the drawback of homologous information and enhance the robustness of the obtained structural information in image super-resolution. Taking into account the local minimum of gradient descent, a cosine annealing mechanism is used to optimize the training procedure by performing warm restarts and adjusting the learning rate. Experimental results illustrate that the proposed CSRNet is competitive with state-of-the-art methods in image super-resolution.",
    "url": "https://arxiv.org/abs/2601.16413"
  },
  {
    "id": "2601.14741",
    "title": "Enhancing Text-to-Image Generation via End-Edge Collaborative Hybrid Super-Resolution",
    "published": "2026-01-21",
    "authors": [
      "Chongbin Yi",
      "Yuxin Liang",
      "Ziqi Zhou",
      "Peng Yang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accpeted by ICC 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Artificial Intelligence-Generated Content (AIGC) has made significant strides, with high-resolution text-to-image (T2I) generation becoming increasingly critical for improving users' Quality of Experience (QoE). Although resource-constrained edge computing adequately supports fast low-resolution T2I generations, achieving high-resolution output still faces the challenge of ensuring image fidelity at the cost of latency. To address this, we first investigate the performance of super-resolution (SR) methods for image enhancement, confirming a fundamental trade-off that lightweight learning-based SR struggles to recover fine details, while diffusion-based SR achieves higher fidelity at a substantial computational cost. Motivated by these observations, we propose an end-edge collaborative generation-enhancement framework. Upon receiving a T2I generation task, the system first generates a low-resolution image based on adaptively selected denoising steps and super-resolution scales at the edge side, which is then partitioned into patches and processed by a region-aware hybrid SR policy. This policy applies a diffusion-based SR model to foreground patches for detail recovery and a lightweight learning-based SR model to background patches for efficient upscaling, ultimately stitching the enhanced ones into the high-resolution image. Experiments show that our system reduces service latency by 33% compared with baselines while maintaining competitive image quality.",
    "url": "https://arxiv.org/abs/2601.14741"
  },
  {
    "id": "2601.09410",
    "title": "Detail Loss in Super-Resolution Models Based on the Laplacian Pyramid and Repeated Upscaling and Downscaling Process",
    "published": "2026-01-14",
    "authors": [
      "Sangjun Han",
      "Youngmi Hur"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Accepted for publication in IET Image Processing. This is the authors' final accepted manuscript",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "With advances in artificial intelligence, image processing has gained significant interest. Image super-resolution is a vital technology closely related to real-world applications, as it enhances the quality of existing images. Since enhancing fine details is crucial for the super-resolution task, pixels that contribute to high-frequency information should be emphasized. This paper proposes two methods to enhance high-frequency details in super-resolution images: a Laplacian pyramid-based detail loss and a repeated upscaling and downscaling process. Total loss with our detail loss guides a model by separately generating and controlling super-resolution and detail images. This approach allows the model to focus more effectively on high-frequency components, resulting in improved super-resolution images. Additionally, repeated upscaling and downscaling amplify the effectiveness of the detail loss by extracting diverse information from multiple low-resolution features. We conduct two types of experiments. First, we design a CNN-based model incorporating our methods. This model achieves state-of-the-art results, surpassing all currently available CNN-based and even some attention-based models. Second, we apply our methods to existing attention-based models on a small scale. In all our experiments, attention-based models adding our detail loss show improvements compared to the originals. These results demonstrate our approaches effectively enhance super-resolution images across different model structures.",
    "url": "https://arxiv.org/abs/2601.09410"
  },
  {
    "id": "2601.01406",
    "title": "SwinIFS: Landmark Guided Swin Transformer For Identity Preserving Face Super Resolution",
    "published": "2026-01-04",
    "authors": [
      "Habiba Kausar",
      "Saeed Anwar",
      "Omar Jamal Hammad",
      "Ibrahim Radwan",
      "Abdul Bais"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P1_Physical_Efficient",
    "tags": [
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Face super-resolution aims to recover high-quality facial images from severely degraded low-resolution inputs, but remains challenging due to the loss of fine structural details and identity-specific features. This work introduces SwinIFS, a landmark-guided super-resolution framework that integrates structural priors with hierarchical attention mechanisms to achieve identity-preserving reconstruction at both moderate and extreme upscaling factors. The method incorporates dense Gaussian heatmaps of key facial landmarks into the input representation, enabling the network to focus on semantically important facial regions from the earliest stages of processing. A compact Swin Transformer backbone is employed to capture long-range contextual information while preserving local geometry, allowing the model to restore subtle facial textures and maintain global structural consistency. Extensive experiments on the CelebA benchmark demonstrate that SwinIFS achieves superior perceptual quality, sharper reconstructions, and improved identity retention; it consistently produces more photorealistic results and exhibits strong performance even under $8\\times$ magnification, where most methods fail to recover meaningful structure. SwinIFS also provides an advantageous balance between reconstruction accuracy and computational efficiency, making it suitable for real-world applications in facial enhancement, surveillance, and digital restoration. Our code, model weights, and results are available at https://github.com/Habiba123-stack/SwinIFS.",
    "url": "https://arxiv.org/abs/2601.01406"
  },
  {
    "id": "2601.01202",
    "title": "RefSR-Adv: Adversarial Attack on Reference-based Image Super-Resolution Models",
    "published": "2026-01-03",
    "authors": [
      "Jiazhu Dai",
      "Huihui Jiang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Single Image Super-Resolution (SISR) aims to recover high-resolution images from low-resolution inputs. Unlike SISR, Reference-based Super-Resolution (RefSR) leverages an additional high-resolution reference image to facilitate the recovery of high-frequency textures. However, existing research mainly focuses on backdoor attacks targeting RefSR, while the vulnerability of the adversarial attacks targeting RefSR has not been fully explored. To fill this research gap, we propose RefSR-Adv, an adversarial attack that degrades SR outputs by perturbing only the reference image. By maximizing the difference between adversarial and clean outputs, RefSR-Adv induces significant performance degradation and generates severe artifacts across CNN, Transformer, and Mamba architectures on the CUFED5, WR-SR, and DRefSR datasets. Importantly, experiments confirm a positive correlation between the similarity of the low-resolution input and the reference image and attack effectiveness, revealing that the model's over-reliance on reference features is a key security flaw. This study reveals a security vulnerability in RefSR systems, aiming to urge researchers to pay attention to the robustness of RefSR.",
    "url": "https://arxiv.org/abs/2601.01202"
  },
  {
    "id": "2512.09115",
    "title": "SuperF: Neural Implicit Fields for Multi-Image Super-Resolution",
    "published": "2025-12-09",
    "authors": [
      "Sander Riisøen Jyhne",
      "Christian Igel",
      "Morten Goodwin",
      "Per-Arne Andersen",
      "Serge Belongie",
      "Nico Lang"
    ],
    "venue": "ICLR 2026",
    "comment": "Published at ICLR 2026, Project website: https://sjyhne.github.io/superf/, 23 pages, 13 figures, 8 table",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [],
    "abstract": "High-resolution imagery is often hindered by limitations in sensor technology, atmospheric conditions, and costs. Such challenges occur in satellite remote sensing, but also with handheld cameras, such as our smartphones. Hence, super-resolution aims to enhance the image resolution algorithmically. Since single-image super-resolution requires solving an inverse problem, such methods must exploit strong priors, e.g. learned from high-resolution training data, or be constrained by auxiliary data, e.g. by a high-resolution guide from another modality. While qualitatively pleasing, such approaches often lead to \"hallucinated\" structures that do not match reality. In contrast, multi-image super-resolution (MISR) aims to improve the (optical) resolution by constraining the super-resolution process with multiple views taken with sub-pixel shifts. Here, we propose SuperF, a test-time optimization approach for MISR that leverages coordinate-based neural networks, also called neural fields. Their ability to represent continuous signals with an implicit neural representation (INR) makes them an ideal fit for the MISR task. The key characteristic of our approach is to share an INR for multiple shifted low-resolution frames and to jointly optimize the frame alignment with the INR. Our approach advances related INR baselines, adopted from burst fusion for layer separation, by directly parameterizing the sub-pixel alignment as optimizable affine transformation parameters and by optimizing via a super-sampled coordinate grid that corresponds to the output resolution. Our experiments yield compelling results on simulated bursts of satellite imagery and ground-level images from handheld cameras, with upsampling factors of up to 8. A key advantage of SuperF is that this approach does not rely on any high-resolution training data.",
    "url": "https://arxiv.org/abs/2512.09115"
  },
  {
    "id": "2512.01390",
    "title": "FRAMER: Frequency-Aligned Self-Distillation with Adaptive Modulation Leveraging Diffusion Priors for Real-World Image Super-Resolution",
    "published": "2025-12-01",
    "authors": [
      "Seungho Choi",
      "Jeahun Sung",
      "Jihyong Oh"
    ],
    "venue": "CVPR 2026",
    "comment": "CVPR 2026 (camera ready ver.). Please visit our project page at https://cmlab-korea.github.io/FRAMER/",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Real-image super-resolution (Real-ISR) seeks to recover HR images from LR inputs with mixed, unknown degradations. While diffusion models surpass GANs in perceptual quality, they under-reconstruct high-frequency (HF) details due to a low-frequency (LF) bias and a depth-wise \"low-first, high-later\" hierarchy. We introduce FRAMER, a plug-and-play training scheme that exploits diffusion priors without changing the backbone or inference. At each denoising step, the final-layer feature map teaches all intermediate layers. Teacher and student feature maps are decomposed into LF/HF bands via FFT masks to align supervision with the model's internal frequency hierarchy. For LF, an Intra Contrastive Loss (IntraCL) stabilizes globally shared structure. For HF, an Inter Contrastive Loss (InterCL) sharpens instance-specific details using random-layer and in-batch negatives. Two adaptive modulators, Frequency-based Adaptive Weight (FAW) and Frequency-based Alignment Modulation (FAM), reweight per-layer LF/HF signals and gate distillation by current similarity. Across U-Net and DiT backbones (e.g., Stable Diffusion 2, 3), FRAMER consistently improves PSNR/SSIM and perceptual metrics (LPIPS, NIQE, MANIQA, MUSIQ). Ablations validate the final-layer teacher and random-layer negatives.",
    "url": "https://arxiv.org/abs/2512.01390"
  },
  {
    "id": "2511.16024",
    "title": "Mixture of Ranks with Degradation-Aware Routing for One-Step Real-World Image Super-Resolution",
    "published": "2025-11-20",
    "authors": [
      "Xiao He",
      "Zhijun Tu",
      "Kun Cheng",
      "Mingrui Zhu",
      "Jie Hu",
      "Nannan Wang"
    ],
    "venue": "AAAI 2026",
    "comment": "16 pages, Accepted by AAAI 2026, v2: corrected typos",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "The demonstrated success of sparsely-gated Mixture-of-Experts (MoE) architectures, exemplified by models such as DeepSeek and Grok, has motivated researchers to investigate their adaptation to diverse domains. In real-world image super-resolution (Real-ISR), existing approaches mainly rely on fine-tuning pre-trained diffusion models through Low-Rank Adaptation (LoRA) module to reconstruct high-resolution (HR) images. However, these dense Real-ISR models are limited in their ability to adaptively capture the heterogeneous characteristics of complex real-world degraded samples or enable knowledge sharing between inputs under equivalent computational budgets. To address this, we investigate the integration of sparse MoE into Real-ISR and propose a Mixture-of-Ranks (MoR) architecture for single-step image super-resolution. We introduce a fine-grained expert partitioning strategy that treats each rank in LoRA as an independent expert. This design enables flexible knowledge recombination while isolating fixed-position ranks as shared experts to preserve common-sense features and minimize routing redundancy. Furthermore, we develop a degradation estimation module leveraging CLIP embeddings and predefined positive-negative text pairs to compute relative degradation scores, dynamically guiding expert activation. To better accommodate varying sample complexities, we incorporate zero-expert slots and propose a degradation-aware load-balancing loss, which dynamically adjusts the number of active experts based on degradation severity, ensuring optimal computational resource allocation. Comprehensive experiments validate our framework's effectiveness and state-of-the-art performance.",
    "url": "https://arxiv.org/abs/2511.16024"
  },
  {
    "id": "2511.13175",
    "title": "HDW-SR: High-Frequency Guided Diffusion Model based on Wavelet Decomposition for Image Super-Resolution",
    "published": "2025-11-17",
    "authors": [
      "Chao Yang",
      "Boqian Zhang",
      "Jinghao Xu",
      "Guang Jiang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion-based methods have shown great promise in single image super-resolution (SISR); however, existing approaches often produce blurred fine details due to insufficient guidance in the high-frequency domain. To address this issue, we propose a High-Frequency Guided Diffusion Network based on Wavelet Decomposition (HDW-SR), which replaces the conventional U-Net backbone in diffusion frameworks. Specifically, we perform diffusion only on the residual map, allowing the network to focus more effectively on high-frequency information restoration. We then introduce wavelet-based downsampling in place of standard CNN downsampling to achieve multi-scale frequency decomposition, enabling sparse cross-attention between the high-frequency subbands of the pre-super-resolved image and the low-frequency subbands of the diffused image for explicit high-frequency guidance. Moreover, a Dynamic Thresholding Block (DTB) is designed to refine high-frequency selection during the sparse attention process. During upsampling, the invertibility of the wavelet transform ensures low-loss feature reconstruction. Experiments on both synthetic and real-world datasets demonstrate that HDW-SR achieves competitive super-resolution performance, excelling particularly in recovering fine-grained image details. The code will be available after acceptance.",
    "url": "https://arxiv.org/abs/2511.13175"
  },
  {
    "id": "2510.26339",
    "title": "GLYPH-SR: Can We Achieve Both High-Quality Image Super-Resolution and High-Fidelity Text Recovery via VLM-guided Latent Diffusion Model?",
    "published": "2025-10-30",
    "authors": [
      "Mingyu Sung",
      "Seungjae Ham",
      "Kangwoo Kim",
      "Yeokyoung Yoon",
      "Sangseok Yun",
      "Il-Min Kim"
    ],
    "venue": "ICLR 2026",
    "comment": "11 pages, 6 figures. Includes supplementary material. Under review as a conference paper at ICLR 2026",
    "pillar": "P5_Semantic_Reference",
    "tags": [
      "Efficiency/Compression",
      "Spectral/Frequency"
    ],
    "labs": [],
    "abstract": "Image super-resolution(SR) is fundamental to many vision system-from surveillance and autonomy to document analysis and retail analytics-because recovering high-frequency details, especially scene-text, enables reliable downstream perception. Scene-text, i.e., text embedded in natural images such as signs, product labels, and storefronts, often carries the most actionable information; when characters are blurred or hallucinated, optical character recognition(OCR) and subsequent decisions fail even if the rest of the image appears sharp. Yet previous SR research has often been tuned to distortion (PSNR/SSIM) or learned perceptual metrics (LIPIS, MANIQA, CLIP-IQA, MUSIQ) that are largely insensitive to character-level errors. Furthermore, studies that do address text SR often focus on simplified benchmarks with isolated characters, overlooking the challenges of text within complex natural scenes. As a result, scene-text is effectively treated as generic texture. For SR to be effective in practical deployments, it is therefore essential to explicitly optimize for both text legibility and perceptual quality. We present GLYPH-SR, a vision-language-guided diffusion framework that aims to achieve both objectives jointly. GLYPH-SR utilizes a Text-SR Fusion ControlNet(TS-ControlNet) guided by OCR data, and a ping-pong scheduler that alternates between text- and scene-centric guidance. To enable targeted text restoration, we train these components on a synthetic corpus while keeping the main SR branch frozen. Across SVT, SCUT-CTW1500, and CUTE80 at x4, and x8, GLYPH-SR improves OCR F1 by up to +15.18 percentage points over diffusion/GAN baseline (SVT x8, OpenOCR) while maintaining competitive MANIQA, CLIP-IQA, and MUSIQ. GLYPH-SR is designed to satisfy both objectives simultaneously-high readability and high visual realism-delivering SR that looks right and reds right.",
    "url": "https://arxiv.org/abs/2510.26339"
  },
  {
    "id": "2510.08799",
    "title": "SkipSR: Faster Super Resolution with Token Skipping",
    "published": "2025-10-09",
    "authors": [
      "Rohan Choudhury",
      "Shanchuan Lin",
      "Jianyi Wang",
      "Hao Chen",
      "Qi Zhao",
      "Feng Cheng"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "14 pages, 7 figures",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression"
    ],
    "labs": [
      "ByteDance"
    ],
    "abstract": "Diffusion-based super-resolution (SR) is a key component in video generation and video restoration, but is slow and expensive, limiting scalability to higher resolutions and longer videos. Our key insight is that many regions in video are inherently low-detail and gain little from refinement, yet current methods process all pixels uniformly. To take advantage of this, we propose SkipSR, a simple framework for accelerating video SR by identifying low-detail regions directly from low-resolution input, then skipping computation on them entirely, only super-resolving the areas that require refinement. This simple yet effective strategy preserves perceptual quality in both standard and one-step diffusion SR models while significantly reducing computation. In standard SR benchmarks, our method achieves up to 60% faster end-to-end latency than prior models on 720p videos with no perceptible loss in quality. Video demos are available at https://rccchoudhury.github.io/skipsr/",
    "url": "https://arxiv.org/abs/2510.08799"
  },
  {
    "id": "2509.23774",
    "title": "Texture Vector-Quantization and Reconstruction Aware Prediction for Generative Super-Resolution",
    "published": "2025-09-28",
    "authors": [
      "Qifan Li",
      "Jiale Zou",
      "Jinhua Zhang",
      "Wei Long",
      "Xingyu Zhou",
      "Shuhang Gu"
    ],
    "venue": "ICLR 2026",
    "comment": "Accepted to ICLR 2026",
    "pillar": "P3_Discrete_VAR",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "Vector-quantized based models have recently demonstrated strong potential for visual prior modeling. However, existing VQ-based methods simply encode visual features with nearest codebook items and train index predictor with code-level supervision. Due to the richness of visual signal, VQ encoding often leads to large quantization error. Furthermore, training predictor with code-level supervision can not take the final reconstruction errors into consideration, result in sub-optimal prior modeling accuracy. In this paper we address the above two issues and propose a Texture Vector-Quantization and a Reconstruction Aware Prediction strategy. The texture vector-quantization strategy leverages the task character of super-resolution and only introduce codebook to model the prior of missing textures. While the reconstruction aware prediction strategy makes use of the straight-through estimator to directly train index predictor with image-level supervision. Our proposed generative SR model (TVQ&RAP) is able to deliver photo-realistic SR results with small computational cost.",
    "url": "https://arxiv.org/abs/2509.23774"
  },
  {
    "id": "2509.10122",
    "title": "Realism Control One-step Diffusion for Real-World Image Super-Resolution",
    "published": "2025-09-12",
    "authors": [
      "Zongliang Wu",
      "Siming Zheng",
      "Peng-Tao Jiang",
      "Xin Yuan"
    ],
    "venue": "AAAI 2026",
    "comment": "Supplementary materials is included. The paper is accepted by AAAI 2026 (Oral). Code and models: https://zongliang-wu.github.io/RCOD-SR/",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Pre-trained diffusion models have shown great potential in real-world image super-resolution (Real-ISR) tasks by enabling high-resolution reconstructions. While one-step diffusion (OSD) methods significantly improve efficiency compared to traditional multi-step approaches, they still have limitations in balancing fidelity and realism across diverse scenarios. Since the OSDs for SR are usually trained or distilled by a single timestep, they lack flexible control mechanisms to adaptively prioritize these competing objectives, which are inherently manageable in multi-step methods through adjusting sampling steps. To address this challenge, we propose a Realism Controlled One-step Diffusion (RCOD) framework for Real-ISR. RCOD provides a latent domain grouping strategy that enables explicit control over fidelity-realism trade-offs during the noise prediction phase with minimal training paradigm modifications and original training data. A degradation-aware sampling strategy is also introduced to align distillation regularization with the grouping strategy and enhance the controlling of trade-offs. Moreover, a visual prompt injection module is used to replace conventional text prompts with degradation-aware visual tokens, enhancing both restoration accuracy and semantic consistency. Our method achieves superior fidelity and perceptual quality while maintaining computational efficiency. Extensive experiments demonstrate that RCOD outperforms state-of-the-art OSD methods in both quantitative metrics and visual qualities, with flexible realism control capabilities in the inference stage.",
    "url": "https://arxiv.org/abs/2509.10122"
  },
  {
    "id": "2508.17434",
    "title": "TinySR: Pruning Diffusion for Real-World Image Super-Resolution",
    "published": "2025-08-24",
    "authors": [
      "Linwei Dong",
      "Qingnan Fan",
      "Yuhang Yu",
      "Qi Zhang",
      "Jinwei Chen",
      "Yawei Luo"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [
      "vivo"
    ],
    "abstract": "Real-world image super-resolution (Real-ISR) focuses on recovering high-quality images from low-resolution inputs that suffer from complex degradations like noise, blur, and compression. Recently, diffusion models (DMs) have shown great potential in this area by leveraging strong generative priors to restore fine details. However, their iterative denoising process incurs high computational overhead, posing challenges for real-time applications. Although one-step distillation methods, such as OSEDiff and TSD-SR, offer faster inference, they remain fundamentally constrained by their large, over-parameterized model architectures. In this work, we present TinySR, a compact yet effective diffusion model specifically designed for Real-ISR that achieves real-time performance while maintaining perceptual quality. We introduce a Dynamic Inter-block Activation and an Expansion-Corrosion Strategy to facilitate more effective decision-making in depth pruning. We achieve VAE compression through channel pruning, attention removal and lightweight SepConv. We eliminate time- and prompt-related modules and perform pre-caching techniques to further speed up the model. TinySR significantly reduces computational cost and model size, achieving up to 5.68x speedup and 83% parameter reduction compared to its teacher TSD-SR, while still providing high quality results.",
    "url": "https://arxiv.org/abs/2508.17434"
  },
  {
    "id": "2503.13358",
    "title": "One-Step Residual Shifting Diffusion for Image Super-Resolution via Distillation",
    "published": "2025-03-17",
    "authors": [
      "Daniil Selikhanovych",
      "David Li",
      "Aleksei Leonov",
      "Nikita Gushchin",
      "Sergei Kushneriuk",
      "Alexander Filippov"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "ICML-2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Real-World/Blind"
    ],
    "labs": [],
    "abstract": "Diffusion models for super-resolution (SR) produce high-quality visual results but require expensive computational costs. Despite the development of several methods to accelerate diffusion-based SR models, some (e.g., SinSR) fail to produce realistic perceptual details, while others (e.g., OSEDiff) may hallucinate non-existent structures. To overcome these issues, we present RSD, a new distillation method for ResShift. Our method is based on training the student network to produce images such that a new fake ResShift model trained on them will coincide with the teacher model. RSD achieves single-step restoration and outperforms the teacher by a noticeable margin in various perceptual metrics (LPIPS, CLIPIQA, MUSIQ). We show that our distillation method can surpass SinSR, the other distillation-based method for ResShift, making it on par with state-of-the-art diffusion SR distillation methods with limited computational costs in terms of perceptual quality. Compared to SR methods based on pre-trained text-to-image models, RSD produces competitive perceptual quality and requires fewer parameters, GPU memory, and training cost. We provide experimental results on various real-world and synthetic datasets, including RealSR, RealSet65, DRealSR, ImageNet, and DIV2K. We provide the code at https://github.com/Daniil-Selikhanovych/RSD.",
    "url": "https://arxiv.org/abs/2503.13358"
  },
  {
    "id": "2503.13074",
    "title": "Bridging the Perception Gap in Image Super-Resolution Evaluation",
    "published": "2025-03-17",
    "authors": [
      "Shaolin Su",
      "Josep M. Rocafort",
      "Danna Xue",
      "David Serrano-Lozano",
      "Lei Sun",
      "Javier Vazquez-Corral"
    ],
    "venue": "CVPR 2026",
    "comment": "Accepted to CVPR 2026",
    "pillar": "P6_Audit_Eval",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [],
    "abstract": "As super-resolution (SR) techniques advance, we observe a growing distrust of evaluation metrics in recent SR research. An inconsistency often emerges between certain evaluation criteria and human perceptual preference. Although current SR research employs varying metrics to evaluate SR performance, it remains underexplored how robust and reliable these metrics actually are. To bridge this gap, we conduct a comprehensive analysis of widely used image quality metrics, examining their consistency with human perception when evaluating state-of-the-art SR models. We show that some metrics exhibit only limited-or even negative-correlation with human preferences. We further identify several intrinsic challenges in SR evaluation that compromise the effectiveness of both full-reference (FR) and no-reference (NR) image quality assessment (IQA) frameworks. To address these issues, we propose a simple yet effective Relative Quality Index (RQI) framework, which assesses the relative quality discrepancy between image pairs. Our framework enables easy integration and notable improvements for existing IQA metrics in SR evaluation. Moreover, it can be utilized as a valuable training guide for SR models, enabling the generation of images with more realistic details while maintaining structural fidelity.",
    "url": "https://arxiv.org/abs/2503.13074"
  },
  {
    "id": "2503.06617",
    "title": "Pixel to Gaussian: Ultra-Fast Continuous Super-Resolution with 2D Gaussian Modeling",
    "published": "2025-03-09",
    "authors": [
      "Long Peng",
      "Anran Wu",
      "Wenbo Li",
      "Peizhe Xia",
      "Xueyuan Dai",
      "Xinjie Zhang"
    ],
    "venue": "arXiv 2026 Preprint",
    "comment": "Tech Report",
    "pillar": "P2_Continuous_Primitives",
    "tags": [
      "Efficiency/Compression"
    ],
    "labs": [
      "Huawei",
      "HKUST-GZ"
    ],
    "abstract": "Arbitrary-scale super-resolution (ASSR) aims to reconstruct high-resolution (HR) images from low-resolution (LR) inputs with arbitrary upsampling factors using a single model, addressing the limitations of traditional SR methods constrained to fixed-scale factors (\\textit{e.g.}, $\\times$ 2). Recent advances leveraging implicit neural representation (INR) have achieved great progress by modeling coordinate-to-pixel mappings. However, the efficiency of these methods may suffer from repeated upsampling and decoding, while their reconstruction fidelity and quality are constrained by the intrinsic representational limitations of coordinate-based functions. To address these challenges, we propose a novel ContinuousSR framework with a Pixel-to-Gaussian paradigm, which explicitly reconstructs 2D continuous HR signals from LR images using Gaussian Splatting. This approach eliminates the need for time-consuming upsampling and decoding, enabling extremely fast arbitrary-scale super-resolution. Once the Gaussian field is built in a single pass, ContinuousSR can perform arbitrary-scale rendering in just 1ms per scale. Our method introduces several key innovations. Through statistical ana",
    "url": "https://arxiv.org/abs/2503.06617"
  },
  {
    "id": "2412.09465",
    "title": "OFTSR: One-Step Flow for Image Super-Resolution with Tunable Fidelity-Realism Trade-offs",
    "published": "2024-12-12",
    "authors": [
      "Yuanzhi Zhu",
      "Ruiqing Wang",
      "Shilin Lu",
      "Junnan Li",
      "Hanshu Yan",
      "Kai Zhang"
    ],
    "venue": "ICLR 2026",
    "comment": "ICLR 2026",
    "pillar": "P4_Generative_Flow",
    "tags": [
      "One-Step/Distill",
      "Efficiency/Compression",
      "Preference/RL-Align"
    ],
    "labs": [
      "NJU"
    ],
    "abstract": "Recent advances in diffusion and flow-based generative models have demonstrated remarkable success in image restoration tasks, achieving superior perceptual quality compared to traditional deep learning approaches. However, these methods either require numerous sampling steps to generate high-quality images, resulting in significant computational overhead, or rely on common model distillation, which usually imposes a fixed fidelity-realism trade-off and thus lacks flexibility. In this paper, we introduce OFTSR, a novel flow-based framework for one-step image super-resolution that can produce outputs with tunable levels of fidelity and realism. Our approach first trains a conditional flow-based super-resolution model to serve as a teacher model. We then distill this teacher model by applying a specialized constraint. Specifically, we force the predictions from our one-step student model for same input to lie on the same sampling ODE trajectory of the teacher model. This alignment ensures that the student model's single-step predictions from initial states match the teacher's predictions from a closer intermediate state. Through extensive experiments on datasets including FFHQ (256$\\times$256), DIV2K, and ImageNet (256$\\times$256), we demonstrate that OFTSR achieves state-of-the-art performance for one-step image super-resolution, while having the ability to flexibly tune the fidelity-realism trade-off. Codes: \\href{https://github.com/yuanzhi-zhu/OFTSR}{https://github.com/yuanzhi-zhu/OFTSR}.",
    "url": "https://arxiv.org/abs/2412.09465"
  }
];

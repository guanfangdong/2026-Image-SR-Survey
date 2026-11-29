(function () {
  const IS_EN = document.documentElement.lang.toLowerCase().startsWith('en');
  const PILLAR_NAMES = IS_EN ? {
    P1_Physical_Efficient: 'P1 · Observation-intrinsic constraints and physical/multidimensional compression',
    P2_Continuous_Primitives: 'P2 · Continuous geometric primitives and implicit fields',
    P3_Discrete_VAR: 'P3 · Hierarchical discrete vocabularies and VAR autoregression',
    P4_Generative_Flow: 'P4 · Pixel regression, flow distillation, and preference alignment',
    P5_Semantic_Reference: 'P5 · World knowledge, MLLM reasoning, and reference grounding',
    P6_Audit_Eval: 'P6 · Cognitive auditing, evaluation redesign, and on-device competitions'
  } : {
    P1_Physical_Efficient: 'P1 · 观测内生与物理/多维压缩',
    P2_Continuous_Primitives: 'P2 · 连续几何基元与隐式场',
    P3_Discrete_VAR: 'P3 · 层次离散词表与 VAR 自回归',
    P4_Generative_Flow: 'P4 · 像素回归、流场蒸馏与偏好对齐',
    P5_Semantic_Reference: 'P5 · 世界知识、MLLM推理与参考接地',
    P6_Audit_Eval: 'P6 · 认知审计、评测重构与端侧竞赛'
  };

  // Theme toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('sr_survey_theme') || 'light';
  if (savedTheme === 'dark') root.setAttribute('data-theme', 'dark');

  window.toggleTheme = function () {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    if (next === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    localStorage.setItem('sr_survey_theme', next);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.textContent = next === 'dark' ? (IS_EN ? '☀️ Light mode' : '☀️ 浅色模式') : (IS_EN ? '🌙 Dark mode' : '🌙 深色模式');
  };

  // Mobile sidebar toggle
  window.toggleSidebar = function () {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.toggle('open');
  };

  // Reading progress & Scroll spy
  function initScrollSpy() {
    const progressEl = document.getElementById('reading-progress');
    const links = Array.from(document.querySelectorAll('.toc-link'));
    const targets = links
      .map(l => ({ link: l, el: document.querySelector(l.getAttribute('href')) }))
      .filter(x => x.el);

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      if (progressEl) progressEl.style.width = pct.toFixed(1) + '%';

      let current = targets[0];
      const y = window.scrollY + 120;
      for (const item of targets) {
        if (item.el.offsetTop <= y) current = item;
      }
      links.forEach(l => l.classList.remove('active'));
      if (current) current.link.classList.add('active');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Lightbox for all original figures
  function initLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-cap');
    if (!lb) return;

    document.querySelectorAll('.fig-img-wrap img').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        const card = img.closest('.fig-card');
        const capEl = card ? card.querySelector('.fig-caption') : null;
        lbCap.innerHTML = capEl ? capEl.innerHTML : (img.alt || '');
        lb.classList.add('open');
      });
    });

    lb.addEventListener('click', e => {
      if (e.target === lb || e.target.classList.contains('lightbox-close')) {
        lb.classList.remove('open');
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') lb.classList.remove('open');
    });
  }

  // Count words in the English translation; retain the character count for the Chinese source.
  function initWordCount() {
    const bodyEl = document.getElementById('survey-prose');
    if (!bodyEl) return;
    const text = bodyEl.innerText || '';
    const el1 = document.getElementById('word-count-badge');
    const el2 = document.getElementById('sidebar-wc');
    if (IS_EN) {
      const words = text.trim().split(/\s+/).filter(Boolean).length.toLocaleString();
      if (el1) el1.textContent = 'English translation: ' + words + ' words';
      if (el2) el2.textContent = words + ' words';
      return;
    }
    const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const nonSpace = text.replace(/\s+/g, '').length;
    if (el1) el1.textContent = (nonSpace / 10000).toFixed(2) + ' 万字 (汉字 ' + cjk.toLocaleString() + ')';
    if (el2) el2.textContent = Math.round(nonSpace / 1000) + 'k字';
  }

  // Interactive 169-paper catalog
  function initCatalog() {
    const data = window.PAPERS_CATALOG || [];
    const listEl = document.getElementById('catalog-list');
    const countEl = document.getElementById('catalog-count');
    const searchEl = document.getElementById('cat-search');
    const pillarEl = document.getElementById('cat-pillar');
    const labEl = document.getElementById('cat-lab');
    const venueEl = document.getElementById('cat-venue');
    if (!listEl || !data.length) return;

    // Populate lab & venue dropdowns dynamically
    const labs = new Set();
    const venues = new Set();
    data.forEach(p => {
      (p.labs || []).forEach(l => labs.add(l));
      if (p.venue) venues.add(p.venue);
    });
    Array.from(labs).sort().forEach(l => {
      const opt = document.createElement('option');
      opt.value = l; opt.textContent = l;
      labEl.appendChild(opt);
    });
    Array.from(venues).sort().forEach(v => {
      const opt = document.createElement('option');
      opt.value = v; opt.textContent = v;
      venueEl.appendChild(opt);
    });

    function render() {
      const q = (searchEl.value || '').trim().toLowerCase();
      const pil = pillarEl.value;
      const lb = labEl.value;
      const vn = venueEl.value;

      const filtered = data.filter(p => {
        if (pil !== 'ALL' && p.pillar !== pil) return false;
        if (lb !== 'ALL') {
          if (lb === 'HAS_LAB') {
            if (!p.labs || !p.labs.length) return false;
          } else if (!(p.labs || []).includes(lb)) return false;
        }
        if (vn !== 'ALL' && p.venue !== vn) return false;
        if (q) {
          const hay = (p.id + ' ' + p.title + ' ' + p.abstract + ' ' + (p.authors || []).join(' ') + ' ' + (p.labs || []).join(' ')).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      countEl.textContent = IS_EN ? 'Showing ' + filtered.length + ' / ' + data.length + ' papers (click a title to open the arXiv paper)' : '当前匹配 ' + filtered.length + ' / ' + data.length + ' 篇（点击标题直达 arXiv 原文）';
      listEl.innerHTML = filtered.map(p => {
        const labHtml = (p.labs || []).map(l => `<span class="tag tag-lab">${l}</span>`).join('');
        const tagHtml = (p.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
        return `
          <div class="paper-row">
            <div class="paper-row-head">
              <a class="paper-row-title" href="${p.url}" target="_blank" rel="noopener">[${p.id}] ${p.title}</a>
              <span class="tag tag-venue">${p.venue}</span>
            </div>
            <div class="paper-row-meta">${p.published} · ${(p.authors || []).join(', ')} · <strong>${PILLAR_NAMES[p.pillar] || p.pillar}</strong></div>
            <details style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);">
              <summary style="cursor:pointer;color:var(--accent);">展开摘要与机构/标签</summary>
              <p style="margin:6px 0 4px;line-height:1.6;">${p.abstract}</p>
            </details>
            <div class="paper-tags">${labHtml}${tagHtml}</div>
          </div>
        `;
      }).join('');
      listEl.querySelectorAll('details summary').forEach(summary => {
        summary.textContent = IS_EN ? 'Show abstract, affiliations & tags' : '展开摘要与机构/标签';
      });
    }

    [searchEl, pillarEl, labEl, venueEl].forEach(el => {
      if (el) el.addEventListener('input', render);
      if (el) el.addEventListener('change', render);
    });
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-btn');
    if (btn) btn.textContent = root.getAttribute('data-theme') === 'dark' ? (IS_EN ? '☀️ Light mode' : '☀️ 浅色模式') : (IS_EN ? '🌙 Dark mode' : '🌙 深色模式');
    initScrollSpy();
    initLightbox();
    initWordCount();
    initCatalog();
    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  });
})();

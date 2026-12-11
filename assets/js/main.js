/* =====================================================================
   main.js — interactivity for angonabiswas.github.io
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  $('#year').textContent = new Date().getFullYear();

  /* ---------------- Toast + copy ---------------- */
  const toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  }
  async function copyText(t, msg) {
    try { await navigator.clipboard.writeText(t); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    showToast(msg || 'Copied to clipboard');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (b) copyText(b.dataset.copy, 'Email copied');
  });

  /* ---------------- Theme: auto → light → dark ---------------- */
  const root = document.documentElement;
  const themeBtn = $('#themeToggle');
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  let mode = 'auto';
  try { mode = localStorage.getItem('themeMode') || 'auto'; } catch (e) {}
  function applyTheme() {
    const dark = mode === 'dark' || (mode === 'auto' && mq.matches);
    dark ? root.setAttribute('data-theme', 'dark') : root.removeAttribute('data-theme');
    const icon = { auto: 'fa-circle-half-stroke', light: 'fa-sun', dark: 'fa-moon' }[mode];
    themeBtn.innerHTML = `<i class="fa-solid ${icon}"></i>`;
    themeBtn.title = 'Theme: ' + mode;
  }
  applyTheme();
  mq.addEventListener && mq.addEventListener('change', () => mode === 'auto' && applyTheme());
  themeBtn.addEventListener('click', () => {
    mode = { auto: 'light', light: 'dark', dark: 'auto' }[mode];
    try { localStorage.setItem('themeMode', mode); } catch (e) {}
    applyTheme(); showToast('Theme: ' + mode);
  });

  /* ---------------- Mobile menu + active link ---------------- */
  const navLinks = $('#navLinks');
  $('#menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  const links = $$('a', navLinks);
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) secObs.observe(s); });

  /* ---------------- Scroll progress + back to top ---------------- */
  const prog = $('#progress'), toTop = $('#toTop');
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', scrollY > 700);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- Reveal on scroll ---------------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
  }, { threshold: 0.08 });
  function observeReveals(scope) { $$('.reveal:not(.in)', scope || document).forEach(el => revObs.observe(el)); }

  /* ---------------- Counters ---------------- */
  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, suf = el.dataset.suffix || '';
      cntObs.unobserve(el);
      if (reduceMotion) { el.textContent = target + suf; return; }
      const t0 = performance.now(), dur = 1400;
      (function step(t) {
        const p = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + (p === 1 ? suf : '');
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* ---------------- Typed subtitle ---------------- */
  const phrases = ['computer vision', 'vision-language models', 'generative AI for microscopy', 'agentic AI workflows', 'AI for plant science'];
  const typedEl = $('#typed');
  if (reduceMotion) typedEl.textContent = phrases[0];
  else {
    let pi = 0, ci = 0, del = false;
    (function tick() {
      const w = phrases[pi];
      typedEl.textContent = w.slice(0, ci);
      if (!del && ci < w.length) { ci++; setTimeout(tick, 65); }
      else if (!del) { del = true; setTimeout(tick, 1700); }
      else if (ci > 0) { ci--; setTimeout(tick, 32); }
      else { del = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 300); }
    })();
  }

  /* ---------------- Hero network canvas ---------------- */
  (function heroCanvas() {
    const cv = $('#heroCanvas'); if (!cv || reduceMotion) return;
    const ctx = cv.getContext('2d');
    let W, H, pts = [], mouse = { x: -999, y: -999 }, running = true;
    const DPR = Math.min(2, devicePixelRatio || 1);
    function resize() {
      const r = cv.parentElement.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.round(Math.min(70, W * H / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    }
    resize(); addEventListener('resize', resize);
    cv.parentElement.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(en => { running = en[0].isIntersecting; if (running) requestAnimationFrame(draw); }).observe(cv);
    function draw() {
      if (!running) return;
      const accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#b5172f';
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      ctx.strokeStyle = accent; ctx.fillStyle = accent;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.globalAlpha = (1 - d / 120) * .22; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 160) { ctx.globalAlpha = (1 - dm / 160) * .5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(a.x, a.y, 2, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  /* ---------------- News ---------------- */
  const SHOW_NEWS = 6;
  const newsList = $('#newsList');
  newsList.innerHTML = NEWS.map((n, i) =>
    `<li class="reveal ${i >= SHOW_NEWS ? 'hidden' : ''}"><span class="date">${n.date}</span><span>${n.text}</span></li>`).join('');
  const newsMore = $('#newsMore');
  if (NEWS.length <= SHOW_NEWS) newsMore.style.display = 'none';
  newsMore.addEventListener('click', () => {
    const open = newsMore.dataset.open === '1';
    $$('li', newsList).forEach((li, i) => { if (i >= SHOW_NEWS) { li.classList.toggle('hidden', open); li.classList.add('in'); } });
    newsMore.dataset.open = open ? '0' : '1';
    newsMore.innerHTML = open ? '<i class="fa-solid fa-chevron-down"></i> Show all news' : '<i class="fa-solid fa-chevron-up"></i> Show less';
  });

  /* ---------------- Research map (SVG) ---------------- */
  (function researchMap() {
    const svg = $('#researchMap'), tip = $('#vizTip'); if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const interests = [
      { id: 'cv',    label: 'Computer Vision',         y: 70,  desc: 'Classification, detection and transformers for scientific images.' },
      { id: 'gen',   label: 'Generative Vision',       y: 165, desc: 'Masked autoencoders, Stable Diffusion and LoRA for restoration and synthesis.' },
      { id: 'vlm',   label: 'VLMs & Agentic AI',       y: 260, desc: 'In-context learning, multi-step tool-using agents, LLM decision support.' },
      { id: 'sci',   label: 'Microscopy & Plant AI',   y: 355, desc: 'AFM imaging, cell microscopy, plant phenotyping and agriculture.' },
      { id: 'robot', label: 'Robotics & UAV',          y: 450, desc: 'Next direction: drone imagery and perception for field robotics.' }
    ];
    const projects = [
      { id: 'aiafm',     label: 'AI-AFM Restoration',      y: 50,  card: 'proj-aiafm',     desc: 'Ph.D. thesis · MAE (ViT-B/16) defect-region reconstruction for AFM scans.' },
      { id: 'agentic',   label: 'Agentic VLM Morphology',  y: 125, card: 'proj-agentic',   desc: 'M.Sc. thesis · five-call agentic VLM pipeline, 16-class morphology.' },
      { id: 'llm',       label: 'LLM AFM Defect Support',  y: 200, card: 'proj-llm',       desc: 'IEEE OJIM 2025 · DL classifier + LLM corrective guidance (91.43%).' },
      { id: 'microod',   label: 'Micro-OD Cell Detection', y: 275, card: 'proj-microod',   desc: 'Frontiers in AI 2026 · 8 VLMs, 11 cell types, few-shot detection.' },
      { id: 'diffusion', label: 'Diffusion AFM Synthesis', y: 350, card: 'proj-diffusion', desc: 'Stable Diffusion + LoRA synthetic AFM microfibrils.' },
      { id: 'cotton',    label: 'Cotton Phenotyping',      y: 425, card: 'proj-cotton',    desc: 'Current Plant Biology 2026 · nanomechanics + transcriptomics fusion.' },
      { id: 'future',    label: 'Future: UAV crop sensing', y: 490, future: true,          desc: 'Planned direction: remote sensing and drone imagery for agriculture.' }
    ];
    const links = {
      cv: ['aiafm', 'llm', 'microod', 'agentic'],
      gen: ['aiafm', 'diffusion'],
      vlm: ['agentic', 'llm', 'microod'],
      sci: ['aiafm', 'llm', 'microod', 'diffusion', 'cotton', 'agentic'],
      robot: ['future']
    };
    const XC = 120, XI = 430, XP = 800, PH = 34;
    const pw = t => t.length * 7.4 + 30;
    const g = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); (parent || svg).appendChild(el); return el; };

    const defs = g('defs', {});
    const grad = g('radialGradient', { id: 'coreGrad', cx: '35%', cy: '35%' }, defs);
    g('stop', { offset: '0%', 'stop-color': '#e0485f' }, grad); g('stop', { offset: '100%', 'stop-color': '#7d0f20' }, grad);

    const edgeLayer = g('g', {}), nodeLayer = g('g', {});
    const edges = [];
    function curve(x1, y1, x2, y2) { const mx = (x1 + x2) / 2; return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`; }
    interests.forEach(it => {
      edges.push({ a: 'core', b: it.id, el: g('path', { class: 'edge', d: curve(XC + 70, 260, XI - pw(it.label) / 2, it.y) }, edgeLayer) });
      links[it.id].forEach(pid => {
        const p = projects.find(q => q.id === pid);
        edges.push({ a: it.id, b: pid, el: g('path', { class: 'edge', d: curve(XI + pw(it.label) / 2, it.y, XP - pw(p.label) / 2, p.y) }, edgeLayer) });
      });
    });

    const nodes = {};
    const core = g('g', { class: 'node core', 'data-id': 'core' }, nodeLayer);
    g('circle', { cx: XC, cy: 260, r: 72, fill: 'url(#coreGrad)' }, core);
    [['Foundation', -18], ['Models for', 2], ['Scientific', 22], ['Imaging', 42]].forEach(([t, dy]) =>
      g('text', { x: XC, y: 254 + dy, 'text-anchor': 'middle' }, core).textContent = t);
    nodes.core = { el: core, desc: 'Core theme: adapting computer vision and multimodal foundation models to scientific imaging.' };

    function pill(item, x, kind) {
      const w = pw(item.label), grp = g('g', { class: 'node ' + kind, 'data-id': item.id, tabindex: 0 }, nodeLayer);
      const isI = kind === 'interest';
      g('rect', { x: x - w / 2, y: item.y - PH / 2, width: w, height: PH, rx: 17,
        fill: isI ? 'var(--accent-soft)' : 'var(--bg-alt)',
        stroke: item.future ? 'var(--gold)' : (isI ? 'var(--accent)' : 'var(--border)'),
        'stroke-width': 1.6, 'stroke-dasharray': item.future ? '5 4' : '0', style: 'cursor:pointer' }, grp);
      g('text', { x, y: item.y + 4.5, 'text-anchor': 'middle', style: isI ? 'font-weight:600' : '' }, grp).textContent = item.label;
      nodes[item.id] = { el: grp, desc: item.desc, card: item.card };
    }
    interests.forEach(it => pill(it, XI, 'interest'));
    projects.forEach(p => pill(p, XP, 'project'));

    function neighbours(id) {
      const set = new Set([id]);
      edges.forEach(e => { if (e.a === id) set.add(e.b); if (e.b === id) set.add(e.a); });
      if (id === 'core') Object.keys(nodes).forEach(k => set.add(k));
      return set;
    }
    function highlight(id) {
      const nb = neighbours(id);
      Object.entries(nodes).forEach(([k, n]) => n.el.classList.toggle('dim', !nb.has(k)));
      edges.forEach(e => {
        const on = id === 'core' || e.a === id || e.b === id;
        e.el.classList.toggle('hl', on); e.el.classList.toggle('flow', on && !reduceMotion); e.el.classList.toggle('dim', !on);
      });
    }
    function clear() {
      Object.values(nodes).forEach(n => n.el.classList.remove('dim'));
      edges.forEach(e => e.el.classList.remove('hl', 'flow', 'dim')); tip.style.opacity = 0;
    }
    Object.entries(nodes).forEach(([id, n]) => {
      n.el.addEventListener('mouseenter', () => { highlight(id); tip.textContent = n.desc; tip.style.opacity = 1; });
      n.el.addEventListener('mousemove', e => {
        const r = svg.parentElement.getBoundingClientRect();
        tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 270) + 'px'; tip.style.top = (e.clientY - r.top + 14) + 'px';
      });
      n.el.addEventListener('mouseleave', clear);
      n.el.addEventListener('focus', () => highlight(id)); n.el.addEventListener('blur', clear);
      const go = () => { if (n.card) flashTo(document.getElementById(n.card)); };
      n.el.addEventListener('click', go);
      n.el.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    });
  })();

  function flashTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    el.classList.add('in'); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  /* ---------------- Publications ---------------- */
  const TYPE_LABEL = { journal: 'Journal', conference: 'Conference', chapter: 'Book chapter', preprint: 'Preprint', book: 'Book' };
  const TYPE_VAR = { journal: '--c-journal', conference: '--c-conference', chapter: '--c-chapter', preprint: '--c-preprint', book: '--c-book' };
  const ME = 'A. Biswas';
  const state = { type: 'all', q: '', first: false, year: null };

  function authorsHTML(list) {
    return list.map(a => a === ME ? `<b>${a}</b>` : a === 'others' ? 'et al.' : esc(a)).join(', ');
  }
  function linksHTML(p) {
    const L = p.links || {}, out = [];
    if (L.doi) out.push(`<a href="https://doi.org/${L.doi}" target="_blank" rel="noopener"><i class="fa-solid fa-link"></i> DOI</a>`);
    if (L.pdf) out.push(`<a href="${L.pdf}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>`);
    if (L.preprint) out.push(`<a href="${L.preprint}" target="_blank" rel="noopener"><i class="fa-solid fa-scroll"></i> Preprint</a>`);
    if (L.code) out.push(`<a href="${L.code}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>`);
    if (L.poster) out.push(`<a href="${L.poster}" target="_blank" rel="noopener"><i class="fa-solid fa-image"></i> Poster</a>`);
    if (L.project) out.push(`<a href="${L.project}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Project</a>`);
    if (L.link) out.push(`<a href="${L.link}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Link</a>`);
    if (p.summary) out.push(`<button data-sum="${p.id}"><i class="fa-solid fa-align-left"></i> Summary</button>`);
    out.push(`<button data-cite="${p.id}"><i class="fa-solid fa-quote-right"></i> Cite</button>`);
    return out.join('');
  }
  function pubHTML(p) {
    const grp = PUB_GROUPS.find(g => g.id === p.group) || {};
    const thumb = p.thumb ? `<img src="${p.thumb}" alt="" loading="lazy">` : `<i class="fa-solid ${grp.icon || 'fa-file-lines'}"></i>`;
    return `<article class="pub reveal" id="pub-${p.id}" data-id="${p.id}">
      <div class="thumb th-${p.group}">${thumb}<span class="vbadge">${esc(p.venueShort || p.year)}</span></div>
      <div>
        <p class="pub-title">${esc(p.title)}</p>
        <p class="pub-authors">${authorsHTML(p.authors)}</p>
        <p class="pub-venue"><span class="type-badge" style="background:var(${TYPE_VAR[p.type]})">${TYPE_LABEL[p.type]}</span>${esc(p.venue)}, ${p.year}</p>
        <div class="pub-links">${linksHTML(p)}</div>
        ${p.summary ? `<div class="pub-summary" id="sum-${p.id}"><p>${esc(p.summary)}</p></div>` : ''}
      </div>
    </article>`;
  }
  const pubContainer = $('#pubContainer');
  pubContainer.innerHTML = PUB_GROUPS.map(g => {
    const items = PUBLICATIONS.filter(p => p.group === g.id).sort((a, b) => b.year - a.year);
    if (!items.length) return '';
    return `<div class="pub-group" data-group="${g.id}">
      <h3 class="sub-title reveal"><i class="fa-solid ${g.icon}"></i>${g.title} <span class="cnt">${items.length}</span></h3>
      ${items.map(pubHTML).join('')}
    </div>`;
  }).join('') + '<p class="pub-empty" id="pubEmpty" style="display:none">No publications match your filters.</p>';

  function matches(p) {
    if (state.type !== 'all' && p.type !== state.type) return false;
    if (state.first && !p.firstAuthor) return false;
    if (state.year && p.year !== state.year) return false;
    if (state.q) {
      const hay = (p.title + ' ' + p.authors.join(' ') + ' ' + p.venue + ' ' + p.year + ' ' + (p.summary || '')).toLowerCase();
      if (!state.q.split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }
  function applyFilters() {
    let shown = 0;
    PUBLICATIONS.forEach(p => { const ok = matches(p); $('#pub-' + p.id).classList.toggle('hidden', !ok); if (ok) shown++; });
    $$('.pub-group').forEach(g => {
      const vis = $$('.pub:not(.hidden)', g).length;
      g.style.display = vis ? '' : 'none';
      $('.cnt', g).textContent = vis;
    });
    $('#pubEmpty').style.display = shown ? 'none' : '';
    const bits = [];
    if (state.year) bits.push('year ' + state.year);
    if (state.type !== 'all') bits.push(TYPE_LABEL[state.type].toLowerCase());
    if (state.first) bits.push('first-author');
    $('#pubCount').textContent = `Showing ${shown} of ${PUBLICATIONS.length}` + (bits.length ? ' · ' + bits.join(' · ') : '') + (state.year ? ' (click the bar again to clear)' : '');
    $$('.bar-col').forEach(b => b.classList.toggle('sel', +b.dataset.year === state.year));
    $$('.bar-years span').forEach(s => s.classList.toggle('sel', +s.dataset.year === state.year));
  }
  $$('#typeFilters .filter').forEach(b => b.addEventListener('click', () => {
    $$('#typeFilters .filter').forEach(x => x.classList.remove('active')); b.classList.add('active');
    state.type = b.dataset.type; applyFilters();
  }));
  $('#firstOnly').addEventListener('change', e => { state.first = e.target.checked; applyFilters(); });
  $('#pubSearch').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); applyFilters(); });

  pubContainer.addEventListener('click', e => {
    const s = e.target.closest('[data-sum]');
    if (s) { $('#sum-' + s.dataset.sum).classList.toggle('open'); return; }
    const c = e.target.closest('[data-cite]');
    if (c) openCite(c.dataset.cite);
  });

  /* Year chart (stacked by type, click to filter) */
  (function yearChart() {
    const years = PUBLICATIONS.map(p => p.year);
    const min = Math.min(...years), max = Math.max(...years);
    const types = Object.keys(TYPE_LABEL);
    const data = [];
    for (let y = min; y <= max; y++) {
      const row = { y, total: 0 };
      types.forEach(t => { row[t] = PUBLICATIONS.filter(p => p.year === y && p.type === t).length; row.total += row[t]; });
      data.push(row);
    }
    const peak = Math.max(...data.map(d => d.total), 1);
    const chart = $('#yearChart');
    chart.innerHTML = data.map(d => `
      <div class="bar-col" data-year="${d.y}" title="${d.y}: ${d.total} item${d.total === 1 ? '' : 's'}">
        <span class="val">${d.total || ''}</span>
        <div class="bar-stack" data-h="${(d.total / peak) * 82}%">
          ${types.filter(t => d[t]).map(t => `<span style="height:${(d[t] / d.total) * 100}%;background:var(${TYPE_VAR[t]})" title="${TYPE_LABEL[t]}: ${d[t]}"></span>`).join('')}
        </div>
      </div>`).join('');
    chart.insertAdjacentHTML('afterend', `<div class="bar-years">${data.map(d => `<span data-year="${d.y}">${d.y}</span>`).join('')}</div>`);
    $('#chartLegend').innerHTML = types.map(t => `<span><i style="background:var(${TYPE_VAR[t]})"></i>${TYPE_LABEL[t]}</span>`).join('');
    const grow = () => $$('.bar-stack', chart).forEach(b => b.style.height = b.dataset.h);
    if (reduceMotion) grow();
    else new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { grow(); o.disconnect(); } }, { threshold: .4 }).observe(chart);
    $$('.bar-col', chart).forEach(b => b.addEventListener('click', () => {
      const y = +b.dataset.year; state.year = state.year === y ? null : y; applyFilters();
    }));
  })();
  applyFilters();

  /* ---------------- BibTeX + cite modal ---------------- */
  function bibAuthor(a) {
    if (a === 'others') return 'others';
    const parts = a.split(' '), last = parts.pop();
    return `${last}, ${parts.join(' ')}`;
  }
  function toBibtex(p) {
    const kind = { journal: 'article', preprint: 'article', conference: 'inproceedings', chapter: 'incollection', book: 'book' }[p.type];
    let venue = p.venue.replace(/\s*\((?:under review|submitted[^)]*)\)/i, '');
    let publisher = '';
    const pubMatch = venue.match(/,\s*(Springer|IEEE|Taylor & Francis|Elsevier)\b.*$/);
    if (pubMatch) { publisher = pubMatch[1]; venue = venue.slice(0, pubMatch.index); }
    const paren = venue.match(/\s*\(([^)]*)\)$/); if (paren) { if (!publisher) publisher = paren[1]; venue = venue.slice(0, paren.index); }
    venue = venue.split(/,\s*vol\.|,\s*pp\.|,\s*M\. A\./)[0].trim();
    const f = [['title', `{${p.title}}`], ['author', p.authors.map(bibAuthor).join(' and ')]];
    if (kind === 'article') f.push(['journal', venue]);
    if (kind === 'inproceedings' || kind === 'incollection') f.push(['booktitle', venue]);
    if (p.volume) f.push(['volume', p.volume]);
    if (p.number) f.push(['number', p.number]);
    if (p.pages) f.push(['pages', p.pages]);
    if (publisher || kind === 'book') f.push(['publisher', publisher || 'Digital MCQ']);
    f.push(['year', p.year]);
    if (p.links && p.links.doi) f.push(['doi', p.links.doi]);
    if (p.type === 'preprint') f.push(['note', /review/i.test(p.venue) ? 'Under review' : 'Preprint']);
    return `@${kind}{${p.id},\n` + f.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`).join(',\n') + '\n}';
  }
  const citeModal = $('#citeModal');
  let currentBib = '', currentId = '';
  function openModal(m) { m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); }
  function closeModal(m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }
  function openCite(id) {
    const p = PUBLICATIONS.find(x => x.id === id); if (!p) return;
    currentBib = toBibtex(p); currentId = id;
    $('#bibtex').textContent = currentBib; openModal(citeModal);
  }
  $('#copyBib').addEventListener('click', () => copyText(currentBib, 'BibTeX copied'));
  $('#downloadBib').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([currentBib], { type: 'application/x-bibtex' }));
    a.download = currentId + '.bib'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 500);
  });
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); }));

  /* ---------------- Site search (Ctrl/Cmd + K or /) ---------------- */
  const searchModal = $('#searchModal'), siteSearch = $('#siteSearch'), results = $('#searchResults');
  const INDEX = [];
  function addIdx(sec, el, text) { if (el && text) INDEX.push({ sec, el, text: text.replace(/\s+/g, ' ').trim() }); }
  $$('#newsList li').forEach(li => addIdx('News', $('#news'), li.textContent));
  $$('#projectGrid .card').forEach(c => addIdx('Research', c, $('h3', c).textContent + ' — ' + $('p', c).textContent));
  $$('.exp-card').forEach(c => addIdx('Experience', c, $('h3', c).textContent + ' — ' + $('.org', c).textContent));
  PUBLICATIONS.forEach(p => addIdx('Publication', $('#pub-' + p.id), `${p.title} — ${p.venueShort || p.venue}`));
  $$('.tl-item').forEach(t => addIdx('Talk', t, $('h3', t).textContent + ' — ' + $('p', t).textContent));
  $$('.lead-card').forEach(c => addIdx('Engagement', c, $('h4', c).textContent + ' — ' + $('.org', c).textContent));
  $$('.review-list li').forEach(li => addIdx('Engagement', li, li.textContent));
  $$('.award-card').forEach(c => addIdx('Award', c, $('h4', c).textContent + ' — ' + $('p', c).textContent));
  $$('.interest-list li').forEach(li => addIdx('Research interest', $('#home'), li.textContent));

  let hits = [], focusIdx = 0;
  function renderResults() {
    const q = siteSearch.value.trim().toLowerCase();
    if (!q) { results.innerHTML = '<li class="empty">Try “VLM”, “AFM”, “diffusion”, “IEEE” or “2026”.</li>'; hits = []; return; }
    const words = q.split(/\s+/);
    hits = INDEX.filter(it => words.every(w => it.text.toLowerCase().includes(w))).slice(0, 12);
    focusIdx = 0;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    results.innerHTML = hits.length
      ? hits.map((h, i) => `<li><a href="#" data-i="${i}" class="${i === 0 ? 'focus' : ''}"><span class="sec">${h.sec}</span><span class="txt">${esc(h.text.slice(0, 160)).replace(re, '<mark>$1</mark>')}</span></a></li>`).join('')
      : '<li class="empty">No results.</li>';
  }
  function go(i) {
    const h = hits[i]; if (!h) return;
    closeModal(searchModal);
    if (h.el.classList.contains('pub') && h.el.classList.contains('hidden')) {
      Object.assign(state, { type: 'all', q: '', first: false, year: null });
      $('#pubSearch').value = ''; $('#firstOnly').checked = false;
      $$('#typeFilters .filter').forEach(x => x.classList.toggle('active', x.dataset.type === 'all')); applyFilters();
    }
    if (h.el.tagName === 'LI' && h.el.closest('#newsList')) h.el.classList.remove('hidden');
    setTimeout(() => flashTo(h.el), 50);
  }
  function openSearch() { openModal(searchModal); siteSearch.value = ''; renderResults(); setTimeout(() => siteSearch.focus(), 30); }
  $('#searchBtn').addEventListener('click', openSearch);
  siteSearch.addEventListener('input', renderResults);
  results.addEventListener('click', e => { const a = e.target.closest('a[data-i]'); if (a) { e.preventDefault(); go(+a.dataset.i); } });
  siteSearch.addEventListener('keydown', e => {
    const as = $$('a[data-i]', results);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!as.length) return;
      focusIdx = (focusIdx + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length;
      as.forEach((a, i) => a.classList.toggle('focus', i === focusIdx)); as[focusIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') { e.preventDefault(); go(focusIdx); }
  });
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') $$('.modal.open').forEach(closeModal);
  });

  /* ---------------- Start reveal animations ---------------- */
  if (reduceMotion) $$('.reveal').forEach(el => el.classList.add('in'));
  else observeReveals();
})();

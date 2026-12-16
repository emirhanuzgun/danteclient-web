const GITHUB_REPO = 'emirhanuzgun/danteclient-web';
const SUPABASE_URL = 'https://gwynmguchqbvdkblyhrg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ssGjK2CyyRiMXVRk0XA3Ag_u-KG4XPI';
const INITIAL_CAPE_LIMIT = 12;

function initMobileMenu() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (!menuBtn || !mobileNav) return;

  const setMenuState = (open) => {
    mobileNav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    mobileNav.setAttribute('aria-hidden', String(!open));
  };

  menuBtn.addEventListener('click', () => setMenuState(!mobileNav.classList.contains('open')));
  mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuState(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) setMenuState(false);
  });
  document.addEventListener('click', (event) => {
    if (navbar && !navbar.contains(event.target) && mobileNav.classList.contains('open')) setMenuState(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && mobileNav.classList.contains('open')) setMenuState(false);
  });
}

function initFaq() {
  const questions = [...document.querySelectorAll('.faq-question')];
  const setFaqState = (button, open) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(open));
    if (panel) panel.hidden = !open;
  };

  questions.forEach((button) => {
    button.addEventListener('click', () => {
      const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
      questions.forEach((question) => setFaqState(question, false));
      if (shouldOpen) setFaqState(button, true);
    });
  });

  document.querySelector('.smartscreen-link')?.addEventListener('click', (event) => {
    const button = document.getElementById('faq-smartscreen-button');
    if (!button) return;
    event.preventDefault();
    questions.forEach((question) => setFaqState(question, false));
    setFaqState(button, true);
    document.getElementById('faq-smartscreen')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    button.focus({ preventScroll: true });
    history.replaceState(null, '', '#faq-smartscreen');
  });
}

function initPreviewFallback() {
  const viewport = document.getElementById('launcherViewport');
  const img = document.getElementById('launcherPreviewImg');
  if (!viewport || !img) return;
  const markLoaded = () => { if (img.naturalWidth > 0) viewport.classList.add('is-loaded'); };
  const markMissing = () => viewport.classList.remove('is-loaded');
  img.addEventListener('load', markLoaded);
  img.addEventListener('error', markMissing);
  if (img.complete) img.naturalWidth > 0 ? markLoaded() : markMissing();
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatInlineMarkdown(text) {
  const escaped = escapeHtml(text);
  const codeTokens = [];
  const withCodePlaceholders = escaped.replace(/`([^`]+)`/g, (_, code) => {
    const token = `__CODE_${codeTokens.length}__`;
    codeTokens.push(`<code>${code}</code>`);
    return token;
  });
  const withBold = withCodePlaceholders.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return withBold.replace(/__CODE_(\d+)__/g, (_, index) => codeTokens[Number(index)] || '');
}

function parseChangelogMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let inList = false;
  const closeList = () => { if (inList) { html.push('</ul>'); inList = false; } };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) { closeList(); return; }
    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) { closeList(); html.push(`<h5>${formatInlineMarkdown(h3Match[1])}</h5>`); return; }
    const h2Match = line.match(/^##?\s+(.+)$/);
    if (h2Match) { closeList(); html.push(`<h4>${formatInlineMarkdown(h2Match[1])}</h4>`); return; }
    const listMatch = line.match(/^[-*]\s+(.+)$/);
    if (listMatch) {
      if (!inList) { html.push('<ul>'); inList = true; }
      html.push(`<li>${formatInlineMarkdown(listMatch[1])}</li>`);
      return;
    }
    closeList();
    html.push(`<p>${formatInlineMarkdown(line)}</p>`);
  });
  closeList();
  return html.join('');
}

async function loadLatestRelease() {
  const downloadLinks = [
    document.getElementById('heroDownload'),
    document.getElementById('navDownload'),
    document.getElementById('bottomDownload')
  ];
  const metaEl = document.getElementById('releaseMeta');
  const bottomMeta = document.getElementById('bottomMeta');
  const navVer = document.getElementById('navVer');
  const floatingVersion = document.getElementById('floatingVersion');
  const fallbackUrl = `https://github.com/${GITHUB_REPO}/releases/latest`;
  downloadLinks.forEach((el) => { if (el) el.href = fallbackUrl; });

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;
    const release = await res.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const exeAsset = assets.find((asset) => typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.exe'));

    if (release.tag_name) {
      if (navVer) navVer.textContent = release.tag_name;
      if (floatingVersion) floatingVersion.textContent = release.tag_name;
      if (metaEl) metaEl.textContent = `${release.tag_name} · Windows 10 / 11 (x64)`;
    }
    if (exeAsset?.browser_download_url) {
      downloadLinks.forEach((el) => { if (el) el.href = exeAsset.browser_download_url; });
      const size = typeof exeAsset.size === 'number' ? ` · ${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB` : '';
      if (metaEl) metaEl.textContent = `${release.tag_name || 'Windows 10 / 11 (x64)'}${size}`;
      if (bottomMeta) bottomMeta.textContent = `Windows 10 / 11 (x64)${size} · Ücretsiz`;
    }

    const titleEl = document.getElementById('changelogTitle');
    const dateEl = document.getElementById('changelogDate');
    const bodyEl = document.getElementById('changelogBody');
    if (titleEl && release.name) titleEl.textContent = release.name;
    if (dateEl && release.published_at) {
      dateEl.textContent = new Date(release.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    if (bodyEl && release.body?.trim()) bodyEl.innerHTML = parseChangelogMarkdown(release.body.trim());
  } catch {
    // API erişilemezse GitHub Releases indirme bağlantıları kullanılabilir kalır.
  }
}

function drawCapeFront(canvas, url) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    const isSquare = Math.abs(img.width - img.height) <= 2;
    if (isSquare) {
      const sx = img.width / 64;
      const sy = img.height / 64;
      ctx.drawImage(img, sx, sy, 20 * sx, 40 * sy, 0, 0, canvas.width, canvas.height);
    } else {
      const sx = img.width / 64;
      const sy = img.height / 32;
      ctx.drawImage(img, sx, sy, 10 * sx, 16 * sy, 0, 0, canvas.width, canvas.height);
    }
  };
  img.src = url;
}

async function loadCapes() {
  const gallery = document.getElementById('capeGallery');
  if (!gallery) return;
  document.getElementById('capeToggleWrap')?.remove();

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/capes?is_active=eq.true&order=created_at.asc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
    });
    if (!res.ok) throw new Error('Supabase hatası');
    const capes = await res.json();
    if (!Array.isArray(capes) || !capes.length) {
      gallery.innerHTML = '<div class="cape-card"><span>Yeni pelerinler yakında eklenecek.</span></div>';
      return;
    }

    gallery.innerHTML = '';
    const extraCards = [];
    capes.forEach((cape, index) => {
      const card = document.createElement('article');
      card.className = 'cape-card';
      if (index >= INITIAL_CAPE_LIMIT) { card.classList.add('cape-hidden'); extraCards.push(card); }
      const canvas = document.createElement('canvas');
      canvas.className = 'cape-preview';
      canvas.width = 74;
      canvas.height = 118;
      canvas.setAttribute('aria-hidden', 'true');
      const title = document.createElement('strong');
      title.textContent = cape.name || 'Dante Cape';
      card.append(canvas, title);
      if (cape.texture_url) drawCapeFront(canvas, cape.texture_url);
      gallery.appendChild(card);
    });

    if (extraCards.length) {
      const toggleWrap = document.createElement('div');
      toggleWrap.className = 'cape-toggle-wrap';
      toggleWrap.id = 'capeToggleWrap';
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'cape-toggle-btn';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = `Tüm pelerinleri göster (${capes.length})`;
      let isExpanded = false;
      toggleBtn.addEventListener('click', () => {
        isExpanded = !isExpanded;
        extraCards.forEach((card) => card.classList.toggle('cape-hidden', !isExpanded));
        toggleBtn.setAttribute('aria-expanded', String(isExpanded));
        toggleBtn.textContent = isExpanded ? 'Daha az göster' : `Tüm pelerinleri göster (${capes.length})`;
      });
      toggleWrap.appendChild(toggleBtn);
      gallery.insertAdjacentElement('afterend', toggleWrap);
    }
  } catch {
    gallery.innerHTML = '<div class="cape-card"><span>Pelerin kataloğu launcher içinden görüntülenebilir.</span></div>';
  }
}

initMobileMenu();
initFaq();
initPreviewFallback();
loadLatestRelease();
loadCapes();

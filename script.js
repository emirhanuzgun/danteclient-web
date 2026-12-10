const GITHUB_REPO = 'emirhanuzgun/danteclient-web';
const SUPABASE_URL = 'https://gwynmguchqbvdkblyhrg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ssGjK2CyyRiMXVRk0XA3Ag_u-KG4XPI';
const INITIAL_CAPE_LIMIT = 12;

// 1) Mobil Navigasyon Çekmecesi (< 940px)
function initMobileMenu() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (!menuBtn || !mobileNav) return;

  const setMenuState = (open) => {
    mobileNav.classList.toggle('open', open);
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    mobileNav.setAttribute('aria-hidden', String(!open));
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    setMenuState(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      setMenuState(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (navbar && !navbar.contains(event.target) && mobileNav.classList.contains('open')) {
      setMenuState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 940 && mobileNav.classList.contains('open')) {
      setMenuState(false);
    }
  });
}

// 2) Performanslı Scroll Reveal (IntersectionObserver + prefers-reduced-motion)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver = null;

function initScrollReveal() {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-reveal-ready');

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delayMs = parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0;

        el.classList.add('is-visible');
        observer.unobserve(el);

        // Giriş animasyonu bitince hover geçişlerinin gecikmesiz çalışması için temizle
        window.setTimeout(() => {
          el.classList.add('reveal-done');
          el.style.removeProperty('--reveal-delay');
        }, delayMs + 540);
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -32px 0px'
    }
  );

  const staticTargets = document.querySelectorAll(
    '.section-head, .tech-console, .changelog-card, .faq-list, .cta-bar'
  );
  observeRevealElements(staticTargets);
}

function observeRevealElements(elements, staggerMs = 0, maxDelayMs = 360) {
  if (!revealObserver || prefersReducedMotion) return;

  elements.forEach((el, index) => {
    if (el.classList.contains('reveal-done') || el.classList.contains('is-visible')) return;
    el.classList.add('reveal');

    if (staggerMs > 0) {
      const delay = Math.min(index * staggerMs, maxDelayMs);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    revealObserver.observe(el);
  });
}

// 3) İnteraktif Oyun Modülleri (Sekmeler)
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));

    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(`panel-${target}`)?.classList.add('active');
  });
});

// 4) SSS Akordeon Açma / Kapama
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// 5) Vitrin Ekran Görüntüsü Yükleme / Fallback Kontrolü
function initPreviewFallback() {
  const viewport = document.getElementById('launcherViewport');
  const img = document.getElementById('launcherPreviewImg');
  if (!viewport || !img) return;

  const markLoaded = () => {
    if (img.naturalWidth > 0) {
      viewport.classList.add('is-loaded');
    }
  };

  const markMissing = () => {
    viewport.classList.remove('is-loaded');
  };

  img.addEventListener('load', markLoaded);
  img.addEventListener('error', markMissing);

  if (img.complete) {
    if (img.naturalWidth > 0) {
      markLoaded();
    } else {
      markMissing();
    }
  }
}

// 6) Harici Kütüphanesiz Güvenli Markdown -> HTML Dönüştürücü
function escapeHtml(str) {
  return str
    .replace(/&/g, '&' + 'amp;')
    .replace(/</g, '&' + 'lt;')
    .replace(/>/g, '&' + 'gt;')
    .replace(/"/g, '&' + 'quot;')
    .replace(/'/g, '&' + '#39;');
}

function formatInlineMarkdown(text) {
  const escaped = escapeHtml(text);
  const codeTokens = [];

  // Satır içi `kod` bloklarını önce ayır (içindeki ** ifadeleri bozulmasın)
  const withCodePlaceholders = escaped.replace(/`([^`]+)`/g, (_, code) => {
    const token = `__CODE_${codeTokens.length}__`;
    codeTokens.push(`<code>${code}</code>`);
    return token;
  });

  // **kalın** ifadeleri <strong> etiketine çevir
  const withBold = withCodePlaceholders.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // Ayrılan <code> bloklarını geri yerleştir
  return withBold.replace(/__CODE_(\d+)__/g, (_, index) => codeTokens[Number(index)] || '');
}

function parseChangelogMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      closeList();
      return;
    }

    const h3Match = line.match(/^###\s+(.+)$/);
    if (h3Match) {
      closeList();
      html.push(`<h5>${formatInlineMarkdown(h3Match[1])}</h5>`);
      return;
    }

    const h2Match = line.match(/^##?\s+(.+)$/);
    if (h2Match) {
      closeList();
      html.push(`<h4>${formatInlineMarkdown(h2Match[1])}</h4>`);
      return;
    }

    const listMatch = line.match(/^[-*]\s+(.+)$/);
    if (listMatch) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${formatInlineMarkdown(listMatch[1])}</li>`);
      return;
    }

    closeList();
    html.push(`<p>${formatInlineMarkdown(line)}</p>`);
  });

  closeList();
  return html.join('');
}

// 7) GitHub Releases Son Sürüm, .exe İndirme Linki & Yama Notları
async function loadLatestRelease() {
  const downloadLinks = [
    document.getElementById('heroDownload'),
    document.getElementById('navDownload'),
    document.getElementById('bottomDownload')
  ];
  const metaEl = document.getElementById('releaseMeta');
  const bottomMeta = document.getElementById('bottomMeta');
  const navVer = document.getElementById('navVer');
  const frameVer = document.getElementById('frameVer');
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
    const exeAsset = assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe'));

    if (release.tag_name) {
      if (navVer) navVer.textContent = release.tag_name;
      if (frameVer) frameVer.textContent = release.tag_name;
      if (floatingVersion) floatingVersion.textContent = release.tag_name;
    }

    if (exeAsset?.browser_download_url) {
      downloadLinks.forEach((el) => { if (el) el.href = exeAsset.browser_download_url; });
      const sizeMB = typeof exeAsset.size === 'number'
        ? `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB • `
        : '';
      const info = `Windows 10 / 11 (x64) • ${release.tag_name || 'v1.0.7'} • ${sizeMB}Ücretsiz`;
      if (metaEl) metaEl.textContent = info;
      if (bottomMeta) bottomMeta.textContent = info;
    }

    const titleEl = document.getElementById('changelogTitle');
    const dateEl = document.getElementById('changelogDate');
    const bodyEl = document.getElementById('changelogBody');

    if (titleEl && release.name) titleEl.textContent = release.name;
    if (dateEl && release.published_at) {
      dateEl.textContent = new Date(release.published_at).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
    if (bodyEl && release.body && release.body.trim()) {
      bodyEl.innerHTML = parseChangelogMarkdown(release.body.trim());
    }
  } catch {
    // API erişilemezse /releases/latest bağlantısı aktif kalır
  }
}

// 8) Supabase Canlı Pelerin Galerisi (64x32 ve 64x64 destekli + 12 Kart Limiti)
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
      ctx.drawImage(img, 1 * sx, 1 * sy, 20 * sx, 40 * sy, 0, 0, canvas.width, canvas.height);
    } else {
      const sx = img.width / 64;
      const sy = img.height / 32;
      ctx.drawImage(img, 1 * sx, 1 * sy, 10 * sx, 16 * sy, 0, 0, canvas.width, canvas.height);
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
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
      }
    });
    if (!res.ok) throw new Error('Supabase hatası');

    const capes = await res.json();
    if (!Array.isArray(capes) || !capes.length) {
      gallery.innerHTML = '<div class="cape-card"><span>Yeni pelerinler yakında eklenecek.</span></div>';
      return;
    }

    gallery.innerHTML = '';
    const initialCards = [];
    const extraCards = [];

    capes.forEach((cape, index) => {
      const card = document.createElement('div');
      card.className = 'cape-card';

      if (index >= INITIAL_CAPE_LIMIT) {
        card.classList.add('cape-hidden');
        extraCards.push(card);
      } else {
        initialCards.push(card);
      }

      const canvas = document.createElement('canvas');
      canvas.className = 'cape-preview';
      canvas.width = 74;
      canvas.height = 118;

      const title = document.createElement('strong');
      title.textContent = cape.name || 'Dante Cape';

      const badge = document.createElement('span');
      badge.textContent = 'Ücretsiz • Ely.by';

      card.append(canvas, title, badge);
      if (cape.texture_url) drawCapeFront(canvas, cape.texture_url);
      gallery.appendChild(card);
    });

    observeRevealElements(initialCards, 45, 360);

    if (extraCards.length > 0) {
      const toggleWrap = document.createElement('div');
      toggleWrap.className = 'cape-toggle-wrap';
      toggleWrap.id = 'capeToggleWrap';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'cape-toggle-btn';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = `Tüm Pelerinleri Göster (${capes.length})`;

      let isExpanded = false;
      toggleBtn.addEventListener('click', () => {
        isExpanded = !isExpanded;
        extraCards.forEach((card) => card.classList.toggle('cape-hidden', !isExpanded));

        if (isExpanded) {
          observeRevealElements(extraCards, 35, 240);
        }

        toggleBtn.setAttribute('aria-expanded', String(isExpanded));
        toggleBtn.textContent = isExpanded
          ? 'Daha Az Göster'
          : `Tüm Pelerinleri Göster (${capes.length})`;
      });

      toggleWrap.appendChild(toggleBtn);
      gallery.insertAdjacentElement('afterend', toggleWrap);
    }
  } catch {
    gallery.innerHTML = '<div class="cape-card"><span>Pelerin kataloğu launcher içinden görüntülenebilir.</span></div>';
  }
}

initMobileMenu();
initScrollReveal();
initPreviewFallback();
loadLatestRelease();
loadCapes();
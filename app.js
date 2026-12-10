// Stan aplikacji
const state = {
  search: '',
  gender: 'all',
  tag: 'Wszystkie',
  store: 'all',
  concentration: 'all',
  sort: 'featured',
  navMode: 'catalog', // catalog | promos | arabic | bestsellers | niche | favorites
  limit: 48,
  favorites: new Set(JSON.parse(localStorage.getItem('scentvault_favs') || '[]'))
};

// Elementy DOM
const gridEl = document.getElementById('productGrid');
const emptyStateEl = document.getElementById('emptyState');
const resultsCountEl = document.getElementById('resultsCount');
const mainSearchInput = document.getElementById('mainSearchInput');
const topSearchInput = document.getElementById('topSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const filtersToggleBtn = document.getElementById('filtersToggleBtn');
const filtersPanel = document.getElementById('filtersPanel');
const filterActiveDot = document.getElementById('filterActiveDot');
const storeFilter = document.getElementById('storeFilter');
const concFilter = document.getElementById('concFilter');
const sortSelect = document.getElementById('sortSelect');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const favCountBadge = document.getElementById('favCountBadge');
const modalBackdrop = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Generator estetycznych flakonów (fallback gdy brak zdjęcia)
function renderBottleSVG(bottle) {
  const { shape, glass, liquid, cap, accent, label } = bottle;

  if (shape === 'square') {
    return `
      <svg class="bottle-svg" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="52" y="14" width="36" height="28" rx="4" fill="${cap}" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="58" y="42" width="24" height="10" fill="${accent}" fill-opacity="0.7"/>
        <rect x="24" y="52" width="92" height="122" rx="12" fill="${glass}" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
        <rect x="30" y="72" width="80" height="96" rx="8" fill="${liquid}" fill-opacity="0.85"/>
        <rect x="38" y="92" width="64" height="36" rx="4" fill="rgba(17,18,20,0.65)" stroke="${accent}" stroke-opacity="0.45"/>
        <text x="70" y="114" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.2">${label}</text>
        <path d="M32 60 L32 164" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }

  if (shape === 'triangle') {
    return `
      <svg class="bottle-svg" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="56" y="16" width="28" height="24" rx="4" fill="${cap}" stroke="${accent}" stroke-opacity="0.3"/>
        <polygon points="70,42 122,168 18,168" fill="${glass}" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linejoin="round"/>
        <polygon points="70,58 112,160 28,160" fill="${liquid}" fill-opacity="0.85"/>
        <text x="70" y="132" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif" font-size="10" font-weight="700" letter-spacing="1.5">${label}</text>
      </svg>
    `;
  }

  if (shape === 'tall') {
    return `
      <svg class="bottle-svg" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="53" y="12" width="34" height="32" rx="6" fill="${cap}" stroke="${accent}" stroke-opacity="0.4"/>
        <rect x="59" y="44" width="22" height="10" fill="${accent}" fill-opacity="0.6"/>
        <rect x="36" y="54" width="68" height="122" rx="16" fill="${glass}" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
        <rect x="42" y="70" width="56" height="100" rx="11" fill="${liquid}" fill-opacity="0.85"/>
        <rect x="44" y="96" width="52" height="32" rx="3" fill="rgba(17,18,20,0.68)" stroke="${accent}" stroke-opacity="0.4"/>
        <text x="70" y="116" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" letter-spacing="1">${label}</text>
        <path d="M44 64 L44 162" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  return `
    <svg class="bottle-svg" viewBox="0 0 140 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="54" y="14" width="32" height="28" rx="5" fill="${cap}" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5"/>
      <rect x="60" y="42" width="20" height="9" fill="${accent}" fill-opacity="0.65"/>
      <rect x="30" y="51" width="80" height="124" rx="26" fill="${glass}" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
      <rect x="36" y="68" width="68" height="101" rx="20" fill="${liquid}" fill-opacity="0.88"/>
      <rect x="40" y="94" width="60" height="34" rx="4" fill="rgba(17,18,20,0.65)" stroke="${accent}" stroke-opacity="0.45"/>
      <text x="70" y="115" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif" font-size="9" font-weight="700" letter-spacing="1.2">${label}</text>
      <path d="M40 66 L40 156" stroke="rgba(255,255,255,0.2)" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `;
}

function renderVisual(perfume) {
  if (perfume.image) {
    return `<img class="bottle-img" src="${perfume.image}" alt="${perfume.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="svg-fallback" style="display:none">${renderBottleSVG(perfume.bottle)}</div>`;
  }
  return `<div class="svg-fallback">${renderBottleSVG(perfume.bottle)}</div>`;
}

function formatPrice(value) {
  return `${value.toFixed(2)} zł`;
}

function saveFavorites() {
  localStorage.setItem('scentvault_favs', JSON.stringify([...state.favorites]));
  updateFavBadge();
}

function updateFavBadge() {
  const count = state.favorites.size;
  favCountBadge.textContent = count;
  favCountBadge.classList.toggle('hidden', count === 0);
  favoritesBtn.classList.toggle('active', state.navMode === 'favorites');
}

function updateFilterDot() {
  const hasAdvanced = state.store !== 'all' || state.concentration !== 'all' || state.sort !== 'featured';
  filterActiveDot.classList.toggle('hidden', !hasAdvanced);
}

function matchesTag(perfume, tag) {
  if (tag === 'Wszystkie') return true;
  if (['Wiosna', 'Lato', 'Jesień', 'Zima'].includes(tag)) {
    return perfume.seasons.includes(tag);
  }
  if (['Wieczór', 'Na co dzień'].includes(tag)) {
    return perfume.occasions.includes(tag);
  }
  if (tag === 'Do 100zł') return perfume.price <= 100;
  if (tag === 'Do 200zł') return perfume.price > 100 && perfume.price <= 200;
  if (tag === 'Do 300zł') return perfume.price > 200 && perfume.price <= 300;
  if (tag === 'Do 400zł') return perfume.price > 300 && perfume.price <= 400;
  if (tag === 'Do 500zł') return perfume.price > 400 && perfume.price <= 500;
  return true;
}

function getFilteredPerfumes() {
  const query = state.search.trim().toLowerCase();

  let list = PERFUMES.filter((p) => {
    if (state.navMode === 'promos' && !p.discount) return false;
    if (state.navMode === 'arabic' && !p.arabic) return false;
    if (state.navMode === 'bestsellers' && !p.bestseller) return false;
    if (state.navMode === 'niche' && !p.niche) return false;
    if (state.navMode === 'favorites' && !state.favorites.has(p.id)) return false;

    if (state.gender !== 'all' && p.gender !== state.gender) return false;
    if (!matchesTag(p, state.tag)) return false;

    if (state.store !== 'all') {
      const hasStore = p.mainStore === state.store || p.offers.some((o) => o.store === state.store);
      if (!hasStore) return false;
    }

    if (state.concentration !== 'all' && p.concentration !== state.concentration) return false;

    if (query) {
      const haystack = `${p.name} ${p.brand} ${p.mainStore} ${p.notes.top} ${p.notes.heart} ${p.notes.base}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'name-asc') {
    list.sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  }

  return list;
}

function renderGrid() {
  const items = getFilteredPerfumes();
  const modeMap = { promos: ' (Promocje)', arabic: ' (Arabskie perfumy)', bestsellers: ' (Bestsellery)', niche: ' (Nisza)', favorites: ' (Ulubione)' };
  const modeLabel = modeMap[state.navMode] || '';
  resultsCountEl.textContent = `Znaleziono${modeLabel}: ${items.length} ${items.length === 1 ? 'zapach' : items.length < 5 ? 'zapachy' : 'zapachów'}`;

  let loadMoreEl = document.getElementById('loadMoreWrap');
  if (!loadMoreEl) {
    loadMoreEl = document.createElement('div');
    loadMoreEl.id = 'loadMoreWrap';
    loadMoreEl.className = 'load-more-wrap hidden';
    gridEl.insertAdjacentElement('afterend', loadMoreEl);
  }

  if (items.length === 0) {
    gridEl.innerHTML = '';
    loadMoreEl.classList.add('hidden');
    emptyStateEl.classList.remove('hidden');
    return;
  }

  emptyStateEl.classList.add('hidden');
  const visibleItems = items.slice(0, state.limit);

  gridEl.innerHTML = visibleItems.map((p) => {
    const isLiked = state.favorites.has(p.id);
    const topReview = p.reviews[0];
    return `
      <article class="card" data-id="${p.id}" tabindex="0">
        <div class="card-visual">
          ${renderVisual(p)}
          ${p.discount ? `<span class="card-promo-badge">-${p.discount}%</span>` : ''}
          <span class="card-badge">${p.badge}</span>
          <button
            class="card-fav ${isLiked ? 'liked' : ''}"
            data-fav-id="${p.id}"
            title="${isLiked ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}"
            aria-label="Ulubione"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
        <div class="card-body">
          <h2 class="card-title">${p.name}</h2>
          <p class="card-subtitle">${p.mainStore} • ${p.capacity} • ${p.gender}</p>

          <div class="card-review">
            <div class="card-review-head">
              <span class="review-stars">★ ${p.rating.toFixed(1)}</span>
              <span class="review-author">${topReview.author}</span>
            </div>
            <div class="card-review-text">„${topReview.text}”</div>
          </div>

          <div class="card-footer">
            <div class="price-wrap">
              <span class="card-price">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="card-old-price">${formatPrice(p.oldPrice)}</span>` : ''}
            </div>
            <span class="card-view">View →</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  if (items.length > state.limit) {
    const remaining = items.length - state.limit;
    loadMoreEl.classList.remove('hidden');
    loadMoreEl.innerHTML = `<button class="load-more-btn" id="loadMoreBtn">Pokaż więcej perfum (pozostało ${remaining})</button>`;
    document.getElementById('loadMoreBtn').addEventListener('click', () => {
      state.limit += 48;
      renderGrid();
    });
  } else {
    loadMoreEl.classList.add('hidden');
  }
}

function openModal(id) {
  const p = PERFUMES.find((item) => item.id === id);
  if (!p) return;

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual">
        ${renderVisual(p)}
      </div>
      <div>
        <div class="modal-brand">${p.brand} • ${p.concentration} • ★ ${p.rating.toFixed(1)}</div>
        <h2 class="modal-title" id="modalTitle">${p.name}</h2>
        <div class="modal-meta-row">
          <span class="meta-chip">${p.gender}</span>
          <span class="meta-chip">${p.capacity}</span>
          ${p.seasons.map((s) => `<span class="meta-chip">${s}</span>`).join('')}
        </div>

        <div class="notes-box">
          <div class="notes-row"><strong>Nuty głowy:</strong> ${p.notes.top}</div>
          <div class="notes-row"><strong>Nuty serca:</strong> ${p.notes.heart}</div>
          <div class="notes-row"><strong>Nuty bazy:</strong> ${p.notes.base}</div>
        </div>

        <div class="longevity-box">
          <div class="longevity-item">
            <div class="longevity-head">
              <span>Trwałość perfumu</span>
              <strong>${p.longevity ? p.longevity.hours : '7–9 godz.'}</strong>
            </div>
            <div class="longevity-bar">
              <div class="longevity-fill" style="width: ${p.longevity ? p.longevity.percent : 80}%"></div>
            </div>
          </div>
          <div class="longevity-item">
            <div class="longevity-head">
              <span>Projekcja (ogon)</span>
              <strong>${p.longevity ? p.longevity.projection : 'Dobra'}</strong>
            </div>
          </div>
        </div>

        <div class="offers-title">Sprawdzone sklepy (ceny zależne od pojemności)</div>
        <div class="offers-list">
          ${p.offers.map((o) => `
            <a class="offer-row" href="${o.url}" target="_blank" rel="noopener noreferrer">
              <div>
                <span class="offer-store">${o.store}</span>
                <span class="offer-cap">${o.capacity}</span>
              </div>
              <div class="offer-right">
                <span class="offer-price">${formatPrice(o.price)}</span>
                <span class="offer-cta">Zobacz →</span>
              </div>
            </a>
          `).join('')}
        </div>
        <p class="price-disclaimer">ⓘ Cena może się różnić od rzeczywistej — zależy od aktualnych promocji i kodów rabatowych w sklepie.</p>

        <div class="modal-reviews-box">
          <div class="offers-title" style="margin-bottom: 2px;">Recenzje użytkowników</div>
          ${p.reviews.map((r) => `
            <div class="modal-review-item">
              <div class="modal-review-top">
                <span><strong style="color:#fbbf24">★ ${r.rating}.0</strong> • ${r.author}</span>
                <span>${r.date}</span>
              </div>
              <div>${r.text}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  modalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

function resetAllFilters() {
  state.search = '';
  state.gender = 'all';
  state.tag = 'Wszystkie';
  state.store = 'all';
  state.concentration = 'all';
  state.sort = 'featured';
  state.navMode = 'catalog';

  mainSearchInput.value = '';
  topSearchInput.value = '';
  clearSearchBtn.classList.add('hidden');
  storeFilter.value = 'all';
  concFilter.value = 'all';
  sortSelect.value = 'featured';

  document.querySelectorAll('.gender-btn').forEach((b) => b.classList.toggle('active', b.dataset.gender === 'all'));
  document.querySelectorAll('#categoryPills .pill').forEach((p) => p.classList.toggle('active', p.dataset.tag === 'Wszystkie'));
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.nav === 'catalog'));

  updateFavBadge();
  updateFilterDot();
  renderGrid();
}

// Event Listeners
function syncSearch(value) {
  state.search = value;
  mainSearchInput.value = value;
  topSearchInput.value = value;
  clearSearchBtn.classList.toggle('hidden', !value);
  renderGrid();
}

mainSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
topSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
clearSearchBtn.addEventListener('click', () => syncSearch(''));

// Skrót "/" do szybkiego wyszukiwania
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    mainSearchInput.focus();
  }
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Gender toggle
document.querySelector('.gender-toggle').addEventListener('click', (e) => {
  const btn = e.target.closest('.gender-btn');
  if (!btn) return;
  state.gender = btn.dataset.gender;
  document.querySelectorAll('.gender-btn').forEach((b) => b.classList.toggle('active', b === btn));
  renderGrid();
});

// Category pills
document.getElementById('categoryPills').addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  state.tag = pill.dataset.tag;
  document.querySelectorAll('#categoryPills .pill').forEach((p) => p.classList.toggle('active', p === pill));
  renderGrid();
});

// Top nav items
document.querySelector('.nav-links').addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-item');
  if (!btn) return;
  const nav = btn.dataset.nav;
  if (nav === 'stores') {
    filtersPanel.classList.remove('hidden');
    filtersToggleBtn.setAttribute('aria-expanded', 'true');
    storeFilter.focus();
    return;
  }
  state.navMode = nav;
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n === btn));
  updateFavBadge();
  renderGrid();
});

document.getElementById('brandReset').addEventListener('click', (e) => {
  e.preventDefault();
  resetAllFilters();
});

// Favorites toggle
favoritesBtn.addEventListener('click', () => {
  state.navMode = state.navMode === 'favorites' ? 'catalog' : 'favorites';
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.nav === state.navMode));
  updateFavBadge();
  renderGrid();
});

// Advanced filters panel
filtersToggleBtn.addEventListener('click', () => {
  const isHidden = filtersPanel.classList.toggle('hidden');
  filtersToggleBtn.setAttribute('aria-expanded', String(!isHidden));
});

storeFilter.addEventListener('change', (e) => {
  state.store = e.target.value;
  updateFilterDot();
  renderGrid();
});

concFilter.addEventListener('change', (e) => {
  state.concentration = e.target.value;
  updateFilterDot();
  renderGrid();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  updateFilterDot();
  renderGrid();
});

resetFiltersBtn.addEventListener('click', resetAllFilters);
emptyResetBtn.addEventListener('click', resetAllFilters);

// Card click & favorite click
gridEl.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) {
    e.stopPropagation();
    const id = favBtn.dataset.favId;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }
    saveFavorites();
    renderGrid();
    return;
  }

  const card = e.target.closest('.card');
  if (card) {
    openModal(card.dataset.id);
  }
});

gridEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const card = e.target.closest('.card');
    if (card) openModal(card.dataset.id);
  }
});

modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Theme & Custom Accent Switcher
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themePopover = document.getElementById('themePopover');
const themeGrid = document.getElementById('themeGrid');
const customAccentInput = document.getElementById('customAccentInput');

const THEME_ACCENTS = {
  obsidian: '#16c765',
  gold: '#d4af37',
  midnight: '#38bdf8',
  purple: '#a855f7',
  crimson: '#f43f5e',
  light: '#0ea5e9'
};

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applyTheme(themeName, customAccent) {
  const root = document.documentElement;
  if (themeName && themeName !== 'obsidian') {
    root.setAttribute('data-theme', themeName);
  } else {
    root.removeAttribute('data-theme');
  }

  const accent = customAccent || THEME_ACCENTS[themeName] || '#16c765';
  if (customAccent) {
    root.style.setProperty('--accent-green', customAccent);
    root.style.setProperty('--accent-soft', hexToRgba(customAccent, 0.16));
  } else {
    root.style.removeProperty('--accent-green');
    root.style.removeProperty('--accent-soft');
  }

  if (customAccentInput) customAccentInput.value = accent;
  document.querySelectorAll('.theme-swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === themeName);
  });
}

if (themeToggleBtn && themePopover) {
  const savedTheme = localStorage.getItem('szyszka_theme') || 'obsidian';
  const savedAccent = localStorage.getItem('szyszka_accent') || '';
  applyTheme(savedTheme, savedAccent);

  themeToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const hidden = themePopover.classList.toggle('hidden');
    themeToggleBtn.setAttribute('aria-expanded', String(!hidden));
  });

  themeGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.theme-swatch');
    if (!btn) return;
    const theme = btn.dataset.theme;
    localStorage.setItem('szyszka_theme', theme);
    localStorage.removeItem('szyszka_accent');
    applyTheme(theme, '');
  });

  customAccentInput.addEventListener('input', (e) => {
    const color = e.target.value;
    const currentTheme = localStorage.getItem('szyszka_theme') || 'obsidian';
    localStorage.setItem('szyszka_accent', color);
    applyTheme(currentTheme, color);
  });

  document.addEventListener('click', (e) => {
    if (!themePopover.contains(e.target) && !themeToggleBtn.contains(e.target)) {
      themePopover.classList.add('hidden');
      themeToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// Live prices.json loader (nadpisuje ceny i promocje w locie po publikacji na serwerze)
async function loadLivePrices() {
  if (window.location.protocol === 'file:') return;
  try {
    const res = await fetch(`./prices.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.items) {
      let updatedCount = 0;
      PERFUMES.forEach((p) => {
        const patch = data.items[p.id];
        if (!patch) return;
        if (typeof patch.price === 'number') p.price = patch.price;
        if ('oldPrice' in patch) p.oldPrice = patch.oldPrice;
        p.discount = p.oldPrice && p.oldPrice > p.price
          ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
          : null;
        if (patch.mainStore) p.mainStore = patch.mainStore;
        if (Array.isArray(patch.offers) && patch.offers.length > 0) {
          p.offers = patch.offers;
        } else if (p.offers && p.offers.length > 0 && typeof patch.price === 'number') {
          p.offers[0].price = patch.price;
          if (patch.mainStore) p.offers[0].store = patch.mainStore;
        }
        updatedCount++;
      });
      const updatedEl = document.getElementById('pricesUpdatedAt');
      if (updatedEl && data.updatedAt) {
        updatedEl.textContent = `Aktualizacja promocji: ${data.updatedAt} • `;
      }
      if (updatedCount > 0) renderGrid();
    }
  } catch (err) {
    // Brak pliku prices.json lub tryb offline — zostają ceny z bazy
  }
}

// Init
updateFavBadge();
updateFilterDot();
renderGrid();
loadLivePrices();

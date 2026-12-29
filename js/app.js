const SAMPLE_STORE_WHATSAPP = '5581992757332';
const STORE_CONFIG = {
  name: 'Criatto & Afeto',
  whatsappNumber: 5581992757332, // Troque pelo número real: DDI + DDD + telefone, somente dígitos
  instagramUrl: 'https://www.instagram.com/criattoeafeto/',
  instagramDirectUrl: 'https://ig.me/m/criattoeafeto',
  currency: 'BRL',
  priceNote: 'Valor e prazo definitivos sujeitos à confirmação da loja.'
};

const PRICING_CONFIG = {
  nameKeychain: { base: 18.0, perLetter: 2.2, perExtraAccessory: 4.5, finishes: { pla: 0, silk: 4.0, metallic: 6.0, translucent: 5.0 }, accessories: { none: 0, heart: 4.5, star: 4.5, bow: 5.0 } },
  clicker: { base: 26.0, button: 3.0, accessories: { none: 0, heart: 4.5, star: 4.5, bow: 5.0 }, models: { bear: 0, cat: 0, bunny: 0, rect3: -2.0, compact1: -4.0, quad4: 2.0 } },
  figure: { base: 38.0, body: 2.0, accessories: { none: 0, bow: 5.0, crown: 6.0, scarf: 5.5 }, sizes: { mini: 0.85, medium: 1.0, jumbo: 1.35 } }
};

const PALETTE = [
  '#FFFFFF', '#F9A8D4', '#EC4899', '#C084FC', '#8B5CF6', '#60A5FA', '#2563EB', '#2DD4BF',
  '#10B981', '#FDE047', '#FB923C', '#F87171', '#92400E', '#451A03', '#CBD5E1', '#1E293B'
];

// Adicione fotos em ./imagens/produtos/ e liste os caminhos no array images de cada produto.
const CATALOG_PRODUCTS = [
  { id: 'cat-letra', category: 'name', tab: 'name', preset: { text: 'LETRA' }, badge: 'Com Nome', name: 'Chaveiro Nome', price: 32.9, desc: 'Módulos arredondados com letras em relevo 3D, cordão e pingente de coração.', images: ['./imagens/produtos/LETRA.jpg', './imagens/produtos/chaveiros-criatto-afeto.png'] },
  { id: 'cat-bear-clicker', category: 'clicker', tab: 'clicker', preset: { model: 'bear' }, badge: 'Clicker', name: 'Clicker Ursinho Fofo', price: 29.5, desc: 'Botões físicos clicáveis com som mecânico e argola metálica.', images: ['./imagens/produtos/DINO.jpg'] },
  { id: 'cat-quad-clicker', category: 'clicker', tab: 'clicker', preset: { model: 'quad4' }, badge: 'Clicker', name: 'Clicker Quadrado 4 Teclas', price: 32.0, desc: 'Quatro switches táteis com cores independentes.', images: ['./imagens/produtos/URSO.jpg'] },
  { id: 'cat-porta-lata', category: 'porta-lata', badge: 'Sob encomenda', name: 'Porta-lata 3D', quoteOnly: true, desc: 'Porta-lata térmico impresso em 3D. Consulte cores e encomendas pelo Instagram.', images: ['./imagens/produtos/porta-lata-personalizado.png'] },
  { id: 'cat-dragon', category: 'figure', tab: 'figure', preset: { figureModel: 'dragon' }, badge: 'Articulado', name: 'Dragãozinho Articulado', price: 55.0, desc: 'Corpo segmentado com demonstração de movimento em 3D.', images: ['./imagens/produtos/dragaozinho-articulado.jpg'] },
  { id: 'cat-sponge', category: 'figure', tab: 'figure', preset: { figureModel: 'sponge' }, badge: 'Figura', name: 'Esponja Quadrada Fofinha', price: 45.0, desc: 'Miniatura inspirada em personagens clássicos com cores editáveis.', images: ['./imagens/produtos/esponja-quadrada-fofinha.jpg'] },
  { id: 'cat-kitty', category: 'figure', tab: 'figure', preset: { figureModel: 'kitty' }, badge: 'Figura', name: 'Gatinha do Laço', price: 47.0, desc: 'Visual branco clássico com laço em destaque e acabamento PLA.', images: ['./imagens/produtos/gatinha-do-laco.jpg'] },
  { id: 'cat-plumber', category: 'figure', tab: 'figure', preset: { figureModel: 'plumber' }, badge: 'Figura', name: 'Encanador Vermelho', price: 49.0, desc: 'Miniatura estilizada com boné, detalhes contrastantes e base 3D.', images: ['./imagens/produtos/encanador-vermelho.jpg'] },
  { id: 'cat-bunny', category: 'figure', tab: 'figure', preset: { figureModel: 'bunny' }, badge: 'Figura', name: 'Coelhinho Orelhudo', price: 42.0, desc: 'Orelhas longas, cores pastéis e acessórios opcionais.', images: ['./imagens/produtos/coelhinho-orelhudo.jpg'] }
];

const CART_STORAGE_KEY = 'atelie3d_cart_v1';
let activeCatalogFilter = 'all';
let productGallery = { product: null, images: [], index: 0, returnFocus: null };

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: STORE_CONFIG.currency });
}

const KEYCHAIN_SYMBOLS = new Set(['♥', '♡', '★', '☆', '✦', '✧', '✨']);
const NAME_FONT_OPTIONS = [
  { value: 'fredoka', label: 'Redondinha · Fredoka', canvasFont: '700 176px "Fredoka", sans-serif', fontFace: '700 176px "Fredoka"' },
  { value: 'nunito', label: 'Suave · Nunito', canvasFont: '800 176px "Nunito", sans-serif', fontFace: '800 176px "Nunito"' },
  { value: 'pacifico', label: 'Manuscrita · Pacifico', canvasFont: '400 176px "Pacifico", cursive', fontFace: '400 176px "Pacifico"' },
  { value: 'playfair', label: 'Clássica · Playfair', canvasFont: '700 176px "Playfair Display", serif', fontFace: '700 176px "Playfair Display"' },
  { value: 'mono', label: 'Monoespaçada', canvasFont: '700 176px monospace' }
];

function cleanKeychainText(value) {
  return Array.from(String(value || '').normalize('NFC'))
    .filter((char) => /[\p{L}\p{N}]/u.test(char) || KEYCHAIN_SYMBOLS.has(char))
    .slice(0, 12)
    .join('');
}

function getNameGlyphColor(index) {
  return state.name.sameGlyphColor
    ? state.name.letterColor
    : (state.name.glyphColors[index] || state.name.letterColor);
}

function showToast(msg) {
  const box = document.getElementById('toastBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.add('opacity-0', 'translate-y-3'), 2400);
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (e) {
    console.error('Não foi possível salvar o carrinho no armazenamento local.', e);
    showToast('Não foi possível salvar o carrinho neste navegador.');
    return false;
  }
}

const DEFAULT_STATE = {
  tab: 'name',
  bgTheme: 'pastel',
  soundEnabled: true,
  name: {
    style: 'letters',
    text: 'LETRA',
    joyconFrameColor: '#1E293B',
    joyconCapColor: '#0F172A',
    joyconGlyphColor: '#FFFFFF',
    capColor: '#FCE7F3',
    sameFrameColor: true,
    selectedLetterIndex: 0,
    frameColors: ['#F9A8D4', '#C084FC', '#6EE7B7', '#FDE047', '#7DD3FC', '#FDA4AF'],
    letterColor: '#A30A72',
    sameGlyphColor: true,
    glyphColors: Array(12).fill('#A30A72'),
    font: 'fredoka',
    finish: 'pla',
    cordColor: '#C084FC',
    ring: 'silver',
    accessory: 'heart'
  },
  clicker: {
    model: 'bear',
    buttonShape: 'round',
    bodyColor: '#F9A8D4',
    buttonColors: ['#C084FC', '#F472B6', '#6EE7B7', '#FDE047'],
    detailColor: '#FFFFFF',
    ring: 'silver',
    accessory: 'none'
  },
  figure: {
    model: 'bear',
    bodyColor: '#F9A8D4',
    secondaryColor: '#FFFFFF',
    earsColor: '#F472B6',
    eyesColor: '#1E293B',
    bellyColor: '#FCE7F3',
    detailColor: '#C084FC',
    accessory: 'bow',
    size: 'medium'
  }
};

const state = JSON.parse(JSON.stringify(DEFAULT_STATE));
let cart = loadCart();

// Web Audio API click sound
let audioCtx = null;
let clickNoiseBuffer = null;
function playClickSound(pitch = 520) {
  if (!state.soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (!clickNoiseBuffer) {
      clickNoiseBuffer = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.045), audioCtx.sampleRate);
      const samples = clickNoiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    const noiseGain = audioCtx.createGain();
    noise.buffer = clickNoiseBuffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, audioCtx.currentTime);
    filter.Q.setValueAtTime(0.8, audioCtx.currentTime);
    noiseGain.gain.setValueAtTime(0.16, audioCtx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.035);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    noise.start();
    noise.stop(audioCtx.currentTime + 0.04);

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(190, audioCtx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.055);
  } catch (e) {}
}

let clickerAudio = null;
function playClickerSound() {
  if (!state.soundEnabled) return;
  if (!clickerAudio) {
    clickerAudio = new Audio('./freesound_community-mech-keyboard-02-102918.mp3');
    clickerAudio.preload = 'auto';
  }
  clickerAudio.currentTime = 0;
  const playback = clickerAudio.play();
  if (playback) {
    playback.catch((error) => console.error('Não foi possível reproduzir o som do clicker.', error));
  }
}

// Impressora LETRA animada no topo (loop contínuo, sem travar scroll)
let printerPaused = false;
let printerProgress = 0;
let lastPrinterTs = performance.now();
function tickPrinterAnimation(now) {
  const dt = Math.min(0.06, (now - lastPrinterTs) / 1000);
  lastPrinterTs = now;
  if (!printerPaused) {
    printerProgress = (printerProgress + dt * 0.14) % 1;
  }
  const p = printerProgress;
  const pct = Math.round(p * 100);
  const layer = Math.min(60, Math.round(p * 60));
  const modules = Math.min(6, Math.floor(p * 6.99));

  const clipEl = document.getElementById('letraClipLayer');
  const railEl = document.getElementById('printerGantryRail');
  const nozzleEl = document.getElementById('printerNozzleHead');
  const glowEl = document.getElementById('nozzleGlow');
  const sparkleEl = document.getElementById('printerFinishSparkle');

  if (clipEl) clipEl.style.clipPath = `inset(${(1 - p) * 100}% 0% 0% 0%)`;
  if (railEl) railEl.style.bottom = `${16 + p * 36}%`;
  if (nozzleEl) {
    const xPct = 50 + Math.sin(p * Math.PI * 12) * 34;
    nozzleEl.style.left = `${xPct}%`;
  }
  if (glowEl) glowEl.style.opacity = p > 0.02 && p < 0.99 ? '1' : '0';
  if (sparkleEl) sparkleEl.style.opacity = p > 0.92 ? '1' : '0';

  const pctText = document.getElementById('printerPctText');
  const barEl = document.getElementById('printerProgressBar');
  const layerText = document.getElementById('printerLayerText');
  const modText = document.getElementById('printerModulesText');
  if (pctText) pctText.textContent = `${pct}%`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (layerText) layerText.textContent = `${layer} / 60`;
  if (modText) modText.textContent = `${modules} / 6`;

  requestAnimationFrame(tickPrinterAnimation);
}

// Navegação entre Views
function showView(viewId) {
  ['landingView', 'catalogView', 'customizerView'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === viewId) {
      el.classList.remove('hidden');
      el.classList.add('flex');
    } else {
      el.classList.add('hidden');
      el.classList.remove('flex');
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (viewId === 'customizerView') {
    initThreeIfNeeded();
    resizeThree();
    rebuildScene();
  }
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const button = document.getElementById('mobileMenuToggle');
  if (!menu || !button) return;
  const isOpening = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !isOpening);
  button.setAttribute('aria-expanded', String(isOpening));
  button.setAttribute('aria-label', isOpening ? 'Fechar menu' : 'Abrir menu');
  button.textContent = isOpening ? '✕' : '☰';
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const button = document.getElementById('mobileMenuToggle');
  if (!menu || !button) return;
  menu.classList.add('hidden');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Abrir menu');
  button.textContent = '☰';
}

function applyProductPresetState(product) {
  if (product) {
    state.tab = product.tab || 'name';
    if (product.preset && product.preset.text) state.name.text = product.preset.text;
    if (product.preset && product.preset.model) state.clicker.model = product.preset.model;
    if (product.preset && product.preset.figureModel) state.figure.model = product.preset.figureModel;
  }
}

function openCustomizerWithPreset(product) {
  if (!product || product.category !== 'name') return;
  applyProductPresetState(product);
  showView('customizerView');
  syncAllUI();
}

function capturePresetProductPreview(product) {
  const previousState = JSON.parse(JSON.stringify(state));
  let preview = null;
  try {
    initThreeIfNeeded();
    Object.assign(state, JSON.parse(JSON.stringify(DEFAULT_STATE)));
    applyProductPresetState(product);
    syncAllUI();
    rebuildScene();
    preview = captureProductPreview(computeEstimate().summary);
  } finally {
    Object.assign(state, previousState);
    if (threeInitialized) {
      syncAllUI();
      rebuildScene();
    }
  }
  return preview;
}

// Carrossel & Catálogo
function getProductImages(product) {
  const images = Array.isArray(product.images) ? product.images : [product.image];
  return images.filter((image) => typeof image === 'string' && image.trim());
}

function renderProductGallery() {
  const image = document.getElementById('productGalleryImage');
  const title = document.getElementById('productGalleryTitle');
  const counter = document.getElementById('productGalleryCounter');
  const previousButton = document.getElementById('productGalleryPrevious');
  const nextButton = document.getElementById('productGalleryNext');
  if (!image || !title || !counter || !previousButton || !nextButton || !productGallery.product) return;

  const fallback = `https://placehold.co/1200x900/FFF7FC/2E1733?text=${encodeURIComponent(productGallery.product.name)}`;
  image.onerror = () => {
    image.onerror = null;
    image.src = fallback;
  };
  image.src = productGallery.images[productGallery.index];
  image.alt = `${productGallery.product.name}, foto ${productGallery.index + 1}`;
  title.textContent = productGallery.product.name;
  counter.textContent = `${productGallery.index + 1} / ${productGallery.images.length}`;
  previousButton.classList.toggle('hidden', productGallery.images.length < 2);
  nextButton.classList.toggle('hidden', productGallery.images.length < 2);
}

function openProductGallery(product, trigger) {
  const modal = document.getElementById('productGalleryModal');
  const images = getProductImages(product);
  if (!modal || images.length === 0) return;

  productGallery = { product, images, index: 0, returnFocus: trigger };
  renderProductGallery();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('overflow-hidden');
  document.getElementById('productGalleryClose')?.focus();
}

function closeProductGallery() {
  const modal = document.getElementById('productGalleryModal');
  if (!modal || modal.classList.contains('hidden')) return;

  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('overflow-hidden');
  productGallery.returnFocus?.focus();
  productGallery = { product: null, images: [], index: 0, returnFocus: null };
}

function moveProductGallery(delta) {
  if (productGallery.images.length < 2) return;
  productGallery.index = (productGallery.index + delta + productGallery.images.length) % productGallery.images.length;
  renderProductGallery();
}

function renderProductCard(prod, compact = false) {
  const fallback = `https://placehold.co/600x420/FFF7FC/2E1733?text=${encodeURIComponent(prod.name)}`;
  const images = getProductImages(prod);
  const primaryImage = images[0] || fallback;
  const customizeButton = prod.category === 'name'
    ? `<button type="button" data-open-preset="${prod.id}" class="px-3 py-1.5 rounded-full bg-[#F2E4F5] text-[#5B3FD9] text-[11px] font-extrabold">Personalizar</button>`
    : '';
  const badgeStyle = prod.quoteOnly
    ? 'bg-[#FFF1C7] border-[#F0C000] text-[#9A4B00]'
    : 'bg-white/95 border-[#F2C9E3] text-[#A30A72]';
  const purchaseButton = prod.quoteOnly
    ? `<a href="${STORE_CONFIG.instagramDirectUrl}" target="_blank" rel="noopener noreferrer" class="rounded-full bg-gradient-to-r from-[#D000C0] to-[#8125B8] px-3 py-1.5 text-center text-[11px] font-extrabold text-white">Pedir pelo Direct</a>`
    : `<button type="button" data-add-preset="${prod.id}" class="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#D000C0] to-[#8125B8] text-white text-[11px] font-extrabold">+ Carrinho</button>`;
  return `
    <article class="${compact ? 'min-w-[270px] sm:min-w-[300px] snap-start' : ''} glass-cute rounded-3xl overflow-hidden shadow-soft flex flex-col">
      <div class="relative h-44 bg-[#FFF7FC] overflow-hidden">
        <button type="button" data-open-product-gallery="${prod.id}" aria-label="Ver fotos de ${prod.name}" class="product-image-trigger absolute inset-0 w-full h-full cursor-zoom-in">
          <img src="${primaryImage}" alt="" onerror="this.onerror=null;this.src='${fallback}';" class="w-full h-full object-cover" />
          <span class="product-image-hint" aria-hidden="true">🔍 Ver fotos</span>
        </button>
        <span class="absolute top-3 left-3 z-10 pointer-events-none px-3 py-1 rounded-full border text-[11px] font-extrabold ${badgeStyle}">${prod.badge}</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 class="font-display font-bold text-base text-kawaii-plum">${prod.name}</h3>
          <p class="text-xs text-kawaii-plumSoft font-semibold mt-1">${prod.desc}</p>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-[#F1DCE9]">
          <span class="font-display font-bold text-sm text-[#D000C0]">${prod.quoteOnly ? 'Sob consulta' : formatBRL(prod.price)}</span>
          <div class="flex items-center gap-1.5">
            ${customizeButton}
            ${purchaseButton}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderCarousel() {
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  track.innerHTML = CATALOG_PRODUCTS.map((p) => renderProductCard(p, true)).join('');
}

function renderCatalogGrid() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;
  const items = activeCatalogFilter === 'all'
    ? CATALOG_PRODUCTS
    : CATALOG_PRODUCTS.filter((p) => p.category === activeCatalogFilter);
  grid.innerHTML = items.map((p) => renderProductCard(p, false)).join('');
}

// Cálculo de preço e resumo
function computeEstimate() {
  if (state.tab === 'name') {
    const clean = cleanKeychainText(state.name.text);
    const len = Math.max(1, Array.from(clean).length);
    const summaryChars = Array.from(clean || 'LETRA');
    const isJoyCon = state.name.style === 'joycon';
    const frameSummary = isJoyCon
      ? state.name.joyconFrameColor
      : state.name.sameFrameColor
      ? state.name.frameColors[0]
      : summaryChars.map((char, index) => `${char}: ${state.name.frameColors[index] || state.name.frameColors[0]}`).join(', ');
    const capSummary = isJoyCon ? state.name.joyconCapColor : state.name.capColor;
    const glyphSummary = isJoyCon
      ? state.name.joyconGlyphColor
      : state.name.sameGlyphColor
      ? state.name.letterColor
      : summaryChars.map((char, index) => `${char}: ${getNameGlyphColor(index)}`).join(', ');
    const fontOption = NAME_FONT_OPTIONS.find((option) => option.value === state.name.font) || NAME_FONT_OPTIONS[0];
    const cfg = PRICING_CONFIG.nameKeychain;
    const acc = state.name.accessory !== 'none' ? (cfg.accessories[state.name.accessory] || 0) : 0;
    const price = cfg.base + len * cfg.perLetter + (cfg.finishes[state.name.finish] || 0) + acc;
    const productName = isJoyCon ? 'Chaveiro Letras + Joy-Con' : 'Chaveiro com Nome';
    return {
      productName,
      modelLabel: isJoyCon ? 'Letras com Joy-Con nas pontas' : `${len} ${len === 1 ? 'letra' : 'letras'}`,
      customName: clean || 'LETRA',
      colorsSummary: `${isJoyCon ? 'Formato: Letras com Joy-Con • ' : ''}Fonte: ${fontOption.label} • Base: ${frameSummary} • Capa: ${capSummary} • Letra: ${glyphSummary} • Cordão: ${state.name.cordColor}`,
      buttonsCount: '-',
      accessory: state.name.accessory,
      price,
      summary: `${productName} • "${clean || 'LETRA'}" (${len} letras) • ${state.name.finish.toUpperCase()}`
    };
  }
  if (state.tab === 'clicker') {
    const cfg = PRICING_CONFIG.clicker;
    const count = state.clicker.model === 'compact1' ? 1 : state.clicker.model === 'rect3' ? 3 : state.clicker.model === 'quad4' ? 4 : 3;
    const acc = cfg.accessories[state.clicker.accessory] || 0;
    const modelAdj = cfg.models[state.clicker.model] || 0;
    const price = Math.max(15, cfg.base + modelAdj + count * cfg.button + acc);
    return {
      productName: 'Chaveiro Clicker',
      modelLabel: state.clicker.model,
      customName: '-',
      colorsSummary: `Estrutura: ${state.clicker.bodyColor} • Botões: ${state.clicker.buttonColors.slice(0, count).join(', ')}`,
      buttonsCount: count,
      accessory: state.clicker.accessory,
      price,
      summary: `Chaveiro Clicker • ${state.clicker.model} (${count} botões)`
    };
  }
  const cfg = PRICING_CONFIG.figure;
  const mult = cfg.sizes[state.figure.size] || 1;
  const acc = cfg.accessories[state.figure.accessory] || 0;
  const price = (cfg.base + cfg.body + acc) * mult;
  return {
    productName: 'Boneco 3D',
    modelLabel: state.figure.model,
    customName: '-',
    colorsSummary: `Corpo: ${state.figure.bodyColor} • Orelhas: ${state.figure.earsColor}`,
    buttonsCount: '-',
    accessory: state.figure.accessory,
    price,
    summary: `Boneco 3D • ${state.figure.model} (${state.figure.size})`
  };
}

function updateEstimateUI() {
  const est = computeEstimate();
  const sumEl = document.getElementById('summaryText');
  const priceEl = document.getElementById('estimatedPriceText');
  if (sumEl) sumEl.textContent = est.summary;
  if (priceEl) priceEl.textContent = formatBRL(est.price);
}

// Carrinho & WhatsApp
function updateCartBadges() {
  const totalQty = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
  ['cartCountLanding', 'cartCountCatalog', 'cartCountBottom'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(totalQty);
  });
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotalText');
  updateCartBadges();
  if (!container || !totalEl) return;

  if (!cart.length) {
    container.innerHTML = '<div class="text-center text-sm text-kawaii-plumSoft font-semibold py-10">Seu carrinho está vazio 🌸</div>';
    totalEl.textContent = formatBRL(0);
    return;
  }

  const total = cart.reduce((s, item) => s + item.price * (item.qty || 1), 0);
  totalEl.textContent = formatBRL(total);

  container.innerHTML = cart.map((item, idx) => `
    <div class="bg-[#FFF7FC] border border-[#F2C9E3] rounded-2xl p-3.5 space-y-1.5">
      <div class="flex items-start gap-2">
        ${item.preview ? `<img src="${escapeHTML(item.preview)}" alt="Prévia de ${escapeHTML(item.productName)}" class="w-16 h-16 shrink-0 rounded-xl border border-[#F2C9E3] object-cover bg-white" />` : ''}
        <div class="min-w-0 flex-1">
          <div class="font-display font-bold text-sm text-kawaii-plum">${escapeHTML(item.productName)}</div>
          <div class="text-[11px] font-bold text-kawaii-plumSoft">Modelo: ${escapeHTML(item.modelLabel)}${item.customName && item.customName !== '-' ? ` • Nome: ${escapeHTML(item.customName)}` : ''}</div>
        </div>
        <button type="button" data-remove-cart="${idx}" class="shrink-0 text-xs font-bold text-[#D000C0]">Remover</button>
      </div>
      <div class="text-[11px] text-kawaii-plumSoft">${escapeHTML(item.colorsSummary)}</div>
      <div class="flex items-center justify-between pt-1">
        <div class="flex items-center gap-1.5">
          <button type="button" data-qty-delta="${idx}|-1" class="w-6 h-6 rounded-full bg-white border border-[#F2C9E3] font-bold text-xs">-</button>
          <span class="text-xs font-extrabold px-1">${item.qty || 1}</span>
          <button type="button" data-qty-delta="${idx}|1" class="w-6 h-6 rounded-full bg-white border border-[#F2C9E3] font-bold text-xs">+</button>
        </div>
        <span class="text-right"><span class="block text-[10px] font-semibold text-kawaii-plumSoft">${formatBRL(item.price)} cada</span><span class="font-display font-bold text-xs text-[#D000C0]">Subtotal: ${formatBRL(item.price * (item.qty || 1))}</span></span>
      </div>
    </div>
  `).join('');
}

function escapeHTML(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function openCartDrawer() {
  renderCartDrawer();
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) backdrop.classList.remove('hidden');
}

function closeCartDrawer() {
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) backdrop.classList.add('hidden');
}

function previewToFile(preview, index) {
  const match = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(String(preview || ''));
  if (!match || typeof File === 'undefined') return null;
  const binary = atob(match[2]);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const extension = match[1] === 'jpeg' ? 'jpg' : 'png';
  return new File([bytes], `atelie3d-produto-${index + 1}.${extension}`, { type: `image/${match[1]}` });
}

function downloadPreviewFiles(files) {
  files.forEach((file) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });
}

async function checkoutWhatsApp() {
  if (!cart.length) {
    showToast('Adicione um item ao carrinho primeiro.');
    return;
  }
  if (!/^\d{10,15}$/.test(STORE_CONFIG.whatsappNumber) || STORE_CONFIG.whatsappNumber === SAMPLE_STORE_WHATSAPP) {
    showToast('Configure o WhatsApp comercial em STORE_CONFIG.whatsappNumber antes de finalizar.');
    return;
  }
  const lines = [`Olá! Quero encomendar pela ${STORE_CONFIG.name}!`];
  cart.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.productName} (${item.modelLabel}) — Qtd: ${item.qty || 1} — Est. ${formatBRL(item.price * (item.qty || 1))}`);
    if (item.customName && item.customName !== '-') lines.push(`   Nome: ${item.customName}`);
    lines.push(`   Cores: ${item.colorsSummary}`);
  });
  const total = cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
  lines.push(`Total estimado: ${formatBRL(total)}`);
  lines.push('Gostaria de confirmar o valor e o prazo de produção.');
  const message = lines.join('\n');
  const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const previewFiles = cart
    .map((item, index) => item.preview ? previewToFile(item.preview, index) : null)
    .filter(Boolean);

  if (previewFiles.length && typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
    try {
      if (navigator.canShare({ files: previewFiles })) {
        await navigator.share({
          title: `Pedido — ${STORE_CONFIG.name}`,
          text: message,
          files: previewFiles
        });
        return;
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
      showToast('O compartilhamento com imagem falhou; vou abrir o WhatsApp e baixar as prévias.');
    }
  }

  if (previewFiles.length) downloadPreviewFiles(previewFiles);
  window.open(url, '_blank', 'noopener,noreferrer');
  if (previewFiles.length) {
    showToast('WhatsApp aberto. Anexe as prévias que foram baixadas para enviar as fotos.');
  } else {
    showToast('Nenhuma prévia está salva. Readicione os itens para enviar as imagens junto do pedido.');
  }
}

// Swatches e UI do Personalizador
function renderSwatches(containerId, currentColor, onSelect) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PALETTE.map((hex) => {
    const active = hex.toLowerCase() === String(currentColor).toLowerCase();
    return `<button type="button" data-hex="${hex}" class="w-7 h-7 rounded-full border-2 ${active ? 'border-[#2E1733] scale-110' : 'border-white'} shadow-sm" style="background:${hex}"></button>`;
  }).join('');
  el.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => onSelect(btn.dataset.hex));
  });
}

function renderOptionButtons(containerId, options, currentVal, onSelect) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = options.map((opt) => {
    const active = opt.value === currentVal;
    return `<button type="button" data-val="${opt.value}" class="px-3 py-2 rounded-xl text-xs font-bold border ${active ? 'bg-[#2E1733] text-white border-[#2E1733]' : 'bg-white text-kawaii-plum border-[#F2C9E3]'}">${opt.label}</button>`;
  }).join('');
  el.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => onSelect(btn.dataset.val));
  });
}

function syncAllUI() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.className = `tab-btn py-2.5 rounded-xl text-xs font-display font-bold ${active ? 'bg-gradient-to-r from-[#D000C0] to-[#8125B8] text-white shadow-sm' : 'text-kawaii-plumSoft'}`;
  });
  document.getElementById('panelName').classList.toggle('hidden', state.tab !== 'name');
  document.getElementById('panelClicker').classList.toggle('hidden', state.tab !== 'clicker');
  document.getElementById('panelFigure').classList.toggle('hidden', state.tab !== 'figure');
  document.getElementById('nameHint').classList.toggle('hidden', state.tab !== 'name');
  document.getElementById('clickerHint').classList.toggle('hidden', state.tab !== 'clicker');

  const titleMap = { name: 'Chaveiro com Nome 3D', clicker: 'Chaveiro Clicker 3D', figure: 'Boneco 3D Personalizado' };
  document.getElementById('viewportTitle').textContent = state.tab === 'name' && state.name.style === 'joycon'
    ? 'Chaveiro Letras + Joy-Con 3D'
    : (titleMap[state.tab] || 'Personalizador 3D');
  document.getElementById('nameHint').textContent = state.name.style === 'joycon'
    ? '🎮 Letras 3D com um módulo Joy-Con em cada ponta.'
    : '💡 Dica: clique em uma letra no 3D para animar e editar sua moldura.';

  // Name panel
  const inputName = document.getElementById('inputKeychainText');
  if (inputName && document.activeElement !== inputName) inputName.value = state.name.text;
  const isJoyCon = state.name.style === 'joycon';
  document.getElementById('frameColorLabel').textContent = 'Cor da base do botão';
  document.getElementById('sameFrameColorControl').classList.toggle('hidden', isJoyCon);
  document.getElementById('sameGlyphColorControl').classList.toggle('hidden', isJoyCon);
  renderOptionButtons('nameStyleOptions', [
    { value: 'letters', label: 'Letras 3D' },
    { value: 'joycon', label: 'Letras + Joy-Con' }
  ], state.name.style, (value) => {
    state.name.style = value;
    rebuildScene();
    syncAllUI();
  });
  const chkSame = document.getElementById('chkSameFrameColor');
  if (chkSame) chkSame.checked = state.name.sameFrameColor;
  const chkSameGlyph = document.getElementById('chkSameGlyphColor');
  if (chkSameGlyph) chkSameGlyph.checked = state.name.sameGlyphColor;

  const letterRow = document.getElementById('letterSelectorRow');
  const chars = Array.from(cleanKeychainText(state.name.text || 'LETRA'));
  if (letterRow) {
    if (!isJoyCon && (!state.name.sameFrameColor || !state.name.sameGlyphColor) && chars.length) {
      letterRow.classList.remove('hidden');
      letterRow.classList.add('flex');
      letterRow.innerHTML = `<span class="w-full text-[10px] font-extrabold uppercase tracking-wider text-kawaii-plumSoft">Selecione a letra</span>${chars.map((ch, i) => `<button type="button" data-lidx="${i}" class="px-2.5 py-1 rounded-lg text-xs font-bold border ${i === state.name.selectedLetterIndex ? 'bg-[#D000C0] text-white border-[#D000C0]' : 'bg-white text-kawaii-plum border-[#F2C9E3]'}">${ch}</button>`).join('')}`;
      letterRow.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        state.name.selectedLetterIndex = Number(b.dataset.lidx);
        syncAllUI();
      }));
    } else {
      letterRow.classList.add('hidden');
      letterRow.classList.remove('flex');
    }
  }

  const activeFrameColor = isJoyCon
    ? state.name.joyconFrameColor
    : state.name.sameFrameColor
      ? state.name.frameColors[0]
      : (state.name.frameColors[state.name.selectedLetterIndex] || state.name.frameColors[0]);

  renderSwatches('swatchesFrame', activeFrameColor, (hex) => {
    if (state.name.style === 'joycon') {
      state.name.joyconFrameColor = hex;
    } else if (state.name.sameFrameColor) {
      state.name.frameColors = state.name.frameColors.map(() => hex);
    } else {
      state.name.frameColors[state.name.selectedLetterIndex] = hex;
    }
    rebuildScene();
    syncAllUI();
  });

  const activeCapColor = isJoyCon ? state.name.joyconCapColor : state.name.capColor;
  renderSwatches('swatchesCap', activeCapColor, (hex) => {
    if (state.name.style === 'joycon') state.name.joyconCapColor = hex;
    else state.name.capColor = hex;
    rebuildScene();
    syncAllUI();
  });

  renderOptionButtons('nameFontOptions', NAME_FONT_OPTIONS.map(({ value, label }) => ({ value, label })), state.name.font, (value) => {
    const option = NAME_FONT_OPTIONS.find((font) => font.value === value);
    if (!option) {
      showToast('Essa fonte não está disponível.');
      return;
    }
    state.name.font = value;
    rebuildScene();
    syncAllUI();
    if (option.fontFace && document.fonts && document.fonts.load) {
      document.fonts.load(option.fontFace, state.name.text).then((loadedFonts) => {
        if (!loadedFonts.length) {
          showToast(`A fonte ${option.label} não foi carregada; será usada a fonte de reserva.`);
          return;
        }
        if (state.name.font === value) rebuildScene();
      }).catch(() => showToast(`Não foi possível carregar a fonte ${option.label}.`));
    }
  });

  const selectedGlyphColor = isJoyCon ? state.name.joyconGlyphColor : getNameGlyphColor(state.name.selectedLetterIndex);
  renderSwatches('swatchesLetter', selectedGlyphColor, (hex) => {
    if (state.name.style === 'joycon') {
      state.name.joyconGlyphColor = hex;
    } else if (state.name.sameGlyphColor) {
      state.name.letterColor = hex;
    } else {
      state.name.glyphColors[state.name.selectedLetterIndex] = hex;
    }
    rebuildScene();
    syncAllUI();
  });
  renderSwatches('swatchesCord', state.name.cordColor, (hex) => { state.name.cordColor = hex; rebuildScene(); syncAllUI(); });

  renderOptionButtons('finishOptions', [
    { value: 'pla', label: 'PLA Fosco' },
    { value: 'silk', label: 'Silk Brilho' },
    { value: 'metallic', label: 'Metálico' },
    { value: 'translucent', label: 'Translúcido' }
  ], state.name.finish, (v) => { state.name.finish = v; rebuildScene(); syncAllUI(); });

  const ringOpts = [
    { value: 'silver', label: 'Prata' },
    { value: 'gold', label: 'Dourada' },
    { value: 'rose', label: 'Rosé' }
  ];
  const accOpts = [
    { value: 'none', label: 'Sem extra' },
    { value: 'heart', label: 'Coração' },
    { value: 'star', label: 'Estrela' },
    { value: 'bow', label: 'Laço' }
  ];
  renderOptionButtons('ringOptions', ringOpts, state.name.ring, (v) => { state.name.ring = v; rebuildScene(); syncAllUI(); });
  renderOptionButtons('accessoryNameOptions', accOpts, state.name.accessory, (v) => { state.name.accessory = v; rebuildScene(); syncAllUI(); });

  // Clicker panel
  renderOptionButtons('clickerModelOptions', [
    { value: 'bear', label: 'Ursinho' },
    { value: 'cat', label: 'Gatinho' },
    { value: 'bunny', label: 'Coelhinho' },
    { value: 'rect3', label: 'Retangular 3' },
    { value: 'compact1', label: 'Compacto 1' },
    { value: 'quad4', label: 'Quadrado 4' }
  ], state.clicker.model, (v) => { state.clicker.model = v; rebuildScene(); syncAllUI(); });

  renderOptionButtons('buttonShapeOptions', [
    { value: 'round', label: 'Redondo' },
    { value: 'square', label: 'Quadrado' },
    { value: 'pill', label: 'Cápsula' }
  ], state.clicker.buttonShape, (v) => { state.clicker.buttonShape = v; rebuildScene(); syncAllUI(); });

  renderSwatches('swatchesClickerBody', state.clicker.bodyColor, (hex) => { state.clicker.bodyColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesClickerDetail', state.clicker.detailColor, (hex) => { state.clicker.detailColor = hex; rebuildScene(); syncAllUI(); });
  renderOptionButtons('clickerRingOptions', ringOpts, state.clicker.ring, (v) => { state.clicker.ring = v; rebuildScene(); syncAllUI(); });
  renderOptionButtons('accessoryClickerOptions', accOpts, state.clicker.accessory, (v) => { state.clicker.accessory = v; rebuildScene(); syncAllUI(); });

  const btnCount = state.clicker.model === 'compact1' ? 1 : state.clicker.model === 'quad4' ? 4 : 3;
  const btnEditor = document.getElementById('clickerButtonsColorEditor');
  if (btnEditor) {
    btnEditor.innerHTML = Array.from({ length: btnCount }, (_, i) => `
      <div class="flex items-center gap-2">
        <span class="text-[11px] font-bold text-kawaii-plumSoft w-14">Botão ${i + 1}</span>
        <input type="color" data-cbtn="${i}" value="${state.clicker.buttonColors[i] || '#F472B6'}" class="w-8 h-7 rounded cursor-pointer border border-[#F2C9E3]" />
      </div>
    `).join('');
    btnEditor.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => {
        state.clicker.buttonColors[Number(inp.dataset.cbtn)] = inp.value;
        rebuildScene();
        updateEstimateUI();
      });
    });
  }

  // Figure panel
  renderOptionButtons('figureModelOptions', [
    { value: 'bear', label: 'Ursinho' },
    { value: 'cat', label: 'Gatinho' },
    { value: 'bunny', label: 'Coelhinho' },
    { value: 'dog', label: 'Cachorrinho' },
    { value: 'dragon', label: 'Dragão Articulado' },
    { value: 'sponge', label: 'Esponja Quadrada' },
    { value: 'kitty', label: 'Gatinha do Laço' },
    { value: 'plumber', label: 'Encanador Vermelho' }
  ], state.figure.model, (v) => { state.figure.model = v; rebuildScene(); syncAllUI(); });

  renderSwatches('swatchesFigBody', state.figure.bodyColor, (hex) => { state.figure.bodyColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesFigSecondary', state.figure.secondaryColor, (hex) => { state.figure.secondaryColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesFigEars', state.figure.earsColor, (hex) => { state.figure.earsColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesFigEyes', state.figure.eyesColor, (hex) => { state.figure.eyesColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesFigBelly', state.figure.bellyColor, (hex) => { state.figure.bellyColor = hex; rebuildScene(); syncAllUI(); });
  renderSwatches('swatchesFigDetail', state.figure.detailColor, (hex) => { state.figure.detailColor = hex; rebuildScene(); syncAllUI(); });

  renderOptionButtons('figureAccessoryOptions', [
    { value: 'none', label: 'Sem extra' },
    { value: 'bow', label: 'Laço' },
    { value: 'crown', label: 'Coroa' },
    { value: 'scarf', label: 'Cachecol' }
  ], state.figure.accessory, (v) => { state.figure.accessory = v; rebuildScene(); syncAllUI(); });

  renderOptionButtons('figureSizeOptions', [
    { value: 'mini', label: 'Mini' },
    { value: 'medium', label: 'Médio' },
    { value: 'jumbo', label: 'Jumbo' }
  ], state.figure.size, (v) => { state.figure.size = v; rebuildScene(); syncAllUI(); });

  // BG buttons
  document.querySelectorAll('.bg-theme-btn').forEach((btn) => {
    const active = btn.dataset.bgTheme === state.bgTheme;
    btn.className = `bg-theme-btn px-2.5 py-1 rounded-full text-[10px] font-bold ${active ? 'bg-[#D000C0] text-white' : 'bg-white border border-[#F2C9E3] text-kawaii-plum'}`;
  });

  const soundBtn = document.getElementById('btnToggleSound');
  if (soundBtn) soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';

  updateEstimateUI();
}

// Three.js Engine
let scene, camera, renderer, controls, productGroup, raycaster, pointer;
let threeInitialized = false;
let interactiveMeshes = [];
let articulationSegments = [];

const BG_THEMES = {
  pastel: { css: 'linear-gradient(180deg, #FFFFFF 0%, #F9EFF6 55%, #EFE5F4 100%)', fog: 0xf6eef5 },
  lilac: { css: 'linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 55%, #DDD6FE 100%)', fog: 0xede9fe },
  graphite: { css: 'linear-gradient(180deg, #334155 0%, #1E293B 60%, #0F172A 100%)', fog: 0x1e293b },
  midnight: { css: 'linear-gradient(180deg, #1E1B4B 0%, #0F172A 60%, #020617 100%)', fog: 0x0f172a }
};

function applyViewportTheme() {
  const section = document.getElementById('viewportSection');
  const theme = BG_THEMES[state.bgTheme] || BG_THEMES.pastel;
  if (section) section.style.background = theme.css;
  if (scene && scene.fog) scene.fog.color.setHex(theme.fog);
}

function initThreeIfNeeded() {
  if (threeInitialized || typeof THREE === 'undefined') return;
  const container = document.getElementById('threeCanvasContainer');
  if (!container) return;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xf6eef5, 0.025);

  const w = Math.max(300, container.clientWidth);
  const h = Math.max(300, container.clientHeight);
  camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  camera.position.set(0, 1.4, 7.2);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;

  const ambient = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambient);

  const dir = new THREE.DirectionalLight(0xffffff, 0.95);
  dir.position.set(4, 8, 6);
  dir.castShadow = true;
  scene.add(dir);

  const rim = new THREE.DirectionalLight(0xf9a8d4, 0.45);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(12, 48),
    new THREE.ShadowMaterial({ opacity: 0.14 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.6;
  floor.receiveShadow = true;
  scene.add(floor);

  productGroup = new THREE.Group();
  scene.add(productGroup);

  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();

  renderer.domElement.addEventListener('pointerdown', onCanvasPointerDown);

  threeInitialized = true;
  applyViewportTheme();
  animateThree();
}

function resizeThree() {
  if (!renderer || !camera) return;
  const container = document.getElementById('threeCanvasContainer');
  if (!container) return;
  const w = Math.max(300, container.clientWidth);
  const h = Math.max(300, container.clientHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  if (state.tab === 'name' && productGroup) {
    const chars = Array.from(cleanKeychainText(state.name.text) || 'LETRA');
    fitNameKeychainToViewport(state.name.style === 'joycon' ? chars.length * 1.08 + 3.08 : chars.length * 1.12 - 0.16);
  }
}

function captureProductPreview(title) {
  if (!renderer || !scene || !camera) return null;
  renderer.render(scene, camera);
  const source = renderer.domElement;
  if (!source.width || !source.height) return null;

  const preview = document.createElement('canvas');
  preview.width = 640;
  preview.height = 420;
  const context = preview.getContext('2d');
  if (!context) return null;

  const background = context.createLinearGradient(0, 0, preview.width, preview.height);
  background.addColorStop(0, '#FFFFFF');
  background.addColorStop(1, '#F5EAF3');
  context.fillStyle = background;
  context.fillRect(0, 0, preview.width, preview.height);

  const maxWidth = 592;
  const maxHeight = 330;
  const scale = Math.min(maxWidth / source.width, maxHeight / source.height);
  const drawWidth = source.width * scale;
  const drawHeight = source.height * scale;
  context.drawImage(source, (preview.width - drawWidth) / 2, 42 + (maxHeight - drawHeight) / 2, drawWidth, drawHeight);

  context.fillStyle = '#2E1733';
  context.font = '700 18px Nunito, sans-serif';
  context.textAlign = 'left';
  context.textBaseline = 'middle';
  context.fillText('ATELIÊ 3D FOFINHO', 24, 24);
  context.fillStyle = '#6E536A';
  context.font = '700 14px Nunito, sans-serif';
  context.fillText(String(title || 'Produto personalizado').slice(0, 70), 24, 396, 592);

  return preview.toDataURL('image/jpeg', 0.82);
}

function fitNameKeychainToViewport(totalWidth) {
  if (!camera || !controls || !productGroup) return;
  const viewWidth = 2 * camera.position.distanceTo(controls.target) * Math.tan(camera.fov * Math.PI / 360) * camera.aspect;
  productGroup.scale.setScalar(Math.min(1, viewWidth * 0.76 / (totalWidth + 1.8)));
}

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape();
  const x = -width / 2, y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function makeFinishMaterial(color, finish) {
  const params = { color: new THREE.Color(color), roughness: 0.55, metalness: 0.05 };
  if (finish === 'silk') { params.roughness = 0.25; params.metalness = 0.2; }
  if (finish === 'metallic') { params.roughness = 0.22; params.metalness = 0.78; }
  if (finish === 'translucent') { params.roughness = 0.15; params.transparent = true; params.opacity = 0.82; }
  return new THREE.MeshStandardMaterial(params);
}

function getRingColor(ring) {
  if (ring === 'gold') return 0xeab308;
  if (ring === 'rose') return 0xf43f5e;
  return 0x94a3b8;
}

function createKeyGlyphMesh(char, color, font) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const fontOption = NAME_FONT_OPTIONS.find((option) => option.value === font) || NAME_FONT_OPTIONS[0];
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = color;
  context.font = fontOption.canvasFont;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(char, canvas.width / 2, canvas.height / 2, 224);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
  return new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66), material);
}

function createNameAccessory(type) {
  const group = new THREE.Group();
  const material = makeFinishMaterial('#F472B6', 'silk');
  if (type === 'heart') {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.3);
    shape.bezierCurveTo(-0.1, -0.2, -0.34, -0.04, -0.31, 0.16);
    shape.bezierCurveTo(-0.28, 0.39, -0.04, 0.4, 0, 0.2);
    shape.bezierCurveTo(0.04, 0.4, 0.28, 0.39, 0.31, 0.16);
    shape.bezierCurveTo(0.34, -0.04, 0.1, -0.2, 0, -0.3);
    const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {
      depth: 0.12, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 3
    }), material);
    heart.castShadow = true;
    group.add(heart);
  } else if (type === 'star') {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i += 1) {
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const radius = i % 2 === 0 ? 0.34 : 0.15;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {
      depth: 0.12, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 3
    }), material);
    star.castShadow = true;
    group.add(star);
  } else if (type === 'bow') {
    [-1, 1].forEach((side) => {
      const loop = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), material);
      loop.scale.set(1, 0.72, 0.42);
      loop.position.set(side * 0.17, 0.02, 0.04);
      loop.rotation.z = side * -0.25;
      loop.castShadow = true;
      group.add(loop);
    });
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), material);
    knot.position.z = 0.08;
    group.add(knot);
  }
  return group;
}

function buildNameLetterModules(chars, tileW, tileH, tileD, gap, startX, colorOverride) {
  const step = tileW + gap;
  const tileGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(tileW, tileH, 0.22), {
    depth: tileD,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3
  });
  const capGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.78, 0.88, 0.18), {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 3
  });

  chars.forEach((ch, idx) => {
    const modGroup = new THREE.Group();
    modGroup.position.set(startX + idx * step, 0, 0);

    const frameColor = colorOverride
      ? colorOverride.frame
      : (state.name.sameFrameColor
        ? state.name.frameColors[0]
        : (state.name.frameColors[idx] || state.name.frameColors[0]));
    const frameMat = makeFinishMaterial(frameColor, state.name.finish);

    const tileMesh = new THREE.Mesh(tileGeo, frameMat);
    tileMesh.castShadow = true;
    tileMesh.receiveShadow = true;
    tileMesh.userData = { kind: 'nameLetter', index: idx, char: ch, baseZ: 0 };
    modGroup.add(tileMesh);

    const capColor = colorOverride
      ? new THREE.Color(colorOverride.cap)
      : new THREE.Color(state.name.capColor);
    const capMesh = new THREE.Mesh(capGeo, makeFinishMaterial(`#${capColor.getHexString()}`, state.name.finish));
    capMesh.position.set(0, 0, tileD - 0.015);
    capMesh.castShadow = true;
    capMesh.receiveShadow = true;
    capMesh.userData = { kind: 'nameLetter', index: idx, char: ch, pressTarget: modGroup };
    modGroup.add(capMesh);
    interactiveMeshes.push(capMesh);

    const glyphColor = colorOverride ? colorOverride.glyph : getNameGlyphColor(idx);
    const glyphMesh = createKeyGlyphMesh(ch, glyphColor, state.name.font);
    if (glyphMesh) {
      glyphMesh.position.set(0, 0, tileD + 0.2);
      glyphMesh.renderOrder = 1;
      glyphMesh.userData = { kind: 'nameLetter', index: idx, char: ch, pressTarget: modGroup };
      modGroup.add(glyphMesh);
      interactiveMeshes.push(glyphMesh);
    }

    if (idx < chars.length - 1) {
      const conn = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, gap + 0.14, 12), frameMat);
      conn.rotation.z = Math.PI / 2;
      conn.position.set(step / 2, 0, tileD / 2);
      modGroup.add(conn);
    }

    productGroup.add(modGroup);
  });
}

function buildNameKeychain() {
  const chars = Array.from(cleanKeychainText(state.name.text) || 'LETRA');
  const tileW = 0.96, tileH = 1.08, tileD = 0.34, gap = 0.16;
  const step = tileW + gap;
  const totalW = chars.length * step - gap;
  const startX = -totalW / 2 + tileW / 2;
  fitNameKeychainToViewport(totalW);
  buildNameLetterModules(chars, tileW, tileH, tileD, gap, startX);

  const ringMat = new THREE.MeshStandardMaterial({ color: getRingColor(state.name.ring), metalness: 0.85, roughness: 0.22 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.085, 16, 32), ringMat);
  ring.position.set(startX - 1.25, 0, tileD / 2);
  productGroup.add(ring);

  const cordMat = makeFinishMaterial(state.name.cordColor, 'silk');
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.075, 14, 28), cordMat);
  cord.scale.set(1.3, 0.65, 1);
  cord.position.set(startX - 0.72, 0, tileD / 2);
  productGroup.add(cord);

  if (state.name.accessory !== 'none') {
    const lastKeyRightEdge = startX + (chars.length - 1) * step + tileW / 2;
    const connector = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 20), ringMat);
    connector.position.set(lastKeyRightEdge + 0.12, 0, tileD / 2);
    productGroup.add(connector);
    const acc = createNameAccessory(state.name.accessory);
    acc.position.set(lastKeyRightEdge + 0.39, 0, tileD / 2);
    productGroup.add(acc);
  }
}

function buildJoyConNameKeychain() {
  const chars = Array.from(cleanKeychainText(state.name.text) || 'LETRA');
  const tileW = 0.96, tileH = 1.08, tileD = 0.34, gap = 0.12;
  const joyConW = 1.08, connectorGap = 0.12;
  const step = tileW + gap;
  const lettersWidth = chars.length * step - gap;
  const totalWidth = lettersWidth + (joyConW * 2) + (connectorGap * 2);
  const leftJoyConX = -totalWidth / 2 + joyConW / 2;
  const rightJoyConX = totalWidth / 2 - joyConW / 2;
  const firstLetterX = leftJoyConX + joyConW / 2 + connectorGap + tileW / 2;
  const letterColors = {
    frame: state.name.joyconFrameColor,
    cap: state.name.joyconCapColor,
    glyph: state.name.joyconGlyphColor
  };
  fitNameKeychainToViewport(totalWidth + 0.8);
  buildNameLetterModules(chars, tileW, tileH, tileD, gap, firstLetterX, letterColors);

  const joyConGeometry = new THREE.ExtrudeGeometry(createRoundedRectShape(joyConW, tileH, 0.28), {
    depth: tileD,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3
  });
  const buttonMaterial = makeFinishMaterial('#1E293B', 'silk');
  const addJoyConButton = (x, y, radius, material = buttonMaterial) => {
    const button = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.08, 20), material);
    button.rotation.x = Math.PI / 2;
    button.position.set(x, y, tileD + 0.12);
    button.castShadow = true;
    productGroup.add(button);
  };
  const addJoyCon = (x, color, isLeft) => {
    const joyCon = new THREE.Mesh(joyConGeometry, makeFinishMaterial(color, state.name.finish));
    joyCon.position.set(x, 0, 0);
    joyCon.castShadow = true;
    joyCon.receiveShadow = true;
    productGroup.add(joyCon);

    addJoyConButton(x + (isLeft ? 0.25 : -0.25), isLeft ? 0.27 : -0.27, 0.16);
    if (isLeft) {
      [[-0.2, 0.23], [-0.2, -0.17], [-0.4, 0.03], [0, 0.03]].forEach(([dx, y]) => {
        addJoyConButton(x + dx, y, 0.075);
      });
    } else {
      [[0.18, 0.38], [0.38, 0.18], [-0.02, 0.18], [0.18, -0.02]].forEach(([dx, y]) => {
        addJoyConButton(x + dx, y, 0.075);
      });
    }
  };
  addJoyCon(leftJoyConX, '#2DD4BF', true);
  addJoyCon(rightJoyConX, '#F87171', false);

  const connectorMaterial = makeFinishMaterial('#1E293B', state.name.finish);
  [
    leftJoyConX + joyConW / 2 + connectorGap / 2,
    rightJoyConX - joyConW / 2 - connectorGap / 2
  ].forEach((x) => {
    const connector = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, connectorGap + 0.16, 12),
      connectorMaterial
    );
    connector.rotation.z = Math.PI / 2;
    connector.position.set(x, 0, tileD / 2);
    productGroup.add(connector);
  });

  const ringMat = new THREE.MeshStandardMaterial({ color: getRingColor(state.name.ring), metalness: 0.85, roughness: 0.22 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 16, 32), ringMat);
  ring.position.set(leftJoyConX - joyConW / 2 - 0.34, 0, tileD / 2);
  productGroup.add(ring);
  const cord = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.065, 14, 28),
    makeFinishMaterial(state.name.cordColor, 'silk')
  );
  cord.scale.set(1.2, 0.65, 1);
  cord.position.set(leftJoyConX - joyConW / 2 - 0.12, 0, tileD / 2);
  productGroup.add(cord);

  if (state.name.accessory !== 'none') {
    const connector = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 20), ringMat);
    connector.position.set(rightJoyConX + joyConW / 2 + 0.12, 0, tileD / 2);
    productGroup.add(connector);
    const accessory = createNameAccessory(state.name.accessory);
    accessory.position.set(rightJoyConX + joyConW / 2 + 0.39, 0, tileD / 2);
    productGroup.add(accessory);
  }
}

function buildClicker() {
  const m = state.clicker.model;
  const count = m === 'compact1' ? 1 : m === 'quad4' ? 4 : 3;
  const bodyMat = makeFinishMaterial(state.clicker.bodyColor, 'pla');
  const detailMat = makeFinishMaterial(state.clicker.detailColor, 'silk');

  const w = m === 'compact1' ? 1.6 : m === 'quad4' ? 2.5 : 3.2;
  const h = m === 'quad4' ? 2.5 : 1.7;
  const base = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createRoundedRectShape(w, h, 0.35), { depth: 0.55, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 3 }),
    bodyMat
  );
  base.position.set(0, 0, -0.25);
  base.castShadow = true;
  productGroup.add(base);

  if (['bear', 'cat', 'bunny'].includes(m)) {
    const earGeo = m === 'bunny' ? new THREE.CapsuleGeometry(0.18, 0.65, 6, 12) : new THREE.SphereGeometry(0.34, 16, 16);
    [-w * 0.34, w * 0.34].forEach((ex) => {
      const ear = new THREE.Mesh(earGeo, detailMat);
      ear.position.set(ex, h * 0.55 + (m === 'bunny' ? 0.25 : 0), 0.05);
      productGroup.add(ear);
    });
  }

  const positions = [];
  if (count === 1) positions.push([0, 0]);
  if (count === 3) positions.push([-0.98, 0], [0, 0], [0.98, 0]);
  if (count === 4) positions.push([-0.58, 0.58], [0.58, 0.58], [-0.58, -0.58], [0.58, -0.58]);

  positions.forEach(([bx, by], i) => {
    const bMat = makeFinishMaterial(state.clicker.buttonColors[i] || '#F472B6', 'silk');
    let bGeo;
    if (state.clicker.buttonShape === 'square') bGeo = new THREE.BoxGeometry(0.68, 0.68, 0.35);
    else if (state.clicker.buttonShape === 'pill') bGeo = new THREE.CapsuleGeometry(0.26, 0.35, 8, 16);
    else bGeo = new THREE.CylinderGeometry(0.36, 0.39, 0.35, 24);

    const btn = new THREE.Mesh(bGeo, bMat);
    if (state.clicker.buttonShape === 'round') btn.rotation.x = Math.PI / 2;
    btn.position.set(bx, by, 0.42);
    btn.castShadow = true;
    btn.userData = { kind: 'clickerButton', index: i, baseZ: 0.42 };
    productGroup.add(btn);
    interactiveMeshes.push(btn);
  });

  const ringMat = new THREE.MeshStandardMaterial({ color: getRingColor(state.clicker.ring), metalness: 0.85, roughness: 0.22 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 14, 28), ringMat);
  ring.position.set(0, h / 2 + 0.45, 0);
  productGroup.add(ring);
}

function buildFigure() {
  articulationSegments = [];
  const m = state.figure.model;
  const bodyMat = makeFinishMaterial(state.figure.bodyColor, 'pla');
  const secMat = makeFinishMaterial(state.figure.secondaryColor, 'silk');
  const earMat = makeFinishMaterial(state.figure.earsColor, 'pla');
  const eyeMat = makeFinishMaterial(state.figure.eyesColor, 'silk');
  const bellyMat = makeFinishMaterial(state.figure.bellyColor, 'pla');
  const detailMat = makeFinishMaterial(state.figure.detailColor, 'silk');

  const sizeMult = state.figure.size === 'mini' ? 0.78 : state.figure.size === 'jumbo' ? 1.28 : 1.0;
  productGroup.scale.setScalar(sizeMult);

  if (m === 'dragon') {
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Group();
      const r = Math.max(0.22, 0.65 - i * 0.08);
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), i % 2 === 0 ? bodyMat : secMat);
      mesh.position.set(0, 0.35 - i * 0.06, -i * 0.58);
      mesh.castShadow = true;
      seg.add(mesh);
      productGroup.add(seg);
      articulationSegments.push(seg);
    }
    return;
  }

  if (m === 'sponge') {
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.65, 1.2), bodyMat);
    box.castShadow = true;
    productGroup.add(box);
    const pants = new THREE.Mesh(new THREE.BoxGeometry(1.67, 0.45, 1.22), detailMat);
    pants.position.y = -0.62;
    productGroup.add(pants);
    [-0.35, 0.35].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), secMat);
      eye.position.set(ex, 0.25, 0.62);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), eyeMat);
      pupil.position.set(ex, 0.25, 0.8);
      productGroup.add(eye, pupil);
    });
    return;
  }

  // Personagens fofinhos base (Ursinho, Gatinho, Coelhinho, Cachorrinho, Gatinha do Laço, Encanador Vermelho)
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 24, 24), m === 'kitty' ? secMat : bodyMat);
  body.scale.set(1, 1.08, 0.92);
  body.position.y = -0.35;
  body.castShadow = true;
  productGroup.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.58, 18, 18), bellyMat);
  belly.scale.set(0.95, 1.05, 0.45);
  belly.position.set(0, -0.35, 0.68);
  productGroup.add(belly);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.76, 24, 24), m === 'kitty' ? secMat : bodyMat);
  head.position.set(0, 0.88, 0.05);
  head.castShadow = true;
  productGroup.add(head);

  const earScaleY = m === 'bunny' ? 2.2 : 1.0;
  [-0.52, 0.52].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), earMat);
    ear.scale.set(0.85, earScaleY, 0.75);
    ear.position.set(ex, 1.48 + (m === 'bunny' ? 0.35 : 0), 0.05);
    productGroup.add(ear);
  });

  [-0.26, 0.26].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), eyeMat);
    eye.position.set(ex, 0.95, 0.72);
    productGroup.add(eye);
  });

  if (m === 'plumber' || state.figure.accessory === 'crown') {
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.35, 20), m === 'plumber' ? bodyMat : detailMat);
    hat.position.set(0, 1.58, 0.05);
    productGroup.add(hat);
  }
  if (m === 'kitty' || state.figure.accessory === 'bow') {
    const bow = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 1), detailMat);
    bow.position.set(0.45, 1.45, 0.45);
    productGroup.add(bow);
  }
}

function rebuildScene() {
  if (!productGroup) return;
  productGroup.rotation.set(0, 0, 0);
  productGroup.scale.setScalar(1);
  interactiveMeshes = [];
  while (productGroup.children.length) productGroup.remove(productGroup.children[0]);

  if (state.tab === 'name') {
    if (state.name.style === 'joycon') buildJoyConNameKeychain();
    else buildNameKeychain();
  }
  else if (state.tab === 'clicker') buildClicker();
  else buildFigure();

  applyViewportTheme();
}

function onCanvasPointerDown(ev) {
  if (!renderer || !camera || !interactiveMeshes.length) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactiveMeshes, false);
  if (!hits.length) return;

  const ud = hits[0].object.userData || {};
  if (ud.kind === 'nameLetter') {
    state.name.sameFrameColor = false;
    state.name.selectedLetterIndex = ud.index;
    playClickerSound();
    if (typeof gsap !== 'undefined') {
      const pressed = ud.pressTarget || hits[0].object;
      const baseZ = ud.pressTarget ? pressed.position.z : ud.baseZ;
      gsap.killTweensOf(pressed.position);
      gsap.to(pressed.position, {
        z: baseZ - 0.09,
        duration: 0.07,
        onComplete: () => gsap.to(pressed.position, { z: baseZ, duration: 0.28, ease: 'elastic.out(1, 0.4)' })
      });
    }
    syncAllUI();
    showToast(`Letra "${ud.char}" selecionada!`);
  } else if (ud.kind === 'clickerButton') {
    playClickerSound();
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(hits[0].object.position, { z: 0.14 }, { z: ud.baseZ, duration: 0.32, ease: 'back.out(2.2)' });
    }
  }
}

function animateThree() {
  requestAnimationFrame(animateThree);
  if (controls) controls.update();
  if (articulationSegments.length) {
    const t = performance.now() * 0.003;
    articulationSegments.forEach((seg, i) => {
      seg.rotation.y = Math.sin(t - i * 0.45) * 0.16;
    });
  }
  if (renderer && scene && camera) renderer.render(scene, camera);
}

// Scroll Reveal
function initScrollReveal() {
  if (typeof IntersectionObserver === 'undefined') {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}

// Bindings gerais
document.addEventListener('DOMContentLoaded', () => {
  renderCarousel();
  renderCatalogGrid();
  updateCartBadges();
  syncAllUI();
  initScrollReveal();
  requestAnimationFrame(tickPrinterAnimation);

  document.querySelectorAll('[data-go-landing]').forEach((b) => b.addEventListener('click', () => showView('landingView')));
  document.querySelectorAll('[data-open-catalog]').forEach((b) => b.addEventListener('click', () => { renderCatalogGrid(); showView('catalogView'); }));
  document.querySelectorAll('[data-open-customizer]').forEach((b) => b.addEventListener('click', () => {
    closeMobileMenu();
    state.tab = b.dataset.openCustomizer || 'name';
    showView('customizerView');
    syncAllUI();
  }));
  document.querySelectorAll('[data-open-cart-drawer]').forEach((b) => b.addEventListener('click', openCartDrawer));

  document.getElementById('btnOpenCartLanding')?.addEventListener('click', openCartDrawer);
  document.getElementById('btnBackFromCatalog')?.addEventListener('click', () => showView('landingView'));
  document.getElementById('btnBackToLanding')?.addEventListener('click', () => showView('landingView'));
  document.getElementById('btnOpenCartBottom')?.addEventListener('click', openCartDrawer);
  document.getElementById('btnCloseCart')?.addEventListener('click', closeCartDrawer);
  document.getElementById('btnCheckoutWhatsapp')?.addEventListener('click', checkoutWhatsApp);
  document.getElementById('productGalleryClose')?.addEventListener('click', closeProductGallery);
  document.getElementById('productGalleryPrevious')?.addEventListener('click', () => moveProductGallery(-1));
  document.getElementById('productGalleryNext')?.addEventListener('click', () => moveProductGallery(1));
  document.getElementById('productGalleryModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'productGalleryModal') closeProductGallery();
  });
  document.getElementById('cartDrawerBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'cartDrawerBackdrop') closeCartDrawer();
  });
  document.addEventListener('keydown', (e) => {
    const galleryModal = document.getElementById('productGalleryModal');
    const galleryIsOpen = galleryModal && !galleryModal.classList.contains('hidden');
    if (galleryIsOpen && e.key === 'ArrowLeft') {
      e.preventDefault();
      moveProductGallery(-1);
      return;
    }
    if (galleryIsOpen && e.key === 'ArrowRight') {
      e.preventDefault();
      moveProductGallery(1);
      return;
    }
    if (galleryIsOpen && e.key === 'Tab') {
      const focusable = Array.from(galleryModal.querySelectorAll('button:not(.hidden):not(:disabled)'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (first && last && e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (first && last && !e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (first && !galleryModal.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
    if (e.key === 'Escape') {
      closeProductGallery();
      closeCartDrawer();
      closeMobileMenu();
    }
  });

  document.getElementById('mobileMenuToggle')?.addEventListener('click', toggleMobileMenu);
  document.querySelectorAll('[data-mobile-menu-close]').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
  document.querySelectorAll('#mobileMenu [data-open-catalog]').forEach((btn) => {
    btn.addEventListener('click', closeMobileMenu);
  });

  document.getElementById('btnTogglePrinterAnim')?.addEventListener('click', (e) => {
    printerPaused = !printerPaused;
    e.currentTarget.textContent = printerPaused ? '▶ Retomar' : '⏸ Pausar';
  });

  document.getElementById('btnCarouselPrev')?.addEventListener('click', () => {
    document.getElementById('carouselTrack')?.scrollBy({ left: -320, behavior: 'smooth' });
  });
  document.getElementById('btnCarouselNext')?.addEventListener('click', () => {
    document.getElementById('carouselTrack')?.scrollBy({ left: 320, behavior: 'smooth' });
  });

  document.querySelectorAll('[data-catalog-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCatalogFilter = btn.dataset.catalogFilter;
      document.querySelectorAll('.catalog-filter-btn').forEach((b) => {
        const act = b.dataset.catalogFilter === activeCatalogFilter;
        b.className = `catalog-filter-btn px-4 py-2 rounded-full text-xs font-display font-bold ${act ? 'bg-gradient-to-r from-[#D000C0] to-[#8125B8] text-white shadow-sm' : 'bg-white border border-[#F2C9E3] text-kawaii-plumSoft hover:text-kawaii-plum'}`;
      });
      renderCatalogGrid();
    });
  });

  document.addEventListener('click', (e) => {
    const galleryTrigger = e.target.closest('[data-open-product-gallery]');
    if (galleryTrigger) {
      const product = CATALOG_PRODUCTS.find((p) => p.id === galleryTrigger.dataset.openProductGallery);
      if (product) openProductGallery(product, galleryTrigger);
      return;
    }
    const presetBtn = e.target.closest('[data-open-preset]');
    if (presetBtn) {
      const prod = CATALOG_PRODUCTS.find((p) => p.id === presetBtn.dataset.openPreset);
      if (prod) openCustomizerWithPreset(prod);
      return;
    }
    const addPresetBtn = e.target.closest('[data-add-preset]');
    if (addPresetBtn) {
      const prod = CATALOG_PRODUCTS.find((p) => p.id === addPresetBtn.dataset.addPreset);
      if (prod) {
        let preview = null;
        try {
          preview = capturePresetProductPreview(prod);
        } catch (error) {
          console.error('Não foi possível capturar a prévia do produto.', error);
        }
        cart.push({
          productName: prod.name,
          modelLabel: prod.badge,
          customName: prod.preset && prod.preset.text ? prod.preset.text : '-',
          colorsSummary: 'Padrão do ateliê',
          price: prod.price,
          qty: 1,
          preview
        });
        const saved = saveCart(cart);
        updateCartBadges();
        showToast(!saved
          ? 'Item adicionado nesta sessão, mas não foi salvo no navegador.'
          : preview
            ? `${prod.name} adicionado com prévia!`
            : `${prod.name} adicionado, mas a prévia 3D não foi gerada.`);
      }
      return;
    }
    const rmBtn = e.target.closest('[data-remove-cart]');
    if (rmBtn) {
      cart.splice(Number(rmBtn.dataset.removeCart), 1);
      saveCart(cart);
      renderCartDrawer();
      return;
    }
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const [idxStr, deltaStr] = qtyBtn.dataset.qtyDelta.split('|');
      const idx = Number(idxStr);
      const delta = Number(deltaStr);
      if (cart[idx]) {
        cart[idx].qty = Math.max(1, (cart[idx].qty || 1) + delta);
        saveCart(cart);
        renderCartDrawer();
      }
    }
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      syncAllUI();
      rebuildScene();
    });
  });

  document.getElementById('inputKeychainText')?.addEventListener('input', (e) => {
    state.name.text = cleanKeychainText(e.target.value).toUpperCase();
    e.target.value = state.name.text;
    const charCount = Array.from(state.name.text).length;
    state.name.selectedLetterIndex = charCount ? Math.min(state.name.selectedLetterIndex, charCount - 1) : 0;
    rebuildScene();
    syncAllUI();
  });
  document.querySelectorAll('[data-key-symbol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('inputKeychainText');
      if (!input) return;
      state.name.text = cleanKeychainText(`${input.value}${btn.dataset.keySymbol}`);
      input.value = state.name.text;
      input.focus();
      rebuildScene();
      syncAllUI();
    });
  });

  document.getElementById('chkSameFrameColor')?.addEventListener('change', (e) => {
    state.name.sameFrameColor = e.target.checked;
    rebuildScene();
    syncAllUI();
  });
  document.getElementById('chkSameGlyphColor')?.addEventListener('change', (e) => {
    const useSameColor = e.target.checked;
    if (state.name.sameGlyphColor && !useSameColor) {
      state.name.glyphColors = Array.from({ length: 12 }, () => state.name.letterColor);
    } else if (!state.name.sameGlyphColor && useSameColor) {
      state.name.letterColor = getNameGlyphColor(state.name.selectedLetterIndex);
    }
    state.name.sameGlyphColor = useSameColor;
    rebuildScene();
    syncAllUI();
  });

  document.getElementById('btnAddToCart')?.addEventListener('click', () => {
    const est = computeEstimate();
    let preview = null;
    try {
      preview = captureProductPreview(est.summary);
    } catch (error) {
      console.error('Não foi possível capturar a prévia do produto.', error);
    }
    cart.push({ ...est, qty: 1, preview });
    const saved = saveCart(cart);
    updateCartBadges();
    showToast(!saved
      ? 'Item adicionado nesta sessão, mas não foi salvo no navegador.'
      : preview
        ? 'Adicionado ao carrinho com prévia 💖'
        : 'Adicionado ao carrinho, mas a prévia não foi gerada.');
  });

  document.getElementById('btnResetConfig')?.addEventListener('click', () => {
    Object.assign(state, JSON.parse(JSON.stringify(DEFAULT_STATE)));
    syncAllUI();
    rebuildScene();
    showToast('Configuração reiniciada!');
  });

  document.getElementById('btnResetCamera')?.addEventListener('click', () => {
    if (camera && controls) {
      camera.position.set(0, 1.4, 7.2);
      controls.target.set(0, 0, 0);
      controls.update();
    }
  });

  document.getElementById('btnFullscreen')?.addEventListener('click', () => {
    const el = document.getElementById('viewportSection');
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.getElementById('btnToggleSound')?.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    syncAllUI();
  });

  document.querySelectorAll('[data-bg-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bgTheme = btn.dataset.bgTheme;
      applyViewportTheme();
      syncAllUI();
    });
  });

  document.getElementById('btnDemoArticulation')?.addEventListener('click', () => {
    state.figure.model = 'dragon';
    rebuildScene();
    syncAllUI();
    showToast('Demonstração do Dragão Articulado ativa!');
  });

  window.addEventListener('resize', resizeThree);
});

/* ==========================================================================
   KAPE DISTRITO — Vanilla JS Interactive Experience
   Zero frameworks · Pure HTML/CSS/JS · GitHub Pages ready
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'kape_distrito_cart_v1';
  const MODE_KEY = 'kape_distrito_mode_v1';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     Bespoke Inline SVG Culinary Art (Zero External Images)
     ------------------------------------------------------------------------ */
  const ART = {
    icedGlass: (topColor, midColor, baseColor, foamColor, strawColor = '#D99361') => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${baseColor.replace('#','')}" x1="0" y1="22" x2="0" y2="126" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${topColor}" />
            <stop offset="52%" stop-color="${midColor}" />
            <stop offset="100%" stop-color="${baseColor}" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="126" rx="46" ry="8" fill="#000" fill-opacity="0.38" />
        <path d="M104 8L95 96" stroke="${strawColor}" stroke-width="5" stroke-linecap="round" />
        <path d="M56 26H124L114 120C113.5 123.5 110.5 126 107 126H73C69.5 126 66.5 123.5 66 120L56 26Z" fill="rgba(255,250,244,0.12)" stroke="rgba(255,244,230,0.42)" stroke-width="1.6" />
        <path d="M59.5 42H120.5L112.5 118C112.1 120.8 109.7 123 106.8 123H73.2C70.3 123 67.9 120.8 67.5 118L59.5 42Z" fill="url(#g-${baseColor.replace('#','')})" />
        <path d="M59.5 42C72 34 108 34 120.5 42L118 54C104 49 76 59 62 52L59.5 42Z" fill="${foamColor}" fill-opacity="0.92" />
        <rect x="69" y="56" width="17" height="17" rx="4" transform="rotate(-12 69 56)" fill="#FFF8F0" fill-opacity="0.28" stroke="#FFF8F0" stroke-opacity="0.35" stroke-width="1" />
        <rect x="92" y="64" width="16" height="16" rx="4" transform="rotate(14 92 64)" fill="#FFF8F0" fill-opacity="0.24" stroke="#FFF8F0" stroke-opacity="0.32" stroke-width="1" />
        <rect x="76" y="84" width="15" height="15" rx="3.5" transform="rotate(8 76 84)" fill="#FFF8F0" fill-opacity="0.18" />
        <path d="M64 34L71 114" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="90" cy="26" rx="34" ry="6" fill="rgba(255,248,240,0.18)" stroke="rgba(255,244,230,0.45)" stroke-width="1.3" />
      </svg>`,

    hotCup: (bodyColor, rimColor, cremaColor, artColor = '#F3E3D0') => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="58" ry="11" fill="#000" fill-opacity="0.38" />
        <path d="M68 24C64 16 72 12 70 4" stroke="#F7F2EA" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round" />
        <path d="M92 22C88 13 96 9 94 2" stroke="#F7F2EA" stroke-opacity="0.36" stroke-width="2" stroke-linecap="round" />
        <path d="M114 25C110 17 118 13 116 6" stroke="#F7F2EA" stroke-opacity="0.28" stroke-width="1.8" stroke-linecap="round" />
        <ellipse cx="90" cy="106" rx="52" ry="12" fill="#1C130E" stroke="${rimColor}" stroke-opacity="0.4" stroke-width="1.3" />
        <path d="M126 52C144 51 151 64 146 77C141 88 128 91 119 88" stroke="${rimColor}" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M46 44H130C128 84 116 105 88 106C60 105 48 84 46 44Z" fill="${bodyColor}" stroke="rgba(255,244,230,0.16)" stroke-width="1.2" />
        <ellipse cx="88" cy="44" rx="42" ry="11.5" fill="${rimColor}" />
        <ellipse cx="88" cy="44.5" rx="38" ry="9" fill="${cremaColor}" />
        <path d="M88 39C79 41 79 46 88 48C97 46 97 41 88 39Z" fill="${artColor}" fill-opacity="0.9" />
        <path d="M88 44C77 45 77 50 88 51C99 50 99 45 88 44Z" fill="${artColor}" fill-opacity="0.68" />
      </svg>`,

    pourOver: () => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="122" rx="48" ry="9" fill="#000" fill-opacity="0.4" />
        <path d="M62 56H118L130 112C131 117 127 121 122 121H58C53 121 49 117 50 112L62 56Z" fill="rgba(255,246,236,0.11)" stroke="rgba(255,240,225,0.46)" stroke-width="1.6" />
        <path d="M56 84H124L129 112C130 116 126.5 119 122 119H58C53.5 119 50 116 51 112L56 84Z" fill="#5D2B14" fill-opacity="0.9" />
        <ellipse cx="90" cy="84" rx="34" ry="5.5" fill="#8C4823" fill-opacity="0.88" />
        <path d="M122 68C136 69 140 82 132 95" stroke="rgba(255,240,225,0.42)" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M52 14H128L104 54H76L52 14Z" fill="rgba(247,242,234,0.88)" stroke="#C87A4B" stroke-width="1.8" />
        <path d="M68 24H112L101 44H79L68 24Z" fill="#4E2A17" />
        <path d="M90 54V76" stroke="#C87A4B" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round" />
        <rect x="64" y="53" width="52" height="5" rx="2.5" fill="#C87A4B" />
      </svg>`,

    ensaymada: () => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="112" rx="64" ry="13" fill="#000" fill-opacity="0.38" />
        <ellipse cx="90" cy="103" rx="62" ry="14" fill="#231913" stroke="rgba(245,238,229,0.22)" stroke-width="1.2" />
        <path d="M40 90C36 60 56 36 90 36C124 36 144 60 140 90C138 102 118 106 90 106C62 106 42 102 40 90Z" fill="#C98A42" />
        <path d="M50 86C52 58 68 42 90 42C112 42 128 58 130 86" stroke="#EAB86D" stroke-width="11" stroke-linecap="round" fill="none" />
        <path d="M66 78C66 60 76 50 90 50C104 50 112 60 112 72C112 82 102 88 90 88C80 88 76 80 78 72C80 65 92 62 96 68" stroke="#9B5B20" stroke-width="4" stroke-linecap="round" fill="none" />
        <g fill="#FFF5E0" fill-opacity="0.9">
          <rect x="64" y="42" width="12" height="3.2" rx="1.6" transform="rotate(-18 64 42)" />
          <rect x="84" y="38" width="14" height="3.2" rx="1.6" transform="rotate(14 84 38)" />
          <rect x="104" y="44" width="13" height="3.2" rx="1.6" transform="rotate(-10 104 44)" />
          <rect x="74" y="54" width="11" height="3" rx="1.5" transform="rotate(24 74 54)" />
          <rect x="96" y="58" width="13" height="3" rx="1.5" transform="rotate(-22 96 58)" />
          <rect x="60" y="68" width="10" height="2.8" rx="1.4" transform="rotate(8 60 68)" />
          <rect x="110" y="68" width="11" height="2.8" rx="1.4" transform="rotate(-16 110 68)" />
        </g>
      </svg>`,

    cheesecake: () => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="116" rx="64" ry="11" fill="#000" fill-opacity="0.4" />
        <ellipse cx="90" cy="108" rx="62" ry="12" fill="#211813" stroke="rgba(245,238,229,0.22)" stroke-width="1.2" />
        <path d="M40 94L126 50L140 88L54 110L40 94Z" fill="#F2DEC0" />
        <path d="M40 94L54 110L140 88L136 80L56 100L40 94Z" fill="#E3C395" />
        <path d="M36 62C48 48 92 32 124 38C131 44 134 50 126 54L40 94L36 62Z" fill="#3D1F10" stroke="#784020" stroke-width="1.4" />
        <path d="M40 62L126 50L54 96L40 62Z" fill="#F7E8CF" />
        <path d="M40 62C58 50 96 36 126 42L126 52C100 54 66 64 44 74L40 62Z" fill="#6B3418" />
        <path d="M38 62C48 56 62 52 74 52" stroke="#241108" stroke-width="3" stroke-linecap="round" />
        <path d="M62 76C78 70 96 66 112 66" stroke="#C8935A" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round" />
      </svg>`,

    cardamomBun: () => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="112" rx="60" ry="12" fill="#000" fill-opacity="0.38" />
        <ellipse cx="90" cy="103" rx="58" ry="13" fill="#1F1611" stroke="rgba(245,238,229,0.22)" stroke-width="1.2" />
        <ellipse cx="90" cy="76" rx="46" ry="30" fill="#B57135" />
        <ellipse cx="90" cy="72" rx="42" ry="26" fill="#D49552" />
        <path d="M54 74C56 56 76 48 92 50C112 52 126 64 122 80C118 92 98 96 82 92C68 88 62 76 68 66C74 56 96 56 104 66C110 74 102 84 92 82C84 80 82 72 88 69" stroke="#5D3014" stroke-width="4.5" stroke-linecap="round" fill="none" />
        <g fill="#FFF5E2" fill-opacity="0.86">
          <circle cx="70" cy="56" r="2.2" /><circle cx="88" cy="48" r="2" /><circle cx="108" cy="58" r="2.2" />
          <circle cx="62" cy="76" r="2" /><circle cx="116" cy="76" r="1.9" /><circle cx="94" cy="76" r="2.2" />
        </g>
      </svg>`,

    bundleBox: (accent = '#C87A4B') => `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="118" rx="64" ry="11" fill="#000" fill-opacity="0.4" />
        <rect x="40" y="34" width="38" height="72" rx="7" fill="rgba(255,248,238,0.16)" stroke="rgba(255,242,226,0.44)" stroke-width="1.5" />
        <rect x="43" y="48" width="32" height="54" rx="5" fill="#6F3C1F" />
        <rect x="43" y="48" width="32" height="10" rx="4" fill="#F2DEC6" />
        <path d="M58 14L54 46" stroke="${accent}" stroke-width="3.5" stroke-linecap="round" />

        <rect x="102" y="34" width="38" height="72" rx="7" fill="rgba(255,248,238,0.16)" stroke="rgba(255,242,226,0.44)" stroke-width="1.5" />
        <rect x="105" y="48" width="32" height="54" rx="5" fill="#462851" />
        <rect x="105" y="48" width="32" height="10" rx="4" fill="#B696D4" />
        <path d="M120 14L116 46" stroke="${accent}" stroke-width="3.5" stroke-linecap="round" />

        <path d="M26 74H154L146 114H34L26 74Z" fill="#2A1C14" stroke="${accent}" stroke-width="1.6" />
        <path d="M26 74L44 62H136L154 74" fill="#3B261B" stroke="${accent}" stroke-width="1.2" />
        <text x="90" y="99" text-anchor="middle" fill="#F2CBA7" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="14">Distrito Box</text>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     Menu Catalog (12 rich items · ₱85–₱295)
     ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      id: 'spanish-latte',
      name: 'Distrito Spanish Latte',
      category: 'Iced Coffee',
      price: 165,
      size: '16 oz · Iced',
      badge: 'Bestseller',
      theme: 'theme-spanish',
      desc: 'Double Bukidnon espresso poured over caramelized condensed milk and silky chilled full-cream milk.',
      notes: ['Toffee', 'Sweet Cream', 'Cocoa'],
      origin: 'Bukidnon Arabica',
      prep: 'Double Ristretto · Over Ice',
      profile: { body: 82, sweetness: 78, roast: 70 },
      art: ART.icedGlass('#D7B08A', '#7E4A29', '#2E160A', '#F6EAE0')
    },
    {
      id: 'vinta-sea-salt',
      name: 'Vinta Sea Salt Cream',
      category: 'Iced Coffee',
      price: 185,
      size: '16 oz · Iced',
      badge: 'Signature',
      theme: 'theme-seasalt',
      desc: '18-hour cold brew crowned with whipped sea-salt vanilla foam and a light dusting of muscovado sugar.',
      notes: ['Salted Vanilla', 'Caramel', 'Crisp'],
      origin: 'Mt. Apo Single Origin',
      prep: '18h Cold Brew · Salted Foam',
      profile: { body: 74, sweetness: 60, roast: 66 },
      art: ART.icedGlass('#7A4D2F', '#422211', '#1A0D07', '#F2F0EC')
    },
    {
      id: 'chavacano-honey-oat',
      name: 'Chavacano Honey Oat',
      category: 'Iced Coffee',
      price: 195,
      size: '16 oz · Iced',
      badge: 'Dairy-Free',
      theme: 'theme-honey',
      desc: 'Velvet ristretto swirled with wild Mindanao forest honey, toasted barista oat milk, and warm cinnamon.',
      notes: ['Wild Honey', 'Toasted Oat', 'Cinnamon'],
      origin: 'Bukidnon Washed',
      prep: 'Shaken Espresso · Oat Milk',
      profile: { body: 70, sweetness: 68, roast: 62 },
      art: ART.icedGlass('#E2C391', '#9F6936', '#462611', '#F7ECDA')
    },
    {
      id: 'ube-cold-foam',
      name: 'Ube Cold Foam Espresso',
      category: 'Iced Coffee',
      price: 205,
      size: '16 oz · Iced',
      badge: 'Local Fav',
      theme: 'theme-ube',
      desc: 'Chilled espresso layered over fresh milk and topped with our airy house-whipped purple yam cloud.',
      notes: ['Ube Halaya', 'Vanilla', 'Velvet'],
      origin: 'House Espresso Blend',
      prep: 'Layered Milk · Whipped Ube',
      profile: { body: 76, sweetness: 82, roast: 58 },
      art: ART.icedGlass('#DFC8B4', '#8A5634', '#381B0E', '#B793D4', '#C5A3E0')
    },
    {
      id: 'velvet-cortado',
      name: 'Velvet Cortado',
      category: 'Hot Espresso',
      price: 135,
      size: '6 oz · Hot',
      badge: 'Barista Pick',
      theme: 'theme-cortado',
      desc: 'Balanced equal parts double ristretto and silky micro-textured milk served warm in ribbed ceramic.',
      notes: ['Roasted Nut', 'Milk Chocolate', 'Clean'],
      origin: 'Mt. Apo Honey Process',
      prep: '65°C Microfoam · 1:1 Ratio',
      profile: { body: 88, sweetness: 48, roast: 80 },
      art: ART.hotCup('#2B1D15', '#D99B6C', '#69361A')
    },
    {
      id: 'sulu-cacao-mocha',
      name: 'Sulu Cacao Mocha',
      category: 'Hot Espresso',
      price: 175,
      size: '10 oz · Hot',
      badge: 'Heirloom',
      theme: 'theme-mocha',
      desc: 'Stone-ground local tablea dark chocolate melted straight into fresh espresso and velvety steamed milk.',
      notes: ['Dark Tablea', 'Spice', 'Fudge'],
      origin: 'Sulu Cacao + Bukidnon',
      prep: 'Hand-Melted Tablea · Hot',
      profile: { body: 94, sweetness: 64, roast: 86 },
      art: ART.hotCup('#22140E', '#C87A4B', '#3E1B0E', '#E8C6A8')
    },
    {
      id: 'single-origin-pourover',
      name: 'Single Origin Pour-Over',
      category: 'Hot Espresso',
      price: 155,
      size: '10 oz · Hot',
      badge: 'Small Batch',
      theme: 'theme-pourover',
      desc: 'Hand-poured V60 filter brew highlighting delicate tropical fruit acidity and lingering cane sweetness.',
      notes: ['Jackfruit', 'Almond', 'Cane Sugar'],
      origin: 'Kitanglad, Bukidnon',
      prep: '93°C V60 · 2:45 Brew Time',
      profile: { body: 52, sweetness: 72, roast: 44 },
      art: ART.pourOver()
    },
    {
      id: 'brown-butter-ensaymada',
      name: 'Brown Butter Ensaymada',
      category: 'Pastries',
      price: 95,
      size: 'Fresh Bake',
      badge: 'Warm Daily',
      theme: 'theme-ensaymada',
      desc: 'Pillow-soft brioche coil brushed with nutty cultured brown butter and finished with aged queso de bola.',
      notes: ['Brown Butter', 'Savory Cheese', 'Soft'],
      origin: 'Distrito Bakehouse',
      prep: '5:30 AM Oven · Reheated Warm',
      profile: { body: 72, sweetness: 65, roast: 40 },
      art: ART.ensaymada()
    },
    {
      id: 'burnt-basque-cheesecake',
      name: 'Burnt Basque Cheesecake',
      category: 'Pastries',
      price: 185,
      size: '1 Slice',
      badge: 'Must Try',
      theme: 'theme-basque',
      desc: 'Deeply caramelized dark crust giving way to a trembling, vanilla-bean custard center. Zero soggy base.',
      notes: ['Caramelized', 'Custard', 'Madagascar Vanilla'],
      origin: 'Distrito Bakehouse',
      prep: 'Baked High-Heat · Chilled Set',
      profile: { body: 92, sweetness: 76, roast: 72 },
      art: ART.cheesecake()
    },
    {
      id: 'cardamom-morning-bun',
      name: 'Cardamom Morning Bun',
      category: 'Pastries',
      price: 85,
      size: 'Fresh Bake',
      badge: 'Flaky',
      theme: 'theme-cardamom',
      desc: 'Crisp laminated croissant dough twisted with fragrant green cardamom pods, orange zest, and raw sugar.',
      notes: ['Cardamom', 'Citrus Zest', 'Crisp'],
      origin: 'Distrito Bakehouse',
      prep: '72h Ferment · Baked Golden',
      profile: { body: 64, sweetness: 58, roast: 56 },
      art: ART.cardamomBun()
    },
    {
      id: 'barkada-cold-brew-box',
      name: 'Barkada Cold Brew Box',
      category: 'Bundles',
      price: 295,
      size: '2 Drinks + Bake',
      badge: 'Save ₱150',
      theme: 'theme-bundle-cold',
      desc: 'Built for sharing: two 16 oz signature iced coffees paired with a freshly baked Brown Butter Ensaymada.',
      notes: ['Shareable', 'Iced Duo', 'Best Value'],
      origin: 'Zamboanga Carrier Box',
      prep: 'Packed Chilled · Ready to Gift',
      profile: { body: 84, sweetness: 74, roast: 68 },
      art: ART.bundleBox('#E5A575')
    },
    {
      id: 'morning-ritual-set',
      name: 'Morning Ritual Set',
      category: 'Bundles',
      price: 245,
      size: 'Drink + Pastry',
      badge: 'AM Pair',
      theme: 'theme-bundle-morning',
      desc: 'Your calm morning anchor: choice of hot espresso beverage paired with a warm Cardamom Bun or Ensaymada.',
      notes: ['Warm Pair', 'Everyday Deal', 'Morning'],
      origin: 'Roastery + Bakehouse',
      prep: 'Served Together · Freshly Pulled',
      profile: { body: 78, sweetness: 62, roast: 70 },
      art: ART.bundleBox('#F2CBA7')
    }
  ];

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    category: 'All',
    search: '',
    cart: loadCart(),
    mode: localStorage.getItem(MODE_KEY) || 'Pickup',
    lastSubtotal: 0,
    isDrawerOpen: false,
    modalItemId: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    header: document.getElementById('siteHeader'),
    heroVisual: document.getElementById('heroVisual'),
    heroStage: document.getElementById('heroStage'),
    categoryBar: document.getElementById('categoryBar'),
    categoryIndicator: document.getElementById('categoryIndicator'),
    menuSearch: document.getElementById('menuSearch'),
    searchClear: document.getElementById('searchClear'),
    menuGrid: document.getElementById('menuGrid'),
    menuEmpty: document.getElementById('menuEmpty'),
    resultsCount: document.getElementById('resultsCount'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    cartTrigger: document.getElementById('cartTrigger'),
    cartCount: document.getElementById('cartCount'),
    floatingCart: document.getElementById('floatingCart'),
    floatingCartCount: document.getElementById('floatingCartCount'),
    floatingCartTotal: document.getElementById('floatingCartTotal'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    odometerDigits: document.getElementById('odometerDigits'),
    orderNote: document.getElementById('orderNote'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    clearCartRow: document.getElementById('clearCartRow'),
    copyMessengerBtn: document.getElementById('copyMessengerBtn'),
    itemModal: document.getElementById('itemModal'),
    modalClose: document.getElementById('modalClose'),
    modalContent: document.getElementById('modalContent'),
    toastRegion: document.getElementById('toastRegion'),
    cursorDot: document.querySelector('.cursor-dot'),
    cursorRing: document.querySelector('.cursor-ring'),
    cursorLabel: document.querySelector('.cursor-label')
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter(entry =>
        entry && MENU_ITEMS.some(item => item.id === entry.id) && Number(entry.qty) > 0
      );
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      /* ignore storage quota issues */
    }
  }

  function formatPeso(value) {
    return `₱${Math.round(value).toLocaleString('en-PH')}`;
  }

  function getItem(id) {
    return MENU_ITEMS.find(item => item.id === id);
  }

  function getCartTotals() {
    let count = 0;
    let subtotal = 0;
    for (const entry of state.cart) {
      const item = getItem(entry.id);
      if (!item) continue;
      count += entry.qty;
      subtotal += item.price * entry.qty;
    }
    return { count, subtotal };
  }

  function showToast(message, variant = 'default') {
    const toast = document.createElement('div');
    toast.className = `toast ${variant === 'success' ? 'is-success' : ''}`;
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${message}</span>`;
    els.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 320);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     1. Cinematic Hero Split-Text Reveal & 3D Centerpiece Parallax
     ------------------------------------------------------------------------ */
  function initHero() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.add('is-ready');
      });
    });

    if (!REDUCED_MOTION && FINE_POINTER && els.heroVisual && els.heroStage) {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let hovering = false;

      const animateStage = () => {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        els.heroStage.style.transform = `rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg)`;
        if (hovering || Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
          requestAnimationFrame(animateStage);
        }
      };

      els.heroVisual.addEventListener('pointerenter', () => {
        hovering = true;
        requestAnimationFrame(animateStage);
      });

      els.heroVisual.addEventListener('pointermove', (e) => {
        const rect = els.heroVisual.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetX = nx * 16;
        targetY = -ny * 14;
      });

      els.heroVisual.addEventListener('pointerleave', () => {
        hovering = false;
        targetX = 0;
        targetY = 0;
        requestAnimationFrame(animateStage);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Scroll-Linked Choreography (--scroll, --scroll-y, parallax)
     ------------------------------------------------------------------------ */
  function initScrollChoreography() {
    const parallaxCards = Array.from(document.querySelectorAll('.parallax-card'));
    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));

      document.documentElement.style.setProperty('--scroll', progress.toFixed(4));
      document.documentElement.style.setProperty('--scroll-y', `${scrollY.toFixed(1)}px`);

      els.header.classList.toggle('is-scrolled', scrollY > 40);

      const { count } = getCartTotals();
      const shouldShowFloating = scrollY > 360 || count > 0;
      els.floatingCart.classList.toggle('is-visible', shouldShowFloating && !state.isDrawerOpen);

      if (!REDUCED_MOTION && window.innerWidth > 900) {
        const vh = window.innerHeight;
        for (const card of parallaxCards) {
          const rect = card.getBoundingClientRect();
          const factor = parseFloat(card.dataset.parallax || '0');
          const offset = (rect.top + rect.height / 2 - vh / 2) * factor;
          card.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      update();
      positionCategoryIndicator();
    });

    update();
  }

  /* ------------------------------------------------------------------------
     3. IntersectionObserver Reveal Animations
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

  function initScrollReveals() {
    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Magnetic Custom Cursor (Desktop Fine Pointer)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (!FINE_POINTER || !els.cursorDot || !els.cursorRing) return;

    document.body.classList.add('has-custom-cursor');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      els.cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

      const target = e.target.closest('[data-cursor]');
      if (target) {
        const label = target.dataset.cursor;
        els.cursorRing.classList.add('is-active');
        els.cursorLabel.textContent = label;
      } else {
        els.cursorRing.classList.remove('is-active');
        els.cursorLabel.textContent = '';
      }
    });

    document.addEventListener('pointerdown', () => els.cursorRing.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => els.cursorRing.classList.remove('is-pressed'));

    document.addEventListener('pointerleave', () => {
      els.cursorDot.style.opacity = '0';
      els.cursorRing.style.opacity = '0';
    });
    document.addEventListener('pointerenter', () => {
      els.cursorDot.style.opacity = '1';
      els.cursorRing.style.opacity = '1';
    });

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      els.cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    // Subtle magnetic pull on primary buttons & cart pills
    if (!REDUCED_MOTION) {
      document.addEventListener('pointermove', (e) => {
        const mag = e.target.closest('.magnetic-btn');
        document.querySelectorAll('.magnetic-btn[data-mag-active]').forEach(btn => {
          if (btn !== mag) {
            btn.style.transform = '';
            delete btn.dataset.magActive;
          }
        });
        if (mag && !mag.disabled) {
          const rect = mag.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          mag.dataset.magActive = 'true';
          mag.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Sliding Category Indicator & Menu Rendering
     ------------------------------------------------------------------------ */
  function positionCategoryIndicator() {
    const activePill = els.categoryBar.querySelector('.cat-pill.active');
    if (!activePill) return;
    const barRect = els.categoryBar.getBoundingClientRect();
    const pillRect = activePill.getBoundingClientRect();
    const offsetX = pillRect.left - barRect.left + els.categoryBar.scrollLeft;
    els.categoryIndicator.style.width = `${pillRect.width}px`;
    els.categoryIndicator.style.transform = `translateX(${offsetX}px)`;
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return MENU_ITEMS.filter(item => {
      const catOk = state.category === 'All' || item.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.category} ${item.desc} ${item.notes.join(' ')} ${item.origin}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderMenu(animateTransition = false) {
    const items = getFilteredItems();

    const commit = () => {
      els.resultsCount.textContent = items.length === 1
        ? 'Showing 1 crafted item'
        : `Showing ${items.length} crafted items`;

      if (!items.length) {
        els.menuGrid.innerHTML = '';
        els.menuEmpty.hidden = false;
        els.menuGrid.classList.remove('is-filtering');
        return;
      }

      els.menuEmpty.hidden = true;
      els.menuGrid.innerHTML = items.map((item, idx) => `
        <article class="menu-card" data-id="${item.id}" style="transition-delay: ${Math.min(idx * 45, 280)}ms">
          <div class="menu-card-inner">
            <div class="card-art ${item.theme}" data-action="view" data-id="${item.id}" data-cursor="VIEW" role="button" tabindex="0" aria-label="View details for ${item.name}">
              ${item.art}
              <span class="card-art-shine" aria-hidden="true"></span>
              <span class="card-badge">${item.badge}</span>
              <span class="card-temp">${item.size}</span>
            </div>

            <div class="card-body">
              <div class="card-cat-row">
                <span>${item.category}</span>
                <span>${item.origin}</span>
              </div>
              <button type="button" class="card-title" data-action="view" data-id="${item.id}" data-cursor="VIEW">
                ${item.name}
              </button>
              <p class="card-desc">${item.desc}</p>
              <div class="card-notes">
                ${item.notes.map(n => `<span class="note-tag">${n}</span>`).join('')}
              </div>

              <div class="card-footer">
                <div class="card-price">${formatPeso(item.price)}</div>
                <button type="button" class="btn-add" data-action="add" data-id="${item.id}" data-cursor="ADD" aria-label="Add ${item.name} to bag">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                    <path d="M8 3.2v9.6M3.2 8h9.6" />
                  </svg>
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `).join('');

      attachCardEffects();
      els.menuGrid.classList.remove('is-filtering');

      // Stagger cards into view via IntersectionObserver
      const cards = els.menuGrid.querySelectorAll('.menu-card');
      cards.forEach(card => revealObserver.observe(card));
    };

    if (animateTransition && !REDUCED_MOTION) {
      els.menuGrid.classList.add('is-filtering');
      setTimeout(commit, 180);
    } else {
      commit();
    }
  }

  /* ------------------------------------------------------------------------
     6. 3D Tilt & Live Cursor-Tracking Radial Spotlight Border
     ------------------------------------------------------------------------ */
  function attachCardEffects() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    els.menuGrid.querySelectorAll('.menu-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);

        const nx = x / rect.width - 0.5;
        const ny = y / rect.height - 0.5;
        card.style.transform = `perspective(920px) rotateX(${(-ny * 6.5).toFixed(2)}deg) rotateY(${(nx * 7.5).toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Flying-to-Cart Quadratic Bézier Physics
     ------------------------------------------------------------------------ */
  function getActiveCartTarget() {
    if (els.floatingCart.classList.contains('is-visible')) {
      return els.floatingCart;
    }
    return els.cartTrigger;
  }

  function triggerCartBounce(target) {
    target.classList.remove('cart-bounce');
    els.cartTrigger.classList.remove('cart-bounce');
    void target.offsetWidth; // restart keyframe
    target.classList.add('cart-bounce');
    els.cartTrigger.classList.add('cart-bounce');
  }

  function launchFlyingOrb(sourceEl, onArrive) {
    const target = getActiveCartTarget();
    if (REDUCED_MOTION || !sourceEl || !target) {
      onArrive();
      return;
    }

    const startRect = sourceEl.getBoundingClientRect();
    const endRect = target.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    // Elevated arc control point
    const ctrlX = (startX + endX) / 2 + (startX > endX ? -40 : 40);
    const ctrlY = Math.min(startY, endY) - 140;

    const orb = document.createElement('div');
    orb.className = 'fly-orb';
    orb.textContent = '+1';
    document.body.appendChild(orb);

    const duration = 620;
    const startTime = performance.now();

    const step = (now) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      // easeInOutCubic
      const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      const inv = 1 - t;
      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
      const scale = 1.15 - 0.52 * t;
      orb.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(2)})`;
      orb.style.opacity = rawT > 0.85 ? String(1 - (rawT - 0.85) / 0.15) : '1';

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        orb.remove();
        triggerCartBounce(target);
        onArrive();
      }
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     8. Odometer-Style Subtotal Roll-Up
     ------------------------------------------------------------------------ */
  function updateOdometer(amount) {
    const formatted = Math.round(amount).toLocaleString('en-PH');
    const prevChars = Array.from(els.odometerDigits.children);

    // Build structure if length changed
    if (prevChars.length !== formatted.length) {
      els.odometerDigits.innerHTML = '';
      for (const ch of formatted) {
        if (/\d/.test(ch)) {
          const col = document.createElement('span');
          col.className = 'odo-col';
          const reel = document.createElement('span');
          reel.className = 'odo-reel';
          for (let d = 0; d <= 9; d++) {
            const s = document.createElement('span');
            s.textContent = String(d);
            reel.appendChild(s);
          }
          // start from 0 for crisp roll-up
          reel.style.transform = 'translateY(0%)';
          col.appendChild(reel);
          els.odometerDigits.appendChild(col);
        } else {
          const sep = document.createElement('span');
          sep.className = 'odo-sep';
          sep.textContent = ch;
          els.odometerDigits.appendChild(sep);
        }
      }
    }

    // Animate each digit reel on next frame
    requestAnimationFrame(() => {
      const cols = els.odometerDigits.children;
      for (let i = 0; i < formatted.length; i++) {
        const ch = formatted[i];
        const el = cols[i];
        if (el && el.classList.contains('odo-col')) {
          const digit = Number(ch);
          const reel = el.firstElementChild;
          reel.style.transform = `translateY(-${digit * 10}%)`;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Cart CRUD & Fluid Glassmorphic Drawer
     ------------------------------------------------------------------------ */
  function addToCart(id, sourceBtn) {
    const item = getItem(id);
    if (!item) return;

    if (sourceBtn) {
      sourceBtn.classList.add('is-added');
      setTimeout(() => sourceBtn.classList.remove('is-added'), 650);
    }

    launchFlyingOrb(sourceBtn, () => {
      const existing = state.cart.find(entry => entry.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ id, qty: 1 });
      }
      saveCart();
      syncCartUI();
    });

    showToast(`Added ${item.name} to your bag`);
  }

  function updateQty(id, delta) {
    const existing = state.cart.find(entry => entry.id === id);
    if (!existing) return;
    if (existing.qty + delta <= 0) {
      removeItemAnimated(id);
      return;
    }
    existing.qty += delta;
    saveCart();
    syncCartUI();
  }

  function removeItemAnimated(id) {
    const row = els.cartItems.querySelector(`.cart-item[data-id="${id}"]`);
    if (row && !REDUCED_MOTION) {
      row.classList.add('is-removing');
      setTimeout(() => {
        state.cart = state.cart.filter(entry => entry.id !== id);
        saveCart();
        syncCartUI();
      }, 280);
    } else {
      state.cart = state.cart.filter(entry => entry.id !== id);
      saveCart();
      syncCartUI();
    }
  }

  function syncCartUI() {
    const { count, subtotal } = getCartTotals();

    els.cartCount.textContent = String(count);
    els.floatingCartCount.textContent = String(count);
    els.floatingCartTotal.textContent = formatPeso(subtotal);
    updateOdometer(subtotal);
    state.lastSubtotal = subtotal;

    els.floatingCart.classList.toggle('is-visible', (window.scrollY > 360 || count > 0) && !state.isDrawerOpen);
    els.copyMessengerBtn.disabled = count === 0;
    els.clearCartBtn.style.visibility = count === 0 ? 'hidden' : 'visible';

    if (count === 0) {
      els.cartItems.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 8h12l1.2 11a2 2 0 0 1-2 2.2H6.8a2 2 0 0 1-2-2.2L6 8Z" />
              <path d="M9 8V6a3 3 0 1 1 6 0v2" />
            </svg>
          </div>
          <h3>Your bag is still quiet</h3>
          <p>Tap <strong>Add</strong> on any pour or pastry to craft your Messenger order.</p>
        </div>
      `;
      return;
    }

    els.cartItems.innerHTML = state.cart.map(entry => {
      const item = getItem(entry.id);
      if (!item) return '';
      const lineTotal = item.price * entry.qty;
      return `
        <div class="cart-item" data-id="${item.id}">
          <div class="ci-thumb ${item.theme}">${item.art}</div>
          <div class="ci-info">
            <h4 class="ci-name">${item.name}</h4>
            <div class="ci-meta">${formatPeso(item.price)} · ${item.size}</div>
            <div class="ci-qty-row">
              <button type="button" class="qty-btn" data-cart-action="dec" data-id="${item.id}" aria-label="Decrease quantity of ${item.name}">−</button>
              <span class="ci-qty">${entry.qty}</span>
              <button type="button" class="qty-btn" data-cart-action="inc" data-id="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
          </div>
          <div class="ci-right">
            <span class="ci-price">${formatPeso(lineTotal)}</span>
            <button type="button" class="ci-remove" data-cart-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function openCart() {
    state.isDrawerOpen = true;
    els.cartBackdrop.hidden = false;
    requestAnimationFrame(() => {
      els.cartBackdrop.classList.add('is-open');
      els.cartDrawer.classList.add('is-open');
    });
    els.cartDrawer.setAttribute('aria-hidden', 'false');
    els.cartTrigger.setAttribute('aria-expanded', 'true');
    els.floatingCart.classList.remove('is-visible');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    state.isDrawerOpen = false;
    els.cartBackdrop.classList.remove('is-open');
    els.cartDrawer.classList.remove('is-open');
    els.cartDrawer.setAttribute('aria-hidden', 'true');
    els.cartTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!state.isDrawerOpen) els.cartBackdrop.hidden = true;
    }, 360);
    const { count } = getCartTotals();
    els.floatingCart.classList.toggle('is-visible', window.scrollY > 360 || count > 0);
  }

  /* ------------------------------------------------------------------------
     10. Messenger Order Formatter & Clipboard Copy Morph
     ------------------------------------------------------------------------ */
  function buildMessengerOrderText() {
    const { subtotal } = getCartTotals();
    const note = els.orderNote.value.trim();
    const lines = [
      '☕ KAPE DISTRITO — Zamboanga City',
      `Order Type: ${state.mode}`,
      '────────────────────'
    ];
    for (const entry of state.cart) {
      const item = getItem(entry.id);
      if (!item) continue;
      lines.push(`• ${entry.qty}x ${item.name} — ${formatPeso(item.price * entry.qty)}`);
    }
    lines.push('────────────────────');
    lines.push(`Total: ${formatPeso(subtotal)}`);
    if (note) {
      lines.push(`Name / Note: ${note}`);
    }
    lines.push('');
    lines.push('Hi Kape Distrito! Confirming availability for this order. Thank you! 🙌');
    return lines.join('\n');
  }

  async function copyOrderForMessenger() {
    if (!state.cart.length) return;
    const text = buildMessengerOrderText();
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      helper.remove();
    }

    els.copyMessengerBtn.classList.add('is-copied');
    showToast(
      copied
        ? 'Order copied — paste it into Messenger!'
        : 'Order formatted! Select and copy manually if blocked.',
      'success'
    );

    setTimeout(() => {
      els.copyMessengerBtn.classList.remove('is-copied');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     11. Product Quick-View Modal
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const item = getItem(id);
    if (!item) return;
    state.modalItemId = id;

    els.modalContent.innerHTML = `
      <div class="modal-grid">
        <div class="modal-art ${item.theme}">
          ${item.art}
          <span class="card-badge">${item.badge}</span>
        </div>
        <div class="modal-info">
          <p class="eyebrow">${item.category} · ${item.size}</p>
          <h3 id="modalTitle">${item.name}</h3>
          <p class="modal-desc">${item.desc}</p>

          <div class="modal-specs">
            <div>
              <span>Origin / Kitchen</span>
              <strong>${item.origin}</strong>
            </div>
            <div>
              <span>Preparation</span>
              <strong>${item.prep}</strong>
            </div>
          </div>

          <div class="profile-bars" aria-label="Tasting profile">
            <div class="profile-row">
              <span>Body</span>
              <div class="profile-track"><div class="profile-fill" style="width:${item.profile.body}%"></div></div>
            </div>
            <div class="profile-row">
              <span>Sweetness</span>
              <div class="profile-track"><div class="profile-fill" style="width:${item.profile.sweetness}%"></div></div>
            </div>
            <div class="profile-row">
              <span>Roast</span>
              <div class="profile-track"><div class="profile-fill" style="width:${item.profile.roast}%"></div></div>
            </div>
          </div>

          <div class="modal-actions">
            <div class="modal-price">${formatPeso(item.price)}</div>
            <button type="button" class="btn btn-primary" id="modalAddBtn" data-cursor="ADD">
              <span>Add to Order Bag</span>
            </button>
          </div>
        </div>
      </div>
    `;

    els.itemModal.hidden = false;
    requestAnimationFrame(() => els.itemModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';

    const modalAddBtn = document.getElementById('modalAddBtn');
    modalAddBtn.addEventListener('click', () => {
      addToCart(item.id, modalAddBtn);
      setTimeout(closeModal, 360);
    });
  }

  function closeModal() {
    state.modalItemId = null;
    els.itemModal.classList.remove('is-open');
    document.body.style.overflow = state.isDrawerOpen ? 'hidden' : '';
    setTimeout(() => {
      if (!state.modalItemId) els.itemModal.hidden = true;
    }, 300);
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Category pills
    els.categoryBar.addEventListener('click', (e) => {
      const pill = e.target.closest('.cat-pill');
      if (!pill || pill.classList.contains('active')) return;
      els.categoryBar.querySelectorAll('.cat-pill').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      state.category = pill.dataset.category;
      positionCategoryIndicator();
      renderMenu(true);
    });

    // Live search
    let searchTimer;
    els.menuSearch.addEventListener('input', () => {
      state.search = els.menuSearch.value;
      els.searchClear.hidden = !state.search.length;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderMenu(true), 140);
    });

    els.searchClear.addEventListener('click', () => {
      els.menuSearch.value = '';
      state.search = '';
      els.searchClear.hidden = true;
      renderMenu(true);
      els.menuSearch.focus();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.search = '';
      state.category = 'All';
      els.menuSearch.value = '';
      els.searchClear.hidden = true;
      els.categoryBar.querySelectorAll('.cat-pill').forEach(p => {
        const isAll = p.dataset.category === 'All';
        p.classList.toggle('active', isAll);
        p.setAttribute('aria-selected', String(isAll));
      });
      positionCategoryIndicator();
      renderMenu(true);
    });

    // Menu grid delegated actions (Add / Quick-View)
    els.menuGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-action="add"]');
      if (addBtn) {
        addToCart(addBtn.dataset.id, addBtn);
        return;
      }
      const viewEl = e.target.closest('[data-action="view"]');
      if (viewEl) {
        openModal(viewEl.dataset.id);
      }
    });

    els.menuGrid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-action="view"]')) {
        e.preventDefault();
        openModal(e.target.dataset.id);
      }
    });

    // Cart triggers & close
    els.cartTrigger.addEventListener('click', openCart);
    els.floatingCart.addEventListener('click', openCart);
    els.cartClose.addEventListener('click', closeCart);
    els.cartBackdrop.addEventListener('click', closeCart);

    // Order fulfillment mode pills
    document.querySelectorAll('.mode-pill').forEach(pill => {
      const isCurrent = pill.dataset.mode === state.mode;
      pill.classList.toggle('active', isCurrent);
      pill.setAttribute('aria-pressed', String(isCurrent));
      pill.addEventListener('click', () => {
        state.mode = pill.dataset.mode;
        try { localStorage.setItem(MODE_KEY, state.mode); } catch { /* ignore */ }
        document.querySelectorAll('.mode-pill').forEach(p => {
          const active = p === pill;
          p.classList.toggle('active', active);
          p.setAttribute('aria-pressed', String(active));
        });
      });
    });

    // Cart item CRUD
    els.cartItems.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const { cartAction, id } = btn.dataset;
      if (cartAction === 'inc') updateQty(id, 1);
      if (cartAction === 'dec') updateQty(id, -1);
      if (cartAction === 'remove') removeItemAnimated(id);
    });

    els.clearCartBtn.addEventListener('click', () => {
      if (!state.cart.length) return;
      state.cart = [];
      saveCart();
      syncCartUI();
      showToast('Order bag cleared');
    });

    els.copyMessengerBtn.addEventListener('click', copyOrderForMessenger);

    // Modal close
    els.modalClose.addEventListener('click', closeModal);
    els.itemModal.addEventListener('click', (e) => {
      if (e.target === els.itemModal) closeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.modalItemId) closeModal();
        else if (state.isDrawerOpen) closeCart();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initHero();
    initScrollReveals();
    initCustomCursor();
    renderMenu(false);
    bindEvents();
    syncCartUI();
    initScrollChoreography();

    // Ensure sliding category indicator snaps accurately once fonts load
    requestAnimationFrame(positionCategoryIndicator);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(positionCategoryIndicator);
    }
  }

  init();
})();

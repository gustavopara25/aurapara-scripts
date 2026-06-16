/**
 * AURAPARA — Script produit : Vitalina Beauty Collagen
 * Fichier : products/vitalina.js
 * Hébergé sur GitHub → servi via jsDelivr CDN
 *
 * Ce fichier est chargé UNIQUEMENT si l'URL contient le slug exact.
 * Le guard URL ici est une sécurité secondaire (le loader principal gère déjà ça).
 */
(function () {
  'use strict';

  // Guard secondaire — sécurité double
  if (window.location.href.indexOf('vitalina-beauty-collagen') === -1) return;

  // ============================================================
  // JSON-LD SEO Schema
  // ============================================================
  var schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Vitalina Beauty Collagen",
    "brand": { "@type": "Brand", "name": "Vitalina" },
    "description": "Complément beauté au collagène marin pour peau, cheveux et ongles.",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "MAD",
      "availability": "https://schema.org/InStock"
    }
  };

  var schemaEl = document.createElement('script');
  schemaEl.type = 'application/ld+json';
  schemaEl.textContent = JSON.stringify(schema);
  document.head.appendChild(schemaEl);

  // ============================================================
  // CSS scopé (préfixe vs- pour Vitalina)
  // ============================================================
  var CSS = `
    .vs-wrap { font-family: 'Inter', sans-serif; max-width: 1200px; margin: 40px auto; padding: 0 20px; }
    .vs-hero { background: linear-gradient(135deg, #f8e8f5 0%, #fff0fb 100%); border-radius: 16px; padding: 48px 40px; display: flex; gap: 40px; align-items: center; }
    .vs-hero-text h2 { font-size: 2rem; font-weight: 700; color: #2d1a3e; margin: 0 0 12px; }
    .vs-hero-text p  { color: #5a4a6a; line-height: 1.7; margin: 0; }
    .vs-gallery { display: flex; gap: 12px; margin: 32px 0; }
    .vs-thumb { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; cursor: pointer; border: 2px solid transparent; transition: border-color .2s; }
    .vs-thumb:hover, .vs-thumb.active { border-color: #c84fb5; }
    .vs-hero-img { width: 260px; height: 260px; object-fit: contain; border-radius: 12px; transition: opacity .3s; }

    /* Tabs */
    .vs-tabs { display: flex; gap: 8px; border-bottom: 2px solid #f0e0f0; margin: 40px 0 0; }
    .vs-tab  { padding: 10px 20px; cursor: pointer; font-weight: 600; color: #9a7aaa; border-bottom: 3px solid transparent; margin-bottom: -2px; transition: all .2s; }
    .vs-tab.active { color: #c84fb5; border-bottom-color: #c84fb5; }
    .vs-panel { display: none; padding: 32px 0; }
    .vs-panel.active { display: block; }

    /* Stats */
    .vs-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 32px 0; }
    .vs-stat  { text-align: center; background: #fdf4fc; border-radius: 12px; padding: 24px 16px; }
    .vs-stat-num { font-size: 2.2rem; font-weight: 800; color: #c84fb5; }
    .vs-stat-lbl { font-size: .85rem; color: #5a4a6a; margin-top: 4px; }

    /* Trust bar */
    .vs-trust { display: flex; justify-content: center; gap: 32px; background: #2d1a3e; border-radius: 12px; padding: 20px; margin: 40px 0; flex-wrap: wrap; }
    .vs-trust-item { color: #fff; font-size: .9rem; display: flex; align-items: center; gap: 8px; }

    /* Mobile accordion */
    @media (max-width: 768px) {
      .vs-hero { flex-direction: column; padding: 28px 20px; }
      .vs-hero-img { width: 200px; height: 200px; }
      .vs-stats { grid-template-columns: 1fr 1fr; }
      .vs-tabs { display: none; }
      .vs-accordion { border-top: 1px solid #f0e0f0; }
      .vs-acc-head { padding: 16px 0; font-weight: 600; color: #2d1a3e; cursor: pointer; display: flex; justify-content: space-between; border-bottom: 1px solid #f0e0f0; }
      .vs-acc-body { display: none; padding: 16px 0; color: #5a4a6a; line-height: 1.7; }
      .vs-acc-body.open { display: block; }
      .vs-panel { display: none !important; }
    }
    @media (min-width: 769px) {
      .vs-accordion { display: none; }
    }
  `;

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  // ============================================================
  // HTML du bloc produit
  // ============================================================
  var HTML = `
  <div class="vs-wrap">

    <!-- Hero + galerie images -->
    <div class="vs-hero">
      <div>
        <img id="vs-main-img" class="vs-hero-img" src="" alt="Vitalina Beauty Collagen" />
        <div class="vs-gallery" id="vs-gallery"></div>
      </div>
      <div class="vs-hero-text">
        <h2>Vitalina Beauty Collagen</h2>
        <p>Formulé avec du collagène marin hydrolysé, de la vitamine C et de l'acide hyaluronique pour une peau lumineuse, des cheveux forts et des ongles résistants dès 4 semaines.</p>
      </div>
    </div>

    <!-- Stats cliniques -->
    <div class="vs-stats">
      <div class="vs-stat"><div class="vs-stat-num">92%</div><div class="vs-stat-lbl">Peau plus ferme en 4 semaines</div></div>
      <div class="vs-stat"><div class="vs-stat-num">87%</div><div class="vs-stat-lbl">Réduction des rides fines</div></div>
      <div class="vs-stat"><div class="vs-stat-num">10 000mg</div><div class="vs-stat-lbl">Collagène marin par dose</div></div>
    </div>

    <!-- TABS (desktop) -->
    <div class="vs-tabs">
      <div class="vs-tab active" data-tab="benefices">Bénéfices</div>
      <div class="vs-tab" data-tab="composition">Composition</div>
      <div class="vs-tab" data-tab="utilisation">Utilisation</div>
      <div class="vs-tab" data-tab="pourqui">Pour qui</div>
    </div>
    <div class="vs-panel active" id="vs-benefices">
      <p>✨ <strong>Fermeté & éclat</strong> — Le collagène marin stimule la production naturelle de collagène cutané.</p>
      <p>💧 <strong>Hydratation profonde</strong> — L'acide hyaluronique retient l'eau dans les couches profondes de la peau.</p>
      <p>💪 <strong>Cheveux & ongles</strong> — La biotine et la kératine renforcent la fibre capillaire et la plaque unguéale.</p>
    </div>
    <div class="vs-panel" id="vs-composition">
      <p><strong>Collagène marin hydrolysé</strong> 10 000mg — peptides de faible poids moléculaire, absorption optimale.</p>
      <p><strong>Vitamine C</strong> 80mg — cofacteur indispensable à la synthèse du collagène.</p>
      <p><strong>Acide hyaluronique</strong> 120mg — rétention d'eau et plumpness cutané.</p>
      <p><strong>Biotine</strong> 5000μg — croissance des cheveux et solidité des ongles.</p>
    </div>
    <div class="vs-panel" id="vs-utilisation">
      <p>Dissoudre 1 sachet dans 200ml d'eau froide ou de jus de fruit. Consommer de préférence le matin à jeun. Cure recommandée : 3 mois minimum.</p>
    </div>
    <div class="vs-panel" id="vs-pourqui">
      <p>Idéal pour les femmes à partir de 30 ans souhaitant prévenir les signes du vieillissement cutané, renforcer leurs cheveux ou leurs ongles fragiles.</p>
    </div>

    <!-- ACCORDION (mobile) -->
    <div class="vs-accordion">
      <div class="vs-acc-head" data-acc="0">Bénéfices <span>+</span></div>
      <div class="vs-acc-body">Fermeté, éclat, hydratation profonde et renforcement cheveux & ongles.</div>
      <div class="vs-acc-head" data-acc="1">Composition <span>+</span></div>
      <div class="vs-acc-body">Collagène marin 10 000mg · Vitamine C · Acide hyaluronique · Biotine 5000μg</div>
      <div class="vs-acc-head" data-acc="2">Utilisation <span>+</span></div>
      <div class="vs-acc-body">1 sachet/jour dans 200ml d'eau froide, le matin à jeun. Cure 3 mois.</div>
      <div class="vs-acc-head" data-acc="3">Pour qui <span>+</span></div>
      <div class="vs-acc-body">Femmes dès 30 ans souhaitant prévenir le vieillissement et renforcer cheveux & ongles.</div>
    </div>

    <!-- Trust bar -->
    <div class="vs-trust">
      <div class="vs-trust-item">✅ Livraison offerte dès 299 MAD</div>
      <div class="vs-trust-item">🔒 Paiement 100% sécurisé</div>
      <div class="vs-trust-item">📦 Retour facile 14 jours</div>
      <div class="vs-trust-item">🌿 Sans gluten · Sans OGM</div>
    </div>

  </div>
  `;

  // ============================================================
  // Injection dans le DOM
  // ============================================================
  var container = document.createElement('div');
  container.innerHTML = HTML;
  document.body.appendChild(container);

  // ============================================================
  // Galerie : scrape images produit YouCan
  // ============================================================
  function initGallery() {
    var imgs = Array.from(document.querySelectorAll('.product-images img, [data-product-images] img'))
      .filter(function (img) { return img.src && img.src.indexOf('youcan') !== -1; });

    var mainImg = document.getElementById('vs-main-img');
    var gallery = document.getElementById('vs-gallery');

    if (!imgs.length || !mainImg || !gallery) return;

    mainImg.src = imgs[0].src;

    imgs.forEach(function (img, idx) {
      var thumb = document.createElement('img');
      thumb.src = img.src;
      thumb.className = 'vs-thumb' + (idx === 0 ? ' active' : '');
      thumb.addEventListener('click', function () {
        mainImg.style.opacity = '0';
        setTimeout(function () { mainImg.src = img.src; mainImg.style.opacity = '1'; }, 200);
        document.querySelectorAll('.vs-thumb').forEach(function (t) { t.classList.remove('active'); });
        thumb.classList.add('active');
      });
      gallery.appendChild(thumb);
    });
  }

  // ============================================================
  // Tabs desktop
  // ============================================================
  function initTabs() {
    document.querySelectorAll('.vs-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.vs-tab').forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.vs-panel').forEach(function (p) { p.classList.remove('active'); });
        tab.classList.add('active');
        var panel = document.getElementById('vs-' + tab.dataset.tab);
        if (panel) panel.classList.add('active');
      });
    });
  }

  // ============================================================
  // Accordion mobile
  // ============================================================
  function initAccordion() {
    document.querySelectorAll('.vs-acc-head').forEach(function (head) {
      head.addEventListener('click', function () {
        var body = head.nextElementSibling;
        var isOpen = body.classList.contains('open');
        document.querySelectorAll('.vs-acc-body').forEach(function (b) { b.classList.remove('open'); });
        document.querySelectorAll('.vs-acc-head span').forEach(function (s) { s.textContent = '+'; });
        if (!isOpen) {
          body.classList.add('open');
          head.querySelector('span').textContent = '−';
        }
      });
    });
  }

  // Init tout
  initGallery();
  initTabs();
  initAccordion();

})();

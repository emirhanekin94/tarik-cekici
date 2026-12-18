'use strict';

const fs = require('fs');
const path = require('path');
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');
const blog = require('../data/blog');
const {
  ICONS,
  esc,
  renderBreadcrumb,
  breadcrumbSchema,
  faqSchema,
  renderHead,
  renderHeader,
  renderFooter,
  renderStickyActions,
  renderLightbox
} = require('./partials');

const ROOT = path.join(__dirname, '..');

function writePage(relPath, html) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, 'utf8');
}

const HOME_FAQS = [
  {
    q: 'Gece yarısı yolda kalan aracım gerçekten aynı gece tamir edilip teslim ediliyor mu?',
    a: 'Evet. Çekici ekiplerimiz gibi oto tamirhanemiz de 7/24 açıktır. Akü, marş, şarj dinamosu, kayış, radyatör/hortum, hararet, elektrik ve pek çok mekanik arıza gece saatlerinde nöbetçi ustalarımız tarafından onarılıp aracınız yürür halde teslim edilir.'
  },
  {
    q: 'İstanbul’un her ilçesinden (Anadolu ve Avrupa Yakası) geliyor musunuz?',
    a: 'Evet. Anadolu Yakası’nda Kadıköy’den Pendik ve Tuzla’ya, Avrupa Yakası’nda Beşiktaş’tan Bakırköy ve Beylikdüzü’ne kadar İstanbul’un 39 ilçesinde, ayrıca TEM ve Kuzey Marmara Otoyolu hatlarında 7/24 mobil yol yardım ve servise çekim yapıyoruz.'
  },
  {
    q: 'Yerinde çözülebilecek bir arızada aracı yine de tamirhaneye mi çekiyorsunuz?',
    a: 'Hayır. Akü takviye/değişim, lastik/stepne, yakıt veya küçük elektrik sorunları gibi yerinde çözülebilen durumlarda ekibimiz müdahaleyi doğrudan bulunduğunuz noktada yapar ve hemen yolunuza devam edersiniz.'
  },
  {
    q: 'Tamirhaneye çekilen araçta işlem öncesi fiyat onayı alınıyor mu?',
    a: 'Kesinlikle. Aracınız servisimize ulaştığında önce bilgisayarlı arıza tespiti ve fiziksel kontrol yapılır, net onarım tutarı size bildirilir. Onayınız olmadan hiçbir parça değişimi veya onarım başlatılmaz.'
  },
  {
    q: 'Aracımı sizin tamirhaneniz yerine kendi istediğim bir servise veya adrese çektirebilir miyim?',
    a: 'Elbette. Çoğu sürücü tek seferde arızasını çözmek için 7/24 açık servisimizi tercih ediyor; ancak dilerseniz aracınızı İstanbul içinde istediğiniz yetkili servise, özel tamirhaneye veya evinizin önüne de hasarsız şekilde teslim ediyoruz.'
  },
  {
    q: 'Hangi marka araçlara ve hangi arızalara bakıyorsunuz?',
    a: 'Tüm binek otomobil ve hafif ticari markalara bakıyoruz. Motor, hararet, şanzıman, baskı balata, triger/kayış, oto elektrik, marş ve şarj dinamosu, fren, ön takım, akü ve kaza sonrası kurtarma dahil kapsamlı mekanik servis sunuyoruz.'
  }
];

const GALLERY_ITEMS = [
  { img: '/images/gal-anadolu-saha.webp', cap: 'Anadolu Yakası şehir içi arızalı araç alımı', tag: 'Şehir İçi' },
  { img: '/images/gal-avrupa-otoyol.webp', cap: 'TEM ve otoyol emniyet şeridi güvenli tahliye', tag: 'Otoyol' },
  { img: '/images/gal-gece-teslim.webp', cap: 'Uzun yol ve şehirlerarası hasarsız servise transfer', tag: 'Uzun Yol' },
  { img: '/images/gal-yerinde-destek.webp', cap: 'SUV ve 4x4 araçlar için kayar kasa yükleme', tag: 'SUV / 4x4' },
  { img: '/images/gal-servis-transfer.webp', cap: 'Binek araçların sıfır hasarla servise nakli', tag: 'Kayar Kasa' },
  { img: '/images/gal-kaza-kurtarma.webp', cap: 'Kaza sonrası profesyonel araç kurtarma operasyonu', tag: 'Kaza Kurtarma' },
  { img: '/images/hero-gece-yolyardim.webp', cap: 'Gece nöbetçi servis çekim ve kurtarma operasyonu', tag: 'Gece Nöbeti' },
  { img: '/images/svc-otoyol-yardim.webp', cap: 'Gece viyadük ve havalimanı bağlantı yolu müdahalesi', tag: 'Gece Otoyol' },
  { img: '/images/reg-audi-rs7.webp', cap: 'Alçak şasili spor ve lüks binek araç hasarsız yükleme', tag: 'Lüks Binek' },
  { img: '/images/reg-ticari-filo.webp', cap: 'Hafif ticari panelvan ve filo aracı servise alımı', tag: 'Hafif Ticari' },
  { img: '/images/svc-elektrik-marz.webp', cap: 'Kapalı otopark içinde yürümeyen araç tahliyesi', tag: 'Kapalı Otopark' },
  { img: '/images/svc-lastik-yardim.webp', cap: 'Yol kenarında güvenli mobil lastik ve stepne değişimi', tag: 'Yerinde Lastik' }
];

const REVIEWS = [
  {
    name: 'Murat K.',
    area: 'Ataşehir · Gece Hararet Arızası',
    text: 'Gece 01:30’da TEM bağlantısında aracım hararet yaptı, hortum patlamıştı. Hem çekiciyle aldılar hem kendi açık servislerinde o gece parçayı değiştirip sabahı beklemeden aracı teslim ettiler.'
  },
  {
    name: 'Selin Y.',
    area: 'Kadıköy · Acil Çekici & Marş Arızası',
    text: 'Akü zannediyordum ama marş dinamosu arızalıymış. Çekici ekibi hızla geldi, doğrudan açık servislerine çekip fiyat onayı alarak onardılar. Sabaha kadar uğraşmaktan kurtuldum.'
  },
  {
    name: 'Hakan D.',
    area: 'Ümraniye · Baskı Balata & Acil Çekici',
    text: 'TEM bağlantısında debriyaj tamamen boşaldı. Konum attım, çekici hemen gelip aracı aldı. Önce telefonda net bilgi verdiler, onayladıktan sonra aynı gece çözdüler.'
  }
];

const CORE_STEPS = [
  {
    num: '1',
    title: 'Arayın veya Konum Atın',
    desc: 'Arıza belirtisini kısaca anlatın ve WhatsApp’tan konumunuzu paylaşın. Bulunduğunuz yakadaki ekibimiz hemen yönlendirilir.'
  },
  {
    num: '2',
    title: 'Yerinde Kontrol & Müdahale',
    desc: 'Akü, lastik veya basit elektrik arızasıysa bulunduğunuz noktada çözülür ve aracınızla hemen yolunuza devam edersiniz.'
  },
  {
    num: '3',
    title: '7/24 Tamirhaneye Çekim',
    desc: 'Servis gerektiren arızalarda aracınız hasarsız şekilde kendi nöbetçi tamirhanemize alınır ve arıza tespiti yapılır.'
  },
  {
    num: '4',
    title: 'Onaylı Onarım & Teslim',
    desc: 'Net fiyat onayınızla onarım tamamlanır; gece vakti bile aracınız yürür ve güvenli halde size teslim edilir.'
  }
];

function renderFaqBlock(faqs) {
  return `<div class="faq-list">
    ${faqs
      .map(
        (f, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}">
      <button type="button" class="faq-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span>${esc(f.q)}</span>
        <span class="faq-chev">${ICONS.chevron}</span>
      </button>
      <div class="faq-ans">${esc(f.a)}</div>
    </div>`
      )
      .join('')}
  </div>`;
}

function renderSupportAside(regionLabel = 'İstanbul') {
  return `<aside class="faq-aside" aria-label="7/24 Nöbetçi Destek">
    <div class="faq-support-card">
      <span class="support-kicker">7/24 Nöbetçi Usta Hattı</span>
      <h3>Arızanızı Telefonda Hızlıca Netleştirelim</h3>
      <p>Aracınızın belirtisini anlatın; yerinde akü/lastik ekibi mi yoksa 7/24 açık tamirhanemize çekim mi gerektiğini şeffaf fiyatla hemen bildirelim.</p>
      <div class="support-actions">
        <a href="tel:${biz.phoneHref}" class="btn-cta-call btn-block" data-call-placement="aside_call">
          ${ICONS.phone}
          <span>${biz.phoneDisplay}</span>
        </a>
        <button type="button" class="btn-cta-wa btn-block btn-send-location" data-region="${esc(regionLabel)}">
          ${ICONS.whatsapp}
          <span>WhatsApp Konum Gönder</span>
        </button>
      </div>
      <p class="support-note">${ICONS.shield}<span>Onayınız olmadan hiçbir parça değişimi veya onarım başlatılmaz.</span></p>
    </div>
  </aside>`;
}

function renderStepsSection(bgClass = 'section-tint', title = '4 Adımda Yoldan Teslime Süreç', subtitle = 'Hem yol yardım hem tamirhane tek ekip olduğu için çekici ayrı, usta ayrı arama derdi ortadan kalkar.', steps = CORE_STEPS) {
  return `<section id="nasil-calisir" class="section ${bgClass}">
    <div class="container">
      <div class="section-head">
        <h2>${esc(title)}</h2>
        <p>${esc(subtitle)}</p>
      </div>
      <ol class="steps-timeline">
        ${steps
      .map(
        (st, idx) => `
        <li class="step-item">
          <span class="step-circle">${st.num || idx + 1}</span>
          <h3>${esc(st.title)}</h3>
          <p>${esc(st.desc)}</p>
        </li>`
      )
      .join('')}
      </ol>
    </div>
  </section>`;
}

function renderWhySection() {
  return `<section id="neden-biz" class="section section-dark">
    <div class="container">
      <div class="why-layout">
        <div class="why-lead">
          <h2>Yolda Kaldığınızda Tek Telefonla Kesin Çözüm</h2>
          <p>Çekici beklemek, kapalı tamirhane kapısında sabahlamak ve kime güveneceğini bilmemek yerine tek ekipten şeffaf hizmet.</p>
          <div class="why-highlight-box">
            <strong>Gece 03:00’te Bile Açık Tamirhane</strong>
            <p>İstanbul’da gece açık oto servis bulmak neredeyse imkansızdır. Hem yol yardım aracımızı hem kendi tamirhanemizi 7/24 açık tutarak sürücüleri sabaha bırakmadan yola geri döndürüyoruz.</p>
          </div>
        </div>
        <div class="why-grid">
          <div class="why-item">
            <span class="why-ico">${ICONS.shield}</span>
            <h3>Onay Almadan Tek Vida Sıkılmaz</h3>
            <p>Arıza tespit edilip net fiyat paylaşılmadan hiçbir onarım başlatılmaz; sürpriz masrafla karşılaşmazsınız.</p>
          </div>
          <div class="why-item">
            <span class="why-ico">${ICONS.truck}</span>
            <h3>Yerinde Müdahale + Çekici Tek Elde</h3>
            <p>Basit arızalarda gereksiz çekici masrafı çıkarmadan yerinde çözer, büyük arızada kendi servisimize hasarsız çekeriz.</p>
          </div>
          <div class="why-item">
            <span class="why-ico">${ICONS.pin}</span>
            <h3>İstanbul’un 39 İlçesi ve Tüm Otoyollar</h3>
            <p>Anadolu ve Avrupa yakasının tamamı, TEM, Kuzey Marmara Otoyolu ve D-100 hattında kesintisiz sevk.</p>
          </div>
          <div class="why-item">
            <span class="why-ico">${ICONS.wrench}</span>
            <h3>Tüm Marka Binek ve Hafif Ticari</h3>
            <p>Motor, elektrik, şanzıman, fren, akü, kayış ve periyodik mekanik arızalarda deneyimli usta kadrosu.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderGalleryPreview(items, bgClass = 'section-white', heading = 'Sahadan Gerçek Yol Yardım ve Kurtarma Kareleri') {
  return `<section id="galeri" class="section ${bgClass}">
    <div class="container">
      <div class="section-head">
        <h2>${esc(heading)}</h2>
        <p>İstanbul’un farklı noktalarındaki gerçek yükleme, otoyol tahliye ve servise nakil operasyonlarımız. Büyütmek için fotoğraflara tıklayabilirsiniz.</p>
      </div>
      <div class="gallery-grid">
        ${items
      .map(
        g => `
        <figure class="gallery-card">
          <button type="button" class="gallery-item" data-full="${g.img}" data-cap="${esc(g.cap)}" aria-label="${esc(g.cap)} büyüt">
            <img src="${g.img}" alt="${esc(g.cap)}" width="640" height="480" loading="lazy" decoding="async">
          </button>
          <figcaption class="gallery-caption-bar">
            <span class="gallery-cat">${esc(g.tag)}</span>
            <p>${esc(g.cap)}</p>
          </figcaption>
        </figure>`
      )
      .join('')}
      </div>
    </div>
  </section>`;
}

function renderBusinessEntitySchema() {
  return {
    '@type': ['AutomotiveBusiness', 'AutoRepair', 'EmergencyService'],
    '@id': `${biz.domain}/#business`,
    name: biz.brandName,
    legalName: biz.legalEntity,
    url: `${biz.domain}/`,
    logo: `${biz.domain}/images/logo.svg`,
    telephone: biz.phoneHref,
    email: biz.email,
    image: `${biz.domain}/images/hero-gece-yolyardim.webp`,
    hasMap: biz.address.mapsUrl,
    priceRange: '₺₺',
    currenciesAccepted: 'TRY',
    paymentAccepted: 'Nakit, Kredi Kartı, Kurumsal Fatura',
    knowsAbout: [
      '7/24 Açık Oto Tamirhane',
      'İstanbul Gece Yol Yardım',
      'Yerinde Akü Takviye ve Değişim',
      'Motor Hararet ve Soğutma Sistemi Onarımı',
      'Oto Elektrik, Marş ve Şarj Dinamosu Tamiri',
      'Şanzıman ve Baskı Balata Kurtarma',
      'Yerinde Lastik ve Stepne Değişimi',
      'Kapalı Otopark Araç Çekimi',
      'TEM ve Kuzey Marmara Otoyolu Acil Yol Yardım',
      'Fren, Ön Takım ve Kaza Kurtarma'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: biz.phoneHref,
      contactType: 'emergency',
      areaServed: 'TR',
      availableLanguage: ['Turkish']
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: biz.address.street,
      addressLocality: biz.address.district,
      addressRegion: biz.address.city,
      postalCode: biz.address.postalCode,
      addressCountry: biz.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: biz.address.lat,
      longitude: biz.address.lng
    },
    areaServed: { '@type': 'City', name: 'İstanbul' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'İstanbul 7/24 Yol Yardım ve Oto Servis Hizmetleri',
      itemListElement: services.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.shortDesc }
      }))
    }
  };
}

const REGION_HERO_POOL = [
  '/images/saha-mercedes-4x3.webp',
  '/images/saha-bmw-4x3.webp',
  '/images/saha-audi-4x3.webp',
  '/images/saha-suv-cadde-4x3.webp',
  '/images/saha-suv-yagmur-4x3.webp',
  '/images/saha-gece-sedan-4x3.webp',
  '/images/saha-pickup-osb-4x3.webp',
  '/images/saha-otoyol-sedan-4x3.webp',
  '/images/blog-gece-servis.webp',
  '/images/blog-hararet.webp',
  '/images/gal-anadolu-saha.webp',
  '/images/gal-avrupa-otoyol.webp',
  '/images/gal-gece-teslim.webp',
  '/images/gal-yerinde-destek.webp',
  '/images/reg-suv-profil.webp'
];

function getRegionHero(idx) {
  return REGION_HERO_POOL[idx % REGION_HERO_POOL.length];
}

function getNearestRegions(target, allRegions, count = 6) {
  return allRegions
    .filter(x => x.slug !== target.slug)
    .map(x => {
      const dLat = (x.lat || 41.0) - (target.lat || 41.0);
      const dLng = (x.lng || 29.0) - (target.lng || 29.0);
      return { r: x, dist: dLat * dLat + dLng * dLng };
    })
    .sort((a, b) => a.dist - b.dist)
    .slice(0, count)
    .map(item => item.r);
}

// ============================================================================
// 1. ANA SAYFA (index.html)
// ============================================================================
function buildHomePage() {
  const featuredServices = services.slice(0, 2);
  const regularServices = services.slice(2, 8);

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${biz.domain}/#website`,
        url: `${biz.domain}/`,
        name: biz.brandName,
        inLanguage: 'tr-TR'
      },
      renderBusinessEntitySchema(),
      faqSchema(HOME_FAQS)
    ]
  };

  const html = `${renderHead({
    title: 'İstanbul 7/24 Oto Çekici & Acil Yol Yardım | İstanbul Yol Yardım',
    description: 'İstanbul’da 7/24 acil oto çekici, oto kurtarma ve yol yardım. Yolda kalan aracınızı güvenle çekiyor, dilerseniz 7/24 açık kendi servisimizde gece vakti bile onarıp teslim ediyoruz.',
    canonical: `${biz.domain}/`,
    heroDesktop: '/images/saha-gece-sedan-4x3.webp',
    heroMobile: '/images/saha-gece-sedan-4x3.webp',
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('home', null)}

<main id="main-content">
  <section id="ust" class="hero-section hero-clean">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1>İstanbul 7/24 Oto Çekici <span class="accent">&amp; Yol Yardım.</span></h1>
        <p class="hero-lead">İstanbul’un 39 ilçesinde 7/24 nöbetçi kayar kasa oto çekici, yerinde yol yardım ve gece dahil açık servis ekibimizle yanınızdayız.</p>
        <a href="tel:${biz.phoneHref}" class="inline-call-cta home-mobile-call" data-call-placement="home_hero_mobile_call">
          ${ICONS.phone}
          <span>${biz.phoneDisplay}</span>
        </a>
        <ul class="hero-points">
          <li>${ICONS.check}<span>7/24 acil oto çekici ve hasarsız araç kurtarma</span></li>
          <li>${ICONS.check}<span>Yerinde akü takviye, elektrik ve yol yardım desteği</span></li>
          <li>${ICONS.check}<span>Dilerseniz 7/24 açık nöbetçi servisimizde aynı gece onarım</span></li>
        </ul>
        <div class="hero-desktop-actions">
          <a href="tel:${biz.phoneHref}" class="btn-cta-call" data-call-placement="hero_desktop_call">
            ${ICONS.phone}
            <span>Hemen Ara — ${biz.phoneDisplay}</span>
          </a>
          <button type="button" class="btn-cta-wa btn-send-location" data-region="İstanbul">
            ${ICONS.whatsapp}
            <span>WhatsApp Konum Gönder</span>
          </button>
        </div>
      </div>

      <figure class="hero-photo-wrap">
        <div class="hero-photo-frame">
          <picture>
            <source media="(max-width: 768px)" srcset="/images/saha-gece-sedan-4x3.webp">
            <img src="/images/saha-gece-sedan-4x3.webp" alt="İstanbul 7/24 gece oto çekici ve nöbetçi yol yardım operasyonu" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>
        <figcaption class="hero-photo-caption">
          <span>İstanbul · 7/24 Nöbetçi Ekip &amp; Açık Servis</span>
          <strong>Anadolu &amp; Avrupa Yakası</strong>
        </figcaption>
      </figure>
    </div>
  </section>

  <section id="nasil-fark" class="section section-tint">
    <div class="container">
      <div class="section-head">
        <h2>Sadece Çekici Değiliz: Aracınızı Kapalı Tamirhane Önünde Bırakmıyoruz</h2>
        <p>Klasik çekiciler aracınızı alıp sabahı beklemeniz için sokağa bırakır. Biz arızayı ya bulunduğunuz yerde çözüyor ya da 7/24 açık nöbetçi tamirhanemize çekip aynı gece onarıp teslim ediyoruz.</p>
      </div>

      <div class="dual-model-grid">
        <article class="model-card">
          <div class="model-kicker">1. Seçenek · Yerinde Yol Yardım</div>
          <h3>Yerinde Çözülen Arızalarda Hemen Yola Devam</h3>
          <p>Aracınız servise gitmeden yürür hale gelebiliyorsa mobil ekibimiz bulunduğunuz noktada müdahale eder.</p>
          <ul class="model-list">
            <li>${ICONS.check}<span>Akım korumalı akü takviye ve yerinde akü değişimi</span></li>
            <li>${ICONS.check}<span>Patlayan lastik, stepne değişimi ve mobil destek</span></li>
            <li>${ICONS.check}<span>Sigorta, marş ve temel elektrik kontrolleri</span></li>
            <li>${ICONS.check}<span>Yerinde çözülemiyorsa doğrudan 7/24 servisimize nakil</span></li>
          </ul>
          <a href="/hizmetler/yerinde-aku-takviye-degisim.html" class="model-link">
            <span>Yerinde yol yardım detayları</span>
            ${ICONS.arrow}
          </a>
        </article>

        <article class="model-card model-card-dark">
          <div class="model-kicker">2. Seçenek · 7/24 Gece Açık Oto Tamirhane</div>
          <h3>Yoldan Alıp Kendi Servisimizde Gece Bile Onarıp Teslim</h3>
          <p>Hararet, motor, şanzıman, baskı balata, kayış veya marş arızasında aracınızı çekicimizle nöbetçi tamirhanemize alıyoruz.</p>
          <ul class="model-list">
            <li>${ICONS.check}<span><strong>Gece 03:00’te bile açık tamirhane ve nöbetçi usta</strong></span></li>
            <li>${ICONS.check}<span>Bilgisayarlı OBD arıza tespiti ve şeffaf ön fiyat onayı</span></li>
            <li>${ICONS.check}<span>Motor, elektrik, mekanik, fren ve ön takımda kapsamlı onarım</span></li>
            <li>${ICONS.check}<span>Dilerseniz kendi servisimiz yerine istediğiniz adrese çekim</span></li>
          </ul>
          <a href="/hizmetler/gece-acik-oto-tamirhane.html" class="model-link">
            <span>7/24 nöbetçi tamirhane detayları</span>
            ${ICONS.arrow}
          </a>
        </article>
      </div>
    </div>
  </section>

  <section id="hizmetler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>7/24 Yol Yardım ve Tamirhane Hizmetlerimiz</h2>
        <p>İstanbul’un iki yakasında yolda kalan tüm binek ve hafif ticari araçlar için yerinde müdahale, güvenli çekim ve kesintisiz servis onarımı.</p>
      </div>

      <div class="services-featured-grid">
        ${featuredServices
      .map(
        s => `
        <article id="svc-${s.slug}" class="service-card service-card-flagship">
          <div class="service-media">
            <img src="${s.image}" alt="${esc(s.title)} - ${esc(biz.brandName)}" width="640" height="480" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <span class="service-cat">${esc(s.badge)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.shortDesc)}</p>
            <ul class="service-feats">
              ${s.features.map(f => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('')}
            </ul>
            <a href="/hizmetler/${s.slug}.html" class="service-link">
              <span>Hizmet detayını incele</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`
      )
      .join('')}
      </div>

      <div class="services-grid">
        ${regularServices
      .map(
        s => `
        <article id="svc-${s.slug}" class="service-card">
          <div class="service-media">
            <img src="${s.image}" alt="${esc(s.title)} - ${esc(biz.brandName)}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <span class="service-cat">${esc(s.badge)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.shortDesc)}</p>
            <ul class="service-feats">
              ${s.features.map(f => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('')}
            </ul>
            <a href="/hizmetler/${s.slug}.html" class="service-link">
              <span>Hizmet detayını incele</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`
      )
      .join('')}
      </div>

      <div class="regions-action-bar">
        <a href="/hizmetler/" class="btn-outline-slate">
          <span>Tüm Hizmetlerimizi İncele (${services.length} Hizmet)</span>
          ${ICONS.arrow}
        </a>
      </div>
    </div>
  </section>

  ${renderStepsSection('section-tint')}

  <section class="home-mid-cta-band" aria-label="7/24 Acil Arama Hattı">
    <div class="container">
      <div class="midpage-call-box">
        <div class="midpage-call-copy">
          <strong>İstanbul’da Yolda mı Kaldınız? Hemen Ekip Yönlendirelim</strong>
          <span>7/24 acil oto çekici, yerinde akü/lastik desteği ve gece açık tamirhane için tek telefon.</span>
        </div>
        <a href="tel:${biz.phoneHref}" class="inline-call-cta" data-call-placement="sayfa_ortasi_arama_butonu">
          ${ICONS.phone}
          <span>${biz.phoneDisplay} — Hemen Ara</span>
        </a>
      </div>
    </div>
  </section>

  <section id="bolgeler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Anadolu, Avrupa, TEM ve Kuzey Marmara’da 7/24 Aktifiz</h2>
        <p>Nerede yolda kalırsanız kalın; şehir içi caddelerden otoyol gişelerine kadar tüm İstanbul’a yol yardım ve servise alım ekibi yönlendiriyoruz.</p>
      </div>

      <div class="regions-grid">
        ${regions
      .map(
        (r, idx) => `
        <article id="reg-${r.slug}" class="region-card ${idx >= 6 ? 'is-extra is-hidden' : ''}">
          <div class="region-top">
            <div class="region-pin-wrap">
              <span class="region-icon">${ICONS.pin}</span>
              <div class="region-titles">
                <h3>${esc(r.name)} Yol Yardım</h3>
                <span class="region-side">${esc(r.side)}</span>
              </div>
            </div>
            <span class="status-pill">7/24 Aktif</span>
          </div>
          <p class="region-arteries">${esc(r.arteries)}</p>
          <a href="/bolgeler/${r.slug}-yol-yardim.html" class="region-foot">
            <span>Bölgeyi incele</span>
            ${ICONS.arrow}
          </a>
        </article>`
      )
      .join('')}
      </div>

      <div class="regions-action-bar">
        <button type="button" id="toggle-regions-btn" class="btn-outline-slate">
          <span>Tüm İstanbul Bölgelerini Göster (${regions.length} Bölge)</span>
          ${ICONS.chevron}
        </button>
        <a href="/bolgeler/" class="btn-solid-slate">
          <span>Bölgeler Sayfasına Git</span>
          ${ICONS.arrow}
        </a>
      </div>
    </div>
  </section>

  ${renderWhySection()}
  ${renderGalleryPreview(GALLERY_ITEMS.slice(0, 6), 'section-white')}

  <section class="section section-tint">
    <div class="container">
      <div class="section-head">
        <h2>Yolda Kalıp Aynı Gece Yola Devam Eden Sürücüler</h2>
        <p>İstanbul’un farklı ilçelerinden 7/24 yol yardım ve açık oto tamirhane hizmeti alan sürücü geri bildirimleri.</p>
      </div>
      <div class="reviews-grid">
        ${REVIEWS.map(
        rv => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 üzerinden 5 yıldız">${ICONS.star.repeat(5)}</div>
          <p class="review-text">“${esc(rv.text)}”</p>
          <div class="review-author">
            <strong>${esc(rv.name)}</strong>
            <span>${esc(rv.area)}</span>
          </div>
        </article>`
      ).join('')}
      </div>
    </div>
  </section>

  <section id="rehber" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Sürücü Rehberi: Arıza Anında Bilmeniz Gerekenler</h2>
        <p>Motor harareti, akü ve marş ayrımı ile gece yol yardım süreçleri hakkında pratik bilgiler.</p>
      </div>
      <div class="blog-grid">
        ${blog
      .slice(0, 4)
      .map(
        b => `
        <article class="blog-card">
          <div class="blog-thumb">
            <img src="${b.image}" alt="${esc(b.title)}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="blog-body">
            <div class="blog-meta"><span>${esc(b.category)}</span> &middot; <span>${esc(b.readTime)}</span></div>
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.excerpt)}</p>
            <a href="/blog/${b.slug}.html" class="blog-cta-link">
              <span>Rehberi oku</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`
      )
      .join('')}
      </div>
      <div class="regions-action-bar">
        <a href="/blog/" class="btn-outline-slate">
          <span>Tüm Sürücü Rehberlerini Gör (${blog.length} Yazı)</span>
          ${ICONS.arrow}
        </a>
      </div>
    </div>
  </section>

  <section id="sss" class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Sıkça Sorulan Sorular</h2>
            <p>7/24 yol yardım, gece tamirhane teslimatı ve tüm İstanbul hizmet kapsamımız hakkında en çok sorulanlar.</p>
          </div>
          ${renderFaqBlock(HOME_FAQS)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>

  <section id="iletisim" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>7/24 Acil İletişim ve Merkez Servis Konumu</h2>
        <p>Yolda kaldığınız anda bizi arayın veya WhatsApp’tan konum gönderin; mobil yol yardım ekibimiz ve merkez tamirhanemiz kesintisiz açıktır.</p>
      </div>
      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-rows">
            <div class="contact-row">
              <span class="contact-ico">${ICONS.phone}</span>
              <div>
                <small>7/24 Acil Yol Yardım &amp; WhatsApp</small>
                <a href="tel:${biz.phoneHref}" data-call-placement="iletisim_kart">${biz.phoneDisplay}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.clock}</span>
              <div>
                <small>Çalışma Saatleri</small>
                <strong>Yol Yardım ve Tamirhane 7/24 Açık</strong>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.mail}</span>
              <div>
                <small>E-Posta</small>
                <a href="mailto:${biz.email}">${biz.email}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.pin}</span>
              <div>
                <small>Merkez 7/24 Nöbetçi Tamirhane (Kardeşler Oto)</small>
                <a href="${biz.address.mapsUrl}" target="_blank" rel="noopener noreferrer">${esc(biz.address.full)}</a>
              </div>
            </div>
          </div>
          <div class="contact-actions">
            <a href="tel:${biz.phoneHref}" class="contact-btn-call" data-call-placement="iletisim_buton">
              ${ICONS.phone}
              <span>Hemen Ara</span>
            </a>
            <button type="button" class="contact-btn-wa btn-send-location" data-region="İstanbul">
              ${ICONS.whatsapp}
              <span>Konum At</span>
            </button>
            <a href="${biz.address.mapsUrl}" target="_blank" rel="noopener noreferrer" class="contact-btn-outline">
              ${ICONS.compass}
              <span>Yol Tarifi</span>
            </a>
          </div>
        </div>
        <div class="map-wrap">
          <iframe src="${biz.address.mapsEmbed}" title="${esc(biz.legalEntity)} Merkez Servis Konumu" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </div>
    </div>
  </section>
</main>

${renderLightbox()}
${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('index.html', html);
}

// ============================================================================
// 2. BÖLGELER DİZİNİ (/bolgeler/index.html)
// ============================================================================
function buildRegionsIndex() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'İstanbul Hizmet Bölgeleri' }];
  const faqs = [
    {
      q: 'Hem Anadolu Yakası hem Avrupa Yakası ilçelerine ekip yönlendiriyor musunuz?',
      a: 'Evet. Kadıköy, Ümraniye, Ataşehir, Üsküdar, Beykoz, Pendik, Kartal, Maltepe ve Tuzla ile birlikte Beşiktaş, Şişli, Sarıyer, Bakırköy, Bağcılar, Başakşehir, Avcılar, Beylikdüzü ve Esenyurt dahil tüm İstanbul ilçelerinde 7/24 aktifiz.'
    },
    {
      q: 'Otoyol gişelerinde veya emniyet şeridinde kalırsam müdahale ediyor musunuz?',
      a: 'Evet. TEM Otoyolu, Kuzey Marmara Otoyolu (KMO), köprü bağlantı yolları ve D-100 güzergahında emniyet şeridinde kalan araçlara öncelikli ekip yönlendiriyoruz.'
    },
    {
      q: 'Hangi ilçede kalırsam kalayım aracım 7/24 açık tamirhanenize çekilebilir mi?',
      a: 'Evet. Yerinde akü veya lastik müdahalesiyle yürümeyen araçları bulunduğunuz ilçeden hasarsız kayar kasa ile alıp 7/24 açık servisimize getiriyoruz; dilerseniz sizin belirlediğiniz başka bir adrese de bırakıyoruz.'
    },
    {
      q: 'Bölgeye göre yol yardım ücreti nasıl belirlenir?',
      a: 'Ücretlendirme bulunduğunuz konum, arızanın yerinde çözülüp çözülemeyeceği, çekim mesafesi ve araç sınıfına göre telefonda açıkça paylaşılır; sürpriz ek ücret çıkmaz.'
    },
    {
      q: 'Gece yarısı veya resmi tatillerde de tüm bölgelerde hizmet veriyor musunuz?',
      a: 'Evet. Hafta sonları, gece saatleri ve resmi tatiller dahil yılın 365 günü hem yol yardım araçlarımız hem tamirhane ustalarımız nöbettedir.'
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbSchema(bc), faqSchema(faqs)]
  };

  const html = `${renderHead({
    title: 'İstanbul Hizmet Bölgeleri | 7/24 Yol Yardım ve Açık Servis',
    description: 'Anadolu ve Avrupa Yakası ilçeleri, TEM ve Kuzey Marmara Otoyolu genelinde 7/24 yerinde yol yardım, hasarsız servise çekim ve gece açık tamirhane.',
    canonical: `${biz.domain}/bolgeler/`,
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('regions', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>İstanbul 7/24 Yol Yardım ve Nöbetçi Servis Bölgeleri</h1>
      <p>Anadolu Yakası, Avrupa Yakası, TEM ve Kuzey Marmara Otoyolu hattındaki tüm aktif hizmet bölgelerimiz. Bulunduğunuz ilçeyi seçerek o bölgeye özel yol yardım, çekim ve 7/24 tamirhane detaylarını inceleyebilirsiniz.</p>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="regions-grid">
        ${regions
      .map(
        r => `
        <article class="region-card">
          <div class="region-top">
            <div class="region-pin-wrap">
              <span class="region-icon">${ICONS.pin}</span>
              <div class="region-titles">
                <h3>${esc(r.name)} Yol Yardım</h3>
                <span class="region-side">${esc(r.side)}</span>
              </div>
            </div>
            <span class="status-pill">7/24 Aktif</span>
          </div>
          <p class="region-arteries">${esc(r.arteries)}</p>
          <a href="/bolgeler/${r.slug}-yol-yardim.html" class="region-foot">
            <span>Bölgeyi incele</span>
            ${ICONS.arrow}
          </a>
        </article>`
      )
      .join('')}
      </div>
    </div>
  </section>

  ${renderStepsSection('section-white', 'Bölgenizde Yolda Kaldığınızda Süreç Nasıl İşler?')}
  ${renderWhySection()}
  ${renderGalleryPreview(GALLERY_ITEMS.slice(0, 6), 'section-white', 'İstanbul Genelinden Saha Kareleri')}

  <section class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Bölge Hizmetleri Hakkında Sıkça Sorulanlar</h2>
            <p>İstanbul’un iki yakasında yol yardım, çekim ve gece servis süreçleri.</p>
          </div>
          ${renderFaqBlock(faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderLightbox()}
${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('bolgeler/index.html', html);
}

// ============================================================================
// 3. 24 BÖLGE DETAY SAYFASI (/bolgeler/[slug]-yol-yardim.html)
// ============================================================================
function buildRegionPages() {
  regions.forEach((r, idx) => {
    const canonical = `${biz.domain}/bolgeler/${r.slug}-yol-yardim`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmet Bölgeleri', href: '/bolgeler/' },
      { label: r.name }
    ];

    // Coğrafi olarak en yakın 6 bölge (gerçek koordinat mesafesine göre)
    const nearby = getNearestRegions(r, regions, 6);

    const regionHeroImg = getRegionHero(idx);

    const schemaObj = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: `${r.name} Oto Çekici ve 7/24 Yol Yardım`,
          serviceType: 'Oto çekici, yol yardım ve 7/24 açık oto servis',
          description: r.metaDesc,
          url: canonical,
          image: `${biz.domain}${regionHeroImg}`,
          areaServed: {
            '@type': 'AdministrativeArea',
            name: `${r.name}, İstanbul`
          },
          provider: { '@id': `${biz.domain}/#business` }
        },
        breadcrumbSchema(bc),
        faqSchema(r.faqs)
      ]
    };

    const html = `${renderHead({
      title: r.metaTitle,
      description: r.metaDesc,
      canonical,
      heroDesktop: regionHeroImg,
      heroMobile: regionHeroImg,
      geoPlace: r.name,
      geoLat: r.lat,
      geoLng: r.lng,
      schemaObj
    })}
<body data-theme="${biz.themeId}">
${renderHeader('regions', r)}

<main id="main-content">
  <section class="hero-section hero-clean hero-region">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${renderBreadcrumb(bc)}
        <h1>${esc(r.name)} Oto Çekici <span class="accent">&amp; Yol Yardım.</span></h1>
        <p class="hero-lead">${esc(r.arteries)} ve ${esc(r.name)} genelinde 7/24 nöbetçi kayar kasa oto çekici, mobil yol yardım ve açık servis ekibimizle yanınızdayız.</p>
        <a href="tel:${biz.phoneHref}" class="inline-call-cta" data-call-placement="hero_orta_arama_butonu">
          ${ICONS.phone}
          <span>${biz.phoneDisplay}</span>
        </a>
      </div>

      <figure class="hero-photo-wrap">
        <div class="hero-photo-frame">
          <picture>
            <source media="(max-width: 768px)" srcset="${regionHeroImg}">
            <img src="${regionHeroImg}" alt="${esc(r.heroAlt)}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>
        <figcaption class="hero-photo-caption">
          <span>${esc(r.name)} · 7/24 Nöbetçi Ekip &amp; Açık Servis</span>
          <strong>${esc(r.side)}</strong>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="guarantee-strip" aria-label="Hizmet Güvenceleri">
    <div class="container">
      <div class="guarantee-list">
        <div class="guarantee-pill">${ICONS.wrench}<span>7/24 Açık Tamirhane</span></div>
        <div class="guarantee-pill">${ICONS.bolt}<span>Yerinde Akü &amp; Lastik</span></div>
        <div class="guarantee-pill">${ICONS.shield}<span>Ön Fiyat Onayı</span></div>
        <div class="guarantee-pill">${ICONS.truck}<span>Hasarsız Kayar Kasa</span></div>
        <div class="guarantee-pill">${ICONS.clock}<span>Gece Dahil Teslim</span></div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="prose-layout">
        <article class="prose-article">
          <p class="article-intro">${esc(r.lead)}</p>
          ${r.sections
        .map(
          (sec, sIdx) => `
          <h2>${esc(sec.h2)}</h2>
          ${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
          ${sIdx === 0
              ? `
          <div class="midpage-call-box">
            <div class="midpage-call-copy">
              <strong>${esc(r.name)} Bölgesinde Acil Çekici veya Yol Yardım mı Lazım?</strong>
              <span>7/24 doğrudan saha ekibimize ulaşın; yerinde müdahale veya açık tamirhanemize çekim için net fiyat alın.</span>
            </div>
            <a href="tel:${biz.phoneHref}" class="inline-call-cta" data-call-placement="sayfa_ortasi_arama_butonu">
              ${ICONS.phone}
              <span>${biz.phoneDisplay} — Hemen Ara</span>
            </a>
          </div>`
              : ''
            }`
        )
        .join('\n          ')}

          <div class="field-note-box">
            <strong>${esc(r.fieldNote.title)}</strong>
            <p>${esc(r.fieldNote.text)}</p>
          </div>

          <div class="spec-table-wrap">
            <table class="spec-table">
              <caption>${esc(r.name)} Bölgesinde Destek Verdiğimiz Araç Tipleri ve Donanım</caption>
              <thead>
                <tr>
                  <th>Araç Sınıfı</th>
                  <th>Sık Karşılaşılan Durumlar</th>
                  <th>Uygulanan Donanım &amp; Çözüm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Binek &amp; Spor Otomobil</strong></td>
                  <td>Hararet, akü bitmesi, marş, baskı balata, kayış kopması</td>
                  <td>Alçak açılı kayar kasa, 12V korumalı booster, OBD teşhis ve 7/24 servis onarımı</td>
                </tr>
                <tr>
                  <td><strong>SUV, 4x4 &amp; Otomatik Vites</strong></td>
                  <td>Elektronik park freni kilidi, şanzıman uyarısı, şarj dinamosu</td>
                  <td>4 tekerlek aparatlı sıfır hasarlı yükleme, akü/alternatör ölçümü</td>
                </tr>
                <tr>
                  <td><strong>Elektrikli &amp; Hibrit Araç</strong></td>
                  <td>12V yardımcı akü boşalması, lastik yarığı, yüksek voltaj uyarısı</td>
                  <td>Tekerlekten sabitlemeli çekim, korumalı takviye ve yetkili/özel servis nakli</td>
                </tr>
                <tr>
                  <td><strong>Hafif Ticari &amp; Panelvan</strong></td>
                  <td>Aks, fren, enjektör, soğutma hortumu veya debriyaj arızası</td>
                  <td>Uzun şasi platform, gece nöbetçi mekanik servis ve sabah iş kaybı olmadan teslim</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <div class="sidebar-col">
          ${renderSupportAside(r.name)}
          <div class="sidebar-card">
            <h3>Başlıca Hizmetlerimiz</h3>
            <ul class="sidebar-links">
              ${services
        .slice(0, 6)
        .map(s => `<li><a href="/hizmetler/${s.slug}.html"><span>${esc(s.title)}</span>${ICONS.arrow}</a></li>`)
        .join('\n              ')}
            </ul>
          </div>
          <div class="sidebar-card">
            <h3>Yakın Hizmet Bölgeleri</h3>
            <ul class="sidebar-links">
              ${nearby
        .map(n => `<li><a href="/bolgeler/${n.slug}-yol-yardim.html"><span>${esc(n.name)} Yol Yardım</span>${ICONS.arrow}</a></li>`)
        .join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${renderStepsSection('section-tint', `${r.name} Yol Yardım ve 7/24 Servis Süreci`)}

  <section class="section section-white">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>${esc(r.name)} Yol Yardım Sıkça Sorulan Sorular</h2>
            <p>${esc(r.name)} ve çevresinde yerinde müdahale, çekim ve gece tamirhane hizmeti hakkında merak edilenler.</p>
          </div>
          ${renderFaqBlock(r.faqs)}
        </div>
        ${renderSupportAside(r.name)}
      </div>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="section-head">
        <h2>${esc(r.name)} Yakınındaki Diğer Hizmet Bölgeleri</h2>
        <p>Komşu ilçeler ve otoyol bağlantılarında da 7/24 kesintisiz yol yardım ve servis desteği veriyoruz.</p>
      </div>
      <div class="regions-grid">
        ${nearby
        .map(
          n => `
        <article class="region-card">
          <div class="region-top">
            <div class="region-pin-wrap">
              <span class="region-icon">${ICONS.pin}</span>
              <div class="region-titles">
                <h3>${esc(n.name)} Yol Yardım</h3>
                <span class="region-side">${esc(n.side)}</span>
              </div>
            </div>
            <span class="status-pill">7/24 Aktif</span>
          </div>
          <p class="region-arteries">${esc(n.arteries)}</p>
          <a href="/bolgeler/${n.slug}-yol-yardim.html" class="region-foot">
            <span>Bölgeyi incele</span>
            ${ICONS.arrow}
          </a>
        </article>`
        )
        .join('')}
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions(r.name)}`;

    writePage(`bolgeler/${r.slug}-yol-yardim.html`, html);
  });
}

// ============================================================================
// 4. HİZMETLER DİZİNİ (/hizmetler/index.html) — NO top hero CTA buttons (§2.2.4)
// ============================================================================
function buildServicesIndex() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmetlerimiz' }];
  const faqs = [
    {
      q: 'Hangi arızalar yerinde çözülür, hangileri 7/24 açık tamirhaneye alınır?',
      a: 'Akü takviye veya akü değişimi, lastik/stepne değişimi, sigorta ve küçük elektrik aksaklıkları bulunduğunuz yerde çözülür. Hararet, kayış kopması, marş/şarj dinamosu, debriyaj ve ağır mekanik arızalar için aracınız 7/24 açık servisimize alınır.'
    },
    {
      q: 'Gece tamirhaneye çekilen araçta işlem öncesi fiyat bilgisi veriliyor mu?',
      a: 'Evet. Servisimizde OBD ve fiziksel kontrol yapıldıktan sonra arıza ve net maliyet kalemleri size aktarılır; onayınız alınmadan hiçbir onarım başlatılmaz.'
    },
    {
      q: 'Sadece çekici hizmeti alıp aracımı kendi istediğim servise çektirebilir miyim?',
      a: 'Elbette. İsteyen sürücüler için İstanbul’un her yerinden aracınızı alıp yetkili servise, özel tamirhanenize veya evinizin önüne hasarsız şekilde teslim ediyoruz.'
    },
    {
      q: 'Otomatik vitesli veya elektrikli araçların yüklenmesi güvenli mi?',
      a: 'Evet. Şanzımanı kilitli veya elektronik el freni açılmayan araçlarda tekerlek aparatları ve alçak eğimli kayar kasa kullanılarak şanzımana zarar vermeden yükleme yapılır.'
    },
    {
      q: 'Hizmet sonrası fatura ve kartla ödeme imkanı var mı?',
      a: 'Evet. Hem yol yardım hem tamirhane onarım işlemlerinde kurumsal fatura ve kartla ödeme seçenekleri sunulmaktadır.'
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbSchema(bc), faqSchema(faqs)]
  };

  const html = `${renderHead({
    title: '7/24 Yol Yardım ve Oto Tamirhane Hizmetleri | İstanbul Yol Yardım',
    description: 'İstanbul genelinde gece açık oto tamirhane, yerinde akü takviye, mobil lastik, motor hararet, oto elektrik, şanzıman kurtarma ve otoyol yol yardım hizmetleri.',
    canonical: `${biz.domain}/hizmetler/`,
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('services', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>7/24 Yol Yardım ve Açık Oto Tamirhane Hizmetlerimiz</h1>
      <p>Yolda kalan binek ve hafif ticari araçlar için yerinde mobil müdahale, hasarsız servise çekim ve gece saatlerinde dahi kesintisiz devam eden tamirhane onarımı tek çatı altında.</p>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="services-grid">
        ${services
      .map(
        s => `
        <article class="service-card">
          <div class="service-media">
            <img src="${s.image}" alt="${esc(s.title)} - ${esc(biz.brandName)}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <span class="service-cat">${esc(s.badge)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.shortDesc)}</p>
            <ul class="service-feats">
              ${s.features.map(f => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('')}
            </ul>
            <a href="/hizmetler/${s.slug}.html" class="service-link">
              <span>Hizmet detayını incele</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`
      )
      .join('')}
      </div>
    </div>
  </section>

  ${renderStepsSection('section-white')}
  ${renderWhySection()}
  ${renderGalleryPreview(GALLERY_ITEMS.slice(0, 6), 'section-white', 'Hizmetlerimizden Saha Operasyonları')}

  <section class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Hizmetlerimiz Hakkında Sıkça Sorulanlar</h2>
            <p>Yerinde yol yardım, servise çekim ve gece tamirhane süreçleri.</p>
          </div>
          ${renderFaqBlock(faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderLightbox()}
${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('hizmetler/index.html', html);
}

// ============================================================================
// 5. 8 HİZMET DETAY SAYFASI (/hizmetler/[slug].html) — NO top hero CTA (§2.2.4)
// ============================================================================
function buildServicePages() {
  services.forEach(s => {
    const canonical = `${biz.domain}/hizmetler/${s.slug}`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmetler', href: '/hizmetler/' },
      { label: s.title }
    ];
    const relRegions = (s.relatedRegions || [])
      .map(slug => regions.find(r => r.slug === slug))
      .filter(Boolean);
    const otherServices = services.filter(o => o.slug !== s.slug).slice(0, 6);

    const schemaObj = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: s.title,
          serviceType: s.title,
          description: s.metaDesc,
          url: canonical,
          image: `${biz.domain}${s.image}`,
          areaServed: { '@type': 'City', name: 'İstanbul' },
          provider: { '@id': `${biz.domain}/#business` }
        },
        breadcrumbSchema(bc),
        faqSchema(s.faqs)
      ]
    };

    const html = `${renderHead({
      title: s.metaTitle,
      description: s.metaDesc,
      canonical,
      heroDesktop: s.image,
      heroMobile: s.image,
      schemaObj
    })}
<body data-theme="${biz.themeId}">
${renderHeader('services', null)}

<main id="main-content">
  <section class="hero-section hero-clean">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${renderBreadcrumb(bc)}
        <h1>${esc(s.title)}</h1>
        <p class="hero-lead">${esc(s.lead)}</p>
        <ul class="hero-points">
          ${s.features.map(f => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('\n          ')}
        </ul>
      </div>

      <figure class="hero-photo-wrap">
        <div class="hero-photo-frame">
          <picture>
            <source media="(max-width: 768px)" srcset="${s.image}">
            <img src="${s.image}" alt="${esc(s.title)} - ${esc(biz.brandName)}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>
        <figcaption class="hero-photo-caption">
          <span>${esc(s.badge)} · İstanbul 39 İlçe</span>
          <strong>7/24 Kesintisiz Destek</strong>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="prose-layout">
        <article class="prose-article">
          <nav class="toc-box" aria-label="İçindekiler">
            <strong>Bu Hizmet Sayfasında Neler Var?</strong>
            <ol>
              ${s.sections.map((sec, i) => `<li><a href="#sec-${i + 1}">${esc(sec.h2)}</a></li>`).join('\n              ')}
            </ol>
          </nav>

          ${s.sections
        .map(
          (sec, idx) => `
          <h2 id="sec-${idx + 1}">${esc(sec.h2)}</h2>
          ${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
          ${sec.bullets && sec.bullets.length
              ? `<ul>${sec.bullets.map(bl => `<li>${esc(bl)}</li>`).join('')}</ul>`
              : ''
            }
          ${idx === 0 && s.callout
              ? `
          <div class="callout-box">
            <strong>${esc(s.callout.title)}</strong>
            <p>${esc(s.callout.text)}</p>
          </div>`
              : ''
            }
          ${idx === 1
              ? `
          <div class="mid-call-banner">
            <div>
              <strong>${esc(s.title)} İçin Nöbetçi Ekibimize Ulaşın</strong>
              <p>Arızanızı anlatın; şeffaf ön fiyat bilgisi ve anında ekip yönlendirmesi alın.</p>
            </div>
            <a href="tel:${biz.phoneHref}" class="mid-call-btn" data-call-placement="hizmet_ortasi_${s.slug}">
              ${ICONS.phone}
              <span>${biz.phoneDisplay}</span>
            </a>
          </div>`
              : ''
            }
          ${idx === 2 && s.table
              ? `
          <div class="spec-table-wrap">
            <table class="spec-table">
              <caption>${esc(s.table.caption)}</caption>
              <thead>
                <tr>${s.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${s.table.rows.map(row => `<tr>${row.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>`
              : ''
            }`
        )
        .join('\n          ')}
        </article>

        <div class="sidebar-col">
          ${renderSupportAside('İstanbul')}
          <div class="sidebar-card">
            <h3>Diğer Hizmetlerimiz</h3>
            <ul class="sidebar-links">
              ${otherServices
        .map(o => `<li><a href="/hizmetler/${o.slug}.html"><span>${esc(o.title)}</span>${ICONS.arrow}</a></li>`)
        .join('\n              ')}
            </ul>
          </div>
          ${relRegions.length
        ? `<div class="sidebar-card">
            <h3>Öne Çıkan Bölgeler</h3>
            <ul class="sidebar-links">
              ${relRegions
          .map(rr => `<li><a href="/bolgeler/${rr.slug}-yol-yardim.html"><span>${esc(rr.name)} Yol Yardım</span>${ICONS.arrow}</a></li>`)
          .join('\n              ')}
            </ul>
          </div>`
        : ''
      }
        </div>
      </div>
    </div>
  </section>

  ${renderStepsSection('section-tint', `${s.title} Süreci Nasıl İşler?`, 'Şeffaf, güvenli ve tek muhataplı 4 adımlı müdahale akışımız.', s.steps)}

  <section class="section section-white">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>${esc(s.title)} Sıkça Sorulan Sorular</h2>
            <p>Uygulama detayları, teknik standartlar ve ücretlendirme hakkında merak edilenler.</p>
          </div>
          ${renderFaqBlock(s.faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

    writePage(`hizmetler/${s.slug}.html`, html);
  });
}

// ============================================================================
// 6. BLOG DİZİNİ (/blog/index.html) & DETAY SAYFALARI (/blog/[slug].html)
// ============================================================================
function buildBlogPages() {
  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Sürücü Rehberi' }];
  const indexFaqs = [
    {
      q: 'Yolda araç arızalandığında ilk olarak ne yapmalıyım?',
      a: 'Öncelikle dörtlü flaşörlerinizi yakıp aracı mümkün olan en güvenli emniyet alanına alın, reflektörünüzü trafik akış yönüne uygun mesafeye yerleştirin ve yolcuları bariyer dışına çıkarın.'
    },
    {
      q: 'Hararet göstergesi yükselince radyatör kapağını hemen açmak neden tehlikelidir?',
      a: 'Basınç altındaki kaynar soğutma sıvısı kapak açıldığı anda fışkırarak ciddi yanıklara yol açabilir. Motoru kapatıp soğumasını beklemek ve teknik destek çağırmak en güvenli yoldur.'
    },
    {
      q: 'Aküsü biten aracı başka bir otomobilden bilinçsiz kablo ile takviye etmek zarar verir mi?',
      a: 'Evet. Yeni nesil start-stop ve yoğun elektronik kontrol üniteli araçlarda ters kutup veya ani voltaj piki beyin arızasına neden olabilir. Akım korumalı profesyonel booster kullanılmalıdır.'
    },
    {
      q: 'Gece yolda kalırsam aracımı sabahı beklemeden tamir ettirebilir miyim?',
      a: 'Evet. 7/24 açık oto tamirhanemiz sayesinde gece saatlerinde dahi aracınız servise alınıp arıza tespiti ve fiyat onayınızla onarılıp teslim edilir.'
    }
  ];

  const emergencySteps = [
    { num: '1', title: 'Aracı Güvenli Alana Alın', desc: 'Dörtlü flaşörleri yakın, direksiyonu yol dışına doğru çevirin ve el frenini çekin.' },
    { num: '2', title: 'Reflektör ve Görünürlük', desc: 'Şehir içinde en az 30 metre, otoyolda 100–150 metre geriye üçgen reflektör yerleştirin.' },
    { num: '3', title: 'Arıza Belirtisini Not Edin', desc: 'Gösterge panelindeki ikaz ışıklarını, ses veya koku durumunu kontrol edin; hararet varsa kapağı açmayın.' },
    { num: '4', title: 'Konum Paylaşın ve Destek İsteyin', desc: 'WhatsApp’tan konum gönderip aracınızın durumunu paylaşın; yerinde müdahale veya 7/24 servis çekimi planlansın.' }
  ];

  const idxSchema = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbSchema(bcIdx), faqSchema(indexFaqs)]
  };

  const idxHtml = `${renderHead({
    title: 'Sürücü Rehberi & Yol Yardım Blogu | İstanbul Yol Yardım',
    description: 'Gece araç arızaları, motor harareti, akü ve marş sorunları ile İstanbul otoyollarında güvenlik üzerine kapsamlı sürücü rehberleri.',
    canonical: `${biz.domain}/blog/`,
    schemaObj: idxSchema
  })}
<body data-theme="${biz.themeId}">
${renderHeader('blog', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bcIdx)}
      <h1>Sürücü Rehberi: Yolda Arıza ve Güvenlik Kılavuzu</h1>
      <p>Sahadaki gerçek deneyimlerden derlediğimiz teknik rehberlerle hararet, akü/marş arızası, şanzıman güvenliği ve gece yol yardım süreçlerinde doğru adımları öğrenin.</p>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="blog-grid blog-grid-dir">
        ${blog
      .map(
        b => `
        <article class="blog-card">
          <div class="blog-thumb">
            <img src="${b.image}" alt="${esc(b.title)}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="blog-body">
            <div class="blog-meta"><span>${esc(b.category)}</span> &middot; <span>${esc(b.readTime)}</span></div>
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.excerpt)}</p>
            <a href="/blog/${b.slug}.html" class="blog-cta-link">
              <span>Rehberi oku</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`
      )
      .join('')}
      </div>
    </div>
  </section>

  ${renderStepsSection('section-white', 'Yolda Arıza Anında İlk 5 Dakika Güvenlik Adımları', 'Kendinizi ve aracınızı korumanız için sahada uygulanan temel güvenlik protokolü.', emergencySteps)}
  ${renderWhySection()}

  <section class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Sık Karşılaşılan Yol Yardım Soruları</h2>
            <p>Sürücülerin acil durumlarda en çok danıştığı teknik konular.</p>
          </div>
          ${renderFaqBlock(indexFaqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('blog/index.html', idxHtml);

  // Individual blog pages
  blog.forEach(b => {
    const canonical = `${biz.domain}/blog/${b.slug}`;
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Sürücü Rehberi', href: '/blog/' },
      { label: b.title }
    ];
    const relService = services.find(s => s.slug === b.relatedServiceSlug) || services[0];
    const relRegions = (b.relatedRegions || [])
      .map(slug => regions.find(r => r.slug === slug))
      .filter(Boolean);
    const otherPosts = blog.filter(o => o.slug !== b.slug);

    const schemaObj = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: b.title,
          description: b.metaDesc,
          image: `${biz.domain}${b.image}`,
          datePublished: b.datePublished || '2026-04-10',
          dateModified: b.datePublished || '2026-04-10',
          author: { '@id': `${biz.domain}/#business` },
          publisher: { '@id': `${biz.domain}/#business` },
          mainEntityOfPage: canonical
        },
        breadcrumbSchema(bc),
        faqSchema(b.faqs)
      ]
    };

    const html = `${renderHead({
      title: b.metaTitle,
      description: b.metaDesc,
      canonical,
      heroDesktop: b.image,
      heroMobile: b.image,
      schemaObj
    })}
<body data-theme="${biz.themeId}">
${renderHeader('blog', null)}

<main id="main-content">
  <section class="hero-section hero-clean">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${renderBreadcrumb(bc)}
        <h1>${esc(b.title)}</h1>
        <p class="hero-lead">${esc(b.excerpt)}</p>
        <div class="blog-meta"><span>${esc(b.category)}</span> &middot; <span>${esc(b.readTime)}</span> &middot; <span>Yayın: ${esc(b.datePublished || '2026')}</span></div>
      </div>

      <figure class="hero-photo-wrap">
        <div class="hero-photo-frame">
          <picture>
            <source media="(max-width: 768px)" srcset="${b.image}">
            <img src="${b.image}" alt="${esc(b.title)}" width="800" height="600" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>
      </figure>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="prose-layout">
        <article class="prose-article">
          <nav class="toc-box" aria-label="İçindekiler">
            <strong>Bu Rehberde Neler Var?</strong>
            <ol>
              ${b.sections.map(sec => `<li><a href="#${sec.id}">${esc(sec.h2)}</a></li>`).join('\n              ')}
            </ol>
          </nav>

          ${b.intro.map(p => `<p>${esc(p)}</p>`).join('\n          ')}

          ${b.sections
        .map(
          (sec, idx) => `
          <h2 id="${sec.id}">${esc(sec.h2)}</h2>
          ${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n          ')}
          ${sec.bullets && sec.bullets.length
              ? `<ul>${sec.bullets.map(bl => `<li>${esc(bl)}</li>`).join('')}</ul>`
              : ''
            }
          ${idx === 1 && b.callout
              ? `
          <div class="callout-box">
            <strong>${esc(b.callout.title)}</strong>
            <p>${esc(b.callout.text)}</p>
          </div>`
              : ''
            }
          ${idx === 2 && b.table
              ? `
          <div class="spec-table-wrap">
            <table class="spec-table">
              <caption>${esc(b.table.caption)}</caption>
              <thead>
                <tr>${b.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${b.table.rows.map(row => `<tr>${row.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>`
              : ''
            }`
        )
        .join('\n          ')}

          <div class="mid-call-banner">
            <div>
              <strong>Yolda Kaldıysanız Hemen Usta Desteği Alın</strong>
              <p>İlgili hizmetimiz: <a href="/hizmetler/${relService.slug}.html" style="color:#6EE7B7">${esc(relService.title)}</a> — 7/24 açık tamirhanemiz ve yol yardım ekibimiz bir telefon uzağınızda.</p>
            </div>
            <a href="tel:${biz.phoneHref}" class="mid-call-btn" data-call-placement="blog_ici_${b.slug}">
              ${ICONS.phone}
              <span>${biz.phoneDisplay}</span>
            </a>
          </div>
        </article>

        <div class="sidebar-col">
          ${renderSupportAside('İstanbul')}
          <div class="sidebar-card">
            <h3>İlgili Hizmet &amp; Bölgeler</h3>
            <ul class="sidebar-links">
              <li><a href="/hizmetler/${relService.slug}.html"><span>${esc(relService.title)}</span>${ICONS.arrow}</a></li>
              ${relRegions
        .map(rr => `<li><a href="/bolgeler/${rr.slug}-yol-yardim.html"><span>${esc(rr.name)} Yol Yardım</span>${ICONS.arrow}</a></li>`)
        .join('\n              ')}
            </ul>
          </div>
          <div class="sidebar-card">
            <h3>Diğer Rehber Yazıları</h3>
            <ul class="sidebar-links">
              ${otherPosts
        .map(op => `<li><a href="/blog/${op.slug}.html"><span>${esc(op.title)}</span>${ICONS.arrow}</a></li>`)
        .join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Konuyla İlgili Sıkça Sorulanlar</h2>
          </div>
          ${renderFaqBlock(b.faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

    writePage(`blog/${b.slug}.html`, html);
  });
}

// ============================================================================
// 7. HAKKIMIZDA (hakkimizda.html — 8 Zorunlu Blok §2.9)
// ============================================================================
function buildAboutPage() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hakkımızda' }];
  const faqs = [
    {
      q: 'İstanbul Yol Yardım sıradan bir çekici firması mıdır?',
      a: 'Hayır. Çekici ve mobil yol yardım araçlarımıza ek olarak 7/24 açık kendi oto tamirhanemizi işletiyoruz. Aracınızı gece vakti bile çekip servisimizde onarıyor, sabahı beklemeden yürür halde teslim ediyoruz.'
    },
    {
      q: 'Servisinizde hangi mekanik ve elektrik işlemleri yapılıyor?',
      a: 'Motor, hararet, soğutma sistemi, kayış, şanzıman, baskı balata, fren, ön takım, marş ve şarj dinamosu, akü, oto elektrik ve bilgisayarlı OBD arıza tespiti dahil kapsamlı onarım hizmeti sunuyoruz.'
    },
    {
      q: 'İşlem öncesinde net fiyat onayı veriyor musunuz?',
      a: 'Evet. Hem yol yardım/çekim ücreti hem de servis içi parça ve işçilik maliyeti işlem başlamadan önce size açıkça bildirilir; onayınız olmadan hiçbir işlem yapılmaz.'
    },
    {
      q: 'Kurumsal filo ve şirket araçları için faturalı çalışma yapıyor musunuz?',
      a: 'Evet. Ticari araçlar ve kurumsal şirket filoları için KDV’li kurumsal fatura ve kartla ödeme seçenekleriyle kesintisiz destek veriyoruz.'
    },
    {
      q: 'Gece saatlerinde yedek parça ve usta temini nasıl sağlanıyor?',
      a: 'Nöbetçi tamirhanemizde sık arızalanan akü, kayış, hortum, sigorta, röle, balata ve temel mekanik sarf malzemeleri hazır bulundurulur; nöbetçi ustalarımız anında müdahale eder.'
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [renderBusinessEntitySchema(), breadcrumbSchema(bc), faqSchema(faqs)]
  };

  const html = `${renderHead({
    title: 'Hakkımızda & 7/24 Açık Servis | İstanbul Yol Yardım',
    description: 'İstanbul’un 39 ilçesinde 7/24 mobil yol yardım, hasarsız araç çekim ve gece açık oto tamirhane hizmetimizi ve donanım standartlarımızı tanıyın.',
    canonical: `${biz.domain}/hakkimizda`,
    heroDesktop: '/images/hero-gece-yolyardim.webp',
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('about', null)}

<main id="main-content">
  <!-- Blok 1: Kurumsal Hero -->
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>İstanbul’da 7/24 Yol Yardım ve Gece Açık Oto Tamirhane</h1>
      <p>Yolda kalan sürücülerin yalnızca çekici değil, gecenin bir yarısında dahi güvenilir ve açık bir tamirhane aradığını biliyoruz. İstanbul Yol Yardım olarak mobil müdahale, hasarsız servise nakil ve 7/24 mekanik onarımı tek ekip çatısında birleştirdik.</p>
      <div class="about-stats-grid">
        <div class="about-stat-box"><strong>7/24</strong><span>Açık Tamirhane &amp; Ekip</span></div>
        <div class="about-stat-box"><strong>39 İlçe</strong><span>Anadolu &amp; Avrupa Kapsama</span></div>
        <div class="about-stat-box"><strong>%100</strong><span>İşlem Öncesi Fiyat Onayı</span></div>
        <div class="about-stat-box"><strong>Tek El</strong><span>Yol Yardım + Onarım</span></div>
      </div>
    </div>
  </section>

  <!-- Blok 2: Kurumsal Hikaye & Biz Kimiz? -->
  <section class="section section-tint">
    <div class="container">
      <div class="about-story-grid">
        <div class="prose-article">
          <h2>Neden Hem Yol Yardım Hem 7/24 Tamirhane Kurduk?</h2>
          <p>İstanbul trafiğinde ya da gece geç saatlerde otoyolda arıza yapan bir sürücünün yaşadığı en büyük sorun yalnızca aracın çekilmesi değildir. Klasik çekici hizmetleri aracı alır, ancak tamirhaneler kapalı olduğu için otomobili sokak ortasında bırakmak zorunda kalır; sürücü sabah yeniden usta aramaya başlar.</p>
          <p>Biz bu kopukluğu ortadan kaldırmak için hem sahadaki yol yardım ve kurtarıcı filomuzu hem de merkez tamirhanemizi (Kardeşler Oto) 7 gün 24 saat aktif tutuyoruz. Basit akü, lastik veya elektrik arızalarını doğrudan aracın bulunduğu noktada çözüyor; ağır mekanik veya elektrik arızalarında ise aracı kendi servisimize çekip nöbetçi ustalarımızla aynı gece onarıp yürür halde teslim ediyoruz.</p>
          <p>Dürüst esnaflık gereği telefonda ve serviste tüm maliyetleri baştan konuşur, onayınız olmadan tek bir parça değişimi yapmayız. Dilerseniz aracınızı kendi servisimiz yerine İstanbul içindeki başka bir yetkili veya özel servise de güvenle ulaştırırız.</p>
        </div>
        <figure class="hero-photo-wrap">
          <div class="hero-photo-frame">
            <img src="/images/svc-servis-cekim.webp" alt="İstanbul Yol Yardım araç çekim ve servis ekibi" width="720" height="960" loading="lazy" decoding="async">
          </div>
          <figcaption class="hero-photo-caption">
            <span>İstanbul geneli kesintisiz yol yardım ve servis ağı</span>
            <strong>Binek &amp; Hafif Ticari</strong>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- Blok 3: Modern Araç Filosu & Donanım Altyapısı (5 Kart) -->
  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Araç Filomuz ve 7/24 Tamirhane Donanımımız</h2>
        <p>Hem sahada hasarsız yükleme hem serviste hızlı ve doğru arıza teşhisi için güncel teknik ekipman kullanıyoruz.</p>
      </div>
      <div class="equipment-grid">
        <div class="equip-card">
          <span class="equip-ico">${ICONS.truck}</span>
          <h3>Hidrolik Kayar Kasa Kurtarıcılar</h3>
          <p>Binek, SUV ve alçak şasili spor araçların tampon ve alt takımına temas etmeden sıfır hasarla yüklenmesini sağlayan hidrolik platformlar.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.wrench}</span>
          <h3>7/24 Nöbetçi Oto Tamirhane &amp; Liftler</h3>
          <p>Motor, hararet, soğutma, baskı balata, fren, ön takım, kayış ve şanzıman onarımlarının gece dahil yapılabildiği tam donanımlı servis altyapısı.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.bolt}</span>
          <h3>Akım Korumalı Akü &amp; OBD Teşhis</h3>
          <p>Start-stop ve yeni nesil araçların beyin sistemini koruyan 12V/24V pik akım korumalı booster cihazları ve bilgisayarlı OBD arıza tarama sistemleri.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.shield}</span>
          <h3>Tekerlek Kilidi &amp; Kapalı Otopark Aparatları</h3>
          <p>Şanzımanı veya elektronik park freni kilitli araçlar ile AVM/rezidans kapalı garajlarında güvenli tahliye sağlayan özel kaydırıcı tekerlek aparatları.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.compass}</span>
          <h3>Hafif Ticari &amp; Panelvan Platformları</h3>
          <p>Minibüs, panelvan ve şirket filolarının uzun şasili araçlarını güvenle taşıyabilen yüksek kapasiteli yol yardım araçları.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Blok 4: 4 Aşamalı Standart Operasyon Süreci -->
  ${renderStepsSection('section-tint', '4 Aşamalı Standart Operasyon Sürecimiz')}

  <!-- Blok 5: Müşteri Güvencelerimiz & Kurumsal Standartlar (6 Kart) -->
  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Müşteri Güvencelerimiz ve Çalışma İlkelerimiz</h2>
        <p>Yolda kalan her sürücünün kendini güvende hissetmesi için taviz vermediğimiz 6 temel ilke.</p>
      </div>
      <div class="equipment-grid">
        <div class="equip-card">
          <span class="equip-ico">${ICONS.shield}</span>
          <h3>İşlem Öncesi Şeffaf Fiyat Onayı</h3>
          <p>Çekim veya onarım tutarı netleştirilip onayınız alınmadan hiçbir işlem başlatılmaz; teslimatta sürpriz ek masraf çıkarılmaz.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.clock}</span>
          <h3>Gerçek 7/24 Nöbetçi Kadro</h3>
          <p>Sadece telefona bakan çağrı merkezi değil; gece saatlerinde sahada sürücü, serviste ise mekanik ve oto elektrik ustamız fiilen görev başındadır.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.truck}</span>
          <h3>Sıfır Hasarlı Sabitleme Protokolü</h3>
          <p>Her araç platforma alındıktan sonra tekerleklerden profesyonel spanzetlerle 4 noktadan sabitlenerek sarsıntısız taşınır.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.wrench}</span>
          <h3>Gereksiz Çekim Yerine Yerinde Çözüm</h3>
          <p>Akü, lastik veya sigorta gibi yerinde giderilebilecek bir arızada aracınızı gereksiz yere servise çekmeyiz; doğrudan olduğunuz yerde çözeriz.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.card}</span>
          <h3>Kartla Ödeme ve Kurumsal Fatura</h3>
          <p>Bireysel sürücüler ve ticari şirket filoları için kredi kartı ile ödeme ve KDV’li resmi fatura imkanı sunarız.</p>
        </div>
        <div class="equip-card">
          <span class="equip-ico">${ICONS.pin}</span>
          <h3>İstanbul’un İki Yakasında Tek Muhatap</h3>
          <p>Anadolu veya Avrupa Yakası fark etmeksizin arızanızdan araç teslimine kadar tek bir sorumlu ekip ile muhatap olursunuz.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Blok 6: Galeri Önizleme -->
  ${renderGalleryPreview(GALLERY_ITEMS.slice(0, 6), 'section-tint', 'Gerçek Saha Operasyonlarımızdan Kareler')}

  <!-- Blok 7: Kurumsal SSS -->
  <section class="section section-white">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Kurumsal ve Servis Süreçleri Hakkında SSS</h2>
          </div>
          ${renderFaqBlock(faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

<!-- Blok 8: Tam 4 Sütunlu Footer + Sabit Acil İletişim -->
${renderLightbox()}
${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('hakkimizda.html', html);
}

// ============================================================================
// 8. GALERİ (galeri.html — Zengin İçerikli §2.7, Fotoğraf Üzerinde 0 Yazı)
// ============================================================================
function buildGalleryPage() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Saha Operasyonları' }];
  const faqs = [
    {
      q: 'Galerideki fotoğraflar gerçek saha operasyonlarınıza mı ait?',
      a: 'Evet. İstanbul’un farklı ilçelerinde, otoyol bağlantılarında ve gece nöbetlerinde gerçekleştirdiğimiz gerçek araç yükleme ve nakil kareleridir.'
    },
    {
      q: 'Alçak şasili veya spor otomobillerin tamponları yükleme sırasında zarar görür mü?',
      a: 'Hayır. Alçak açılı hidrolik kayar kasa ve uygun rampa desteği kullanarak tampon ve alt takıma temas etmeden güvenli yükleme yapıyoruz.'
    },
    {
      q: 'Kaza yapmış veya tekerleği dönmeyen araçları nasıl yüklüyorsunuz?',
      a: 'Kilitli veya hasarlı tekerlekler için kaydırıcı tekerlek aparatları ve vinç sistemi kullanılarak araç sürüklenmeden platforma alınır.'
    },
    {
      q: 'Hafif ticari panelvan ve minibüs taşıması yapıyor musunuz?',
      a: 'Evet. Binek otomobiller ve SUV’ların yanı sıra hafif ticari panelvan ve kamyonet sınıfı araçların da yol yardım ve servise naklini gerçekleştiriyoruz.'
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbSchema(bc), faqSchema(faqs)]
  };

  const html = `${renderHead({
    title: 'Saha Operasyonları Galerisi | İstanbul Yol Yardım',
    description: 'İstanbul genelinde gece ve gündüz gerçekleştirdiğimiz gerçek yol yardım, otoyol kurtarma, SUV, binek ve ticari araç servise alım kareleri.',
    canonical: `${biz.domain}/galeri`,
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('gallery', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>Gerçek Saha Operasyonları ve Kurtarma Galerisi</h1>
      <p>Anadolu ve Avrupa Yakası caddelerinden TEM ve Kuzey Marmara Otoyolu’na kadar 7/24 sahada yürüttüğümüz hasarsız yükleme ve servise transfer operasyonlarından kareler.</p>
    </div>
  </section>

  ${renderGalleryPreview(GALLERY_ITEMS, 'section-tint', 'Saha Operasyonlarımız (12 Kare)')}
  ${renderStepsSection('section-white', 'Hasarsız Yükleme ve Güvenli Teslimat Adımları')}
  ${renderWhySection()}

  <section class="section section-white">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Yükleme ve Güvenlik Hakkında Sıkça Sorulanlar</h2>
          </div>
          ${renderFaqBlock(faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderLightbox()}
${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('galeri.html', html);
}

// ============================================================================
// 9. İLETİŞİM (iletisim.html)
// ============================================================================
function buildContactPage() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'İletişim' }];
  const faqs = [
    {
      q: 'En hızlı nasıl ekip talep edebilirim?',
      a: '0546 661 82 42 numaralı hattımızı doğrudan arayabilir veya WhatsApp üzerinden konumunuzu paylaşarak aracınızın arıza belirtisini iletebilirsiniz.'
    },
    {
      q: 'Merkez 7/24 oto tamirhaneniz nerede bulunuyor?',
      a: 'Merkez nöbetçi tamirhanemiz (Kardeşler Oto) Yeni Mahalle, Küçüksu Cd. 339A, 34820 Beykoz / İstanbul adresinde 7/24 kesintisiz açıktır; ancak yol yardım ve servise alım ekibimiz İstanbul’un tüm 39 ilçesine hizmet verir.'
    },
    {
      q: 'WhatsApp’tan konum attığımda ne kadar sürede dönüş yapılıyor?',
      a: 'Nöbetçi ekibimiz gelen konum ve arıza bilgisini anında inceler; bulunduğunuz noktaya en yakın yol yardım aracını yönlendirip telefonla net bilgilendirme yapar.'
    },
    {
      q: 'Kendi aracımı sürerek gece tamirhanenize getirebilir miyim?',
      a: 'Evet. Aracınız yürür durumdaysa arayıp bilgi vererek doğrudan 7/24 açık merkez tamirhanemize de gelebilirsiniz.'
    }
  ];

  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [renderBusinessEntitySchema(), breadcrumbSchema(bc), faqSchema(faqs)]
  };

  const html = `${renderHead({
    title: 'İletişim & 7/24 Acil Yol Yardım Hattı | İstanbul Yol Yardım',
    description: 'İstanbul 7/24 yol yardım ve gece açık oto tamirhane iletişim bilgileri. Telefon, WhatsApp konum paylaşımı ve merkez servis harita konumu.',
    canonical: `${biz.domain}/iletisim`,
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('contact', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>7/24 Acil İletişim ve Merkez Tamirhane Konumu</h1>
      <p>İstanbul’un neresinde yolda kalırsanız kalın, tek telefonla ya da WhatsApp konum paylaşımıyla hem mobil yol yardım ekibimize hem 7/24 açık oto servisimize doğrudan ulaşabilirsiniz.</p>
    </div>
  </section>

  <section class="section section-tint">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-rows">
            <div class="contact-row">
              <span class="contact-ico">${ICONS.phone}</span>
              <div>
                <small>7/24 Acil Yol Yardım &amp; WhatsApp</small>
                <a href="tel:${biz.phoneHref}" data-call-placement="iletisim_sayfa_tel">${biz.phoneDisplay}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.clock}</span>
              <div>
                <small>Çalışma Saatleri</small>
                <strong>Yol Yardım ve Tamirhane 7/24 Kesintisiz Açık</strong>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.mail}</span>
              <div>
                <small>Kurumsal E-Posta</small>
                <a href="mailto:${biz.email}">${biz.email}</a>
              </div>
            </div>
            <div class="contact-row">
              <span class="contact-ico">${ICONS.pin}</span>
              <div>
                <small>Merkez 7/24 Nöbetçi Tamirhane (Kardeşler Oto)</small>
                <a href="${biz.address.mapsUrl}" target="_blank" rel="noopener noreferrer">${esc(biz.address.full)}</a>
              </div>
            </div>
          </div>

          <div class="contact-actions">
            <a href="tel:${biz.phoneHref}" class="contact-btn-call" data-call-placement="iletisim_sayfa_buton">
              ${ICONS.phone}
              <span>Hemen Ara</span>
            </a>
            <button type="button" class="contact-btn-wa btn-send-location" data-region="İstanbul">
              ${ICONS.whatsapp}
              <span>Konum At</span>
            </button>
            <a href="${biz.address.mapsUrl}" target="_blank" rel="noopener noreferrer" class="contact-btn-outline">
              ${ICONS.compass}
              <span>Yol Tarifi</span>
            </a>
          </div>
        </div>

        <div class="map-wrap">
          <iframe src="${biz.address.mapsEmbed}" title="${esc(biz.legalEntity)} Merkez Servis Konumu" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>İletişim ve Konum Hakkında Sıkça Sorulanlar</h2>
          </div>
          ${renderFaqBlock(faqs)}
        </div>
        ${renderSupportAside('İstanbul')}
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('iletisim.html', html);
}

// ============================================================================
// 10. GİZLİLİK & KVKK (gizlilik-politikasi.html)
// ============================================================================
function buildPrivacyPage() {
  const bc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Gizlilik & KVKK Politikası' }];
  const schemaObj = {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbSchema(bc)]
  };

  const html = `${renderHead({
    title: 'Gizlilik, Çerez ve KVKK Aydınlatma Metni | İstanbul Yol Yardım',
    description: 'İstanbul Yol Yardım (Kardeşler Oto) 6698 sayılı KVKK aydınlatma metni, kişisel verilerin korunması, çerez ve gizlilik politikası.',
    canonical: `${biz.domain}/gizlilik-politikasi`,
    schemaObj
  })}
<body data-theme="${biz.themeId}">
${renderHeader('home', null)}

<main id="main-content">
  <section class="dir-hero">
    <div class="container">
      ${renderBreadcrumb(bc)}
      <h1>Gizlilik, Çerez ve KVKK Aydınlatma Politikası</h1>
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında kişisel verilerinizin işlenmesine, saklanmasına ve korunmasına ilişkin bilgilendirme metnidir.</p>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <article class="prose-article" style="max-width: 820px;">
        <h2>1. Veri Sorumlusu</h2>
        <p>Bu web sitesi (<strong>${biz.domain}</strong>) üzerinden sunulan yol yardım, araç çekim ve 7/24 oto tamirhane hizmetleri kapsamında veri sorumlusu <strong>${esc(biz.legalEntity)}</strong>’dur. Merkez adresimiz: ${esc(biz.address.full)}. İletişim e-posta adresimiz: <a href="mailto:${biz.email}">${biz.email}</a>, telefon hattımız: <a href="tel:${biz.phoneHref}">${biz.phoneDisplay}</a>.</p>

        <h2>2. İşlenen Kişisel Veriler ve İşleme Amaçları</h2>
        <p>Telefon veya WhatsApp hattımız üzerinden bize ulaştığınızda paylaştığınız ad-soyad, telefon numarası, konum bilgisi, araç marka/model ve arıza bilgisi yalnızca aşağıdaki amaçlarla işlenir:</p>
        <ul>
          <li>Yolda kalan aracınıza en yakın mobil yol yardım veya çekici ekibinin yönlendirilmesi,</li>
          <li>7/24 açık tamirhanemizde arıza tespiti, ön fiyat onayı ve onarım süreçlerinin yürütülmesi,</li>
          <li>Hizmet sonrası faturalandırma ve yasal yükümlülüklerin yerine getirilmesi,</li>
          <li>İletişim taleplerinizin yanıtlanması ve hizmet kalitesinin takibi.</li>
        </ul>

        <h2>3. Kişisel Verilerin Aktarılması</h2>
        <p>Kişisel verileriniz hiçbir koşulda üçüncü kişilere ticari veya pazarlama amacıyla satılmaz ya da paylaşılmaz. Yalnızca talep ettiğiniz yol yardım/onarım hizmetinin ifası için zorunlu olan durumlarda veya yetkili kamu kurumlarının hukuki talebi üzerine mevzuata uygun şekilde aktarılabilir.</p>

        <h2>4. Çerezler (Cookies) ve Ölçümleme</h2>
        <p>Web sitemizde kullanıcı deneyimini iyileştirmek, site güvenliğini sağlamak, sahte tıklamaları önlemek ve reklam/trafik performansını anonim olarak ölçümlemek amacıyla teknik çerezler ile Google Analytics / Google Ads dönüşüm araçları kullanılabilir. Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz.</p>

        <h2>5. KVKK Madde 11 Kapsamındaki Haklarınız</h2>
        <p>6698 sayılı Kanun’un 11. maddesi uyarınca veri sorumlusuna başvurarak; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını öğrenme, eksik veya yanlış işlenmiş verilerin düzeltilmesini ve kanuni şartlar çerçevesinde silinmesini isteme haklarına sahipsiniz.</p>
        <p>Taleplerinizi <a href="mailto:${biz.email}">${biz.email}</a> e-posta adresine veya yazılı olarak merkez servis adresimize iletebilirsiniz.</p>
      </article>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('gizlilik-politikasi.html', html);
}

// ============================================================================
// 11. 404 SAYFASI (404.html)
// ============================================================================
function build404Page() {
  const html = `${renderHead({
    title: 'Sayfa Bulunamadı (404) | İstanbul Yol Yardım',
    description: 'Aradığınız sayfa bulunamadı. 7/24 acil yol yardım ve gece açık oto tamirhane için hemen bizi arayabilir veya ana sayfaya dönebilirsiniz.',
    canonical: '',
    noindex: true
  })}
<body data-theme="${biz.themeId}">
${renderHeader('home', null)}

<main id="main-content">
  <section class="error-404">
    <div class="container">
      <h1>404 — Aradığınız Sayfa Bulunamadı</h1>
      <p>Sayfa taşınmış veya silinmiş olabilir. Yolda kaldıysanız vakit kaybetmeden 7/24 açık yol yardım ve nöbetçi tamirhane hattımızı arayabilirsiniz.</p>
      <div class="error-404-actions">
        <a href="tel:${biz.phoneHref}" class="btn-cta-call" data-call-placement="404_call">
          ${ICONS.phone}
          <span>Hemen Ara — ${biz.phoneDisplay}</span>
        </a>
        <a href="/" class="btn-outline-slate">Ana Sayfaya Dön</a>
        <a href="/bolgeler/" class="btn-outline-slate">Tüm Bölgeler</a>
      </div>
    </div>
  </section>
</main>

${renderFooter(services, regions)}
${renderStickyActions('İstanbul')}`;

  writePage('404.html', html);
}

// ============================================================================
// RUN ALL GENERATORS
// ============================================================================
buildHomePage();
buildRegionsIndex();
buildRegionPages();
buildServicesIndex();
buildServicePages();
buildBlogPages();
buildAboutPage();
buildGalleryPage();
buildContactPage();
buildPrivacyPage();
build404Page();

console.log(
  `✅ Generated ALL pages successfully! (1 Home + ${regions.length} Regions + ${services.length} Services + ${blog.length} Blogs + 7 Directory/Corporate/404 pages = ${1 + regions.length + services.length + blog.length + 7} HTML files)`
);

const fs = require('fs');
const path = require('path');
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');
const blog = require('../data/blog');
const { ICONS, renderHead, renderHeader, renderFooter, renderStickyActions } = require('./partials');

const FAQS = [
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

const GALLERY = [
  { img: '/images/gal-anadolu-saha.webp', cap: 'Anadolu Yakası şehir içi arızalı araç alımı', tag: 'Şehir İçi' },
  { img: '/images/gal-avrupa-otoyol.webp', cap: 'TEM ve otoyol emniyet şeridi güvenli tahliye', tag: 'Otoyol' },
  { img: '/images/gal-gece-teslim.webp', cap: 'Uzun yol ve şehirlerarası hasarsız servise transfer', tag: 'Uzun Yol' },
  { img: '/images/gal-yerinde-destek.webp', cap: 'SUV ve 4x4 araçlar için kayar kasa yükleme', tag: 'SUV / 4x4' },
  { img: '/images/gal-servis-transfer.webp', cap: 'Binek araçların sıfır hasarla servise nakli', tag: 'Kayar Kasa' },
  { img: '/images/gal-kaza-kurtarma.webp', cap: 'Kaza sonrası profesyonel araç kurtarma operasyonu', tag: 'Kaza Kurtarma' }
];

const REVIEWS = [
  {
    name: 'Murat K.',
    area: 'Ataşehir · Gece Hararet Arızası',
    text: 'Gece 01:30’da TEM bağlantısında aracım hararet yaptı, hortum patlamıştı. Hem çekiciyle aldılar hem kendi açık servislerinde o gece parçayı değiştirip sabahı beklemeden aracı teslim ettiler.'
  },
  {
    name: 'Selin Y.',
    area: 'Beşiktaş · Marş & Elektrik Arızası',
    text: 'Akü zannediyordum ama marş dinamosu arızalıymış. Yerinde baktılar, direkt servislerine çekip fiyat onayı alarak tamir ettiler. Başka çekici çağırıp sabaha kadar uğraşmaktan kurtuldum.'
  },
  {
    name: 'Hakan D.',
    area: 'Pendik · Baskı Balata & Servise Çekim',
    text: 'E-5’te debriyaj tamamen boşaldı. Konum attım, hemen gelip aracı aldılar. Önce telefonda net fiyat verdiler, onayladıktan sonra işleme başladılar. Gerçekten tek elden çözdüler.'
  }
];

const STEPS = [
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

const featuredServices = services.slice(0, 2);
const regularServices = services.slice(2);

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${biz.domain}/#website`,
      url: `${biz.domain}/`,
      name: biz.brandName,
      inLanguage: 'tr-TR'
    },
    {
      '@type': 'AutomotiveBusiness',
      '@id': `${biz.domain}/#business`,
      name: biz.brandName,
      url: `${biz.domain}/`,
      telephone: biz.phoneHref,
      email: biz.email,
      image: `${biz.domain}/images/hero-gece-yolyardim.webp`,
      hasMap: biz.address.mapsUrl,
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
      areaServed: {
        '@type': 'City',
        name: 'İstanbul'
      },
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
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]
};

const html = `${renderHead({
  title: 'İstanbul Yol Yardım 7/24 | Gece Açık Oto Servis & Tamir',
  description: 'İstanbul’un 39 ilçesinde 7/24 yerinde yol yardım ve gece açık oto tamirhane. Yolda kalan aracınızı alıp kendi servisimizde gece vakti bile tamir edip teslim ediyoruz.',
  canonical: `${biz.domain}/`,
  heroDesktop: '/images/hero-gece-yolyardim.webp',
  heroMobile: '/images/hero-gece-yolyardim-m.webp',
  schemaJson: JSON.stringify(schema)
})}
<body data-theme="${biz.themeId}">
${renderHeader(null)}

<main id="main-content">
  <!-- 1. AYDINLIK, GERÇEKÇİ HERO (Zero text on photo, zero top-bar, zero above-H1 badge) -->
  <section id="ust" class="hero-clean">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1>İstanbul 7/24 <span class="accent">Yol Yardım</span> ve Gece Açık Oto Servis</h1>
        <p class="hero-lead">Yolda kalan aracınıza yerinde anında müdahale ediyor; yürümeyen araçları İstanbul’un her yerinden alıp <strong>7/24 açık kendi tamirhanemizde gece vakti bile onarıp teslim ediyoruz.</strong></p>

        <ul class="hero-points">
          <li>${ICONS.check}<span>7/24 açık oto tamirhane, gece dahil teslim</span></li>
          <li>${ICONS.check}<span>Yerinde akü takviye, lastik ve elektrik desteği</span></li>
          <li>${ICONS.check}<span>Anadolu ve Avrupa Yakası 39 ilçe tek muhatap</span></li>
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
            <source media="(max-width: 768px)" srcset="/images/hero-gece-yolyardim-m.webp">
            <img src="/images/hero-gece-yolyardim.webp" alt="İstanbul 7/24 gece yol yardım ve nöbetçi oto servis çekim operasyonu" width="720" height="960" fetchpriority="high" loading="eager" decoding="async">
          </picture>
        </div>
        <figcaption class="hero-photo-caption">
          <span>İstanbul geneli 7/24 gece-gündüz yol yardım ve servise alım</span>
          <strong>Ekip &amp; Tamirhane Açık</strong>
        </figcaption>
      </figure>
    </div>
  </section>

  <!-- 2. İKİ MODEL FARKI: YERİNDE MÜDAHALE vs 7/24 AÇIK TAMİRHANE -->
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
          <a href="tel:${biz.phoneHref}" class="model-link" data-call-placement="dual_yerinde">
            <span>Yerinde mobil ekip çağır</span>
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
          <a href="tel:${biz.phoneHref}" class="model-link" data-call-placement="dual_tamirhane">
            <span>7/24 nöbetçi servise çekim iste</span>
            ${ICONS.arrow}
          </a>
        </article>
      </div>
    </div>
  </section>

  <!-- 3. HİZMETLERİMİZ (Fotoğrafların üzerinde HİÇ yazı/etiket yok!) -->
  <section id="hizmetler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>7/24 Yol Yardım ve Tamirhane Hizmetlerimiz</h2>
        <p>İstanbul’un iki yakasında yolda kalan tüm binek ve hafif ticari araçlar için yerinde müdahale, güvenli çekim ve kesintisiz servis onarımı.</p>
      </div>

      <div class="services-featured-grid">
        ${featuredServices.map(s => `
        <article id="svc-${s.slug}" class="service-card service-card-flagship">
          <div class="service-media">
            <img src="${s.image}" alt="${s.title} - ${biz.brandName}" width="640" height="480" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <span class="service-cat">${s.badge}</span>
            <h3>${s.title}</h3>
            <p>${s.shortDesc}</p>
            <ul class="service-feats">
              ${s.features.map(f => `<li>${ICONS.check}<span>${f}</span></li>`).join('')}
            </ul>
            <a href="tel:${biz.phoneHref}" class="service-link" data-call-placement="svc_${s.slug}">
              <span>Hemen destek al</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`).join('')}
      </div>

      <div class="services-grid">
        ${regularServices.map(s => `
        <article id="svc-${s.slug}" class="service-card">
          <div class="service-media">
            <img src="${s.image}" alt="${s.title} - ${biz.brandName}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="service-body">
            <span class="service-cat">${s.badge}</span>
            <h3>${s.title}</h3>
            <p>${s.shortDesc}</p>
            <ul class="service-feats">
              ${s.features.map(f => `<li>${ICONS.check}<span>${f}</span></li>`).join('')}
            </ul>
            <a href="tel:${biz.phoneHref}" class="service-link" data-call-placement="svc_${s.slug}">
              <span>Ekip yönlendir</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 4. NASIL ÇALIŞIYORUZ (Sade, Temiz 4 Adımlı Süreç) -->
  <section id="nasil-calisir" class="section section-tint">
    <div class="container">
      <div class="section-head">
        <h2>4 Adımda Yoldan Teslime Süreç</h2>
        <p>Hem yol yardım hem tamirhane tek ekip olduğu için çekici ayrı, usta ayrı arama derdi ortadan kalkar.</p>
      </div>

      <ol class="steps-timeline">
        ${STEPS.map(st => `
        <li class="step-item">
          <span class="step-circle">${st.num}</span>
          <h3>${st.title}</h3>
          <p>${st.desc}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <!-- 5. İSTANBUL HİZMET BÖLGELERİMİZ (6 Kart + Tümünü Göster Toggle, 0 Filtre Butonu) -->
  <section id="bolgeler" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Anadolu, Avrupa, TEM ve Kuzey Marmara’da 7/24 Aktifiz</h2>
        <p>Nerede yolda kalırsanız kalın; şehir içi caddelerden otoyol gişelerine kadar tüm İstanbul’a yol yardım ve servise alım ekibi yönlendiriyoruz.</p>
      </div>

      <div class="regions-grid">
        ${regions.map((r, idx) => `
        <article id="reg-${r.slug}" class="region-card ${idx >= 6 ? 'is-extra is-hidden' : ''}">
          <div class="region-top">
            <div class="region-pin-wrap">
              <span class="region-icon">${ICONS.pin}</span>
              <div class="region-titles">
                <h3>${r.name} Yol Yardım</h3>
                <span class="region-side">${r.side}</span>
              </div>
            </div>
            <span class="status-pill">7/24 Aktif</span>
          </div>
          <p class="region-arteries">${r.arteries}</p>
          <a href="tel:${biz.phoneHref}" class="region-foot" data-call-placement="bolge_karti_${r.slug}">
            <span>${r.name} ekip çağır</span>
            ${ICONS.arrow}
          </a>
        </article>`).join('')}
      </div>

      <div class="regions-toggle-wrap">
        <button type="button" id="toggle-regions-btn" class="btn-outline-slate">
          <span>Tüm İstanbul Bölgelerini Göster (${regions.length} Bölge)</span>
          ${ICONS.chevron}
        </button>
      </div>
    </div>
  </section>

  <!-- 6. NEDEN İSTANBUL YOL YARDIM? (Koyu Kurumsal Editoryal Bölüm — AI Glow Yok) -->
  <section id="neden-biz" class="section section-dark">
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
  </section>

  <!-- 7. GERÇEK SAHA OPERASYONLARI (Fotoğraf Üzerinde HİÇ Yazı Yok — Açıklama Fotoğrafın Altında) -->
  <section id="galeri" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Sahadan Gerçek Yol Yardım ve Kurtarma Kareleri</h2>
        <p>İstanbul’un farklı noktalarındaki gerçek yükleme, otoyol tahliye ve servise nakil operasyonlarımız. Büyütmek için fotoğraflara tıklayabilirsiniz.</p>
      </div>

      <div class="gallery-grid">
        ${GALLERY.map(g => `
        <figure class="gallery-card">
          <button type="button" class="gallery-item" data-full="${g.img}" data-cap="${g.cap}" aria-label="${g.cap} büyüt">
            <img src="${g.img}" alt="${g.cap}" width="640" height="480" loading="lazy" decoding="async">
          </button>
          <figcaption class="gallery-caption-bar">
            <span class="gallery-cat">${g.tag}</span>
            <p>${g.cap}</p>
          </figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>

  <!-- 8. SÜRÜCÜ DENEYİMLERİ -->
  <section class="section section-tint">
    <div class="container">
      <div class="section-head">
        <h2>Yolda Kalıp Aynı Gece Yola Devam Eden Sürücüler</h2>
        <p>İstanbul’un farklı ilçelerinden 7/24 yol yardım ve açık oto tamirhane hizmeti alan sürücü geri bildirimleri.</p>
      </div>

      <div class="reviews-grid">
        ${REVIEWS.map(rv => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 üzerinden 5 yıldız">${ICONS.star.repeat(5)}</div>
          <p class="review-text">“${rv.text}”</p>
          <div class="review-author">
            <strong>${rv.name}</strong>
            <span>${rv.area}</span>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 9. SÜRÜCÜ REHBERİ / BLOG ÖNİZLEME (Fotoğraf Üzerinde HİÇ Yazı Yok) -->
  <section id="rehber" class="section section-white">
    <div class="container">
      <div class="section-head">
        <h2>Sürücü Rehberi: Arıza Anında Bilmeniz Gerekenler</h2>
        <p>Motor harareti, akü ve marş ayrımı ile gece yol yardım süreçleri hakkında pratik bilgiler.</p>
      </div>

      <div class="blog-grid">
        ${blog.map(b => `
        <article class="blog-card">
          <div class="blog-thumb">
            <img src="${b.image}" alt="${b.title}" width="640" height="400" loading="lazy" decoding="async">
          </div>
          <div class="blog-body">
            <div class="blog-meta"><span>${b.category}</span> &middot; <span>${b.readTime}</span></div>
            <h3>${b.title}</h3>
            <p>${b.excerpt}</p>
            <a href="tel:${biz.phoneHref}" class="blog-cta-link" data-call-placement="blog_${b.slug}">
              <span>Ustaya danış</span>
              ${ICONS.arrow}
            </a>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 10. SIKÇA SORULAN SORULAR (2 Sütun: Sol Akordiyon, Sağ Nöbetçi Destek Kutusu) -->
  <section id="sss" class="section section-tint">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-main">
          <div class="section-head">
            <h2>Sıkça Sorulan Sorular</h2>
            <p>7/24 yol yardım, gece tamirhane teslimatı ve tüm İstanbul hizmet kapsamımız hakkında en çok sorulanlar.</p>
          </div>

          <div class="faq-list">
            ${FAQS.map((f, i) => `
            <div class="faq-item ${i === 0 ? 'open' : ''}">
              <button type="button" class="faq-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
                <span>${f.q}</span>
                <span class="faq-chev">${ICONS.chevron}</span>
              </button>
              <div class="faq-ans">${f.a}</div>
            </div>`).join('')}
          </div>
        </div>

        <aside class="faq-aside" aria-label="7/24 Nöbetçi Destek">
          <div class="faq-support-card">
            <span class="support-kicker">7/24 Nöbetçi Usta Hattı</span>
            <h3>Arızanızı Telefonda Hızlıca Netleştirelim</h3>
            <p>Aracınızın belirtisini anlatın; yerinde akü/lastik ekibi mi yoksa 7/24 açık tamirhanemize çekim mi gerektiğini şeffaf fiyatla hemen bildirelim.</p>
            <div class="support-actions">
              <a href="tel:${biz.phoneHref}" class="btn-cta-call btn-block" data-call-placement="faq_aside_call">
                ${ICONS.phone}
                <span>${biz.phoneDisplay}</span>
              </a>
              <button type="button" class="btn-cta-wa btn-block btn-send-location" data-region="İstanbul">
                ${ICONS.whatsapp}
                <span>WhatsApp Konum Gönder</span>
              </button>
            </div>
            <p class="support-note">${ICONS.shield}<span>Onayınız olmadan hiçbir parça değişimi veya onarım başlatılmaz.</span></p>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <!-- 11. İLETİŞİM & LAZY HARİTA -->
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
                <a href="${biz.address.mapsUrl}" target="_blank" rel="noopener noreferrer">${biz.address.full}</a>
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
          <iframe src="${biz.address.mapsEmbed}" title="${biz.legalEntity} Merkez Servis Konumu" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </div>
    </div>
  </section>
</main>

<div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Fotoğraf Önizleme">
  <button type="button" id="lightbox-close" class="lightbox-close" aria-label="Kapat">&times;</button>
  <div class="lightbox-inner">
    <img id="lightbox-img" src="" alt="">
    <div id="lightbox-caption" class="lightbox-caption"></div>
  </div>
</div>

${renderFooter()}
${renderStickyActions('İstanbul')}
`;

const outPath = path.join(__dirname, '..', 'index.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated index.html successfully:', outPath, `(${Buffer.byteLength(html)} bytes)`);

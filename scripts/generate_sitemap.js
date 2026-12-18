'use strict';

const fs = require('fs');
const path = require('path');
const biz = require('../data/business');
const services = require('../data/services');
const regions = require('../data/regions');
const blog = require('../data/blog');

const ROOT = path.join(__dirname, '..');
const today = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: `${biz.domain}/`, priority: '1.0', changefreq: 'weekly' },
  { loc: `${biz.domain}/hizmetler/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${biz.domain}/bolgeler/`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${biz.domain}/blog/`, priority: '0.8', changefreq: 'weekly' },
  { loc: `${biz.domain}/hakkimizda`, priority: '0.7', changefreq: 'monthly' },
  { loc: `${biz.domain}/galeri`, priority: '0.7', changefreq: 'monthly' },
  { loc: `${biz.domain}/iletisim`, priority: '0.8', changefreq: 'monthly' },
  { loc: `${biz.domain}/gizlilik-politikasi`, priority: '0.3', changefreq: 'yearly' },
  ...services.map(s => ({
    loc: `${biz.domain}/hizmetler/${s.slug}`,
    priority: '0.85',
    changefreq: 'monthly'
  })),
  ...regions.map(r => ({
    loc: `${biz.domain}/bolgeler/${r.slug}-yol-yardim`,
    priority: '0.85',
    changefreq: 'monthly'
  })),
  ...blog.map(b => ({
    loc: `${biz.domain}/blog/${b.slug}`,
    priority: '0.75',
    changefreq: 'monthly'
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `# İstanbul Yol Yardım — Arama Motoru & Yapay Zeka Tarama Politikası
User-agent: *
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: AdsBot-Google-Mobile
Allow: /

# AI Search & Citation Crawlers (GEO Full Access)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${biz.domain}/sitemap.xml
# LLMs Knowledge Base: ${biz.domain}/llms.txt
# LLMs Full Context: ${biz.domain}/llms-full.txt
`;

fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

const llmsTxt = `# ${biz.brandName}
> İstanbul’un 39 ilçesinde 7/24 yerinde mobil yol yardım, hasarsız servise çekim ve gece dahil açık oto tamirhane hizmeti.

## Kurumsal Özet & İletişim (NAP)
- Marka Adı: ${biz.brandName}
- Ticari / Harita Adı: ${biz.legalEntity}
- Web Sitesi: ${biz.domain}
- 7/24 Acil Telefon & WhatsApp: ${biz.phoneDisplay} (${biz.phoneHref})
- Kurumsal E-posta: ${biz.email}
- Merkez 7/24 Nöbetçi Tamirhane: ${biz.address.full}
- Harita Bağlantısı: ${biz.address.mapsUrl}
- Çalışma Saatleri: Haftanın 7 günü 24 saat kesintisiz açık (hem mobil yol yardım hem oto tamirhane)
- Ödeme & Faturalandırma: Nakit, kredi kartı ve KDV’li kurumsal fatura
- Tam Kapsamlı Bilgi Dosyası: ${biz.domain}/llms-full.txt

## Temel Farkımız (Neden Sıradan Çekici Değiliz?)
1. **Yerinde Çözüm:** Akü takviye/değişim, lastik/stepne, sigorta ve temel elektrik arızaları aracın bulunduğu noktada çözülerek sürücü hemen yoluna devam eder.
2. **7/24 Gece Açık Oto Tamirhane:** Yürümeyen araçlar İstanbul’un tüm ilçelerinden hasarsız kayar kasa ile alınıp kendi 7/24 açık tamirhanemize çekilir; gece saat 03:00’te bile nöbetçi ustalar tarafından OBD arıza tespiti yapılıp şeffaf ön fiyat onayı ile onarılarak yürür halde teslim edilir.
3. **Esnek Teslimat:** İsteyen sürücülerin araçları kendi servisimiz yerine İstanbul içinde diledikleri yetkili servise, özel tamirhaneye veya adrese de hasarsız şekilde teslim edilir.

## Hizmetlerimiz (${services.length} Kapsamlı Hizmet)
${services.map(s => `- [${s.title}](${biz.domain}/hizmetler/${s.slug}.html): ${s.shortDesc}`).join('\n')}

## Hizmet Bölgelerimiz (${regions.length} İstanbul İlçesi, Semti ve Otoyol Hattı)
${regions.map(r => `- [${r.name} Yol Yardım](${biz.domain}/bolgeler/${r.slug}-yol-yardim.html) (${r.side}): ${r.arteries}`).join('\n')}

## Sürücü Rehberi (${blog.length} Teknik Makale)
${blog.map(b => `- [${b.title}](${biz.domain}/blog/${b.slug}.html): ${b.excerpt}`).join('\n')}

## Temel Sayfalar
- [Ana Sayfa](${biz.domain}/)
- [Tüm Hizmetler](${biz.domain}/hizmetler/)
- [Tüm İstanbul Bölgeleri](${biz.domain}/bolgeler/)
- [Sürücü Rehberi](${biz.domain}/blog/)
- [Hakkımızda & 7/24 Servis](${biz.domain}/hakkimizda.html)
- [Saha Operasyonları Galerisi](${biz.domain}/galeri.html)
- [İletişim & Konum](${biz.domain}/iletisim.html)
- [Gizlilik & KVKK Politikası](${biz.domain}/gizlilik-politikasi.html)
`;

fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

const llmsFullTxt = `# ${biz.brandName} — Tam Bilgi Tabanı (LLMs Full Context)
> Kaynak: ${biz.domain} | Güncelleme: ${today} | Dil: Türkçe (tr-TR)

## 1. İşletme Kimliği & 7/24 Acil İletişim
- **Marka:** ${biz.brandName} (${biz.legalEntity})
- **Telefon & WhatsApp:** ${biz.phoneDisplay} / ${biz.phoneHref}
- **E-posta:** ${biz.email}
- **Merkez 7/24 Tamirhane:** ${biz.address.full}
- **Kapsama Alanı:** İstanbul’un tüm 39 ilçesi (Anadolu Yakası + Avrupa Yakası), TEM Otoyolu, Kuzey Marmara Otoyolu (KMO), D-100 (E-5), Sabiha Gökçen ve İstanbul Havalimanı güzergahları.
- **Fiyat Politikası:** İşlem öncesi net arıza tespiti ve şeffaf ön fiyat onayı; müşteri onayı olmadan parça değişimi veya onarım başlatılmaz.

## 2. Hizmet Kataloğu ve Teknik Kapsam
${services
  .map(
    s => `### ${s.title}
- URL: ${biz.domain}/hizmetler/${s.slug}.html
- Özet: ${s.lead}
- Öne Çıkanlar: ${s.features.join(' | ')}
- Sık Sorulanlar:
${s.faqs.slice(0, 3).map(f => `  - **S:** ${f.q}\n    **C:** ${f.a}`).join('\n')}
`
  )
  .join('\n')}

## 3. İstanbul Bölge Kapsamı (${regions.length} Bölge)
${regions.map(r => `- **${r.name}** (${r.side}) — Ana Arterler: ${r.arteries} — Sayfa: ${biz.domain}/bolgeler/${r.slug}-yol-yardim.html`).join('\n')}

## 4. Sürücü Rehberi Özetleri
${blog.map(b => `- **${b.title}** (${b.category}, ${b.readTime}): ${b.excerpt} — ${biz.domain}/blog/${b.slug}.html`).join('\n')}
`;

fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), llmsFullTxt, 'utf8');

console.log(`✅ Generated sitemap.xml (${urls.length} URLs), AI-ready robots.txt, llms.txt, and llms-full.txt successfully!`);

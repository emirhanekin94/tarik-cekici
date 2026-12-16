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
  { loc: `${biz.domain}/hakkimizda.html`, priority: '0.7', changefreq: 'monthly' },
  { loc: `${biz.domain}/galeri.html`, priority: '0.7', changefreq: 'monthly' },
  { loc: `${biz.domain}/iletisim.html`, priority: '0.8', changefreq: 'monthly' },
  { loc: `${biz.domain}/gizlilik-politikasi.html`, priority: '0.3', changefreq: 'yearly' },
  ...services.map(s => ({
    loc: `${biz.domain}/hizmetler/${s.slug}.html`,
    priority: '0.85',
    changefreq: 'monthly'
  })),
  ...regions.map(r => ({
    loc: `${biz.domain}/bolgeler/${r.slug}-yol-yardim.html`,
    priority: '0.85',
    changefreq: 'monthly'
  })),
  ...blog.map(b => ({
    loc: `${biz.domain}/blog/${b.slug}.html`,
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

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${biz.domain}/sitemap.xml
`;

fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

const llmsTxt = `# ${biz.brandName}
> İstanbul’un 39 ilçesinde 7/24 yerinde yol yardım, hasarsız servise çekim ve gece dahil açık oto tamirhane hizmeti.

## İletişim & İşletme Bilgileri
- Marka: ${biz.brandName} (${biz.legalEntity})
- Web: ${biz.domain}
- 7/24 Acil Telefon & WhatsApp: ${biz.phoneDisplay} (${biz.phoneHref})
- E-posta: ${biz.email}
- Merkez 7/24 Tamirhane Adresi: ${biz.address.full}
- Çalışma Saatleri: 7 Gün 24 Saat Kesintisiz Açık (Yol Yardım + Oto Tamirhane)

## Temel Farkımız
- Yerinde çözülebilen arızalarda (akü takviye/değişim, lastik/stepne, temel elektrik) doğrudan araç başında müdahale.
- Yürümeyen araçları İstanbul’un tüm ilçelerinden alıp kendi 7/24 açık oto tamirhanemizde gece saatlerinde dahi onarıp yürür halde teslim etme (isteyen sürücüler için dilediği başka adrese çekim).

## Hizmetlerimiz
${services.map(s => `- ${s.title}: ${biz.domain}/hizmetler/${s.slug}.html`).join('\n')}

## Hizmet Bölgelerimiz (${regions.length} İstanbul Bölgesi)
${regions.map(r => `- ${r.name} (${r.side}): ${biz.domain}/bolgeler/${r.slug}-yol-yardim.html`).join('\n')}

## Sürücü Rehberi
${blog.map(b => `- ${b.title}: ${biz.domain}/blog/${b.slug}.html`).join('\n')}
`;

fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

console.log(`✅ Generated sitemap.xml (${urls.length} URLs), robots.txt, and llms.txt successfully!`);

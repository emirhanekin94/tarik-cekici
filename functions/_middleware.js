// Getpin Ads Guard v7.0 — Server-Side (Edge) Ghost Click Shield for İstanbul Yol Yardım (istanbulacilyolyardim.com)
// Runs on Cloudflare Pages Edge: intercepts ONLY paid (?gclid/wbraid/gbraid) HTML requests; fail-open (750ms)!

const EDGE_ENDPOINT = 'https://getpin-ads-guard.getpindijital.workers.dev/api/edge-hit';
const SITE_ID = 'istanbul-yolyardim';
const STATIC_EXT_RE = /\.(?:css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|xml|txt|json|webmanifest|map|pdf|mp4|webm)$/i;

export async function onRequest(context) {
  const { request, env } = context;
  try {
    if (request.method !== 'GET') return context.next();

    const url = new URL(request.url);
    if (STATIC_EXT_RE.test(url.pathname)) return context.next();

    const gclid = url.searchParams.get('gclid') || '';
    const wbraid = url.searchParams.get('wbraid') || '';
    const gbraid = url.searchParams.get('gbraid') || '';
    if (!gclid && !wbraid && !gbraid) return context.next();

    const secret = String(env?.EDGE_SHIELD_SECRET || '').trim();
    if (!secret) return context.next();

    const cf = request.cf || {};
    const payload = {
      site: SITE_ID,
      ip: request.headers.get('cf-connecting-ip') || '',
      ua: request.headers.get('user-agent') || '',
      country: cf.country || request.headers.get('cf-ipcountry') || '',
      city: cf.city || '',
      region: cf.region || '',
      asn: Number(cf.asn || 0),
      asOrg: cf.asOrganization || '',
      path: url.pathname,
      gclid,
      wbraid,
      gbraid,
      term: url.searchParams.get('utm_term') || ''
    };

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 750);
    try {
      const resp = await fetch(EDGE_ENDPOINT, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-edge-secret': secret
        },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.block && data.blockHtml) {
          return new Response(data.blockHtml, {
            status: 403,
            headers: {
              'content-type': 'text/html; charset=utf-8',
              'cache-control': 'no-store, no-cache, must-revalidate',
              'x-robots-tag': 'noindex, nofollow, noarchive'
            }
          });
        }
      }
    } catch {
      clearTimeout(timer);
    }
  } catch {
    // Fail-open: never block normal site rendering
  }

  return context.next();
}

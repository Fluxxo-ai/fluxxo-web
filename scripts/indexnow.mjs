// Envía a IndexNow (Bing, Yandex, Seznam, Naver...) las URLs que han cambiado en cada despliegue.
// Se ejecuta en Netlify después de "npm run build" (ver netlify.toml). Nunca hace fallar el build.
//
// - Solo actúa en producción (CONTEXT=production en Netlify).
// - Compara el commit desplegado con el anterior (CACHED_COMMIT_REF..COMMIT_REF) y traduce
//   los archivos cambiados a URLs del sitemap. Si no puede compararlos, envía todas las URLs.
// - Prueba local sin enviar nada: INDEXNOW_DRY_RUN=1 CONTEXT=production node scripts/indexnow.mjs

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const HOST = 'fluxxoai.com';
const SITE = `https://${HOST}`;
const KEY = '63b0919c0fc02ebbbb5ebb802b988f69';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const DIST = 'dist';
const DRY_RUN = process.env.INDEXNOW_DRY_RUN === '1';

const log = (msg) => console.log(`[indexnow] ${msg}`);

function sitemapUrls() {
  const files = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  const urls = [];
  for (const f of files) {
    const xml = readFileSync(`${DIST}/${f}`, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1].trim());
  }
  return urls;
}

function changedFiles() {
  const from = process.env.CACHED_COMMIT_REF;
  const to = process.env.COMMIT_REF;
  if (!from || !to) return null;
  if (from === to) return [];
  try {
    return execSync(`git diff --name-only ${from} ${to}`, { encoding: 'utf8' })
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  } catch {
    return null;
  }
}

// Traduce archivos del repositorio a rutas de la web. Devuelve '*' si afecta a todas las páginas.
function pathsFor(file) {
  let m;
  if ((m = file.match(/^src\/content\/blog\/(.+)\.mdx?$/))) return [`/blog/${m[1]}/`, '/blog/'];
  if ((m = file.match(/^public\/blog\/(.+)\.(jpg|jpeg|png|webp)$/))) return [`/blog/${m[1]}/`];
  if (file.startsWith('src/pages/blog/')) return ['/blog/*'];
  if ((m = file.match(/^src\/pages\/(.+)\.astro$/))) {
    const route = m[1].replace(/(^|\/)index$/, '');
    if (route.includes('[') || route.split('/').some((p) => p.startsWith('_'))) return [];
    return [route ? `/${route}/` : '/'];
  }
  if (/^src\/(components|layouts|styles)\//.test(file)) return ['*'];
  if (/^public\/logos\//.test(file)) return ['/'];
  return [];
}

async function main() {
  if (process.env.CONTEXT !== 'production') {
    log(`se omite (CONTEXT=${process.env.CONTEXT || 'local'})`);
    return;
  }
  if (!existsSync(`${DIST}/${KEY}.txt`)) {
    log('no se encuentra el archivo de clave en dist/, se omite');
    return;
  }
  const all = sitemapUrls();
  const files = changedFiles();
  let urls;
  if (files === null) {
    log('no se pudo comparar con el despliegue anterior: se envían todas las URLs del sitemap');
    urls = all;
  } else {
    const paths = new Set(files.flatMap(pathsFor));
    if (paths.has('*')) urls = all;
    else
      urls = all.filter((u) => {
        const p = u.replace(SITE, '') || '/';
        return paths.has(p) || (paths.has('/blog/*') && p.startsWith('/blog/'));
      });
  }
  if (!urls.length) {
    log('no hay URLs cambiadas que enviar');
    return;
  }
  log(`${urls.length} URL(s): ${urls.join(', ')}`);
  if (DRY_RUN) {
    log('modo prueba: no se envía nada');
    return;
  }
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls.slice(0, 10000) }),
  });
  log(`respuesta de IndexNow: ${res.status}`);
}

main().catch((e) => log(`error (no afecta al despliegue): ${e.message}`));

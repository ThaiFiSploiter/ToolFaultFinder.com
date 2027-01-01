// Adds <image:image> entries to the built sitemap for every fault-entry page
// that has an og:image — a free second channel (Google Images) for
// illustrations that already exist on every entry but were never
// discoverable outside the HTML <meta> tag. The `image` XML namespace is
// already declared by @astrojs/sitemap's underlying `sitemap` package, so
// this only needs to inject the per-URL elements, not the namespace.
//
// Runs as a postbuild step, after both `astro build` (HTML + sitemap exist)
// and before pagefind (order doesn't matter to pagefind, which only reads
// HTML). Reads each page's own built HTML rather than re-deriving the
// hashed asset filename, since that hash is an implementation detail of
// Astro's image pipeline and the rendered og:image tag is the one place it's
// already resolved.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('./dist/', import.meta.url).pathname;
const SITEMAP = join(DIST, 'sitemap-0.xml');

if (!existsSync(SITEMAP)) {
  console.error('add-image-sitemap: no dist/sitemap-0.xml, skipping (did the build run?)');
  process.exit(0);
}

let xml = readFileSync(SITEMAP, 'utf8');

const urlBlockRe = /<url><loc>([^<]+)<\/loc>((?:(?!<\/url>).)*)<\/url>/g;
let injected = 0;

xml = xml.replace(urlBlockRe, (whole, loc, rest) => {
  const path = new URL(loc).pathname;
  const htmlPath = join(DIST, path, 'index.html');
  if (!existsSync(htmlPath)) return whole;

  const html = readFileSync(htmlPath, 'utf8');
  const match = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!match) return whole;

  injected++;
  return `<url><loc>${loc}</loc>${rest}<image:image><image:loc>${match[1]}</image:loc></image:image></url>`;
});

writeFileSync(SITEMAP, xml);
console.log(`add-image-sitemap: added <image:image> to ${injected} URLs`);

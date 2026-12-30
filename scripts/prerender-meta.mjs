import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const ROUTES = [
  {
    dir: 'privacy',
    url: 'https://inningshq.sbs/privacy',
    title: 'Privacy Policy & Account Deletion — INNINGS HQ',
    description:
      'How INNINGS HQ collects, protects, uses, and deletes your personal data, including step-by-step in-app and email account deletion instructions.',
  },
  {
    dir: 'contact',
    url: 'https://inningshq.sbs/contact',
    title: 'Contact INNINGS HQ — Support, Business & Privacy Requests',
    description:
      'Contact INNINGS HQ (Ratlam, Madhya Pradesh, India) for app support, tournament inquiries, privacy requests, or account deletion.',
  },
];

function escapeAttr(val) {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

for (const route of ROUTES) {
  let html = baseHtml;
  const t = escapeAttr(route.title);
  const d = escapeAttr(route.description);

  html = html.replace(/<title>.*?<\/title>/s, `<title>${t}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${d}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
    `<link rel="canonical" href="${route.url}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:title" content="${t}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:description" content="${d}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:url" content="${route.url}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="twitter:title" content="${t}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="twitter:description" content="${d}" />`,
  );

  const outDir = path.join(distDir, route.dir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`Generated ${route.dir}/index.html`);
}

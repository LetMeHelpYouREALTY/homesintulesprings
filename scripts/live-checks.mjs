#!/usr/bin/env node
// Crawls every URL in the site's sitemap and checks the rules each production
// ship must keep. Exits 1 when any check fails; warnings never fail the run.
//
//   node scripts/live-checks.mjs                       # production, from live-checks.config.json
//   node scripts/live-checks.mjs --base http://localhost:3000
//   node scripts/live-checks.mjs --json                # machine-readable result
//
// Needs Node 18+ (global fetch). No dependencies.

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CHECKS = {
  status: 'Every sitemap URL returns 200 with no redirect',
  h1: 'Exactly one H1 per page',
  jsonld: 'JSON-LD parses and has no raw "<"',
  rating: 'No AggregateRating or Review markup',
  faq: 'FAQ markup matches text visible on the same page',
  phones: 'Only allowed phone numbers, and the site phone on every page',
  llms: 'llms.txt is plain text with no redirect, and its links return 200',
};
const WARNINGS = {
  title: 'Title is 60 characters or fewer',
  meta: 'Meta description is 160 characters or fewer',
  canonical: 'Canonical URL matches the sitemap URL',
  calendly: 'Calendly links return 200',
};
const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', bull: '•', middot: '·', copy: '©', reg: '®',
  trade: '™', deg: '°', times: '×', rarr: '→', larr: '←', laquo: '«', raquo: '»', frac12: '½',
};

const args = parseArgs(process.argv.slice(2));
const here = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(await readFile(args.config ?? path.join(here, 'live-checks.config.json'), 'utf8'));
const site = new URL(config.site);
const base = args.base ? new URL(args.base) : site;
const userAgent = args.googlebot
  ? 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
  : 'Mozilla/5.0 (compatible; LiveChecks/1.0; +https://github.com/LetMeHelpYouREALTY)';
const allowedPhones = new Set((config.allowedPhones ?? []).map(normalizePhone));
const requiredPhone = config.requiredPhone ? normalizePhone(config.requiredPhone) : null;

const problems = [];
const warnings = [];
const fail = (check, url, detail) => problems.push({ check, url, detail });
const warn = (check, url, detail) => warnings.push({ check, url, detail });

const pageUrls = await collectSitemapUrls(toBase(new URL(config.sitemap ?? '/sitemap.xml', site).href));
const calendlyLinks = new Set();
await pool(pageUrls, args.concurrency ?? 6, checkPage);
if (config.llmsTxt !== false) await checkLlmsTxt();
if (!args.skipExternal) await pool([...calendlyLinks], 4, checkCalendly);
report();

async function checkPage(url) {
  const res = await get(toBase(url));
  if (res.status !== 200) {
    fail('status', url, `HTTP ${res.status}${res.location ? ` -> ${res.location}` : ''}`);
    return;
  }
  const html = res.body;
  const markup = stripNonVisible(html);
  const text = visibleText(markup);
  const squashedText = squash(text);

  const h1Count = (markup.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) fail('h1', url, `${h1Count} H1 tags`);

  for (const raw of jsonLdBlocks(html)) {
    if (raw.includes('<')) fail('jsonld', url, 'JSON-LD contains a raw "<"; escape it as \\u003c');
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      fail('jsonld', url, `JSON-LD does not parse: ${error.message}`);
      continue;
    }
    for (const node of walk(data)) {
      const types = typesOf(node);
      if (types.includes('AggregateRating') || types.includes('Review') || node.aggregateRating || node.review) {
        fail('rating', url, `${types.join('/') || 'node'} carries rating or review markup`);
      }
      if (!types.includes('FAQPage')) continue;
      for (const question of asArray(node.mainEntity)) {
        const name = plain(question?.name ?? '');
        const answer = plain(asArray(question?.acceptedAnswer)[0]?.text ?? '');
        if (!squashedText.includes(squash(name))) fail('faq', url, `question not visible: "${name}"`);
        else if (!squashedText.includes(squash(answer))) fail('faq', url, `answer not visible for: "${name}"`);
      }
    }
  }

  const { phones, placeholders, malformed } = findPhones(text, html);
  for (const phone of phones) {
    if (!allowedPhones.has(phone)) fail('phones', url, `phone not on the allow-list: ${phone}`);
  }
  for (const placeholder of placeholders) fail('phones', url, `placeholder phone: ${placeholder}`);
  for (const href of malformed) fail('phones', url, `malformed tel: link: ${href}`);
  if (requiredPhone && !phones.has(requiredPhone)) fail('phones', url, `site phone ${requiredPhone} is missing`);

  const title = plain(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  if ([...title].length > 60) warn('title', url, `${[...title].length} chars: ${title}`);
  const meta = tagAttributes(html, 'meta').find((a) => a.name?.toLowerCase() === 'description');
  const description = plain(meta?.content ?? '');
  if ([...description].length > 160) warn('meta', url, `${[...description].length} chars`);
  const canonical = tagAttributes(html, 'link').find((a) => a.rel?.toLowerCase() === 'canonical')?.href;
  if (!canonical) warn('canonical', url, 'no canonical link');
  else if (trimSlash(canonical) !== trimSlash(url)) warn('canonical', url, `canonical is ${canonical}`);

  for (const a of tagAttributes(html, 'a')) {
    if (a.href && /^https:\/\/calendly\.com\//i.test(a.href)) calendlyLinks.add(decodeEntities(a.href));
  }
}

async function checkLlmsTxt() {
  const url = new URL('/llms.txt', site).href;
  const res = await get(toBase(url));
  if (res.status !== 200) {
    fail('llms', url, `HTTP ${res.status}${res.location ? ` -> ${res.location}` : ''}`);
    return;
  }
  if (!/^text\/plain/i.test(res.contentType ?? '')) fail('llms', url, `content-type is ${res.contentType}`);
  if (/<html|<!doctype/i.test(res.body)) fail('llms', url, 'body looks like HTML');
  const links = new Set();
  for (const match of res.body.matchAll(/https?:\/\/[^\s)<>"']+/g)) {
    const link = new URL(match[0].replace(/[.,;:]+$/, ''));
    if (sameSite(link)) links.add(link.href);
  }
  await pool([...links], 6, async (link) => {
    const linkRes = await get(toBase(link));
    if (linkRes.status !== 200) {
      fail('llms', url, `${link} returns ${linkRes.status}${linkRes.location ? ` -> ${linkRes.location}` : ''}`);
    }
  });
}

async function checkCalendly(link) {
  const res = await get(link, 'follow');
  if (res.status !== 200) warn('calendly', link, `HTTP ${res.status}`);
}

async function collectSitemapUrls(sitemapUrl, seen = new Set()) {
  if (seen.has(sitemapUrl)) return [];
  seen.add(sitemapUrl);
  const res = await get(sitemapUrl);
  if (res.status !== 200) {
    fail('status', sitemapUrl, `sitemap returns HTTP ${res.status}`);
    return [];
  }
  const locs = [...res.body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => decodeEntities(m[1]));
  if (/<sitemapindex[\s>]/i.test(res.body)) {
    const nested = [];
    for (const loc of locs) nested.push(...(await collectSitemapUrls(toBase(loc), seen)));
    return [...new Set(nested)];
  }
  return [...new Set(locs.filter((loc) => !/\.(xml|txt|pdf|jpe?g|png|webp|gif|svg)$/i.test(new URL(loc).pathname)))];
}

async function get(url, redirect = 'manual') {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const res = await fetch(url, {
        redirect,
        headers: { 'user-agent': userAgent, accept: 'text/html,application/xhtml+xml,text/plain,*/*' },
        signal: AbortSignal.timeout(30_000),
      });
      if (res.status >= 500 && attempt < 2) throw new Error(`HTTP ${res.status}`);
      return {
        status: res.status,
        location: res.headers.get('location'),
        contentType: res.headers.get('content-type'),
        body: await res.text(),
      };
    } catch (error) {
      if (attempt >= 2) return { status: `error (${error.message})`, location: null, contentType: null, body: '' };
      await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
    }
  }
}

function toBase(url) {
  const parsed = new URL(url);
  if (!sameSite(parsed)) return url;
  return new URL(parsed.pathname + parsed.search, base).href;
}

function sameSite(url) {
  return url.hostname.replace(/^www\./, '') === site.hostname.replace(/^www\./, '');
}

function findPhones(text, html) {
  const phones = new Set();
  const placeholders = new Set();
  const malformed = new Set();
  for (const m of text.matchAll(/(?:\+?1[\s.-]?)?\(?\b(\d{3})\)?[\s.-]?(\d{3})[\s.-](\d{4})\b/g)) {
    phones.add(`${m[1]}-${m[2]}-${m[3]}`);
  }
  for (const m of text.matchAll(/\(?\b(?:\d{3}|X{3})\)?[\s.-]?X{3}[\s.-]?X{4}\b/gi)) placeholders.add(m[0]);
  for (const a of tagAttributes(html, 'a')) {
    if (!a.href?.toLowerCase().startsWith('tel:')) continue;
    const href = decodeEntities(a.href);
    if (/x{3}/i.test(href)) {
      placeholders.add(href);
      continue;
    }
    const phone = normalizePhone(href);
    if (phone) phones.add(phone);
    else malformed.add(href);
  }
  return { phones, placeholders, malformed };
}

function normalizePhone(value) {
  let digits = String(value).replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  return digits.length === 10 ? `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}` : null;
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script\b[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => m[1],
  );
}

function stripNonVisible(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ');
}

function visibleText(markup) {
  return decodeEntities(markup.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function plain(value) {
  return decodeEntities(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

// Tags inside visible text can split or join words, so parity compares text with all whitespace removed.
function squash(value) {
  return value.replace(/\s+/g, '');
}

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z][a-z0-9]*);/gi, (entity, name) => NAMED_ENTITIES[name.toLowerCase()] ?? entity)
    .replace(/\u00a0/g, ' ');
}

function tagAttributes(html, tag) {
  const result = [];
  for (const m of html.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'gi'))) {
    const attributes = {};
    for (const a of m[1].matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
      attributes[a[1].toLowerCase()] = a[3] ?? a[4] ?? a[5];
    }
    result.push(attributes);
  }
  return result;
}

function* walk(node) {
  if (Array.isArray(node)) {
    for (const item of node) yield* walk(item);
  } else if (node && typeof node === 'object') {
    yield node;
    for (const value of Object.values(node)) yield* walk(value);
  }
}

function typesOf(node) {
  return asArray(node['@type']).map(String);
}

function asArray(value) {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

function trimSlash(value) {
  return value.replace(/\/+$/, '');
}

async function pool(items, size, worker) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(size, queue.length) }, async () => {
      while (queue.length) await worker(queue.shift());
    }),
  );
}

function parseArgs(argv) {
  const parsed = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--base') parsed.base = argv[++i];
    else if (arg === '--config') parsed.config = argv[++i];
    else if (arg === '--concurrency') parsed.concurrency = Number(argv[++i]);
    else if (arg === '--json') parsed.json = true;
    else if (arg === '--googlebot') parsed.googlebot = true;
    else if (arg === '--skip-external') parsed.skipExternal = true;
    else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }
  return parsed;
}

function report() {
  const pathOf = (url) => {
    try {
      const parsed = new URL(url);
      return sameSite(parsed) ? parsed.pathname + parsed.search : url;
    } catch {
      return url;
    }
  };
  if (args.json) {
    console.log(JSON.stringify({ site: site.href, base: base.href, pages: pageUrls.length, problems, warnings }, null, 2));
  } else {
    console.log(`Live checks for ${base.href}${base.href !== site.href ? ` (as ${site.href})` : ''}: ${pageUrls.length} sitemap pages`);
    for (const [check, label] of Object.entries(CHECKS)) {
      const hits = problems.filter((p) => p.check === check);
      console.log(`${hits.length ? 'FAIL' : 'PASS'}  ${label}${hits.length ? ` (${hits.length})` : ''}`);
      for (const hit of hits) console.log(`        ${pathOf(hit.url)}: ${hit.detail}`);
    }
    for (const [check, label] of Object.entries(WARNINGS)) {
      const hits = warnings.filter((w) => w.check === check);
      if (!hits.length) continue;
      console.log(`WARN  ${label} (${hits.length})`);
      for (const hit of hits.slice(0, 5)) console.log(`        ${pathOf(hit.url)}: ${hit.detail}`);
      if (hits.length > 5) console.log(`        ...and ${hits.length - 5} more`);
    }
    console.log(problems.length ? `Result: FAIL, ${problems.length} problems` : 'Result: PASS');
  }
  process.exitCode = problems.length ? 1 : 0;
}

// node scripts/check-seo.mjs [目录，默认 dist]：对着构建产物查每一页的收录标记（先 npm run build，几秒钟跑完）。只看产物，不用 nav.js 的判断：
//   canonical：应收录的页面正好一条，等于自己的地址；404 页是 noindex，不带 canonical 和 hreflang，别的页面不能是 noindex；
//   hreflang：dist 里有这一页的语言一种不多、一种不少（含自己），另加一条 x-default（有英文指英文，没有就指中文），
//     指到的页面都在、都应收录，而且对方也指回来；
//   sitemap.xml 和应收录的页面一一对应；robots.txt 指向它。
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, sep } from "node:path";
import { LANGS } from "../src/data/nav.js";

const DIST = process.argv[2] || "dist";
const ROOT = (process.env.SITE_URL || "https://pstack.xiaoxiaodong.ai").replace(/\/$/, "") + (process.env.BASE_PATH || "/").replace(/\/$/, "");
const errors = [];
const err = (where, msg) => errors.push(`${where}：${msg}`);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

// ---------- 读每一页的 <head> ----------
const pages = new Map(); // 地址 → { path, noindex, canonical, alt }
for (const f of readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith(".html"))) {
  const path = "/" + f.split(sep).join("/").replace(/(^|\/)index\.html$/, "$1");
  const head = readFileSync(join(DIST, f), "utf8").split("</head>")[0];
  const links = head.match(/<link\s[^>]*>/g) || [];
  pages.set(ROOT + path, {
    path,
    is404: /\/404(\/|\.html)$/.test(path),
    noindex: (head.match(/<meta\s[^>]*>/g) || []).some((m) => attr(m, "name") === "robots" && /noindex/.test(attr(m, "content"))),
    canonical: links.filter((l) => attr(l, "rel") === "canonical").map((l) => attr(l, "href")),
    alt: links.filter((l) => attr(l, "rel") === "alternate" && attr(l, "hreflang")).map((l) => [attr(l, "hreflang"), attr(l, "href")]),
  });
}
const wanted = [...pages].filter(([, p]) => !p.is404);
if (!wanted.length) err(DIST, "没有页面，先 npm run build");

// ---------- 每一页 ----------
const PREFIXED = LANGS.filter((l) => l.code !== "zh");
for (const [url, p] of pages) {
  if (p.is404) {
    if (!p.noindex) err(p.path, "404 页没有 noindex");
    if (p.canonical.length || p.alt.length) err(p.path, "404 页不该有 canonical / hreflang");
    continue;
  }
  if (p.noindex) err(p.path, "应收录的页面写了 noindex");
  if (p.canonical.length !== 1 || p.canonical[0] !== url) err(p.path, `canonical 应该正好一条、等于 ${url}，现在是 ${p.canonical.join(" ") || "没有"}`);

  const own = PREFIXED.find((l) => p.path.startsWith(`/${l.code}/`));
  const rel = own ? p.path.slice(own.code.length + 1) : p.path;
  const want = new Map(LANGS.map((l) => [l.html, `${ROOT}${l.code === "zh" ? "" : "/" + l.code}${rel}`]).filter(([, u]) => pages.has(u)));
  want.set("x-default", want.get("en") ?? want.get("zh-CN"));
  const got = new Map(p.alt);
  if (got.size !== p.alt.length) err(p.path, "hreflang 有重复的语言");
  for (const [h, u] of want) if (got.get(h) !== u) err(p.path, `hreflang ${h} 应该是 ${u}，现在是 ${got.get(h) ?? "没有"}`);
  for (const [h, u] of got) {
    if (!want.has(h)) err(p.path, `hreflang 多了 ${h}（${u}）`);
    const to = pages.get(u);
    if (!to || to.is404 || to.noindex) err(p.path, `hreflang ${h} 指到的页面不存在或不收录：${u}`);
    else if (!to.alt.some(([, back]) => back === url)) err(p.path, `hreflang ${h} 指到 ${to.path}，那一页没有指回来`);
  }
}

// ---------- 站点地图和 robots.txt ----------
const read = (f) => (existsSync(join(DIST, f)) ? readFileSync(join(DIST, f), "utf8") : (err(f, "没有这个文件"), ""));
const xml = read("sitemap.xml");
const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
if (xml) {
  const set = new Set(locs), want = new Set(wanted.map(([u]) => u));
  if (set.size !== locs.length) err("sitemap.xml", "有重复的地址");
  for (const u of want) if (!set.has(u)) err("sitemap.xml", `少了 ${u}`);
  for (const u of set) if (!want.has(u)) err("sitemap.xml", `多了 ${u}`);
}
const maps = [...read("robots.txt").matchAll(/^Sitemap:\s*(\S+)\s*$/gim)].map((m) => m[1]);
if (maps.length !== 1 || maps[0] !== `${ROOT}/sitemap.xml`) err("robots.txt", `Sitemap 应该正好一行、指向 ${ROOT}/sitemap.xml，现在是 ${maps.join(" ") || "没有"}`);

const max = +(process.env.SEO_MAX || 20);
for (const e of errors.slice(0, max)) console.log(`✗ ${e}`);
if (errors.length > max) console.log(`…还有 ${errors.length - max} 处（SEO_MAX=数字 看更多）`);
console.log(`${errors.length ? "✗" : "✓"} 收录标记：${pages.size} 页，应收录 ${wanted.length}，404 ${pages.size - wanted.length}；站点地图 ${locs.length} 条；${errors.length} 处要改`);
process.exit(errors.length ? 1 : 0);

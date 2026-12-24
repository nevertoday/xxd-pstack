// 构建后处理（最后一步）：把 dist 里应收录的页面写成 dist/sitemap.xml，并在 dist/robots.txt 末尾加上指向它的一行。
// 收不收录看页面自己：写了 noindex 的（404）不进；其余用它自己的 canonical 当地址，没有 canonical 就报错。
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = (process.env.SITE_URL || "https://pstack.xiaoxiaodong.ai").replace(/\/$/, "") + (process.env.BASE_PATH || "/").replace(/\/$/, "");
const urls = [];
for (const f of readdirSync("dist", { recursive: true }).map(String).filter((f) => f.endsWith(".html"))) {
  const head = readFileSync(join("dist", f), "utf8").split("</head>")[0];
  if (/<meta name="robots" content="[^"]*noindex/.test(head)) continue;
  const url = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!url) throw new Error(`dist/${f} 没有 canonical，也没有 noindex`);
  urls.push(url);
}
urls.sort();
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `${readFileSync("public/robots.txt", "utf8").trimEnd()}\n\nSitemap: ${root}/sitemap.xml\n`);
console.log(`✓ 站点地图：${urls.length} 页`);

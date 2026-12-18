const fs = require("fs");
const files = fs.readdirSync("samples").filter(f => f.endsWith(".md"));
for (const f of files) {
  const md = fs.readFileSync("samples/" + f, "utf8");
  const title = md.split("\n")[0].replace(/^#\s*/, "");
  const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="stylesheet" href="../styles.css"></head><body><main class="container doc-page"><a href="/ai-studio/" class="back">← 返回首页</a><pre class="doc">${md.replace(/</g,"&lt;")}</pre></main></body></html>`;
  fs.writeFileSync("samples/" + f.replace(".md", ".html"), html);
  console.log("wrote", f);
}

// Fails the deploy if the published page has a script error, a dead #anchor or a missing GitHub link.
import { readFileSync } from "node:fs";
const html = readFileSync("static/index.html", "utf8");
const bad = [];
for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))
  try { new Function(js); } catch (e) { bad.push(`script: ${e.message}`); }
for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
  if (!html.includes(`id="${id}"`)) bad.push(`no element #${id}`);
for (const url of new Set(html.match(/(?<=href=")https:\/\/github\.com\/[^"]+/g))) {
  // only a 404 fails: rate limits and outages must not block a deploy
  const status = await fetch(url, { method: "HEAD" }).then((r) => r.status, () => 0);
  if (status === 404) bad.push(`404 ${url}`);
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log("page ok");

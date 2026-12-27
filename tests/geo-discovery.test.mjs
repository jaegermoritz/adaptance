import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = "https://adaptance.org";
const urls = ["/","/privacy/"].map(path => origin + path);

async function read(relativePath) {
  return readFile(new URL("../" + relativePath, import.meta.url), "utf8");
}

async function checkDiscoveryFiles(dir) {
  const robots = await read(dir + "/robots.txt");
  assert.match(robots, /^User-agent: \*\s*\nAllow: \/\s*$/m);
  assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m);
  const sitemap = await read(dir + "/sitemap.xml");
  const locations = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  assert.deepEqual(locations.sort(), [...urls].sort());
}

test("public crawler policy and canonical sitemap list only approved public pages", async () => {
  await checkDiscoveryFiles("public");
});

test("production export ships crawler policy and canonical sitemap", async () => {
  await checkDiscoveryFiles("dist");
  for (const url of urls) {
    const path = new URL(url).pathname;
    const page = await read("dist" + path + "index.html");
    assert.ok(page.includes('rel="canonical" href="' + url + '"'), "canonical: " + url);
    assert.match(page, /<title>[^<]+<\/title>/);
    assert.match(page, /name="description" content="[^"]+"/);
    assert.doesNotMatch(page, /name="robots"[^>]*content="[^"]*noindex/i);
  }
  const home = await read("dist/index.html");
  assert.match(home, /application\/ld\+json/);
  assert.match(home, /"@type":"(?:Organization|WebSite)"/);
});

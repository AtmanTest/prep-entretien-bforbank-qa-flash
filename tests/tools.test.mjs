/* Vérification des fiches outil (charles/postman) : erreurs JS, liens, débordement 390 px, thèmes. */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";

const PORT = process.env.PORT || "8475";
const BASE = `http://127.0.0.1:${PORT}`;
let fails = 0, passes = 0;
const ok = (c, n) => { c ? (passes++, console.log("  ✓", n)) : (fails++, console.error("  ✗", n)); };

const server = spawn("python3", ["-m", "http.server", PORT, "--bind", "127.0.0.1", "-d", new URL("..", import.meta.url).pathname], { stdio: "ignore" });
await sleep(800);

async function launch() {
  try { return await chromium.launch(); }
  catch {
    const cache = homedir() + "/Library/Caches/ms-playwright";
    for (const d of readdirSync(cache)) {
      const exe = `${cache}/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
      if (d.startsWith("chromium-") && existsSync(exe)) return chromium.launch({ executablePath: exe });
    }
    throw new Error("no chromium");
  }
}
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  for (const p of ["charles.html", "postman.html"]) {
    const errs = [];
    page.removeAllListeners("pageerror");
    page.on("pageerror", e => errs.push(String(e)));
    await page.goto(`${BASE}/${p}`, { waitUntil: "load" });
    ok((await page.locator("h1").count()) === 1, `${p} : titre unique`);
    ok((await page.locator(".bug").count()) >= 6, `${p} : ≥ 6 bugs travaillés (${await page.locator(".bug").count()})`);
    ok((await page.locator(".mock[role='img']").count()) === 1, `${p} : maquette d'interface présente`);
    ok((await page.locator(".qa-mini").count()) >= 6, `${p} : ≥ 6 questions d'entretien`);
    ok((await page.locator("#memo li").count()) === 6, `${p} : mémo 6 lignes`);
    ok((await page.locator(".tool-top a[href='index.html']").count()) === 1, `${p} : retour au dossier`);
    const href = p === "charles.html" ? "postman.html" : "charles.html";
    ok((await page.locator(`.tool-top a[href='${href}']`).count()) === 1, `${p} : lien vers ${href}`);
    ok(errs.length === 0, `${p} : aucune erreur JS ${errs[0] ? "→ " + errs[0].slice(0, 100) : ""}`);
    // thèmes
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
    const heroColor = await page.evaluate(() => getComputedStyle(document.querySelector(".tool-hero h1")).color);
    ok(heroColor === "rgb(16, 35, 51)", `${p} : thème clair appliqué au titre`);
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    // 390 px
    await page.setViewportSize({ width: 390, height: 844 });
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      await page.evaluate(y => window.scrollTo(0, document.body.scrollHeight * y), f);
      await sleep(120);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(o === 0, `${p} 390px ${Math.round(f * 100)}% : pas de débordement`);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  // le lien figure bien sur l'index
  await page.goto(`${BASE}/index.html`, { waitUntil: "load" });
  await page.waitForSelector("#qa-list details.qa");
  ok((await page.locator("a[href='charles.html']").count()) >= 1 && (await page.locator("a[href='postman.html']").count()) >= 1, "index : cartes vers les deux fiches");
} finally {
  await browser.close();
  server.kill();
}
console.log(`\n${passes} checks passés, ${fails} échec(s).`);
process.exit(fails ? 1 : 0);

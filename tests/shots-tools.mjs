import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
const PORT = "8479";
const server = spawn("python3", ["-m", "http.server", PORT, "--bind", "127.0.0.1", "-d", new URL("..", import.meta.url).pathname], { stdio: "ignore" });
await sleep(800);
const browser = await chromium.launch({ executablePath: "/Users/m5max/Library/Caches/ms-playwright/chromium-1259/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const OUT = "/Users/m5max/.hermes/profiles/flash/cache/scratch/shots";
for (const [f, name] of [["charles.html", "mock"], ["postman.html", "mock"], ["charles.html", "hero"], ["postman.html", "hero"]]) {
  await page.goto(`http://127.0.0.1:${PORT}/${f}`);
  await page.waitForTimeout(600);
  if (name === "mock") {
    await page.evaluate(() => { const m = document.querySelector(".mock[role=img]"); window.scrollTo(0, m.getBoundingClientRect().top + scrollY - 80); });
  } else {
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/${name === "mock" ? "v2-" : "v2h-"}${f.replace(".html", "")}.png` });
}
await browser.close();
server.kill();
console.log("ok");
process.exit(0);

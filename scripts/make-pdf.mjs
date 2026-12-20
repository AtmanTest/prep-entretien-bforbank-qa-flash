/* Régénération du PDF complet depuis le site (avant-print simulé, A4). */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
const PORT = "8482";
const server = spawn("python3", ["-m", "http.server", PORT, "--bind", "127.0.0.1", "-d", new URL("..", import.meta.url).pathname], { stdio: "ignore" });
await sleep(800);
const browser = await chromium.launch({ executablePath: "/Users/m5max/Library/Caches/ms-playwright/chromium-1259/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1180, height: 900 } });
await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: "load" });
await page.waitForSelector("#qa-list details.qa");
await page.evaluate(() => {
    // print PDF : on neutralise animations et l'UI à onglets pour que tout soit posé à plat
    const st = document.createElement("style");
    st.textContent = "*, *::before, *::after { animation: none !important; transition: none !important; }" +
      ".pitch { display: block !important; opacity: 1 !important; transform: none !important; }";
    document.head.appendChild(st);
    document.querySelectorAll(".pitch").forEach(p => { p.classList.add("on"); p.style.display = "block"; p.style.opacity = "1"; });
    window.dispatchEvent(new Event("beforeprint"));
  });
await sleep(800);
const open = await page.evaluate(() => document.querySelectorAll("details[open]").length + "/" + document.querySelectorAll("details").length);
await page.pdf({ path: "entretien-bforbank-qa.pdf", format: "A4", printBackground: true, margin: { top: "12mm", bottom: "12mm", left: "13mm", right: "13mm" } });
console.log("details ouverts:", open);
await browser.close();
server.kill();
process.exit(0);

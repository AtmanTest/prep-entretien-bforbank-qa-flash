/* Tests du site de préparation (Playwright, sans runner).
   Usage : python3 -m http.server 8471 (ou PORT=...) puis : node tests/site.test.mjs
   Couvre : rendu complet, recherche, ouverture de question, flashcards Leitner,
   persistance localStorage, éditeur ✎ + export, thème, examen blanc,
   absence de scroll horizontal à 390 px, service worker hors-ligne. */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const PORT = process.env.PORT || "8471";
const BASE = `http://127.0.0.1:${PORT}`;
let failures = 0, passes = 0;
function ok(cond, name) {
  if (cond) { passes++; console.log("  ✓", name); }
  else { failures++; console.error("  ✗", name); }
}

const server = spawn("python3", ["-m", "http.server", PORT, "--bind", "127.0.0.1", "-d", new URL("..", import.meta.url).pathname], { stdio: "ignore" });
await sleep(900);

// Repli navigateur : browserType.launch par défaut, puis Chromium « Chrome for
// Testing » déjà présent dans le cache Playwright local si les versions diffèrent.
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
async function launch() {
  try { return await chromium.launch(); }
  catch (e) {
    const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || homedir() + "/Library/Caches/ms-playwright";
    for (const dir of readdirSync(cache)) {
      const exe = `${cache}/${dir}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
      if (dir.startsWith("chromium-") && existsSync(exe)) return chromium.launch({ executablePath: exe });
    }
    throw e;
  }
}
const browser = await launch();
try {
  /* ---------- desktop ---------- */
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForSelector("#qa-list details.qa");

  ok((await page.locator("#nav a").count()) === 12, "nav : 12 entrées (6 étapes + 6 annexes)");
  ok((await page.locator("#qa-list details.qa").count()) === 46, "46 questions rendues");
  ok((await page.locator("#todos-list textarea").count()) === 8, "8 champs ✎ rendus");
  ok((await page.locator("#mapping table tbody tr").count()) >= 25, "mapping complet");
  ok((await page.locator("#ask-grid input").count()) >= 15, "questions à poser >= 15");

  // recherche
  await page.fill("#qa-search", "Squash");
  const shown = await page.locator("#qa-count").textContent();
  ok(/affichées sur 46/.test(shown) && !/^46/.test(shown), `recherche filtre (${shown.trim()})`);
  await page.fill("#qa-search", "");

  // ouverture d'une question
  await page.locator("#qa-list details.qa summary").first().click();
  ok(await page.locator("#qa-list details.qa[open]").count() === 1, "question s'ouvre au clic");

  // design statique + pitchs mémorisables
  ok(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior) === "auto", "aucun défilement animé (scroll direct)");
  await page.click('#pitch-tabs [data-p="accor"]');
  ok(await page.evaluate(() => [...document.querySelectorAll(".pitch.on .speak")].some(s => s.textContent.includes("Accor : les applis de réservation"))), "pitch Accor : accroche 30 s en tête");
  await page.click('#pitch-tabs [data-p="intro"]');
  ok(await page.evaluate(() => [...document.querySelectorAll(".pitch.on .speak")].some(s => s.textContent.includes("Je suis Thasin Jahangir, ingénieur QA")) && document.querySelector(".pitch.on").textContent.includes("Introduction 20 secondes")), "présentation : intro 20 s en tête du pitch");
  ok(await page.evaluate(() => [...document.querySelectorAll(".pitch.on .speak")].some(s => s.textContent.includes("Retenez trois mots : web, mobile, API"))), "présentation 1 min : version rythmée");

  // flashcards Leitner : révéler, classer, progression
  const before = await page.evaluate(() => localStorage.getItem("bforprep.v2.cards"));
  await page.click("#t-reveal");
  ok(await page.locator("#flash.revealed").count() === 1, "flashcard : révélation");
  await page.click("#t-yes");
  const cards = await page.evaluate(() => JSON.parse(localStorage.getItem("bforprep.v2.cards")));
  ok(Object.values(cards).some(c => c.b === 2), "flashcard : boîte Leitner montée (2)");
  await page.click("#t-no");
  const cards2 = await page.evaluate(() => JSON.parse(localStorage.getItem("bforprep.v2.cards")));
  ok(Object.values(cards2).some(c => c.b === 1), "flashcard : « à revoir » remet en boîte 1");
  ok(/révisées aujourd'hui : 2/.test(await page.locator("#t-progress").textContent()), "compteur du jour incrémenté");

  // éditeur ✎ + export JSON
  await page.fill("#todos-list textarea >> nth=0", "Réponse de test.");
  await page.waitForTimeout(400);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("bforprep.v2.todos")));
  ok(Object.values(saved).includes("Réponse de test."), "placeholder sauvegardé");
  const dl = page.waitForEvent("download");
  await page.click("#todos-export");
  ok(/prep-bforbank-reponses\.json/.test((await dl).suggestedFilename()), "export JSON téléchargé");

  // thème + persistance après rechargement
  await page.click("#theme-toggle");
  ok(await page.evaluate(() => document.documentElement.getAttribute("data-theme")) === "light", "thème basculé en clair");
  await page.reload({ waitUntil: "load" });
  ok(await page.evaluate(() => document.documentElement.getAttribute("data-theme")) === "light", "thème persiste au rechargement");
  ok(await page.inputValue("#todos-list textarea >> nth=0") === "Réponse de test.", "placeholder survit au rechargement");

  // structure : les six étapes du déroulé dans l'ordre, puis les annexes A–F
  ok(await page.evaluate(() => [...document.querySelectorAll("main .section")].map(s => s.id).join(",")) ===
    "t1-tour,t2-projet,t3-questions,t4-presentation,t5-qr,t6-conclusion,a-poste,a-epargne,a-infos,a-entrainement,a-checklist,a-livre",
    "sections dans l'ordre de la fiche : 1→6 puis A→F");
  ok(await page.evaluate(() => [1, 2, 3, 4, 5, 6].every(i => document.querySelector("#step-" + i + " .step-card"))), "les 6 étapes du film sont logées dans leurs sections");
  ok(await page.evaluate(() => document.querySelector("#t20-box .say").textContent.includes("Je suis Thasin Jahangir, ingénieur QA")), "étape 1 : le texte des 20 secondes");
  ok(await page.evaluate(() => document.querySelector("#conclusion-box").textContent.includes("Je peux le refaire chez vous")), "étape 6 : la conclusion complète");
  ok(await page.evaluate(() => document.querySelectorAll("#t4-presentation #pitch-tabs .tab").length === 5), "étape 4 : intro + 4 missions en onglets");

  // audio inline partout, plus d'onglet séparé
  await page.waitForSelector("audio.player", { timeout: 5000 });
  ok(await page.locator("audio.player").count() >= 90, "audio : 90+ lecteurs branchés dans le déroulé");
  ok(await page.evaluate(() => document.querySelectorAll('a[href="#a-livre"], #a-livre').length >= 2 && !document.querySelector('#trainer-modes [data-mode="audio"]')), "audio : plus d'onglet séparé, annexes liées");
  ok(await page.evaluate(() => [...document.querySelectorAll("audio.player")].filter(a => a.src.includes("/livre/")).length === 11), "audio : livre complet (intégrale + 10 chapitres)");
  ok(await page.evaluate(() => !!document.querySelector("#step-1 audio.player, #step-1 [data-audio]") && !!document.querySelector("#t20-box audio.player")), "audio : collé à l'étape 1 et aux 20 secondes");
  await page.click("details.qa summary");
  ok(await page.evaluate(() => !!document.querySelector("details.qa[open] audio.player")), "audio : un lecteur dans chaque fiche question/réponse");

  // examen blanc
  await page.click('#trainer-modes [data-mode="exam"]');
  await page.selectOption("#exam-count", "5");
  await page.selectOption("#exam-mode", "hook");
  await page.click("#exam-start");
  await page.waitForSelector("#exam-run:not([hidden])");
  ok(/Question 1\/5/.test(await page.locator("#exam-counter").textContent()), "examen : tirage 5 questions");
  ok(/^0:(1[5-9]|20)$/.test(await page.locator("#exam-timer").textContent()), "examen : chrono 20 s démarre");
  await page.click("#exam-next"); // reveal
  await page.waitForSelector("#exam-reveal:not([hidden])");
  await page.click("#exam-yes");
  await page.waitForTimeout(200);
  ok(/Question 2\/5/.test(await page.locator("#exam-counter").textContent()), "examen : enchaînement après notation");
  for (let i = 0; i < 4; i++) { await page.click("#exam-next"); await page.waitForTimeout(120); await page.click("#exam-yes"); await page.waitForTimeout(120); }
  ok(/\d \/ 5 réponses tenues/.test(await page.locator("#exam-score-title").textContent()), "examen : score final affiché");
  const exams = await page.evaluate(() => JSON.parse(localStorage.getItem("bforprep.v2.exams")));
  ok(exams.length === 1 && exams[0].ok === 5, "examen : historique enregistré");

  ok(errors.length === 0, "aucune erreur JS " + (errors.length ? "→ " + errors[0].slice(0, 120) : ""));

  /* ---------- mobile 390 ---------- */
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + "/", { waitUntil: "load" });
  for (const f of [0, 0.3, 0.6, 0.9]) {
    await page.evaluate(y => window.scrollTo(0, document.body.scrollHeight * y), f);
    await sleep(150);
    const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(o === 0, `390 px : pas de débordement horizontal (${Math.round(f * 100)} %)`);
  }

  /* ---------- hors-ligne (service worker) ---------- */
  const ctx = await browser.newContext();
  const p2 = await ctx.newPage();
  await p2.goto(BASE + "/index.html", { waitUntil: "load" });
  await p2.waitForFunction(() => navigator.serviceWorker.ready.then(() => true));
  await sleep(800);
  await ctx.setOffline(true);
  const resp = await p2.reload({ waitUntil: "load" });
  ok(resp && resp.ok(), "hors-ligne : rechargement servi par le service worker");
  ok((await p2.locator("#qa-list details.qa").count()) === 46, "hors-ligne : contenu complet disponible");
  await ctx.close();

  /* ---------- mémo ---------- */
  const p3 = await browser.newPage();
  await p3.goto(BASE + "/memo.html", { waitUntil: "load" });
  ok((await p3.locator("#p1 table, #p1 .rule").count()) > 3, "memo.html : recto rendu");
  ok((await p3.locator("#p2 table").count()) === 1, "memo.html : verso rendu");
  await p3.close();
} finally {
  await browser.close();
  server.kill();
}

console.log(`\n${passes} tests passés, ${failures} échec(s).`);
process.exit(failures ? 1 : 0);

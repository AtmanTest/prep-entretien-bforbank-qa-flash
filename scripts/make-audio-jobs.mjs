/* Construit le plan de travail audio « par cœur » complet depuis les DONNÉES
   ACTUELLES du site (paquet v2 : intro 20 s, scripts de mission complets,
   questions à poser, épargne, checklist, pièges, film de l'entretien). */
import fs from "node:fs";
global.window = { PREP: {} };
for (const f of ["d-meta", "d-pitches", "d-qa", "d-qa2", "d-metier", "d-placeholders"]) eval(fs.readFileSync("assets/" + f + ".js", "utf8"));
const P = window.PREP;

function net(s) {
  s = String(s).replace(/<[^>]+>/g, "");
  const reps = [["« ", ""], [" »", ""], ["«", ""], ["»", ""], ["’", "'"], ["‘", "'"],
    [" — ", ", "], ["—", ","], [" – ", " - "], ["…", "."], ["✎", ""], ["€", " euros"],
    ["iOS/Android", "iOS et Android"], ["3G/4G", "3G ou 4G"], [" & ", " et "], ["&", " et "],
    ["→", " vers "], ["▸", " "], ["·", ","], ["%", " pour cent"], ["  ", " "], [" .", "."], [" ,", ","], [" ;", "."]];
  for (const [a, b] of reps) s = s.split(a).join(b);
  return s.replace(/\s+/g, " ").trim().replace(/[,;:]+$/, ".").replace(/\.\.+/g, ".");
}
const firstSentence = s => {
  const m = net(s).match(/^.*?[.!?](\s|$)/);
  return m ? m[0].trim() : net(s);
};

const jobs = [];
const push = (id, text) => { const t = net(text).replace(/\[montant\]/g, "le montant négocié"); if (t.replace(/[^A-Za-zÀ-ÿ0-9]/g, "").length > 8) jobs.push({ id, text: t }); };

const pitchById = {};
for (const p of P.pitches) pitchById[p.id] = p;
const saysOf = id => (pitchById[id].blocks || []).filter(b => b.type === "say" && !(b.label || "").startsWith("Introduction 20"));

/* 0 · Introduction 20 secondes (le bloc du site, format court) */
const court = (pitchById.intro.blocks || []).find(b => b.type === "say" && (b.label || "").startsWith("Introduction 20"));
push("i0-intro-20s", (court || {}).text || "");

/* 1 · Les six pitchs (versions longues) */
push("p1-presentation-1min", saysOf("intro").map(b => b.text).join(" "));
push("p2-accor-30s", ((pitchById.accor.blocks.find(b => b.type === "say" && !/réussite/i.test(b.label || "")) || {}).text) || "");
push("p2-accor-corps", saysOf("accor").filter(b => /réussite/i.test(b.label || "")).map(b => b.text).join(" "));
push("p3-bred-30s", ((pitchById.bred.blocks.find(b => b.type === "say" && !/réussite/i.test(b.label || "")) || {}).text) || "");
push("p3-bred-corps", saysOf("bred").filter(b => /réussite/i.test(b.label || "")).map(b => b.text).join(" "));
push("p4-oodrive-20s", ((pitchById.oodrive.blocks.find(b => b.type === "say") || {}).text) || "");
push("p6-conclusion-45s", saysOf("conclusion").map(b => b.text).join(" "));

/* 2 · Scripts complets des missions — chaque bloc lu dans l'ordre du site */
function scriptMission(id, prefix) {
  const p = pitchById[id];
  let out = p.title + ". ";
  for (const b of p.blocks) {
    if (b.type === "say") { out += net(b.text) + " "; continue; }
    if (b.items && b.items.length) {
      out += net((b.label || "").replace(/^\d+ · /, "")) + ". " + b.items.map(x => firstSentence(x)).join(" ") + " ";
    }
  }
  push(prefix + "-" + id + "-script", out);
}
scriptMission("accor", "s1");
scriptMission("bred", "s2");
scriptMission("oodrive", "s3");
(() => { // « autres missions » : les pastilles de 30 s
  const p = pitchById.autres;
  let out = "Les missions complémentaires, trente secondes chacune. ";
  for (const b of p.blocks) out += net(b.label || "") + ". " + (b.items || []).map(x => firstSentence(x)).join(" ") + " ";
  push("s4-autres-script", out);
})();

/* 3 · Questions à poser — six groupes, question puis pourquoi */
P.ask.forEach((g, gi) => {
  let out = "Questions à poser, " + net(g.group) + ". ";
  g.items.forEach((it, i) => { out += "Question " + (i + 1) + " : " + net(it.q) + " Pour quoi faire : " + firstSentence(it.why || "") + " "; });
  push("a" + (gi + 1) + "-ask", out);
});

/* 4 · Épargne : produits par famille + les six règles qui manquaient */
const parFamille = {};
P.epargne.products.forEach(pr => (parFamille[pr.kicker] = parFamille[pr.kicker] || []).push(pr));
Object.keys(parFamille).forEach((fam, fi) => {
  let out = "Les produits d'épargne, " + net(fam).toLowerCase() + ". ";
  parFamille[fam].forEach(pr => {
    out += pr.name + " : taux " + net(pr.rate) + " " + firstSentence(pr.rateNote || "") + " Plafond " + net(pr.plafond || "aucun") + ". Fiscalité : " + firstSentence(pr.fiscalite || "") + " " + firstSentence(pr.note || "") + " ";
  });
  push("e" + (fi + 1) + "-produits", out);
});
(P.epargne.regles || []).forEach((r, i) => {
  if (i < 6) return; // 1–6 déjà posées dans le premier lot
  push(`m2-regle-epargne-${i + 1}`, `${net(r.t || "")} ${net(r.d || "")}`);
});

/* 5 · Film de l'entretien : les six étapes, durée, objectif, conseils */
P.steps.forEach(st => {
  push(`f${st.n}-etape`, `${st.n} · ${net(st.title)}, ${net(st.dur)}. Objectif : ${net(st.goal)} ${(st.tips || []).map(t => firstSentence(t)).join(" ")}`);
});

/* 6 · Checklist et pièges */
const itemTxt = x => firstSentence(typeof x === "string" ? x : (x.t || x.q || ""));
push("z1-checklist-veille", "Checklist de la veille. " + P.checklist.j1.map(itemTxt).join(" "));
push("z2-checklist-jour-j", "Checklist du jour J. " + P.checklist.jourJ.map(itemTxt).join(" "));
push("z3-pieges", "Les pièges à éviter. " + P.checklist.pieges.map(p => net(p.t) + " " + firstSentence(p.d || "")).join(" "));
push("z4-memo-final", "Mémo final. " + P.checklist.memo.map(itemTxt).join(" "));

/* 7 · Les 46 accroches : question + réponse à réciter */
for (const q of P.qa) {
  if (!q.short) continue;
  push(`q-${q.id}`, `${net(q.q).replace(/\?+$/, "")}. ${net(q.short)}`);
}

/* 8 · Règles d'or (6) — inchangées */
(P.tldr || []).forEach((r, i) => push(`m1-regle-or-${i + 1}`, `${net(r.t)} ${net(r.d || "")}`));

fs.writeFileSync(process.env.HOME + "/.hermes/tts/jobs_parcoeur_v2.json", JSON.stringify(jobs, null, 1));
const totalChars = jobs.reduce((s, j) => s + j.text.length, 0);
console.log(`${jobs.length} jobs, ${totalChars} caractères (~${Math.round(totalChars / 14 / 60)} min d'audio estimé)`);

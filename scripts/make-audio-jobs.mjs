/* Construit jobs_parcoeur_v2.json depuis les DONNÉES ACTUELLES du site. */
import fs from "node:fs";
global.window = { PREP: {} };
for (const f of ["d-meta", "d-pitches", "d-qa", "d-qa2", "d-metier", "d-placeholders"]) eval(fs.readFileSync("assets/" + f + ".js", "utf8"));
const P = window.PREP;

function net(s) {
  s = String(s).replace(/<[^>]+>/g, "");
  const reps = [["« ", ""], [" »", ""], ["«", ""], ["»", ""], ["’", "'"], ["‘", "'"], [" — ", ", "], ["—", ","], [" – ", " - "], ["…", "."], ["✎", ""], ["€", " euros"], ["  ", " "], ["  ", " "], [" .", "."], [" ,", ","]];
  for (const [a, b] of reps) s = s.split(a).join(b);
  return s.replace(/\s+/g, " ").trim().replace(/[.,;:]+$/, ".");
}

const jobs = [];
const push = (id, text) => { const t = net(text); if (t.length > 5) jobs.push({ id, text: t }); };

// 1 · Les six pitchs (versions courantes : accroche socle + corps)
const pitchSay = {};
for (const p of P.pitches) {
  const says = (p.blocks || []).filter(b => b.type === "say").map(b => net(b.text));
  pitchSay[p.id] = says;
}
push("p1-presentation-1min", (pitchSay.intro || []).join(" "));
push("p2-accor-30s", (pitchSay.accor || [])[0] || "");
push("p2-accor-corps", (pitchSay.accor || []).slice(1).join(" "));
push("p3-bred-30s", (pitchSay.bred || [])[0] || "");
push("p3-bred-corps", (pitchSay.bred || []).slice(1).join(" "));
push("p4-oodrive-20s", (pitchSay.oodrive || [])[0] || "");
push("p5-autres-missions", (pitchSay.autres || []).join(" "));
push("p6-conclusion-45s", (pitchSay.conclusion || []).join(" "));

// 2 · Règles d'or (6) et règles de gestion de l'épargne (6)
(P.tldr || []).forEach((r, i) => push(`m1-regle-or-${i + 1}`, `${net(r.t)} ${net(r.d || "")}`));
(P.epargne.regles || []).slice(0, 6).forEach((r, i) => push(`m2-regle-epargne-${i + 1}`, `${net(r.t || "")} ${net(r.d || "")}`));

// 3 · Les 46 accroches : question + réponse à réciter
for (const q of P.qa) {
  if (!q.short) continue;
  const reponse = net(q.short);
  if (reponse.includes("[montant]")) { /* garder, il dira montant */ }
  push(`q-${q.id}`, `${net(q.q).replace(/\?+$/, "")}. ${reponse.replace("[montant]", "le montant négocié")}`);
}

fs.writeFileSync(process.env.HOME + "/.hermes/tts/jobs_parcoeur_v2.json", JSON.stringify(jobs, null, 1));
const totalChars = jobs.reduce((s, j) => s + j.text.length, 0);
console.log(`${jobs.length} jobs, ${totalChars} caractères (~${Math.round(totalChars / 14 / 60)} min d'audio estimé)`);

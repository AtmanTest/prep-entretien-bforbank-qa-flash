/* Convertit les WAV Kyutai (out_parcoeur) en MP3 pour le site + manifest.json. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SRC = process.env.SRC || path.join(process.env.HOME, ".hermes/tts/out_parcoeur");
const DEST = "assets/audio";
const FFMPEG = fs.existsSync("/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg")
  ? "/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg"
  : "ffmpeg";

global.window = { PREP: {} };
for (const f of ["d-meta", "d-pitches", "d-qa", "d-qa2", "d-metier", "d-placeholders"]) eval(fs.readFileSync("assets/" + f + ".js", "utf8"));
const P = window.PREP;
const strip = s => String(s).replace(/<[^>]+>/g, "").replace(/«|»|✎/g, "").replace(/\s+/g, " ").trim();

const G1 = "Structure de l'entretien, minute par minute";
const G2 = "Les six pitchs à réciter";
const G3 = "Scripts complets des missions";
const G4 = "Règles d'or";
const G5 = "Épargne à connaître";
const G6 = "Questions à poser";
const G7 = "Checklist et pièges";
const G8 = "Les 46 accroches · question puis réponse";
const GROUP_ORDER = [G1, G2, G3, G4, G5, G6, G7, G8];

const pitchLabels = {
  "i0-intro-20s": [G1, "Introduction 20 secondes (format court)"],
  "p1-presentation-1min": [G2, "1 · Présentation 1 min — les trois époques"],
  "p2-accor-30s": [G2, "2 · Accor — accroche 30 s (socle)"],
  "p2-accor-corps": [G2, "2 · Accor — réussite à raconter"],
  "p3-bred-30s": [G2, "3 · BRED — accroche 30 s (socle)"],
  "p3-bred-corps": [G2, "3 · BRED — réussite à raconter"],
  "p4-oodrive-20s": [G2, "4 · Oodrive — 20 s"],
  "p5-autres-missions": [G2, "5 · Missions complémentaires — 30 s chacune"],
  "p6-conclusion-45s": [G2, "6 · Conclusion — trois raisons + question"],
  "s1-accor-script": [G3, "Accor — script complet (~5 min)"],
  "s2-bred-script": [G3, "BRED — script complet (~5 min)"],
  "s3-oodrive-script": [G3, "Oodrive — script complet (~2 min)"],
  "s4-autres-script": [G3, "Missions complémentaires — le tout (~1 min 30)"],
  "z1-checklist-veille": [G7, "Checklist de la veille"],
  "z2-checklist-jour-j": [G7, "Checklist du jour J"],
  "z3-pieges": [G7, "Les pièges à éviter"],
  "z4-memo-final": [G7, "Mémo final"],
};

const qaIndex = {};
P.qa.forEach((q, i) => { qaIndex["q-" + q.id] = i; });
const askIndex = {};
P.ask.forEach((g, i) => { askIndex["a" + (i + 1) + "-ask"] = i; });

fs.mkdirSync(DEST, { recursive: true });
const wavs = fs.readdirSync(SRC).filter(f => f.endsWith(".wav")).sort();
const man = [];
let bytes = 0;
for (const w of wavs) {
  const id = w.replace(".wav", "");
  let group = G2, label = id, pos = 99;
  if (pitchLabels[id]) { [group, label] = pitchLabels[id]; pos = 0; }
  else if (/^f\d\d-etape$/.test(id)) {
    const st = P.steps.find(s => "f" + s.n + "-etape" === id);
    group = G1; label = st ? `${st.n} · ${strip(st.title)} (${strip(st.dur)})` : id; pos = 1 + (+id.slice(1, 3) || 0);
  } else if (id.startsWith("m1-regle-or-")) {
    const r = P.tldr[+id.split("-").pop() - 1];
    group = G4; label = r ? strip(r.t) : id; pos = +id.split("-").pop();
  } else if (id.startsWith("m2-regle-epargne-") || id.startsWith("e1-produits") || id.startsWith("e2-produits") || id.startsWith("e3-produits")) {
    if (id.startsWith("m2")) {
      const n = +id.split("-").pop();
      const r = (P.epargne.regles || [])[n - 1];
      label = r ? strip(r.t || r.q || "") : id; pos = 10 + n;
    } else {
      const n = +id.charAt(1);
      label = ["", "Produits : épargne réglementée", "Produits : épargne bancaire", "Produits : les autres"][n] || id; pos = n;
    }
    group = G5;
  } else if (/^a\d-ask$/.test(id)) {
    const g = P.ask[+id.charAt(1) - 1];
    group = G6; label = g ? strip(g.group) : id; pos = +id.charAt(1);
  } else if (id.startsWith("q-")) {
    const q = P.qa.find(x => "q-" + x.id === id);
    group = G8; label = q ? strip(q.q) : id; pos = qaIndex[id];
  }
  const out = path.join(DEST, id + ".mp3");
  execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", path.join(SRC, w), "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", out]);
  bytes += fs.statSync(out).size;
  man.push({ id, group, label, file: id + ".mp3", pos });
}
man.sort((a, b) => (GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group)) || (a.pos - b.pos) || a.id.localeCompare(b.id, "fr", { numeric: true }));
fs.writeFileSync(path.join(DEST, "manifest.json"), JSON.stringify(man.map(({ pos, ...x }) => x), null, 1));
console.log(`${man.length} pistes MP3, ${(bytes / 1048576).toFixed(1)} Mo au total`);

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

const pitchLabels = {
  "p1-presentation-1min": ["Les six pitchs à réciter", "1 · Présentation 1 min — les trois époques"],
  "p2-accor-30s": ["Les six pitchs à réciter", "2 · Accor — accroche 30 s (socle)"],
  "p2-accor-corps": ["Les six pitchs à réciter", "2 · Accor — réussite à raconter"],
  "p3-bred-30s": ["Les six pitchs à réciter", "3 · BRED — accroche 30 s (socle)"],
  "p3-bred-corps": ["Les six pitchs à réciter", "3 · BRED — réussite à raconter"],
  "p4-oodrive-20s": ["Les six pitchs à réciter", "4 · Oodrive — 20 s"],
  "p5-autres-missions": ["Les six pitchs à réciter", "5 · Missions complémentaires — 30 s chacune"],
  "p6-conclusion-45s": ["Les six pitchs à réciter", "6 · Conclusion — trois raisons + question"],
};
const qaIndex = {};
P.qa.forEach((q, i) => { qaIndex["q-" + q.id] = i; });

fs.mkdirSync(DEST, { recursive: true });
const wavs = fs.readdirSync(SRC).filter(f => f.endsWith(".wav")).sort();
const man = [];
let bytes = 0;
for (const w of wavs) {
  const id = w.replace(".wav", "");
  let group = "Les six pitchs à réciter", label = id;
  if (id.startsWith("m1-regle-or-")) {
    const r = P.tldr[+id.split("-").pop() - 1];
    group = "Règles d'or"; label = r ? strip(r.t) : id;
  } else if (id.startsWith("m2-regle-epargne-")) {
    const r = (P.epargne.regles || [])[+id.split("-").pop() - 1];
    group = "Épargne · règles à citer"; label = r ? strip(r.t || r.q || "") : id;
  } else if (id.startsWith("q-")) {
    const q = P.qa.find(x => "q-" + x.id === id);
    group = "Les 46 accroches · question puis réponse";
    label = q ? strip(q.q) : id;
  } else if (pitchLabels[id]) { [group, label] = pitchLabels[id]; }
  const out = path.join(DEST, id + ".mp3");
  execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-i", path.join(SRC, w), "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", out]);
  bytes += fs.statSync(out).size;
  man.push({ id, group, label, file: id + ".mp3" });
}
// réordonne : pitchs, règles d'or, épargne, puis accroches dans l'ordre des questions
const order = g => g === "Les six pitchs à réciter" ? 0 : g === "Règles d'or" ? 1 : g === "Épargne · règles à citer" ? 2 : 3;
man.sort((a, b) => order(a.group) - order(b.group)
  || (qaIndex[a.id] != null && qaIndex[b.id] != null ? qaIndex[a.id] - qaIndex[b.id] : 0)
  || a.id.localeCompare(b.id, "fr", { numeric: true }));
fs.writeFileSync(path.join(DEST, "manifest.json"), JSON.stringify(man, null, 1));
console.log(`${man.length} pistes MP3, ${(bytes / 1048576).toFixed(1)} Mo au total`);

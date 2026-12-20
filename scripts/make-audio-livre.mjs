/* Livre audio complet du site — deux modes :
     node scripts/make-audio-livre.mjs jobs   → écrit jobs_livre.json (les annonces Kyutai)
     node scripts/make-audio-livre.mjs build  → assemble chapitres + intégrale (MP3) + manifest
   Assemble depuis les WAV sources (24 kHz mono) : annonces + pistes + silences,
   une seule ré-encodage MP3 par chapitre, un pour l'intégrale. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HOME = process.env.HOME;
const SRC = path.join(HOME, ".hermes/tts/out_parcoeur");   // 97 pistes du site
const VOX = path.join(HOME, ".hermes/tts/out_livre");      // annonces parlées
const TMP = path.join(HOME, ".hermes/tts/out_livre_wav");
const DEST = "assets/audio/livre";
const FFMPEG = fs.existsSync("/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg")
  ? "/Applications/Hermes Agent.app/Contents/Resources/agent-payload/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg"
  : "ffmpeg";

const G_LIVRE = "Version complète du site · livre audio";

/* ---- chapitres : annonce + ids des pistes (ordre d'écoute) ---- */
const CHAPITRES = [
  { file: "livre-00-frontispice", titre: "0 · Frontispice — comment utiliser cet audio", voix: "livre-00", ids: [] },
  { file: "livre-01-structure", titre: "1 · Intro 20 secondes + structure de l'entretien", voix: "livre-01",
    ids: ["i0-intro-20s", "f01-etape", "f02-etape", "f03-etape", "f04-etape", "f05-etape", "f06-etape"] },
  { file: "livre-02-pitchs", titre: "2 · Les six pitchs à réciter", voix: "livre-02",
    ids: ["p1-presentation-1min", "p2-accor-30s", "p2-accor-corps", "p3-bred-30s", "p3-bred-corps", "p4-oodrive-20s", "p6-conclusion-45s"] },
  { file: "livre-03-scripts", titre: "3 · Scripts complets des missions", voix: "livre-03",
    ids: ["s1-accor-script", "s2-bred-script", "s3-oodrive-script", "s4-autres-script"] },
  { file: "livre-04-regles-or", titre: "4 · Les six règles d'or", voix: "livre-04",
    ids: ["m1-regle-or-1", "m1-regle-or-2", "m1-regle-or-3", "m1-regle-or-4", "m1-regle-or-5", "m1-regle-or-6"] },
  { file: "livre-05-epargne", titre: "5 · Épargne : produits, chiffres, douze règles", voix: "livre-05",
    ids: ["e1-produits", "e2-produits", "e3-produits",
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => `m2-regle-epargne-${n}`)] },
  { file: "livre-06-questions", titre: "6 · Questions à poser, avec le pourquoi", voix: "livre-06",
    ids: ["a1-ask", "a2-ask", "a3-ask", "a4-ask", "a5-ask", "a6-ask"] },
  { file: "livre-07-accroches", titre: "7 · Les 46 accroches — question puis réponse", voix: "livre-07", ids: "AUTO-QA" },
  { file: "livre-08-checklist", titre: "8 · Checklist, pièges, mémo final", voix: "livre-08",
    ids: ["z1-checklist-veille", "z2-checklist-jour-j", "z3-pieges", "z4-memo-final"] },
  { file: "livre-09-conclusion", titre: "9 · Conclusion — l'ordre de travail", voix: "livre-09", ids: [] },
];

const ANNONCES = {
  "livre-00": "Version audio complète du site de préparation à l'entretien BforBank, lue intégralement. Comment l'utiliser : écoute, mets sur pause, répète à voix haute. Tout ce que tu entends vient des textes exacts du site, rien d'inventé. Chapitre un à huit, dans l'ordre du travail. Si tu n'as que dix minutes : l'intro vingt secondes, les trois pitchs socle, et le mémo final à la fin du chapitre huit.",
  "livre-01": "Section une. L'intro vingt secondes, puis la structure de l'entretien, minute par minute : ce qui se passe à chaque étape, la durée, l'objectif, les conseils de passage.",
  "livre-02": "Section deux. Les six pitchs à réciter. La présentation une minute, les accroches socle Accor et BRED trente secondes, Oodrive vingt secondes, les missions complémentaires, et la conclusion trois raisons.",
  "livre-03": "Section trois. Les scripts complets des missions, comme demandés : Accor cinq minutes, BRED cinq minutes, Oodrive deux minutes, les autres missions trente secondes chacune. Chaque script suit l'ordre des blocs du site : contexte, équipe, processus, outils, résultat.",
  "livre-04": "Section quatre. Les six règles d'or. Elles sont courtes. Écoute-les, puis redis-les sans le texte.",
  "livre-05": "Section cinq. L'épargne à connaître par cœur : les produits avec leurs taux, leurs plafonds et leur fiscalité, puis les douze règles de gestion, intérêts, cas limites, et les chiffres qui font la différence.",
  "livre-06": "Section six. Les questions à poser au recruteur. Six groupes. Pour chaque groupe tu entends chaque question, puis le pourquoi de la question. Garde-en deux pour la fin, c'est la règle du site.",
  "livre-07": "Section sept. Les quarante-six accroches. Tu entends la question, puis la réponse à réciter. Entraîne-toi comme ça : laisse la question s'arrêter, récite avant que la voix ne reprenne. Une piste après l'autre, dans l'ordre.",
  "livre-08": "Section huit. La checklist de la veille, la checklist du jour J, les pièges à éviter, et le mémo final, les six phrases à garder en tête.",
  "livre-09": "Fin du livre audio. L'ordre de travail : d'abord les pitchs, puis les quarante-six accroches, puis l'épargne, et pour finir les questions à poser. Répète le pitch une minute chaque matin jusqu'au jour de l'entretien. Et retenez les trois mots : web, mobile, API."
};

function ff(args) { return execFileSync(FFMPEG, ["-y", "-loglevel", "error", ...args]); }
function duree(f) {
  let err = "";
  try { execFileSync(FFMPEG, ["-i", f], { stdio: ["ignore", "ignore", "pipe"] }); } catch (e) { err = String(e.stderr || ""); }
  const m = err.match(/Duration:\s*(\d+):(\d+):([\d.]+)/);
  if (!m) return NaN;
  return Math.round(+m[1] * 3600 + +m[2] * 60 + parseFloat(m[3]));
}
function mmss(sec) { return isNaN(sec) ? "?" : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; }

if (process.argv[2] === "jobs") {
  fs.mkdirSync(VOX, { recursive: true });
  const jobs = Object.entries(ANNONCES).map(([id, text]) => ({ id, text }));
  fs.writeFileSync(path.join(HOME, ".hermes/tts/jobs_livre.json"), JSON.stringify(jobs, null, 1));
  console.log(`${jobs.length} annonces écrites`);
  process.exit(0);
}

/* ---- build ---- */
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(DEST, { recursive: true });
const sil = (ms, name) => { const f = path.join(TMP, name); if (!fs.existsSync(f)) ff(["-f", "lavfi", "-i", `anullsrc=r=24000:cl=mono`, "-t", (ms / 1000).toFixed(2), "-c:a", "pcm_s16le", f]); return f; };
const S350 = sil(350, "sil350.wav"), S800 = sil(800, "sil800.wav"), S1200 = sil(1200, "sil1200.wav");
const wavOf = id => {
  for (const d of [SRC, VOX]) { const f = path.join(d, id + ".wav"); if (fs.existsSync(f)) return f; }
  throw new Error("wav manquant: " + id);
};

// ordre des accroches = ordre des questions du site
const man = JSON.parse(fs.readFileSync("assets/audio/manifest.json", "utf8"));
const qaOrder = man.filter(x => x.group.startsWith("Les 46 accroches")).map(x => x.id);

const liste = path.join(TMP, "concat.txt");
const entreesLivre = [];
const chapWavs = [];
for (const ch of CHAPITRES) {
  const ids = ch.ids === "AUTO-QA" ? qaOrder : ch.ids;
  const parts = [S1200, wavOf(ch.voix), S1200];
  for (const id of ids) { parts.push(wavOf(id), S800); }
  parts.push(S1200);
  fs.writeFileSync(liste, parts.map(p => `file '${p}'`).join("\n"));
  const chapWav = path.join(TMP, ch.file + ".wav");
  ff(["-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", chapWav]);
  chapWavs.push(chapWav);
  const mp3 = path.join(DEST, ch.file + ".mp3");
  ff(["-i", chapWav, "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", mp3]);
  entreesLivre.push({ id: ch.file, group: G_LIVRE, label: `${ch.titre} · ${mmss(duree(mp3))}`, file: "livre/" + ch.file + ".mp3" });
  console.log("chapitre", ch.file, mmss(duree(mp3)));
}
// intégrale
fs.writeFileSync(liste, chapWavs.map(p => `file '${p}'`).join("\n"));
const bigWav = path.join(TMP, "livre-integrale.wav");
ff(["-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", bigWav]);
const bigMp3 = path.join(DEST, "livre-integrale.mp3");
ff(["-i", bigWav, "-codec:a", "libmp3lame", "-b:a", "56k", "-ac", "1", bigMp3]);
const dBig = duree(bigMp3);
entreesLivre.unshift({ id: "livre-integrale", group: G_LIVRE, label: `INTÉGRALE — tout le site d'affilée · ${Math.round(dBig / 60)} minutes`, file: "livre/livre-integrale.mp3" });
console.log("intégrale:", mmss(dBig), "min,", (fs.statSync(bigMp3).size / 1048576).toFixed(1), "Mo");

// manifest : le livre passe en tête
const others = man.filter(x => x.group !== G_LIVRE);
fs.writeFileSync("assets/audio/manifest.json", JSON.stringify([...entreesLivre, ...others], null, 1));
console.log("manifest mis à jour :", entreesLivre.length, "entrées livre +", others.length, "pistes");

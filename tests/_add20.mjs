
import fs from "node:fs";
const p = "assets/d-pitches.js";
let t = fs.readFileSync(p, "utf8");
const VINGT = "\"« Je suis Thasin Jahangir, ingénieur QA. Quinze ans de test logiciel : dix ans chez un éditeur de logiciels, trois ans et demi de lead QA mobile chez Accor, trois ans de banque à la BRED. Retenez : je teste le web, le mobile et l'API. Et les règles de gestion, c'est mon métier. »\"";
if (t.includes(VINGT)) { console.log("déjà en place"); process.exit(0); }
const i = t.indexOf('id: "intro"');
const b = t.indexOf("blocks: [", i);
const insert = `blocks: [\n        {\n          label: "Introduction 20 secondes (format court, si l'entretien est court ou si on te coupe)",\n          type: "say",\n          text: ${JSON.stringify(VINGT)}\n        },\n`;
t = t.slice(0, b) + insert + t.slice(b + "blocks: [".length + 1);
fs.writeFileSync(p, t);
console.log("bloc 20 s ajouté au pitch intro");

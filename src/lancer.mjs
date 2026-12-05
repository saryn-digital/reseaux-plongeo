// Robot Plongéo.
//   node src/lancer.mjs preparer          → sortie/ (visuels du prochain sujet + publication.json)
//   node src/lancer.mjs publier           → publie le post (Facebook + Instagram) puis la story
//   node src/lancer.mjs apercu            → rend tous les sujets dans apercu/ (contrôle visuel)
//   options : --sujet <id> (forcer un sujet), --forcer (republier même si déjà fait aujourd'hui)
import { writeFileSync, readFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Atelier } from "./visuels.mjs";
import { CONTENUS } from "./contenus.mjs";
import { publierPlongeo } from "./publier.mjs";

const ICI = dirname(fileURLToPath(import.meta.url));
const [commande, ...reste] = process.argv.slice(2);
const opt = (n) => { const i = reste.indexOf(`--${n}`); return i < 0 ? null : (reste[i + 1] && !reste[i + 1].startsWith("--") ? reste[i + 1] : true); };
const config = JSON.parse(readFileSync(join(ICI, "config.json"), "utf8"));
const HISTO = join(ICI, "historique.json");
const histo = existsSync(HISTO) ? JSON.parse(readFileSync(HISTO, "utf8")) : {};
histo.publies ??= [];
const jour = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
const DOSSIER = "sortie";
const sortie = join(ICI, DOSSIER);

/** Prochain sujet : la liste dans l'ordre, puis on recommence. */
function prochain() {
  if (opt("sujet")) return CONTENUS.find((c) => c.id === opt("sujet")) ?? (() => { throw new Error(`sujet inconnu : ${opt("sujet")}`); })();
  return CONTENUS[histo.publies.length % CONTENUS.length];
}

async function rendre(a, sujet, dossier, prefixe) {
  const posts = [];
  for (const [i, [gabarit, args]] of sujet.post.entries()) {
    const f = join(dossier, `${prefixe}-post-${i + 1}.png`);
    writeFileSync(f, await a[gabarit](args)); posts.push(f);
  }
  const [g, args] = sujet.story;
  const story = join(dossier, `${prefixe}-story.png`);
  writeFileSync(story, await a[g]({ ...args, haut: 1920 }));
  return { posts, story };
}

if (commande === "preparer") {
  rmSync(sortie, { recursive: true, force: true }); mkdirSync(sortie, { recursive: true });
  const sujet = prochain();
  const { posts, story } = await rendre(new Atelier(), sujet, sortie, `${jour}-${sujet.id}`);
  const pub = { dossier: DOSSIER, jour, sujet: sujet.id, post: { images: posts, legende: sujet.legende, reseaux: sujet.reseaux }, storiesApres: [story] };
  writeFileSync(join(sortie, "publication.json"), JSON.stringify(pub, null, 2));
  console.log(`✓ préparé : « ${sujet.id} » (${posts.length} visuel${posts.length > 1 ? "s" : ""} + 1 story)`);

} else if (commande === "publier") {
  if (histo.publies.some((p) => p.jour === jour) && !opt("forcer")) { console.log(`Déjà publié aujourd'hui (${jour}), rien à faire.`); process.exit(0); }
  if (!process.env.META_TOKEN) { console.log("! secret META_TOKEN_PLONGEO absent : visuels préparés, rien publié."); process.exit(0); }
  if (!config.page_id) { console.log("! page_id Plongéo vide dans config.json : visuels préparés, rien publié."); process.exit(0); }
  const pub = JSON.parse(readFileSync(join(sortie, "publication.json"), "utf8"));
  if (pub.jour !== jour) throw new Error(`publication préparée pour ${pub.jour}, pas pour aujourd'hui`);
  await publierPlongeo(pub, config);
  histo.publies.push({ jour, sujet: pub.sujet, le: new Date().toISOString() });
  writeFileSync(HISTO, JSON.stringify(histo, null, 2));

} else if (commande === "apercu") {
  const d = join(ICI, "..", "apercu"); mkdirSync(d, { recursive: true });
  const a = new Atelier();
  for (const [i, s] of CONTENUS.entries()) { await rendre(a, s, d, `${String(i + 1).padStart(2, "0")}-${s.id}`); console.log("✓", s.id); }
  writeFileSync(join(d, "avatar.png"), await a.avatar());
  writeFileSync(join(d, "couverture.png"), await a.couverture());
} else {
  console.log("Usage : lancer.mjs preparer | publier | apercu [--sujet id] [--forcer]");
}

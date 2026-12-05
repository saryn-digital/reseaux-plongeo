// Visuels Plongéo : posts 1080×1350, stories 1080×1920, avatar et couverture.
// Charte reprise du site plongeo.fr : nuit #0B1220, eau #46E3F0 → #0A84FF, blanc, police Inter Tight.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const require = createRequire(import.meta.url);
const ICI = dirname(fileURLToPath(import.meta.url));
export const C = { nuit: "#0B1220", nuit2: "#17233D", cyan: "#46E3F0", bleu: "#0A84FF", blanc: "#FFFFFF", gris: "#A9B4C8" };
const EAU = `linear-gradient(135deg, ${C.cyan} 0%, ${C.bleu} 100%)`;
const NUIT = `linear-gradient(180deg, ${C.nuit2} 0%, ${C.nuit} 100%)`;

const police = (p) => readFileSync(join(dirname(require.resolve("@fontsource/inter-tight/package.json")), "files", `inter-tight-latin-${p}-normal.woff`));
const FONTS = [400, 500, 600, 700, 800].map((w) => ({ name: "Inter Tight", weight: w, style: "normal", data: police(w) }));

const h = (type, style = {}, ...enfants) => {
  const e = enfants.flat().filter((x) => x !== null && x !== false && x !== undefined && x !== "");
  return { type, props: { style: { display: "flex", ...style }, children: e.length === 1 ? e[0] : e } };
};
const img = (src, style) => ({ type: "img", props: { src, style } });
const uri = (o, type) => `data:${type};base64,${o.toString("base64")}`;
const svgPng = (fichier, largeur) => uri(new Resvg(readFileSync(join(ICI, "marque", fichier), "utf8"), { fitTo: { mode: "width", value: largeur } }).render().asPng(), "image/png");
const LOGO_BLANC = svgPng("logo-blanc.svg", 1400); // 693.4 × 125.9
const SYMBOLE = svgPng("symbole.svg", 1000); //       236.6 × 137.9
const MIRE = svgPng("mire-50.svg", 900);
const lueurs = {};
/** Halo lumineux (dégradé radial rendu en PNG : satori rend mal les radial-gradient transparents). */
const lueur = (couleur, opacite, taille, style) => {
  const k = couleur + opacite;
  lueurs[k] ??= uri(new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><radialGradient id="g"><stop offset="0" stop-color="${couleur}" stop-opacity="${opacite}"/><stop offset="1" stop-color="${couleur}" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="200" fill="url(#g)"/></svg>`).render().asPng(), "image/png");
  return img(lueurs[k], { position: "absolute", width: taille, height: taille, ...style });
};
export const photo = (nom) => uri(readFileSync(join(ICI, "photos", nom)), "image/jpeg");
const logo = (l) => img(LOGO_BLANC, { width: l, height: Math.round((l * 125.9) / 693.4) });
const symbole = (l) => img(SYMBOLE, { width: l, height: Math.round((l * 137.9) / 236.6) });

const pastille = (texte, t = 26) =>
  h("div", { background: EAU, color: C.nuit, borderRadius: 999, padding: `${t * 0.42}px ${t * 0.95}px`, fontSize: t, fontWeight: 700, letterSpacing: 3, alignSelf: "flex-start" }, texte);
const verre = (enfants, style = {}) =>
  h("div", { flexDirection: "column", background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(255,255,255,0.16)", borderRadius: 36, padding: "34px 40px", ...style }, enfants);
/** Repères d'implantation (les « coins » du logo) dessinés autour d'une zone. */
const coins = (l, haut, c = 56, ep = 7, couleur = "#fff") => {
  const b = { position: "absolute", width: c, height: c, borderColor: couleur, borderStyle: "solid" };
  return h("div", { position: "absolute", left: 0, top: 0, width: l, height: haut },
    h("div", { ...b, left: 0, top: 0, borderWidth: `${ep}px 0 0 ${ep}px`, borderTopLeftRadius: 6 }),
    h("div", { ...b, right: 0, top: 0, borderWidth: `${ep}px ${ep}px 0 0`, borderTopRightRadius: 6 }),
    h("div", { ...b, left: 0, bottom: 0, borderWidth: `0 0 ${ep}px ${ep}px`, borderBottomLeftRadius: 6 }),
    h("div", { ...b, right: 0, bottom: 0, borderWidth: `0 ${ep}px ${ep}px 0`, borderBottomRightRadius: 6 }));
};
const pied = (texte = "plongeo.fr", haut) =>
  h("div", { position: "absolute", left: 80, right: 80, bottom: haut > 1400 ? 110 : 64, justifyContent: "space-between", alignItems: "center", color: C.gris, fontSize: 28, fontWeight: 600 },
    h("div", {}, texte), h("div", { letterSpacing: 4, fontSize: 22 }, "BIENTÔT"));

export class Atelier {
  async png(arbre, l = 1080, haut = 1350) {
    const svg = await satori(h("div", { width: l, height: haut, fontFamily: "Inter Tight", position: "relative", overflow: "hidden", color: C.blanc, background: C.nuit }, arbre), { width: l, height: haut, fonts: FONTS });
    return new Resvg(svg, { fitTo: { mode: "width", value: l } }).render().asPng();
  }

  /* ---------------------------------------------------- identité de la page */
  avatar() {
    return this.png(h("div", { width: 1080, height: 1080, background: NUIT, alignItems: "center", justifyContent: "center" }, symbole(640)), 1080, 1080);
  }
  /** Couverture Facebook 1640×624 : le jardin « après » avec le message, contenu centré (recadrage mobile). */
  couverture() {
    return this.png(h("div", { width: 1640, height: 624 },
      img(photo("apres.jpg"), { position: "absolute", left: 0, top: -560, width: 2000, height: 1252 }),
      h("div", { position: "absolute", left: 0, top: 0, width: 1640, height: 624, background: "linear-gradient(90deg, rgba(11,18,32,0.95) 0%, rgba(11,18,32,0.75) 30%, rgba(11,18,32,0) 58%)" }),
      h("div", { position: "absolute", left: 110, top: 150, flexDirection: "column", gap: 22 },
        logo(420),
        h("div", { fontSize: 46, fontWeight: 700, lineHeight: 1.1, width: 520, letterSpacing: -1 }, "Votre client voit sa piscine dans son jardin."),
        h("div", { fontSize: 28, fontWeight: 500, color: "#D5DEEC" }, "L'implantation sur photo pour les pisciniers · Bientôt"))), 1640, 624);
  }

  /* ---------------------------------------------------- gabarits de publication */
  /** Grande photo en haut (paysage, pas recadrée sur le bassin), texte dessous sur fond nuit. */
  pleinePhoto({ photo: p, etiquette, titre, texte, haut = 1350 }) {
    const grand = haut > 1400;
    const hp = grand ? 1180 : 820; // hauteur de la photo
    const lp = Math.round((hp * 1860) / 1164); // largeur au ratio d'origine, centrée
    return this.png(h("div", { width: 1080, height: haut, background: C.nuit },
      img(photo(p), { position: "absolute", left: Math.round((1080 - lp) / 2), top: 0, width: lp, height: hp }),
      h("div", { position: "absolute", left: 0, top: 0, width: 1080, height: hp + 2, background: "linear-gradient(180deg, rgba(11,18,32,0.6) 0%, rgba(11,18,32,0) 18%, rgba(11,18,32,0) 72%, rgba(11,18,32,1) 100%)" }),
      h("div", { position: "absolute", left: 80, top: grand ? 150 : 64 }, logo(230)),
      h("div", { position: "absolute", left: 80, right: 80, top: hp - (grand ? 60 : 70), flexDirection: "column", gap: 20 },
        etiquette ? pastille(etiquette) : null,
        h("div", { fontSize: 78, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }, titre),
        texte ? h("div", { fontSize: 34, fontWeight: 500, lineHeight: 1.35, color: "#C9D3E3" }, texte) : null),
      pied(undefined, haut)), 1080, haut);
  }

  /** Capture de l'outil posée en carte sur fond nuit, titre au-dessus (coulisses). */
  capture({ photo: p, ratio, etiquette, titre, texte, flou = 0, haut = 1350 }) {
    const max = haut > 1400 ? 1000 : 600; // hauteur maxi de la capture
    const l = Math.min(920, Math.round(max * ratio)), hc = Math.round(l / ratio);
    const grand = haut > 1400;
    return this.png(h("div", { width: 1080, height: haut, background: NUIT, flexDirection: "column", padding: grand ? "150px 80px 0" : "72px 80px 0" },
      lueur(C.bleu, 0.38, 1500, { left: -210, top: haut * 0.25 }),
      logo(220),
      h("div", { flexDirection: "column", flexGrow: grand ? 1 : 0, justifyContent: "center", paddingBottom: grand ? 200 : 0 },
      h("div", { flexDirection: "column", gap: 20, marginTop: grand ? 0 : 56 },
        etiquette ? pastille(etiquette) : null,
        h("div", { fontSize: 66, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }, titre),
        texte ? h("div", { fontSize: 32, fontWeight: 500, lineHeight: 1.38, color: C.gris }, texte) : null),
      h("div", { marginTop: 54, alignSelf: "center", width: l, height: hc, borderRadius: 28, overflow: "hidden", border: "2px solid rgba(255,255,255,0.14)", boxShadow: "0 30px 80px rgba(0,0,0,0.55)" },
        img(photo(p), { width: l, height: hc, objectFit: "cover", filter: flou ? `blur(${flou}px)` : "none" }))),
      pied(undefined, haut)), 1080, haut);
  }

  /** Avant / après côte à côte (coupé en diagonale douce : moitié haute avant, moitié basse après). */
  avantApres({ titre, texte, haut = 1350 }) {
    const grand = haut > 1400;
    const l = grand ? 920 : 700, hc = Math.round((l * 1164) / 1860);
    const bloc = (p, mot) => h("div", { width: l, height: hc, borderRadius: 28, overflow: "hidden", position: "relative", border: "2px solid rgba(255,255,255,0.14)" },
      img(photo(p), { width: l, height: hc, objectFit: "cover" }),
      h("div", { position: "absolute", left: 22, top: 22, background: "rgba(11,18,32,0.75)", borderRadius: 999, padding: "10px 22px", fontSize: 26, fontWeight: 700, letterSpacing: 2 }, mot));
    return this.png(h("div", { width: 1080, height: haut, background: NUIT, flexDirection: "column", alignItems: "center", padding: grand ? "150px 80px 0" : "64px 80px 0" },
      h("div", { alignSelf: "flex-start" }, logo(220)),
      h("div", { alignSelf: "flex-start", fontSize: 60, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05, marginTop: grand ? 90 : 34 }, titre),
      texte ? h("div", { alignSelf: "flex-start", fontSize: 30, fontWeight: 500, color: C.gris, marginTop: 14 }, texte) : null,
      h("div", { flexDirection: "column", gap: grand ? 30 : 20, marginTop: grand ? 70 : 30 }, bloc("avant.jpg", "AVANT"), bloc("apres-cote.jpg", "APRÈS")),
      pied(undefined, haut)), 1080, haut);
  }

  /** Visuel typographique pur (annonce, question, teaser). */
  texte({ surtitre, titre, texte, grandSymbole, mire, haut = 1350 }) {
    const grand = haut > 1400;
    return this.png(h("div", { width: 1080, height: haut, background: NUIT, flexDirection: "column", justifyContent: "center", padding: "0 90px" },
      lueur(C.cyan, 0.30, 1100, { right: -380, top: -380 }),
      lueur(C.bleu, 0.40, 1300, { left: -500, bottom: -500 }),
      h("div", { position: "absolute", left: 90, top: grand ? 150 : 80 }, logo(230)),
      grandSymbole ? h("div", { marginBottom: 60 }, symbole(360)) : null,
      mire ? h("div", { marginBottom: 56, width: 380, height: 380, borderRadius: 22, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.5)", transform: "rotate(-6deg)" }, img(MIRE, { width: 380, height: 380 })) : null,
      surtitre ? h("div", { marginBottom: 26 }, pastille(surtitre, 28)) : null,
      h("div", { fontSize: grand ? 104 : 96, fontWeight: 800, lineHeight: 1.0, letterSpacing: -3, flexWrap: "wrap" }, titre),
      texte ? h("div", { fontSize: 36, fontWeight: 500, lineHeight: 1.38, color: "#C9D3E3", marginTop: 34 }, texte) : null,
      pied(undefined, haut)), 1080, haut);
  }

  /** Trois étapes en cartes de verre. */
  etapes({ titre, etapes, haut = 1350 }) {
    const grand = haut > 1400;
    return this.png(h("div", { width: 1080, height: haut, background: NUIT, flexDirection: "column", padding: grand ? "150px 80px 0" : "72px 80px 0" },
      img(photo("apres.jpg"), { position: "absolute", left: 0, top: 0, width: 1080, height: haut, objectFit: "cover", opacity: 0.28 }),
      h("div", { position: "absolute", left: 0, top: 0, width: 1080, height: haut, background: "linear-gradient(180deg, rgba(11,18,32,0.6), rgba(11,18,32,0.95))" }),
      logo(220),
      h("div", { fontSize: grand ? 84 : 70, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.04, marginTop: grand ? 200 : 60 }, titre),
      h("div", { flexDirection: "column", gap: grand ? 40 : 26, marginTop: grand ? 140 : 52 },
        etapes.map(([t, d], i) => verre([
          h("div", { alignItems: "center", gap: 22 },
            h("div", { width: 62, height: 62, borderRadius: 62, background: EAU, color: C.nuit, fontSize: 32, fontWeight: 800, alignItems: "center", justifyContent: "center" }, String(i + 1)),
            h("div", { fontSize: 42, fontWeight: 700 }, t)),
          h("div", { fontSize: 30, fontWeight: 500, color: "#C9D3E3", marginTop: 14, lineHeight: 1.35 }, d)]))),
      pied(undefined, haut)), 1080, haut);
  }
}

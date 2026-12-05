#!/usr/bin/env node
/**
 * Génère index.html à partir de src/template.html et content/site.json.
 *
 * Pourquoi un générateur plutôt que du JavaScript côté visiteur :
 * le contenu modifié par le client doit se retrouver dans le HTML servi,
 * sinon Google indexe l'ancien texte. Ici le HTML est reconstruit à chaque
 * déploiement, donc il est toujours à jour et toujours statique.
 *
 * Aucune dépendance : `node build.js` suffit.
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TEMPLATE = path.join(ROOT, 'src', 'template.html');
const CONTENT = path.join(ROOT, 'content', 'site.json');
const OUTPUT = path.join(ROOT, 'index.html');

/* ------------------------------------------------------------------ *
 * Mini moteur de gabarit
 *
 *   {{ chemin.vers.valeur }}    insère la valeur, caractères HTML échappés
 *   {{& chemin }}               insère la valeur telle quelle (HTML autorisé)
 *   {{# liste }} … {{/ liste }} répète le bloc pour chaque élément
 *   {{ . }}                     l'élément courant, pour une liste de textes
 *
 * Les blocs peuvent être imbriqués tant que les noms diffèrent
 * (services.liste contenant points, par exemple).
 * ------------------------------------------------------------------ */

function lookup(context, chemin) {
  if (chemin === '.') return context['.'];
  return chemin.split('.').reduce(
    (valeur, cle) => (valeur == null ? undefined : valeur[cle]),
    context
  );
}

function echapper(valeur) {
  return String(valeur)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rendre(gabarit, context) {
  // 1. Les boucles d'abord, pour que les variables internes voient l'élément courant.
  gabarit = gabarit.replace(
    /\{\{#\s*([\w.]+)\s*\}\}([\s\S]*?)\{\{\/\s*\1\s*\}\}/g,
    (_, chemin, interieur) => {
      const liste = lookup(context, chemin);
      if (!Array.isArray(liste)) {
        throw new Error(`{{# ${chemin} }} : « ${chemin} » n'est pas une liste dans content/site.json`);
      }
      return liste
        .map((element) => {
          const sousContexte =
            element !== null && typeof element === 'object'
              ? { ...context, ...element, '.': element }
              : { ...context, '.': element };
          return rendre(interieur, sousContexte);
        })
        .join('');
    }
  );

  // 2. Valeurs brutes.
  gabarit = gabarit.replace(/\{\{&\s*([\w.]+|\.)\s*\}\}/g, (_, chemin) => {
    const valeur = lookup(context, chemin);
    if (valeur === undefined) throw new Error(`{{& ${chemin} }} : valeur absente de content/site.json`);
    return String(valeur);
  });

  // 3. Valeurs échappées.
  gabarit = gabarit.replace(/\{\{\s*([\w.]+|\.)\s*\}\}/g, (_, chemin) => {
    const valeur = lookup(context, chemin);
    if (valeur === undefined) throw new Error(`{{ ${chemin} }} : valeur absente de content/site.json`);
    return echapper(valeur);
  });

  return gabarit;
}

/* ------------------------------------------------------------------ *
 * Génération
 * ------------------------------------------------------------------ */

function construire() {
  for (const fichier of [TEMPLATE, CONTENT]) {
    if (!fs.existsSync(fichier)) {
      throw new Error(`Fichier introuvable : ${path.relative(ROOT, fichier)}`);
    }
  }

  const gabarit = fs.readFileSync(TEMPLATE, 'utf8');

  let contenu;
  try {
    contenu = JSON.parse(fs.readFileSync(CONTENT, 'utf8'));
  } catch (erreur) {
    throw new Error(`content/site.json est un JSON invalide : ${erreur.message}`);
  }

  // Valeurs déduites de l'adresse : inutile de les faire ressaisir dans le CMS,
  // elles doivent toujours concorder avec les champs ci-dessus.
  const e = contenu.entreprise || {};
  contenu.carte_requete = encodeURIComponent(
    `${e.adresse_rue || ''}, ${e.adresse_code_postal || ''} ${e.adresse_ville || ''}`.trim()
  );
  contenu.departement_numero = String(e.adresse_code_postal || '').slice(0, 2);

  let html = rendre(gabarit, contenu);

  // Bandeau pour que personne ne modifie le fichier généré par erreur.
  html = html.replace(
    /^<!DOCTYPE html>/i,
    '<!DOCTYPE html>\n<!--\n  FICHIER GÉNÉRÉ — NE PAS MODIFIER À LA MAIN.\n' +
      '  Les textes et photos se changent dans le CMS, ou dans content/site.json.\n' +
      '  La mise en page se change dans src/template.html.\n' +
      '  Régénérer avec : node build.js\n-->'
  );

  // Garde-fou : si un marqueur subsiste, le gabarit et le contenu ont divergé.
  const restes = html.match(/\{\{[^}]*\}\}/g);
  if (restes) {
    throw new Error(
      `Marqueurs non remplacés dans le HTML généré : ${[...new Set(restes)].join(', ')}`
    );
  }

  fs.writeFileSync(OUTPUT, html, 'utf8');
  const ko = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(0);
  console.log(`index.html généré — ${ko} Ko`);
}

try {
  construire();
} catch (erreur) {
  console.error('\nÉchec de la génération du site :');
  console.error('  ' + erreur.message + '\n');
  process.exit(1);
}

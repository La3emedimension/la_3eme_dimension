// Génère des versions allégées (WebP, 640 px et 1280 px de large) des photos de public/assets
// dans public/assets/v/. Les pages affichent ces versions ; l'original reste pour l'agrandissement.
// Ne recrée que ce qui manque : lancé automatiquement avant chaque build (npm run build).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const racine = path.resolve('public/assets');
const sortie = path.join(racine, 'v');
const LARGEURS = [640, 1280];
const ext = /\.(jpe?g|png|webp)$/i;

function* fichiers(dossier) {
	for (const e of fs.readdirSync(dossier, { withFileTypes: true })) {
		const p = path.join(dossier, e.name);
		if (e.isDirectory()) { if (p !== sortie) yield* fichiers(p); }
		else if (ext.test(e.name)) yield p;
	}
}

let crees = 0;
for (const f of fichiers(racine)) {
	const rel = path.relative(racine, f).replace(ext, '');
	const cibles = LARGEURS.map((w) => [w, path.join(sortie, `${rel}-${w}.webp`)]);
	if (cibles.every(([, c]) => fs.existsSync(c) && fs.statSync(c).mtimeMs >= fs.statSync(f).mtimeMs)) continue;
	let meta;
	try { meta = await sharp(f).metadata(); } catch { continue; }
	if ((meta.pages ?? 1) > 1 || !meta.width) continue; // images animées : on n'y touche pas
	const taille = fs.statSync(f).size;
	for (const [w, c] of cibles) {
		if (meta.width < w * 1.15) continue; // déjà petite : l'original suffit
		fs.mkdirSync(path.dirname(c), { recursive: true });
		await sharp(f).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, alphaQuality: 90 }).toFile(c);
		if (fs.statSync(c).size >= taille) fs.rmSync(c); // pas plus lourde que l'original
		else crees++;
	}
}
console.log(`vignettes : ${crees} créée(s)`);

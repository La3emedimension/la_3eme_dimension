// Version allégée d'une image de /assets/ (générée par scripts/vignettes.mjs), sinon l'original.
import fs from 'node:fs';
import path from 'node:path';

const pub = path.join(process.cwd(), 'public');
const cache = new Map<string, string>();

export function vignette(src: string | undefined, largeur: 640 | 1280 = 640): string {
	if (!src) return src ?? '';
	const cle = `${src}@${largeur}`;
	const deja = cache.get(cle);
	if (deja) return deja;
	let res = src;
	// chemins du site, y compris écrits en adresse complète (https://la3emedim.fr/assets/…)
	const m = src.replace(/^https:\/\/la3emedim\.fr(?=\/assets\/)/, '').match(/^\/assets\/(?!v\/)(.+)\.(jpe?g|png|webp)$/i);
	if (m) {
		const candidat = `/assets/v/${decodeURI(m[1])}-${largeur}.webp`;
		if (fs.existsSync(path.join(pub, candidat))) res = encodeURI(candidat);
	}
	cache.set(cle, res);
	return res;
}

/** srcset des versions allégées (640w, 1280w) ; l'original complète le jeu quand il n'y a pas de 1280.
 *  `largeur` = largeur réelle de l'original. undefined s'il n'y a aucune version allégée. */
export function jeuVignettes(src: string | undefined, largeur?: number): string | undefined {
	if (!src) return undefined;
	const v = ([640, 1280] as const).map((w) => [w, vignette(src, w)] as const).filter(([, s]) => s !== src);
	if (!v.length) return undefined;
	const jeu = v.map(([w, s]) => `${s} ${w}w`);
	if (v.length === 1 && largeur) jeu.push(`${src} ${largeur}w`);
	return jeu.join(', ');
}

// Vidéos en boucle de la refonte (voir VideoBoucle.astro).
// - lecture seulement quand la vidéo est visible, pour ménager les téléphones ;
// - le bouton met en pause ou relance, et ce choix est respecté ensuite ;
// - si le visiteur a réduit les animations, rien ne démarre tout seul.
const reduit = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initVideosBoucle(racine: ParentNode = document) {
	const boites = racine.querySelectorAll<HTMLElement>('[data-video-boucle]:not([data-pret])');
	if (!boites.length) return;

	const observateur = new IntersectionObserver((entrees) => {
		for (const e of entrees) {
			const boite = e.target as HTMLElement;
			boite.dataset.visible = e.isIntersecting ? '1' : '';
			mettreAJour(boite);
		}
	}, { threshold: 0.25 });

	// Images d'attente différées : posées un peu avant que la vidéo n'arrive à l'écran
	const approche = new IntersectionObserver((entrees) => {
		for (const e of entrees) {
			if (!e.isIntersecting) continue;
			const video = (e.target as HTMLElement).querySelector('video')!;
			if (video.dataset.poster) { video.poster = video.dataset.poster; delete video.dataset.poster; }
			approche.unobserve(e.target);
		}
	}, { rootMargin: '600px 0px' });

	boites.forEach((boite) => {
		boite.dataset.pret = '1';
		if (boite.querySelector('video[data-poster]')) approche.observe(boite);
		// Choix initial : lecture automatique, sauf animations réduites
		boite.dataset.voulu = reduit() ? 'pause' : 'lecture';
		const video = boite.querySelector('video')!;
		const bouton = boite.querySelector<HTMLButtonElement>('[data-video-toggle]')!;
		const basculer = () => {
			boite.dataset.voulu = boite.dataset.voulu === 'lecture' ? 'pause' : 'lecture';
			mettreAJour(boite);
		};
		bouton.addEventListener('click', basculer);
		video.addEventListener('click', basculer);
		observateur.observe(boite);
	});
}

function mettreAJour(boite: HTMLElement) {
	const video = boite.querySelector('video')!;
	const jouer = boite.dataset.voulu === 'lecture' && boite.dataset.visible === '1';
	if (jouer && video.paused) {
		video.play().catch(() => { boite.dataset.voulu = 'pause'; afficher(boite, false); });
	} else if (!jouer && !video.paused) {
		video.pause();
	}
	afficher(boite, boite.dataset.voulu === 'lecture');
}

function afficher(boite: HTMLElement, lecture: boolean) {
	const bouton = boite.querySelector<HTMLButtonElement>('[data-video-toggle]')!;
	boite.classList.toggle('lecture', lecture);
	bouton.setAttribute('aria-label', (lecture ? boite.dataset.labelPause : boite.dataset.labelPlay) || '');
	bouton.setAttribute('aria-pressed', lecture ? 'true' : 'false');
}

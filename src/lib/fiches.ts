// Ce que la refonte ajoute aux fiches des trois instruments : couleur, logo, phrase courte,
// chiffres clés, blocs de la maquette et ordre d'affichage. Le reste du contenu (et le
// référencement) vient toujours des fichiers src/content/products/*.json.
//
// `plan` donne l'ordre des blocs. Entrées possibles :
//   'chiffres' | 'intro' | 'questions'        blocs de la refonte
//   'x:<nom>'                                 bloc supplémentaire défini dans `blocs`
//   '<id de section>'                         une section du JSON (affichée selon son type)
//   { videos: [ids] }                         plusieurs sections vidéo réunies
//   { duo: [ 'x:<nom>' | '<id>' ] }           blocs de couleur côte à côte
// Les sections du JSON absentes du plan s'affichent quand même, avant la commande.

import type { Locale } from '../i18n';

export type Couleur = 'rose' | 'bleu' | 'jaune';

export type Bloc =
	| { type: 'texte-image'; titre: string; texte: string; image: { src: string; alt: string; position?: string }; action?: { texte: string; href: string; couleur?: Couleur | 'sombre' }; inverse?: boolean }
	| { type: 'grande-photo'; src: string; alt: string; phrase?: string; position?: string }
	| { type: 'deux-photos'; titre: string; sousTitre?: string; photos: { src: string; alt: string; titre: string; legende: string; position?: string }[] }
	| { type: 'couleur'; couleur: Couleur; titre: string; texte: string; action: string; href: string };

export interface Fiche {
	couleur: Couleur;
	logo?: { src: string; width: number; height: number; largeur?: string };
	logoTexte?: string;
	sousTitre?: string;
	phrase: string;
	action: { texte: string; href?: string };
	image: { src: string; alt: string; width: number; height: number };
	chiffres: [string, string][];
	intro: { titre: string; media?: 'video-impression'; image?: { src: string; alt: string }; specs?: [string, string][]; texte?: string };
	blocs: Record<string, Bloc>;
	/** Variante d'affichage pour certaines sections du JSON */
	variantes?: Record<string, 'modules' | 'ce-soir'>;
	/** Image posée à côté d'une section (caractéristiques, etc.) */
	images?: Record<string, { src: string; alt: string; position?: string }>;
	questions?: { question: string; answer: string }[];
	barre: string;
	plan: (string | { videos: string[] } | { duo: string[] })[];
	autres?: string[];
}

const mailPicco = (locale: Locale) => locale === 'en'
	? 'mailto:la3emedim@gmail.com?subject=Picco%20Pre-order&body=Hello%2C%20I%20would%20like%20to%20be%20notified%20when%20Picco%20pre-orders%20open.'
	: 'mailto:la3emedim@gmail.com?subject=Pr%C3%A9commande%20Picco&body=Bonjour%2C%20je%20souhaite%20%C3%AAtre%20inform%C3%A9(e)%20de%20l%27ouverture%20des%20pr%C3%A9commandes%20du%20Picco.';

const logoLumi = { src: '/assets/refonte/logo-lumi.webp', width: 1095, height: 579, largeur: 'min(100%, 230px)' };
const logoSmallest = { src: '/assets/refonte/logo-smallest-jaune.webp', width: 1059, height: 316, largeur: 'min(100%, 320px)' };

const fr: Record<string, Fiche> = {
	lumi: {
		couleur: 'rose',
		logo: logoLumi,
		phrase: 'On la monte en famille, on comprend comment elle marche, et on observe la Lune le soir même.',
		action: { texte: 'Commander le kit' },
		image: { src: '/assets/refonte/lumi-detouree.webp', alt: 'La Lumi assemblée, jaune, bleue et rose', width: 959, height: 920 },
		chiffres: [['50 mm', 'd’objectif'], ['10 fois', 'de grossissement'], ['15 min à 1 h', 'de montage'], ['20 jours', 'de délai environ']],
		intro: { titre: 'Pour découvrir l’optique en famille', image: { src: '/assets/lumi-2026-1.jpg', alt: 'Lunette astronomique en kit Lumi assemblée, à côté de maquettes de la Lune et de Saturne et d’un carnet d’observation' } },
		variantes: { 'section-learn': 'modules', 'section-observe': 'ce-soir' },
		images: { 'section-specs': { src: '/assets/lumi-2026-5.jpg', alt: 'Détail du tube de la lunette astronomique Lumi, pièces jaunes, bleues et roses' } },
		blocs: {
			sens: { type: 'texte-image', titre: 'Un seul sens possible', texte: '<p>Chaque module ne s’emboîte que d’une façon. On ne peut pas se tromper, et on comprend à quoi sert la pièce en la posant. À faire avec un adulte.</p>', image: { src: '/assets/lumi-2026-7.jpg', alt: 'Pièces de la lunette astronomique Lumi avant assemblage' }, action: { texte: 'Voir le montage en vidéo', href: '#section-video-assembly', couleur: 'bleu' } },
			prenom: { type: 'couleur', couleur: 'jaune', titre: 'Avec un prénom dessus', texte: 'Un prénom ou un logo gravé sur le tube, à partir de 300 €.', action: 'Personnaliser la Lumi', href: '/product/lumi-customizable/' },
		},
		barre: 'Commander la Lumi',
		plan: ['chiffres', 'intro', 'section-reviews', 'section-learn', 'x:sens', { videos: ['section-video-assembly', 'section-video-5', 'section-video-4'] }, 'section-observe', 'section-specs', 'section-filter', 'section-press', 'section-gallery', 'section-features', { duo: ['x:prenom', 'section-clef-etoiles'] }, 'questions', 'section-pricing'],
		autres: ['lumi-customizable', 'oculaires', 'smallest'],
	},
	smallest: {
		couleur: 'bleu',
		logo: logoSmallest,
		sousTitre: 'Le 150/750 le plus<br>transportable',
		phrase: 'Un télescope de 150 mm qui passe en cabine d’avion et se monte sans outils.',
		action: { texte: 'Commander' },
		image: { src: '/assets/refonte/smallest-detoure.webp', alt: 'Le Smallest monté, ses tubes en carbone reliant les deux cages', width: 1112, height: 736 },
		chiffres: [['150 mm', 'de miroir'], ['750 mm', 'de focale'], ['4 kg', 'avec les optiques'], ['4 min', 'de montage']],
		intro: {
			titre: 'L’astronomie nomade sans compromis',
			media: 'video-impression',
			texte: '<p>Le Smallest donne un sens à l’astronomie nomade en combinant les performances d’un télescope 150/750 avec une forte portabilité. Conçu pour les astronomes qui refusent de choisir entre qualité optique et mobilité.</p>',
			specs: [['l25cm x L25cm x H20cm', 'Structure en format transport'], ['l6cm x L87cm', 'Tiges en format transport'], ['4kg', 'Poids total']],
		},
		images: { 'section-specs': { src: '/assets/smallestnuit_2.jpg', alt: 'Le miroir du Smallest reflète le ciel étoilé' } },
		blocs: {
			tailles: { type: 'deux-photos', titre: 'Deux tailles', sousTitre: 'Replié pour la route, déplié pour le ciel', photos: [
				{ src: '/assets/smallest-20.jpg', alt: 'Le Smallest replié, ses tubes attachés à côté', titre: 'Dans le sac', legende: '25 × 25 × 20 cm' },
				{ src: '/assets/smallestnuit_4.jpg', alt: 'Le Smallest déplié dans les vignes, la nuit', titre: 'Sous le ciel', legende: '25 × 25 × 87 cm' },
			] },
			dedans: { type: 'texte-image', titre: 'Tout tient dedans', texte: '<p>La base, les tubes et la notice se rangent dans un seul sac. Une fois sur place, chaque pièce trouve sa place sans outils, et on observe quatre minutes plus tard.</p>', image: { src: '/assets/smallest-24.jpg', alt: 'Le Smallest rangé dans son sac, tubes posés sur la structure' }, action: { texte: 'Voir le montage en vidéo', href: '#section-video', couleur: 'jaune' }, inverse: true },
			phrase: { type: 'grande-photo', src: '/assets/smallestnuit_5.jpg', alt: 'Raphaël monte le Smallest de nuit, au bord d’une vigne' },
			kit: { type: 'couleur', couleur: 'jaune', titre: 'Déjà un 150/750 ?', texte: 'Prenez la structure seule et montez‑y vos miroirs. 550 €, sans optiques.', action: 'Commander la structure', href: 'mailto:la3emedim@gmail.com?subject=Kit%20Smallest%20sans%20optiques' },
		},
		questions: [
			{ question: 'Quand est-ce que je le reçois ?', answer: 'Chaque Smallest est fabriqué à la main. Le délai dépend des commandes en cours, je vous l’indique quand vous m’écrivez.' },
			{ question: 'Quels miroirs sont montés dessus ?', answer: 'Des optiques industrielles vérifiées. Des miroirs artisanaux de Gallifrey Optics ou Zen Optics sont possibles sur demande.' },
			{ question: 'Que faut-il prévoir en plus ?', answer: 'Un oculaire de 1,25 pouce, non fourni. La <a href="/product/oculaires/">boutique</a> en propose à partir de 15 €.' },
			{ question: 'Et le réglage des miroirs ?', answer: 'Il se fait avec un <a href="/product/cheshire/">Cheshire</a>, un petit outil vendu 25 € à la boutique.' },
			{ question: 'Il passe vraiment en cabine ?', answer: 'Oui, replié il respecte les dimensions d’un bagage cabine et tient dans un sac à dos.' },
		],
		barre: 'Commander le Smallest',
		plan: ['chiffres', 'intro', 'section-reviews', 'x:tailles', 'x:dedans', { videos: ['section-video', 'section-video-grid'] }, 'section-features', 'x:phrase', 'section-specs', 'section-gallery', { duo: ['x:kit', 'section-clef-etoiles'] }, 'section-community', 'questions', 'section-pricing'],
		autres: ['cheshire', 'oculaires', 'miroir-150-750'],
	},
	picco: {
		couleur: 'jaune',
		logoTexte: 'Picco',
		sousTitre: 'Le télescope<br>de voyage',
		phrase: 'Un télescope de 114 mm qui pèse 1,5 kg. La précommande ouvre début 2027.',
		action: { texte: 'M’inscrire à la précommande', href: mailPicco('fr') },
		image: { src: '/assets/refonte/picco-detoure.webp', alt: 'Le Picco monté, structure noire et tubes gris', width: 926, height: 1081 },
		chiffres: [['114 mm', 'de miroir'], ['450 mm', 'de focale'], ['1,5 kg', 'sur la balance'], ['1,25"', 'porte-oculaire standard']],
		intro: { titre: 'Télescope de Newton 114/450', image: { src: '/assets/Piccov2_4.jpeg', alt: 'Télescope Picco 114/450' } },
		images: {},
		blocs: {
			boite: { type: 'texte-image', titre: 'Il se referme comme une boîte', texte: '<p>La base et la tête se replient l’une sur l’autre, tenues par une sangle. Les tubes se rangent à côté. On l’attrape d’une main et on sort.</p>', image: { src: '/assets/Piccov2_2.JPG', alt: 'Le Picco replié en boîte, ses tubes attachés à côté' }, inverse: true },
			balcon: { type: 'grande-photo', src: '/assets/Piccov2_6.jpeg', alt: 'Le Picco pointé vers le ciel à la tombée de la nuit', phrase: 'Observez partout.' },
			etat: { type: 'couleur', couleur: 'rose', titre: 'Où en est-il ?', texte: 'Il est encore en développement. La couleur que vous voyez peut changer d’ici sa sortie.', action: 'Être prévenu', href: mailPicco('fr') },
		},
		questions: [
			{ question: 'Comment je le réserve ?', answer: 'Inscrivez-vous par mail. Vous serez prévenu à l’ouverture des précommandes, début 2027.' },
			{ question: 'Je paie quand ?', answer: 'Rien pour l’instant. Un acompte sera demandé au moment de la commande.' },
			{ question: 'Il convient pour débuter ?', answer: 'Oui. Il est livré avec un chercheur. Prévoyez un oculaire de 1,25 pouce, non fourni : la <a href="/product/oculaires/">boutique</a> en propose.' },
			{ question: 'Picco ou Smallest ?', answer: 'Le Picco est le plus léger. Le <a href="/product/smallest/">Smallest</a>, avec son miroir de 150 mm, montre davantage de détails et pèse 4 kg.' },
		],
		barre: 'Être prévenu',
		plan: ['chiffres', 'intro', 'x:boite', 'section-features', 'x:balcon', 'section-specs', 'section-gallery', { duo: ['x:etat'] }, 'questions', 'section-pricing'],
		autres: ['smallest', 'lumi', 'oculaires'],
	},
};

const en: Record<string, Fiche> = {
	lumi: {
		...fr.lumi,
		phrase: 'You build it as a family, you understand how it works, and you look at the Moon the same evening.',
		action: { texte: 'Order the kit' },
		image: { ...fr.lumi.image, alt: 'The assembled Lumi, yellow, blue and pink' },
		chiffres: [['50 mm', 'objective lens'], ['10×', 'magnification'], ['15 min to 1 h', 'to build'], ['20 days', 'lead time, roughly']],
		intro: { titre: 'Discover optics as a family', image: { src: '/assets/lumi-2026-1.jpg', alt: 'Lumi refractor kit assembled, next to models of the Moon and Saturn and an observation notebook' } },
		images: { 'section-specs': { src: '/assets/lumi-2026-5.jpg', alt: 'Detail of the Lumi tube, yellow, blue and pink parts' } },
		blocs: {
			sens: { type: 'texte-image', titre: 'Only one way to fit', texte: '<p>Each module only fits one way. You can’t get it wrong, and you understand what each part does as you put it in place. To be built with an adult.</p>', image: { src: '/assets/lumi-2026-7.jpg', alt: 'Parts of the Lumi refractor before assembly' }, action: { texte: 'Watch the assembly video', href: '#section-video-assembly', couleur: 'bleu' } },
			prenom: { type: 'couleur', couleur: 'jaune', titre: 'With a name on it', texte: 'A first name or a logo engraved on the tube, from 300 €.', action: 'Customise the Lumi', href: '/en/product/lumi-customizable/' },
		},
		barre: 'Order the Lumi',
		plan: ['chiffres', 'intro', 'section-reviews', 'section-learn', 'x:sens', { videos: ['section-video-assembly', 'section-video-2'] }, 'section-observe', 'section-specs', 'section-filter', 'section-press', 'section-gallery', 'section-features', { duo: ['x:prenom', 'section-clef-etoiles'] }, 'questions', 'section-pricing'],
	},
	smallest: {
		...fr.smallest,
		sousTitre: 'The most portable<br>150/750',
		phrase: 'A 150 mm telescope that fits in airline cabin luggage and goes together without tools.',
		action: { texte: 'Order' },
		image: { ...fr.smallest.image, alt: 'The assembled Smallest, its carbon tubes linking the two cages' },
		chiffres: [['150 mm', 'mirror'], ['750 mm', 'focal length'], ['4 kg', 'with the optics'], ['4 min', 'to set up']],
		intro: {
			...fr.smallest.intro,
			titre: 'Travel astronomy without compromise',
			texte: '<p>The Smallest makes travel astronomy worthwhile by combining the performance of a 150/750 telescope with real portability. Designed for observers who refuse to choose between optical quality and mobility.</p>',
			specs: [['25 × 25 × 20 cm', 'Structure, packed for travel'], ['6 × 87 cm', 'Rods, packed for travel'], ['4 kg', 'Total weight']],
		},
		images: { 'section-specs': { src: '/assets/smallestnuit_2.jpg', alt: 'The Smallest mirror reflecting the starry sky' } },
		blocs: {
			tailles: { type: 'deux-photos', titre: 'Two sizes', sousTitre: 'Folded for the road, unfolded for the sky', photos: [
				{ src: '/assets/smallest-20.jpg', alt: 'The Smallest folded, its tubes strapped alongside', titre: 'In the bag', legende: '25 × 25 × 20 cm' },
				{ src: '/assets/smallestnuit_4.jpg', alt: 'The Smallest unfolded among the vines at night', titre: 'Under the sky', legende: '25 × 25 × 87 cm' },
			] },
			dedans: { type: 'texte-image', titre: 'It all fits inside', texte: '<p>The base, the tubes and the instructions go into a single bag. On site, every part finds its place without tools, and you are observing four minutes later.</p>', image: { src: '/assets/smallest-24.jpg', alt: 'The Smallest packed in its bag, tubes resting on the structure' }, action: { texte: 'Watch the assembly video', href: '#section-video', couleur: 'jaune' }, inverse: true },
			phrase: { type: 'grande-photo', src: '/assets/smallestnuit_5.jpg', alt: 'Raphaël sets up the Smallest at night, next to a vineyard' },
			kit: { type: 'couleur', couleur: 'jaune', titre: 'Already own a 150/750?', texte: 'Take the structure alone and fit your own mirrors. 550 €, without optics.', action: 'Order the structure', href: 'mailto:la3emedim@gmail.com?subject=Smallest%20kit%20without%20optics' },
		},
		questions: [
			{ question: 'When will I receive it?', answer: 'Every Smallest is made by hand. Lead time depends on current orders; I’ll tell you when you write to me.' },
			{ question: 'Which mirrors are fitted?', answer: 'Tested industrial optics. Handmade mirrors from Gallifrey Optics or Zen Optics are available on request.' },
			{ question: 'What else do I need?', answer: 'A 1.25 inch eyepiece, not included.' },
			{ question: 'How do I align the mirrors?', answer: 'With a <a href="/en/product/cheshire/">Cheshire</a>, a small tool sold for 25 € in the shop.' },
			{ question: 'Does it really fit in cabin luggage?', answer: 'Yes, folded it meets cabin baggage dimensions and fits in a backpack.' },
		],
		barre: 'Order the Smallest',
		autres: ['cheshire', 'miroir-150-750', 'lumi'],
	},
	picco: {
		...fr.picco,
		sousTitre: 'The travel<br>telescope',
		phrase: 'A 114 mm telescope that weighs 1.5 kg. Pre-orders open in early 2027.',
		action: { texte: 'Sign up for the pre-order', href: mailPicco('en') },
		image: { ...fr.picco.image, alt: 'The assembled Picco, black structure and grey tubes' },
		chiffres: [['114 mm', 'mirror'], ['450 mm', 'focal length'], ['1.5 kg', 'on the scales'], ['1.25"', 'standard focuser']],
		intro: { titre: 'Newtonian 114/450', image: { src: '/assets/Piccov2_4.jpeg', alt: 'Picco 114/450 telescope' } },
		blocs: {
			boite: { type: 'texte-image', titre: 'It closes like a box', texte: '<p>The base and the head fold onto each other, held by a strap. The tubes go alongside. Grab it with one hand and go.</p>', image: { src: '/assets/Piccov2_2.JPG', alt: 'The Picco folded like a box, its tubes strapped alongside' }, inverse: true },
			balcon: { type: 'grande-photo', src: '/assets/Piccov2_6.jpeg', alt: 'The Picco pointing at the sky at dusk', phrase: 'Observe anywhere.' },
			etat: { type: 'couleur', couleur: 'rose', titre: 'Where is it at?', texte: 'It is still in development. The colour you see may change before release.', action: 'Get notified', href: mailPicco('en') },
		},
		questions: [
			{ question: 'How do I reserve one?', answer: 'Sign up by email. You will be notified when pre-orders open, in early 2027.' },
			{ question: 'When do I pay?', answer: 'Nothing for now. A deposit will be requested when you place your order.' },
			{ question: 'Is it good for beginners?', answer: 'Yes. It comes with a finder. You will need a 1.25 inch eyepiece, not included: the <a href="/en/shop/">shop</a> has some.' },
			{ question: 'Picco or Smallest?', answer: 'The Picco is the lightest. The <a href="/en/product/smallest/">Smallest</a>, with its 150 mm mirror, shows more detail and weighs 4 kg.' },
		],
		barre: 'Get notified',
		autres: ['smallest', 'lumi', 'cheshire'],
	},
};

export function ficheDe(slug: string, locale: Locale): Fiche | undefined {
	return (locale === 'en' ? en : fr)[slug];
}

/** Couleur des fiches accessoires, comme sur la boutique */
export const couleurAccessoire: Record<string, Couleur> = {
	'lumi-customizable': 'rose',
	oculaires: 'jaune',
	cheshire: 'bleu',
	'miroir-150-750': 'bleu',
	'sur-mesure': 'jaune',
	'animation-lunette-telescope': 'rose',
};

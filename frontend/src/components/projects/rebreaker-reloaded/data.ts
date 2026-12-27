export type ChannelId = 1 | 2 | 3 | 4;

export const REBREAKER_VERSION = 'v1.1.0';
export const REBREAKER_GITHUB_URL = 'https://github.com/PASCAL-Noa/REBREAKER-Reloaded';
export const REBREAKER_RELEASES_URL =
  'https://github.com/PASCAL-Noa/REBREAKER-Reloaded/releases/latest';
export const REBREAKER_DOXYGEN_URL = 'https://pascal-noa.github.io/REBREAKER-Reloaded/';

export interface TvChannelMeta {
  id: ChannelId;
  code: string;
  title: string;
  color: string;
}

export const TV_CHANNELS: TvChannelMeta[] = [
  {
    id: 1,
    code: 'CH 01',
    title: 'PRÉSENTATION',
    color: '#50dcff',
  },
  {
    id: 2,
    code: 'CH 02',
    title: 'ENGINE',
    color: '#ffaf37',
  },
  {
    id: 3,
    code: 'CH 03',
    title: 'WORKSHOP',
    color: '#ffd73c',
  },
  {
    id: 4,
    code: 'CH 04',
    title: 'ULTIMATES',
    color: '#f54173',
  },
];

export interface GameScreenshot {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export const GAME_SCREENSHOTS: GameScreenshot[] = [
  {
    id: 'main',
    src: '/assets/RebreakerReloaded/screenshots/main.webp',
    title: 'Menu TV CRT',
    caption: 'Grille 9 chaînes avec aperçus animés, molettes rotatives et notes musicales',
  },
  {
    id: 'lvl1',
    src: '/assets/RebreakerReloaded/screenshots/lvl1.webp',
    title: 'Story 1-3 · Ville Néon',
    caption: 'Zone 1 Acte I : parallaxe urbaine, tourelles, bumpers orbitaux et HUD arcade',
  },
  {
    id: 'lvl2',
    src: '/assets/RebreakerReloaded/screenshots/lvl2.webp',
    title: 'Story 1-4 · Orbite',
    caption: 'Zone 1 Acte II : haute atmosphère, satellites, vaisseaux et fissures dynamiques',
  },
  {
    id: 'lvl3',
    src: '/assets/RebreakerReloaded/screenshots/lvl3.webp',
    title: 'Boss 1-B · Plasma Dreadnought',
    caption: 'Combat spatial multi-phases : gravité, météores, bumpers hex et cœur exposé',
  },
  {
    id: 'editor',
    src: '/assets/RebreakerReloaded/screenshots/lvl-edit.webp',
    title: 'Level Editor & Strix Vault',
    caption: '9 briques, 6 mobs, durabilité 1-9 PV, lumières 2D et niveaux Story remixables',
  },
  {
    id: 'profile',
    src: '/assets/RebreakerReloaded/screenshots/profile.webp',
    title: 'Garage & Profil',
    caption: '62 cosmétiques (palettes, raquettes, balles, traînées, explosions) et 22 succès',
  },
];

export type PowerUpCategory = 'ball' | 'paddle' | 'tactical';

export interface PowerUpStatTrack {
  label: string;
  values: string[];
}

export interface PowerUpSpec {
  id: string;
  name: string;
  category: PowerUpCategory;
  accent: string;
  sprite: string;
  previewSlug?: string;
  effect: string;
  stats: PowerUpStatTrack[];
}

export const getPreviewVideoUrl = (slug: string, level: number): string => {
  const clamped = Math.max(1, Math.min(5, Math.round(level)));
  return `/assets/RebreakerReloaded/previews/${slug}_lvl${clamped}.mp4`;
};

export const POWER_UPS: PowerUpSpec[] = [
  {
    id: 'storm',
    name: 'Storm',
    category: 'tactical',
    accent: '#ffeb28',
    sprite: '/assets/RebreakerReloaded/workshop/badge_storm.png',
    previewSlug: 'storm',
    effect:
      'Frappe d’éclairs conducteurs à travers le métal avec passif Surcharge sur la balle et la raquette.',
    stats: [
      { label: 'Éclairs', values: ['1 frappe', '2 frappes', '3 frappes', '4 frappes', '5 frappes'] },
      { label: 'Dégâts', values: ['2 PV', '3 PV', '4 PV', '5 PV', '6 PV'] },
      {
        label: 'Surcharge',
        values: ['15 % · 5 s', '18 % · 7 s', '21 % · 10 s', '24 % · 12 s', '27 % · 15 s'],
      },
    ],
  },
  {
    id: 'fireball',
    name: 'FireBall',
    category: 'ball',
    accent: '#ff4614',
    sprite: '/assets/RebreakerReloaded/workshop/badge_fireball.png',
    previewSlug: 'fireball',
    effect: 'Embrase la balle avec explosion de zone à l’impact, capable de briser le métal.',
    stats: [
      { label: 'Rayon AoE', values: ['110 px', '135 px', '160 px', '185 px', '210 px'] },
      { label: 'Dégâts', values: ['2 PV', '3 PV', '4 PV', '5 PV', '6 PV'] },
      { label: 'Durée', values: ['6 s', '8 s', '12 s', '14 s', '20 s'] },
    ],
  },
  {
    id: 'bigball',
    name: 'BigBall',
    category: 'ball',
    accent: '#ff7814',
    sprite: '/assets/RebreakerReloaded/workshop/badge_bigball.png',
    previewSlug: 'bigball',
    effect:
      'Sphère cinétique massive qui traverse et brise les briques classiques en un coup (rebondit sur le métal).',
    stats: [
      { label: 'Rayon', values: ['+100 %', '+125 %', '+150 %', '+175 %', '+200 %'] },
      { label: 'Durée (6 niv.)', values: ['10 s', '12 s', '15 s', '17 s', '19 s', '24 s'] },
    ],
  },
  {
    id: 'multiball',
    name: 'MultiBall',
    category: 'ball',
    accent: '#00dcff',
    sprite: '/assets/RebreakerReloaded/workshop/badge_multiball.png',
    previewSlug: 'multiball',
    effect: 'Divise chaque balle active selon un angle d’éjection de ±30°.',
    stats: [
      { label: 'Balles', values: ['+2 balles', '+3 balles', '+4 balles', '+5 balles', '+6 balles'] },
      { label: 'Plafond', values: ['12 max', '13 max', '14 max', '15 max', '20 max'] },
    ],
  },
  {
    id: 'sticky',
    name: 'StickyPaddle',
    category: 'paddle',
    accent: '#f5af28',
    sprite: '/assets/RebreakerReloaded/workshop/badge_sticky.png',
    previewSlug: 'sticky',
    effect:
      'Retient la balle sur la raquette (3 s max) avec relance rythmique boostée et perforation de briques.',
    stats: [
      { label: 'Durée', values: ['12 s', '14 s', '16 s', '18 s', '20 s'] },
      { label: 'Boost', values: ['+25 %', '+40 %', '+55 %', '+70 %', '+85 %'] },
      { label: 'Perforation', values: ['≤ 1 PV', '≤ 2 PV', '≤ 3 PV', '≤ 4 PV', '≤ 5 PV'] },
    ],
  },
  {
    id: 'barrier',
    name: 'BottomBarrier',
    category: 'paddle',
    accent: '#00f0ff',
    sprite: '/assets/RebreakerReloaded/workshop/badge_barrier.png',
    previewSlug: 'barrier',
    effect: 'Déploie un champ de force laser au bas de l’arène pour renvoyer les balles perdues.',
    stats: [
      { label: 'Durée', values: ['15 s', '20 s', '25 s', '30 s', 'Infinie'] },
      { label: 'Charges', values: ['1 save', '2 saves', '3 saves', '4 saves', '5 saves'] },
    ],
  },
  {
    id: 'magnet',
    name: 'MagnetPaddle',
    category: 'tactical',
    accent: '#dc3cff',
    sprite: '/assets/RebreakerReloaded/workshop/badge_magnet.png',
    previewSlug: 'magnet',
    effect: 'Attire les capsules bonus et courbe la trajectoire des balles vers la raquette.',
    stats: [
      { label: 'Durée', values: ['10 s', '12 s', '15 s', '17 s', '20 s'] },
      { label: 'Capsules', values: ['380 px/s', '480 px/s', '580 px/s', '700 px/s', '840 px/s'] },
      { label: 'Balles', values: ['240 force', '360 force', '500 force', '680 force', '920 force'] },
    ],
  },
  {
    id: 'ghostball',
    name: 'GhostBall',
    category: 'ball',
    accent: '#a0f0ff',
    sprite: '/assets/RebreakerReloaded/workshop/badge_ghost.png',
    previewSlug: 'ghostball',
    effect:
      'Phase spectrale : la balle traverse le métal, la raquette esquive les projectiles et ré-infuse la balle.',
    stats: [
      { label: 'Balle', values: ['5 s', '6 s', '7 s', '8 s', '10 s'] },
      { label: 'Raquette', values: ['5 s', '6 s', '7 s', '8 s', '10 s'] },
      {
        label: 'Perforation (6 niv.)',
        values: ['2 briques', '3 briques', '5 briques', '6 briques', '7 briques', '9 briques'],
      },
    ],
  },
  {
    id: 'tempo',
    name: 'TempoBall',
    category: 'ball',
    accent: '#b446ff',
    sprite: '/assets/RebreakerReloaded/workshop/badge_tempo.png',
    previewSlug: 'tempo',
    effect:
      'Accélère balle et raquette en phase offensive puis ralentit la balle à 280 px/s à l’approche de la raquette.',
    stats: [
      { label: 'Durée', values: ['10 s', '11 s', '13 s', '14 s', '16 s'] },
      { label: 'Balle', values: ['+60 %', '+80 %', '+100 %', '+120 %', '+140 %'] },
      { label: 'Raquette', values: ['+10 %', '+20 %', '+30 %', '+40 %', '+50 %'] },
    ],
  },
  {
    id: 'expand',
    name: 'ExpandPaddle',
    category: 'paddle',
    accent: '#32ff50',
    sprite: '/assets/RebreakerReloaded/workshop/badge_expand.png',
    previewSlug: 'expand',
    effect: 'Élargit la raquette et augmente la chance de faire tomber des capsules bonus.',
    stats: [
      { label: 'Durée', values: ['10 s', '12 s', '15 s', '17 s', '20 s'] },
      { label: 'Largeur', values: ['+20 %', '+40 %', '+60 %', '+80 %', '+100 %'] },
      {
        label: 'Drop bonus',
        values: ['10 % (cap 1)', '20 % (cap 1)', '30 % (cap 2)', '40 % (cap 2)', '50 % (cap 3)'],
      },
    ],
  },
  {
    id: 'shrink',
    name: 'ShrinkPaddle',
    category: 'paddle',
    accent: '#ff3c3c',
    sprite: '/assets/RebreakerReloaded/workshop/badge_shrink.png',
    previewSlug: 'shrink',
    effect:
      'Mode Agilité : réduit la largeur à 65 % en échange d’une vitesse raquette accrue et de drops bonus.',
    stats: [
      { label: 'Durée', values: ['10 s', '12 s', '15 s', '17 s', '20 s'] },
      {
        label: 'Drop bonus',
        values: ['10 % (cap 1)', '20 % (cap 1)', '30 % (cap 2)', '40 % (cap 2)', '50 % (cap 3)'],
      },
      { label: 'Vitesse', values: ['+20 %', '+40 %', '+60 %', '+80 %', '+100 %'] },
    ],
  },
  {
    id: 'extralife',
    name: 'ExtraLife',
    category: 'tactical',
    accent: '#ff64b4',
    sprite: '/assets/RebreakerReloaded/workshop/badge_extralife.png',
    previewSlug: 'extralife',
    effect: 'Restaure des vies et repousse le plafond de cœurs (rouges, jaunes puis verts).',
    stats: [
      { label: 'Plafond (6 niv.)', values: ['4 vies', '5 vies', '6 vies', '7 vies', '8 vies', '9 vies'] },
      { label: 'Vies', values: ['+1 vie', '+2 vies', '+3 vies', '+4 vies', '+6 vies'] },
    ],
  },
  {
    id: 'itemregen',
    name: 'Item Brick Regen',
    category: 'tactical',
    accent: '#20ffb0',
    sprite: '/assets/RebreakerReloaded/workshop/badge_regen.png',
    effect: 'Réduit le temps de réapparition des briques Bonus sur le terrain.',
    stats: [{ label: 'Recharge', values: ['30 s', '26 s', '23 s', '19 s', '15 s'] }],
  },
];

export interface EndlessPerkSpec {
  id: string;
  name: string;
  accent: string;
  maxTier: number;
  description: string;
  tiers: string[];
}

export const ENDLESS_PERKS: EndlessPerkSpec[] = [
  {
    id: 'rerolls',
    name: 'Draft Rerolls',
    accent: '#50dcff',
    maxTier: 3,
    description: 'Ajoute des jetons de relance pour renouveler les propositions du draft roguelite.',
    tiers: ['1 relance / run', '2 relances / run', '3 relances / run'],
  },
  {
    id: 'shield',
    name: 'Shield Recovery',
    accent: '#32e18c',
    maxTier: 3,
    description: 'Déploie périodiquement un bouclier laser au bas de l’arène entre les vagues.',
    tiers: ['Toutes les 5 vagues', 'Toutes les 4 vagues', 'Toutes les 3 vagues'],
  },
  {
    id: 'score',
    name: 'Score Overdrive',
    accent: '#ffd73c',
    maxTier: 5,
    description: 'Augmente de façon permanente le multiplicateur de score et les récompenses en Endless.',
    tiers: ['+10 %', '+20 %', '+30 %', '+40 %', '+50 %'],
  },
  {
    id: 'lives',
    name: 'Reinforced Chassis',
    accent: '#f54173',
    maxTier: 2,
    description: 'Renforce la coque au lancement d’une run Endless avec des vies supplémentaires.',
    tiers: ['+1 vie de départ', '+2 vies de départ'],
  },
];

export interface BrickArchetype {
  id: 'light' | 'medium' | 'hard' | 'special' | 'event' | 'metal' | 'bomb' | 'turret' | 'lantern';
  name: string;
  hp: string;
  score: string;
  color: string;
  border: string;
  tierColors?: string[];
  description: string;
}

export const BRICK_ARCHETYPES: BrickArchetype[] = [
  {
    id: 'light',
    name: 'Light',
    hp: '1 PV',
    score: '50 pts',
    color: '#3cdc5a',
    border: '#8bffa0',
    tierColors: ['#3cdc5a', '#32f0ff', '#ff78f0', '#ffc332'],
    description:
      'Brique standard détructible en 1 coup. Gagne +1 PV et de nouvelles teintes par palier d’armure en Endless (1 à 9 PV configurables dans l’éditeur).',
  },
  {
    id: 'medium',
    name: 'Medium',
    hp: '2 PV',
    score: '100 pts',
    color: '#ffdc28',
    border: '#fff08a',
    tierColors: ['#ffdc28', '#00d7af', '#c846ff', '#ff4b2d'],
    description:
      'Brique blindée qui se fissure progressivement à l’impact via le shader crack.frag avant de céder.',
  },
  {
    id: 'hard',
    name: 'Hard',
    hp: '3 PV',
    score: '200 pts',
    color: '#f0323c',
    border: '#ff858c',
    tierColors: ['#f0323c', '#1e8cff', '#961eeb', '#820f2d'],
    description:
      'Brique lourde à 3 PV de base (+2 PV par palier d’armure en mode Endless, jusqu’à 9 PV).',
  },
  {
    id: 'special',
    name: 'Bonus',
    hp: '1 PV',
    score: 'Régénère',
    color: '#ff28f0',
    border: '#ffa6fa',
    description:
      'Libère une capsule Power-Up garantie (shader lucky.frag), se régénère automatiquement (30 s → 15 s) et est exclue de la condition de victoire.',
  },
  {
    id: 'event',
    name: 'Event',
    hp: '1 PV',
    score: '120 pts',
    color: '#2ddceb',
    border: '#9cf5ff',
    description:
      'Déclenche un événement d’arène dynamique (Pluie de météores, Flux temporel, Blackout, Gravité, EMP…) aléatoire ou choisi dans l’éditeur.',
  },
  {
    id: 'metal',
    name: 'Métal',
    hp: '∞ PV',
    score: '500 pts',
    color: '#b4c3d2',
    border: '#e1ebfa',
    description:
      'Résiste aux balles classiques, à BigBall et aux bombes (brisable avec FireBall ou un Ultime). Conductrice : propage les éclairs de Storm aux voisines.',
  },
  {
    id: 'bomb',
    name: 'Bombe',
    hp: '1 PV',
    score: '150 pts',
    color: '#ff5014',
    border: '#ffaa32',
    tierColors: ['#ff5014', '#ff2878'],
    description:
      'Explose au contact (portée 1×1, 3×3 ou 5×5) en détruisant les briques voisines et déclenche des réactions en chaîne.',
  },
  {
    id: 'turret',
    name: 'Tourelle',
    hp: '3 PV',
    score: '200 pts',
    color: '#e1284b',
    border: '#ff7a93',
    description:
      'Brique offensive (Story & Level Editor) qui tire périodiquement des projectiles triangulaires vers la raquette.',
  },
  {
    id: 'lantern',
    name: 'Lanterne',
    hp: '1 PV',
    score: '120 pts',
    color: '#ffeb78',
    border: '#fff7c2',
    description:
      'Émetteur de lumière 2D dynamique (rayon 230 px) qui éclaire les niveaux sombres tant qu’elle reste intacte.',
  },
];

export interface StoryEnemySpec {
  id: string;
  name: string;
  role: string;
  accent: string;
  sprite: string;
  description: string;
}

export const STORY_ENEMIES: StoryEnemySpec[] = [
  {
    id: 'patrol_drone',
    name: 'Patrol Drone',
    role: 'Patrouille & Renforts',
    accent: '#50dcff',
    sprite: '/assets/RebreakerReloaded/enemies/patrol_drone.png',
    description:
      'Drone mobile qui balaie l’arène et émet un signal de détresse appelant des renforts à sa destruction.',
  },
  {
    id: 'orbital_bumper',
    name: 'Orbital Bumper',
    role: 'Ricochet Cinétique',
    accent: '#c85aff',
    sprite: '/assets/RebreakerReloaded/enemies/orbital_bumper.png',
    description:
      'Pare-chocs orbital qui dévie la balle avec un boost de vitesse pour atteindre les lignes arrière.',
  },
  {
    id: 'plasma_skirmisher',
    name: 'Plasma Skirmisher',
    role: 'Escorte Armée',
    accent: '#a569ff',
    sprite: '/assets/RebreakerReloaded/enemies/plasma_skirmisher.png',
    description:
      'Vaisseau léger qui patrouille le haut de l’arène et charge des tirs plasma ciblant la coque de la raquette.',
  },
  {
    id: 'plasma_dasher',
    name: 'Plasma Dasher',
    role: 'Intercepteur',
    accent: '#f54173',
    sprite: '/assets/RebreakerReloaded/enemies/plasma_dasher.png',
    description:
      'Intercepteur rapide qui verrouille la position du joueur puis fonce vers la raquette après un télégraphe.',
  },
  {
    id: 'top_weak_deflector',
    name: 'Top-Weak Deflector',
    role: 'Bouclier Directionnel',
    accent: '#ffd73c',
    sprite: '/assets/RebreakerReloaded/enemies/top_weak_deflector.png',
    description:
      'Blindage renvoyant violemment la balle par le bas et les flancs ; destructible uniquement par le dessus.',
  },
  {
    id: 'hazard_zone',
    name: 'Hazard Zone',
    role: 'Anomalie Tactique',
    accent: '#32e18c',
    sprite: '/assets/RebreakerReloaded/enemies/hazard_zone.png',
    description:
      'Zone de perturbation déclenchant au passage Speed Surge, Glitch visuel, inclinaison caméra ou distorsion audio.',
  },
];

export interface UltimateSpec {
  id: 'plasma' | 'disco' | 'rain';
  name: string;
  category: string;
  codeName: string;
  color: string;
  unlockNote: string;
  description: string;
  shader: string;
  previewSlug: string;
  levelDetails: [string, string, string, string, string];
}

export const ULTIMATES: UltimateSpec[] = [
  {
    id: 'plasma',
    name: 'Plasma Orb',
    category: 'DESTRUCTION / CHAIN REACTION',
    codeName: 'ExecutePlasmaOrb()',
    color: '#50dcff',
    unlockNote: 'Débloqué en battant le Boss Plasma Dreadnought (1-B)',
    description:
      'Lance des orbes de plasma haute énergie qui vaporisent les briques au contact et se scindent en grappes d’orbes explosives à la détonation.',
    shader: 'plasma_orb.frag',
    previewSlug: 'ultimate_plasma',
    levelDetails: [
      '1 orbe de plasma (2 dégâts), se divise en 2 petites orbes explosives',
      '2 orbes de plasma (2 dégâts), chacune se divise en 2 petites orbes explosives',
      '2 orbes agrandies (3 dégâts), se divisent en 4 puis 2 orbes',
      '3 orbes agrandies (3 dégâts), se divisent en 4 puis 2 orbes',
      '3 méga orbes de plasma (4 dégâts), se divisent en 8 puis 4 puis 2',
    ],
  },
  {
    id: 'disco',
    name: 'Disco Ball',
    category: 'ACOUSTIC SHOCKWAVE / LIGHT SHOW',
    codeName: 'ExecuteDiscoBall()',
    color: '#f54173',
    unlockNote: 'Disponible au Workshop · Améliorable Niveaux 1 à 5',
    description:
      'Déclenche la fièvre disco : ondes de choc acoustiques depuis la raquette, projecteurs rotatifs, grosses balles arc-en-ciel dansantes et final boule à facettes.',
    shader: 'disco_ball.frag',
    previewSlug: 'ultimate_disco',
    levelDetails: [
      'Onde de choc 30 % hauteur (1 dégât), 2 grosses balles arc-en-ciel & rythme funk',
      'Onde de choc 40 % hauteur (1 dégât), 3 grosses balles arc-en-ciel',
      'Onde de choc 50 % hauteur (2 dégâts), 4 grosses balles arc-en-ciel',
      'Onde de choc 60 % hauteur (2 dégâts), 5 grosses balles arc-en-ciel',
      '2 ondes de choc jusqu’à 70 % hauteur (2 dégâts), 6 grosses balles & Boule à Facettes (5s)',
    ],
  },
  {
    id: 'rain',
    name: 'Power-Up Rain',
    category: 'SUPPORT / ORBITAL DROP',
    codeName: 'ExecutePowerUpRain()',
    color: '#ffd73c',
    unlockNote: 'Disponible au Workshop · Améliorable Niveaux 1 à 5',
    description:
      'Invoque une pluie orbitale de capsules de power-ups améliorés sur toute la largeur de l’arène.',
    shader: 'lucky.frag',
    previewSlug: 'ultimate_rain',
    levelDetails: [
      'Cascade de 5 à 12 power-ups (niveaux 1 à 3)',
      'Cascade de 10 à 24 power-ups (niveaux 1 à 3)',
      'Cascade de 15 à 36 power-ups (niveaux 1 à 4)',
      'Cascade de 20 à 48 power-ups (niveaux 2 à 5)',
      'Cascade de 25 à 60 power-ups (niveaux 2 à 5)',
    ],
  },
];

export interface EngineModuleSpec {
  id: string;
  name: string;
  cmakeTarget: string;
  targetType: 'Executable' | 'STATIC' | 'SDK Umbrella';
  directory: string;
  color: string;
  deps: string[];
  links: string[];
  summary: string;
  highlights: string[];
  keyClasses: string[];
}

export const ENGINE_MODULES: EngineModuleSpec[] = [
  {
    id: 'game',
    name: 'Game',
    cmakeTarget: 'RebreakerReload',
    targetType: 'Executable',
    directory: 'Game/',
    color: '#50dcff',
    deps: ['RebreakerEngine::Engine'],
    links: ['RebreakerEngine::Engine'],
    summary:
      'Couche jeu complète consommant uniquement le SDK RebreakerEngine::Engine : toute la logique métier casse-brique, les scènes, le Boss multi-phases, l’éditeur et les cosmétiques.',
    highlights: [
      '9 composants métier (Ball, Paddle, PaddleDurability, Brick, PowerUp, Boss, BossProjectile, EnvironmentalProjectile, HazardZone) et 5 systèmes dédiés (Ball, Paddle, PowerUp, DynamicEvent, GameFeel).',
      'Scènes complètes : IntroScene, MenuScene (TV CRT 9 chaînes), StoryMapScene, StoryScene (Zone 1 + Boss), EndlessScene, MiniGamesScene, EditorScene, RobostockScene (Strix Vault), ProfileScene et AchievementScene.',
      'Combat & génération : BossStateMachine, PlasmaBossArena, Zone1Act3EncounterManager, ProceduralEndlessGenerator, RogueliteDraft et CampaignLevelConverter.',
      'UI & méta-progression : GameplayHudFrame réactif, PostMatchSummaryState cinétique, CosmeticRenderer, AchievementManager (22 succès), LeaderboardManager v4 et SettingsUIController unifié.',
    ],
    keyClasses: [
      'Application',
      'MenuScene',
      'StoryScene',
      'PlasmaBossArena',
      'Zone1Act3EncounterManager',
      'EndlessScene',
      'EditorScene',
      'MiniGamesScene',
      'CosmeticRenderer',
      'PowerUpManager',
    ],
  },
  {
    id: 'engine',
    name: 'Engine',
    cmakeTarget: 'RebreakerEngine::Engine',
    targetType: 'SDK Umbrella',
    directory: 'Engine/',
    color: '#ffaf37',
    deps: ['Core', 'Render', 'Audio'],
    links: ['RebreakerEngine::Core', 'RebreakerEngine::Render', 'RebreakerEngine::Audio'],
    summary:
      'Moteur 2D C++20 standalone et réutilisable, sans aucune logique métier de jeu, installable en SDK CMake (find_package(RebreakerEngine)) avec le projet exemple Samples/HelloEngine.',
    highlights: [
      'ECS Sparse-Set générationnel (Registry, SparseSet, CommandBuffer, SystemManager) embarquant 19 composants génériques (physique, colliders, caméra 2D, lumières, particules, trails, tweens, UI) et 7 systèmes intégrés.',
      'Bus événementiel typé EventDispatcher avec abonnements RAII (ScopedSubscription), SceneManager à transitions (StaticSnow / FadeBlack) et StateMachine générique.',
      'Entrées & confort : InputManager + InputRemapManager avec détection auto AZERTY/QWERTY, support manette complet, curseur virtuel et remapping clavier/manette temps réel.',
      'Persistance & doc : PlayerPrefs, SaveNotifier, GameRules, TweenEffects, plus une API entièrement documentée sous Doxygen publiée sur GitHub Pages.',
    ],
    keyClasses: [
      'Registry',
      'SparseSet',
      'CommandBuffer',
      'EventDispatcher',
      'ScopedSubscription',
      'SceneManager',
      'InputRemapManager',
      'PlayerPrefs',
      'StateMachine',
      'UISystem',
    ],
  },
  {
    id: 'render',
    name: 'Render',
    cmakeTarget: 'RebreakerEngine::Render',
    targetType: 'STATIC',
    directory: 'Render/',
    color: '#f54173',
    deps: ['Core'],
    links: ['Core', 'SFML::Graphics', 'SFML::Window', 'SFML::System', 'pl_mpeg'],
    summary:
      'Couche d’abstraction graphique au-dessus de SFML 3 : fenêtrage, éclairage 2D dynamique, pipeline post-processing CRT et lecture vidéo native.',
    highlights: [
      'Renderer découplé avec viewport logique letterbox indépendant de la résolution, éclairage 2D dynamique (lumières ponctuelles et cônes) et surface offscreen CRT 1390×910 MSAA 4×.',
      'Pipeline PostProcessParams pilotant 10 shaders GLSL (crt_preview, fx, menu_fx, pixel_noise, plasma_orb, plasma, disco_ball, lucky, crack, scanner).',
      'Lecteur vidéo embarqué VideoPlayer basé sur pl_mpeg (décodage MPEG-1/MP2 intégré au SDK) pour les séquences animées.',
      'Traduction complète des événements fenêtres, souris et manettes via Window et InputTranslator.',
    ],
    keyClasses: [
      'Renderer',
      'Window',
      'VideoPlayer',
      'InputTranslator',
      'PostProcessParams',
      'SceneTransitionType',
      'BlendMode',
    ],
  },
  {
    id: 'audio',
    name: 'Audio',
    cmakeTarget: 'RebreakerEngine::Audio',
    targetType: 'STATIC',
    directory: 'Audio/',
    color: '#32e18c',
    deps: ['Core'],
    links: ['Core', 'SFML::Audio', 'SFML::System'],
    summary:
      'Mixeur audio multi-bus thread-safe sur SFML Audio, pensé pour encaisser les rafales d’impacts arcade et les transitions musicales fluides.',
    highlights: [
      'AudioMixer multi-bus séparant Master, SFX et Music avec fondu enchaîné (crossfades), ducking automatique et modulation de pitch selon les combos.',
      'Filtre passe-bas dynamique pour le mode Édition (style Super Mario Maker) qui s’ouvre à pleine bande passante dès le lancement du playtest.',
      'Voice pooling pour les effets simultanés, pitch warp temporel (événements d’arène) et reprise fiable des playlists après une pause prolongée.',
      'Changement à chaud du périphérique audio de sortie directement depuis les paramètres sans redémarrer.',
    ],
    keyClasses: ['AudioMixer'],
  },
  {
    id: 'core',
    name: 'Core',
    cmakeTarget: 'RebreakerEngine::Core',
    targetType: 'STATIC',
    directory: 'Core/',
    color: '#a569ff',
    deps: [],
    links: ['SFML::Graphics', 'SFML::Audio', 'SFML::System'],
    summary:
      'Socle bas niveau sans dépendance interne, partagé par tous les modules du SDK pour le cache de ressources, le multithreading et les courbes d’animation.',
    highlights: [
      'ResourceManager synchrone/asynchrone avec file d’upload GPU pour précharger textures, polices, shaders et sons sans freeze.',
      'ThreadPool dédié aux tâches de fond et chargements asynchrones lors des transitions de scènes.',
      'Bibliothèque EasingFunctions pour des interpolations fluides dans le TweenSystem, le HUD et les animations de boss.',
    ],
    keyClasses: ['ResourceManager', 'ThreadPool', 'EasingFunctions'],
  },
];

export const EVOLUTION_COMPARISON = [
  {
    metric: 'Contexte',
    original: 'Projet d’école Bachelor · Équipe de 3',
    reloaded: 'Projet personnel solo (PASCAL Noa) · Release v1.1.0',
  },
  {
    metric: 'Durée & Rythme',
    original: '2 semaines',
    reloaded: '~8 mois · 311 commits · Releases Win / Linux / macOS',
  },
  {
    metric: 'Stack & Rendu',
    original: 'C++ / SFML 2 · Rendu 2D classique',
    reloaded: 'C++20 / SFML 3 · 10 Shaders GLSL · Éclairage 2D · TV CRT MSAA 4×',
  },
  {
    metric: 'Architecture',
    original: 'Premières bases ECS',
    reloaded: 'SDK standalone RebreakerEngine (CMake + Doxygen) séparé du jeu',
  },
  {
    metric: 'Contenu',
    original: 'Campagne basique',
    reloaded:
      'Story Zone 1 + Boss 1-B, Endless Roguelite, Level Editor & Strix Vault, Mini-Jeux, 62 cosmétiques, 13 Power-Ups multi-stats, 3 Ultimates',
  },
  {
    metric: 'Qualité & Tests',
    original: 'Tests manuels',
    reloaded: '254 tests doctest (> 4 300 assertions) · --smoke-test 10 scènes · CI 3 OS',
  },
];

// Bouracho — game metadata
// QUESTIONS et GAGES vivent dans bouracho-questions.jsx (gros pool, chargé après ce fichier).

const MODES = [
  { id: 'av',  abbr: 'AV', name: 'Action / Vérité',    sub: 'Le grand classique',          color: '#E85D3C', tag: '18+' },
  { id: 'db',  abbr: 'DB', name: 'Débats',              sub: '2 camps qui s’affrontent', color: '#3E8AC4', tag: '2 camps' },
  { id: 'tp',  abbr: 'TP', name: 'Tu préfères…',  sub: 'Choisis ton poison',           color: '#5BA169', tag: 'split' },
  { id: 'nj',  abbr: 'NJ', name: 'Je n’ai jamais', sub: 'On boit aux aveux',            color: '#E8B23C', tag: '18+' },
  { id: 'su',  abbr: 'SU', name: 'Le plus susceptible', sub: 'Tu votes en silence',          color: '#9B6BD9', tag: 'vote' },
  { id: 'co',  abbr: 'CO', name: 'Confessions',         sub: 'On lit, on devine qui',        color: '#D62246', tag: 'anonyme' },
  { id: 'dq',  abbr: 'DQ', name: 'Devine qui',          sub: 'Une personne, des indices',    color: '#1A1A1A', tag: 'indices' },
];

const CATEGORIES = [
  { id: 'amour',    label: 'Amour',       hue: '#E85D3C', adult: false },
  { id: 'sexe',     label: 'Sexe',        hue: '#D62246', adult: true  },
  { id: 'amitie',   label: 'Amitié',      hue: '#5BA169', adult: false },
  { id: 'famille',  label: 'Famille',     hue: '#3E8AC4', adult: false },
  { id: 'ambition', label: 'Ambition',    hue: '#9B6BD9', adult: false },
  { id: 'argent',   label: 'Argent',      hue: '#E8B23C', adult: false },
  { id: 'hardcore', label: 'Hardcore',    hue: '#1A1A1A', adult: true  },
];

const INTENSITY_LEVELS = [
  { id: 'soft',     label: 'Soft',      sub: 'Premier verre, on se chauffe',     color: '#5BA169', dot: 1 },
  { id: 'spicy',    label: 'Épicé',     sub: 'Ça commence à piquer',             color: '#E8B23C', dot: 2 },
  { id: 'taboo',    label: 'Tabou',     sub: 'On franchit des lignes',           color: '#E85D3C', dot: 3 },
  { id: 'nofilter', label: 'No filter', sub: 'Plus aucun garde-fou',             color: '#D62246', dot: 4 },
];

const DEFAULT_PLAYERS = [
  { name: 'Léa',     color: '#E85D3C' },
  { name: 'Mathis',  color: '#3E8AC4' },
  { name: 'Inès',    color: '#D62246' },
  { name: 'Théo',    color: '#5BA169' },
  { name: 'Sacha',   color: '#E8B23C' },
  { name: 'Camille', color: '#9B6BD9' },
];

const PLAYER_PALETTE = ['#E85D3C','#3E8AC4','#D62246','#5BA169','#E8B23C','#9B6BD9','#1A1A1A','#E89B7C','#7CC4D9','#C26BAF'];

Object.assign(window, { MODES, CATEGORIES, INTENSITY_LEVELS, DEFAULT_PLAYERS, PLAYER_PALETTE });

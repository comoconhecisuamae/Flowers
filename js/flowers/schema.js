// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 AR13X3 — Halation (https://github.com/AR13X3/halation)
// Every setting of a flower design: the inspector, the store, starter designs
// and share links are all built from this list. Same format as the
// backgrounds' schema (js/schema.js), so the shared controls render it.
//
// key    'section.name' → path in the design
// type   range | int | select | chips | toggle | color | seed
// show   (state) => boolean — visibility in the panel
// group  subheading the control sits under in its section
// alias  a second control for a key that already has one (skipped by
//        defaults and sanitize): lotus blooms and buds use shorter sliders

import { BACKDROP_STYLES, usesKey } from './backdrop.js';

export const SPECIES = [
  { value: 'lily', label: 'Lírio', icon: 'lily' },
  { value: 'lotus', label: 'Lótus', icon: 'lotus' },
  { value: 'rose', label: 'Rosa', icon: 'rose' },
  { value: 'bouquet', label: 'Buquê', icon: 'bouquet' },
];

export const LILY_VARIETIES = [
  { value: 'oriental', label: 'Oriental', icon: 'oriental' },
  { value: 'trumpet', label: 'Trombeta', icon: 'trumpet' },
  { value: 'tiger', label: 'Tigre', icon: 'tiger' },
  { value: 'asiatic', label: 'Asiático', icon: 'asiatic' },
];

export const LOTUS_FORMS = [
  { value: 'bowl', label: 'Taça', icon: 'bowl' },
  { value: 'cup', label: 'Copinho', icon: 'cup' },
  { value: 'open', label: 'Aberto', icon: 'openForm' },
];

export const ROSE_FORMS = [
  { value: 'classic', label: 'Clássica', icon: 'roseClassic' },
  { value: 'garden', label: 'De jardim', icon: 'roseGarden' },
  { value: 'wild', label: 'Silvestre', icon: 'roseWild' },
];

export const WRAPS = [
  { value: 'cone', label: 'Cone', icon: 'wrapCone' },
  { value: 'layered', label: 'Camadas', icon: 'wrapLayered' },
  { value: 'tied', label: 'Fita', icon: 'wrapTied' },
  { value: 'none', label: 'Solto', icon: 'wrapNone' },
];

export const WRAP_MATERIALS = [
  { value: 'matte', label: 'Papel', icon: 'wmMatte' },
  { value: 'sheer', label: 'Tela fina', icon: 'wmSheer' },
  { value: 'mesh', label: 'Rede', icon: 'wmMesh' },
  { value: 'lace', label: 'Renda', icon: 'wmLace' },
];

export const MATERIALS = [
  { value: 'natural', label: 'Natural', icon: 'natural' },
  { value: 'pearl', label: 'Pérola', icon: 'pearl' },
  { value: 'veil', label: 'Véu', icon: 'veil' },
];

export const SECTIONS = [
  { id: 'flower', title: 'Flor' },
  { id: 'style', title: 'Estilo' },
  { id: 'scene', title: 'Cena' },
  { id: 'motion', title: 'Movimento' },
];

// Sections a design is made of (all of them travel in links).
export const DESIGN_SECTIONS = ['flower', 'style', 'scene', 'motion', 'view', 'note'];

// Message limits (characters, counted as the reader sees them).
export const NOTE_LIMITS = { to: 40, message: 300, from: 40 };

// Lotus and rose blooms each get their own stalk or shoot, so fewer fit.
export const MAX_LOTUS_BLOOMS = 3;
export const MAX_LOTUS_BUDS = 2;

// What the backdrop's three colors are called in each style: main, second, accent.
const BG_LABELS = {
  gradient: ['Top', 'Bottom'],
  glow: ['Glow', 'Edges'],
  solid: ['Color'],
  spotlight: ['Light', 'Wall'],
  bokeh: ['Top', 'Bottom', 'Lights'],
  horizon: ['Sky', 'Below', 'Horizon'],
};
const backdropUses = (s, key) => usesKey(s.scene.backdrop, key);

const lily = (s) => s.flower.species === 'lily';
const lotus = (s) => s.flower.species === 'lotus';
const rose = (s) => s.flower.species === 'rose';
const bouquet = (s) => s.flower.species === 'bouquet';
const fewer = (s) => lotus(s) || rose(s);
const single = (s) => !bouquet(s);
const has = (k) => (s) => bouquet(s) && s.flower[k] > 0;
const wrapped = (s) => bouquet(s) && (s.flower.wrap === 'cone' || s.flower.wrap === 'layered');
const ribboned = (s) => bouquet(s) && s.flower.wrap !== 'none';
const pearl = (s) => s.style.material === 'pearl';
// Lily leaves grow on the stem below the blooms; lotus leaves rise on their own.
const hasLeafRoom = (s) => lotus(s) || s.flower.stem > 0;

export const PARAMS = [
  // ── Flower ────────────────────────────────────────────────────────────────
  { key: 'flower.species', label: 'Flor', type: 'chips', options: SPECIES, def: 'lily', tags: 'espécie tipo lírio lótus rosa buquê' },
  { key: 'flower.lily', label: 'Variedade', type: 'chips', options: LILY_VARIETIES, def: 'oriental', show: lily, hint: 'Cada variedade tem sua forma e suas cores naturais', tags: 'variedade tipo stargazer' },
  { key: 'flower.lotus', label: 'Forma', type: 'chips', options: LOTUS_FORMS, def: 'bowl', show: lotus, hint: 'Como as pétalas se agrupam', tags: 'forma formato' },
  { key: 'flower.rose', label: 'Forma', type: 'chips', options: ROSE_FORMS, def: 'classic', show: rose, hint: 'Uma rosa clássica, de jardim ou silvestre', tags: 'forma formato rosa' },

  // a bouquet: how many of each flower (in its own form), the add-ons and the wrap
  { key: 'flower.roses', label: 'Rosas', type: 'int', min: 0, max: 12, step: 1, def: 7, group: 'No buquê', show: bouquet, hint: 'Quantidade de rosas', tags: 'quantidade rosa buquê' },
  { key: 'flower.rose', alias: true, label: 'Modelo da rosa', type: 'chips', options: ROSE_FORMS, def: 'classic', group: 'No buquê', show: has('roses'), hint: 'Modelo das rosas', tags: 'forma rosa' },
  { key: 'flower.lilies', label: 'Lírios', type: 'int', min: 0, max: 6, step: 1, def: 2, group: 'No buquê', show: bouquet, hint: 'Quantidade de lírios', tags: 'quantidade lírio buquê' },
  { key: 'flower.lily', alias: true, label: 'Variedade do lírio', type: 'chips', options: LILY_VARIETIES, def: 'oriental', group: 'No buquê', show: has('lilies'), hint: 'Variedade dos lírios', tags: 'variedade lírio' },
  { key: 'flower.lotuses', label: 'Lótus', type: 'int', min: 0, max: 3, step: 1, def: 0, group: 'No buquê', show: bouquet, hint: 'Quantidade de flores de lótus', tags: 'quantidade lótus buquê' },
  { key: 'flower.lotus', alias: true, label: 'Forma do lótus', type: 'chips', options: LOTUS_FORMS, def: 'bowl', group: 'No buquê', show: has('lotuses'), hint: 'Forma das flores de lótus', tags: 'forma lótus' },
  { key: 'flower.gypsophila', label: 'Mosquitinho', type: 'range', min: 0, max: 1, step: 0.01, def: 0.5, group: 'Complementos', show: bouquet, hint: 'Pequenas flores entre os ramos', tags: 'mosquitinho complemento' },
  { key: 'flower.eucalyptus', label: 'Eucalipto', type: 'range', min: 0, max: 1, step: 0.01, def: 0.4, group: 'Complementos', show: bouquet, hint: 'Folhagem verde-prateada', tags: 'folhagem verde' },
  { key: 'flower.lavender', label: 'Lavanda', type: 'range', min: 0, max: 1, step: 0.01, def: 0, group: 'Complementos', show: bouquet, hint: 'Espigas roxas', tags: 'lavanda roxo' },
  { key: 'flower.berries', label: 'Bagas', type: 'range', min: 0, max: 1, step: 0.01, def: 0, group: 'Complementos', show: bouquet, hint: 'Cachos de pequenas bagas', tags: 'bagas frutas vermelho' },
  { key: 'flower.wrap', label: 'Embalagem', type: 'chips', options: WRAPS, def: 'cone', group: 'Embalagem', show: bouquet, hint: 'Escolha o estilo da embalagem', tags: 'papel fita embalagem' },

  { key: 'flower.blooms', label: 'Flores abertas', type: 'int', min: 1, max: 5, step: 1, def: 3, group: 'Flores', show: lily, hint: 'Flores abertas no caule', tags: 'quantidade flores abertas' },
  { key: 'flower.blooms', alias: true, label: 'Flores abertas', type: 'int', min: 1, max: MAX_LOTUS_BLOOMS, step: 1, def: 1, group: 'Flores', show: fewer, hint: 'Flores abertas em seus caules', tags: 'quantidade flores abertas' },
  { key: 'flower.buds', label: 'Botões', type: 'int', min: 0, max: 3, step: 1, def: 2, group: 'Flores', show: lily, hint: 'Botões fechados', tags: 'quantidade botões fechados' },
  { key: 'flower.buds', alias: true, label: 'Botões', type: 'int', min: 0, max: MAX_LOTUS_BUDS, step: 1, def: 1, group: 'Flores', show: fewer, hint: 'Botões fechados', tags: 'quantidade botões fechados' },
  { key: 'flower.open', label: 'Abertura', type: 'range', min: 0, max: 1, step: 0.01, def: 0.96, group: 'Flores', hint: 'Quanto as flores estão abertas', tags: 'abertura botão desdobrar' },

  { key: 'flower.curl', label: 'Curvatura', type: 'range', min: 0, max: 1, step: 0.01, def: 0.46, group: 'Pétalas', hint: 'Quanto as pontas das pétalas se enrolam', tags: 'curvatura pétala' },
  { key: 'flower.ruffle', label: 'Ondulação', type: 'range', min: 0, max: 1, step: 0.01, def: 0.5, group: 'Pétalas', hint: 'Ondas nas bordas das pétalas', tags: 'onda franja borda' },
  { key: 'flower.width', label: 'Largura', type: 'range', min: 0.6, max: 1.4, step: 0.01, def: 1.04, group: 'Pétalas', hint: 'Largura das pétalas', tags: 'largura pétala tamanho' },
  { key: 'flower.length', label: 'Comprimento', type: 'range', min: 0.7, max: 1.3, step: 0.01, def: 1, group: 'Pétalas', hint: 'Comprimento das pétalas', tags: 'comprimento pétala tamanho' },

  { key: 'flower.stem', label: (s) => (bouquet(s) ? 'Caules' : 'Caule'), type: 'range', min: 0, max: 1, step: 0.01, def: 0.6, group: 'Planta', hint: 'Quanto do caule aparece', tags: 'caule altura' },
  { key: 'flower.leaves', label: (s) => (bouquet(s) ? 'Folhagem' : 'Folhas'), type: 'range', min: 0, max: 1, step: 0.01, def: 0.55, group: 'Planta', show: hasLeafRoom, hint: 'Quantidade de folhas', tags: 'folhagem folhas verde' },
  { key: 'flower.stamens', label: 'Estames', type: 'toggle', def: true, group: 'Planta', hint: 'Filamentos no centro da flor', tags: 'estame pólen centro' },
  { key: 'flower.seed', label: 'Variação', type: 'seed', min: 0, max: 9999, step: 1, def: 2417, group: 'Planta', hint: 'Diferenças naturais entre pétalas e folhas', tags: 'semente aleatório natural' },

  // ── Style ─────────────────────────────────────────────────────────────────
  { key: 'style.material', label: 'Material', type: 'chips', options: MATERIALS, def: 'pearl', hint: 'Acabamento natural, pérola ou véu transparente', tags: 'acabamento pérola véu natural transparente' },

  { key: 'style.petal', label: 'Pétala', type: 'color', def: '#f6f2f1', group: 'Cores', show: single, hint: 'Cor principal das pétalas', tags: 'cor pétala' },
  { key: 'style.throat', label: 'Centro', type: 'color', def: '#f6d3bd', group: 'Cores', show: single, hint: 'Cor no centro da flor', tags: 'centro coração' },
  { key: 'style.edge', label: 'Bordas e veios', type: 'color', def: '#f7eef6', group: 'Cores', show: single, hint: 'Margens, pontas e veios das pétalas', tags: 'borda ponta veio' },
  { key: 'style.spotColor', label: 'Spots', type: 'color', def: '#a8324f', group: 'Colors', show: (s) => s.style.spots > 0, hint: 'The freckles inside the petals', tags: 'freckles dots' },
  { key: 'style.anther', label: 'Pollen', type: 'color', def: '#cc5a2c', group: 'Colors', show: (s) => s.flower.stamens, hint: 'The anthers at the tips of the stamens', tags: 'anther stamen pollen' },
  { key: 'style.stemColor', label: 'Stem', type: 'color', def: '#86a274', group: 'Colors', hint: 'Stems and bud stalks', tags: 'stalk' },
  { key: 'style.leafColor', label: 'Leaves', type: 'color', def: '#76955f', group: 'Colors', show: (s) => s.flower.leaves > 0 && hasLeafRoom(s), hint: 'Leaf color', tags: 'foliage green pad' },

  // a bouquet's own colors, kind by kind
  { key: 'style.rosePetal', label: 'Roses', type: 'color', def: '#a8132f', group: 'Bouquet colors', show: has('roses'), hint: 'The roses’ petal color', tags: 'rose color petal' },
  { key: 'style.roseCenter', label: 'Rose centers', type: 'color', def: '#7c0c22', group: 'Bouquet colors', show: has('roses'), hint: 'The color deep in each rose', tags: 'rose throat center' },
  { key: 'style.roseEdge', label: 'Rose edges', type: 'color', def: '#c42343', group: 'Bouquet colors', show: has('roses'), hint: 'The roses’ margins and veins', tags: 'rose edge margin' },
  { key: 'style.lilyPetal', label: 'Lilies', type: 'color', def: '#fbf9f3', group: 'Bouquet colors', show: has('lilies'), hint: 'The lilies’ petal color', tags: 'lily color petal' },
  { key: 'style.lilyCenter', label: 'Lily centers', type: 'color', def: '#d6dc7c', group: 'Bouquet colors', show: has('lilies'), hint: 'The color in each lily’s throat', tags: 'lily throat center' },
  { key: 'style.lilyEdge', label: 'Lily edges', type: 'color', def: '#fefefb', group: 'Bouquet colors', show: has('lilies'), hint: 'The lilies’ margins and veins', tags: 'lily edge margin' },
  { key: 'style.lotusPetal', label: 'Lotus', type: 'color', def: '#f5c7d4', group: 'Bouquet colors', show: has('lotuses'), hint: 'The lotus petals’ color', tags: 'lotus color petal' },
  { key: 'style.lotusCenter', label: 'Lotus centers', type: 'color', def: '#fbf1e6', group: 'Bouquet colors', show: has('lotuses'), hint: 'The color at the base of the lotus petals', tags: 'lotus throat center' },
  { key: 'style.lotusEdge', label: 'Lotus tips', type: 'color', def: '#dc5a82', group: 'Bouquet colors', show: has('lotuses'), hint: 'The lotus petals’ tips and veins', tags: 'lotus edge tip' },
  { key: 'style.gypsophila', label: 'Baby’s breath', type: 'color', def: '#f6f4ee', group: 'Bouquet colors', show: has('gypsophila'), hint: 'The tiny flowers’ color', tags: 'gypsophila filler' },
  { key: 'style.eucalyptusColor', label: 'Eucalyptus', type: 'color', def: '#8faaa0', group: 'Bouquet colors', show: has('eucalyptus'), hint: 'The eucalyptus leaves’ color', tags: 'greenery silver' },
  { key: 'style.lavenderColor', label: 'Lavender', type: 'color', def: '#8c74c4', group: 'Bouquet colors', show: has('lavender'), hint: 'The lavender flowers’ color', tags: 'purple' },
  { key: 'style.berryColor', label: 'Berries', type: 'color', def: '#b8283a', group: 'Bouquet colors', show: has('berries'), hint: 'The berries’ color', tags: 'fruit red' },
  { key: 'style.wrapOuter', label: 'Outer layer', type: 'chips', options: WRAP_MATERIALS, def: 'matte', group: 'Wrapping', show: wrapped, hint: 'What the outer wrapping is: matte paper, sheer organza, a mesh net or lace', tags: 'wrap paper organza tulle net lace' },
  { key: 'style.paper', label: 'Outer color', type: 'color', def: '#ece4d8', group: 'Wrapping', show: wrapped, hint: 'The outer wrapping’s color', tags: 'wrap kraft tissue' },
  { key: 'style.wrapInner', label: 'Inner layer', type: 'chips', options: WRAP_MATERIALS, def: 'sheer', group: 'Wrapping', show: wrapped, hint: 'What the inner wrapping is', tags: 'wrap paper organza tulle net lace' },
  { key: 'style.paperInner', label: 'Inner color', type: 'color', def: '#f8f5f0', group: 'Wrapping', show: wrapped, hint: 'The inner wrapping’s color', tags: 'wrap tissue' },
  { key: 'style.ribbon', label: 'Ribbon', type: 'color', def: '#b8485f', group: 'Wrapping', show: ribboned, hint: 'The ribbon tying the stems', tags: 'bow tie satin' },

  { key: 'style.spots', label: 'Spots', type: 'range', min: 0, max: 1, step: 0.01, def: 0, group: 'Petals', hint: 'Freckles near the center of each petal', tags: 'freckles dots speckles' },
  { key: 'style.veins', label: 'Veins', type: 'range', min: 0, max: 1, step: 0.01, def: 0.24, group: 'Petals', hint: 'How clearly the veins show', tags: 'lines grain' },
  { key: 'style.edgeTint', label: 'Edge tint', type: 'range', min: 0, max: 1, step: 0.01, def: 0.3, group: 'Petals', hint: 'How far the edge color reaches in from the margins', tags: 'margin tip blush outline' },
  { key: 'style.translucency', label: 'Translucency', type: 'range', min: 0, max: 1, step: 0.01, def: 0.32, group: 'Petals', hint: 'How much light glows through the petals', tags: 'transparent see-through backlight glow thin' },
  { key: 'style.gloss', label: 'Gloss', type: 'range', min: 0, max: 1, step: 0.01, def: 0.6, group: 'Petals', hint: 'From velvety matte to a soft satin sheen', tags: 'shine sheen satin specular matte' },
  { key: 'style.iridescence', label: 'Iridescence', type: 'range', min: 0, max: 1, step: 0.01, def: 0.7, group: 'Pearl', show: pearl, hint: 'Rainbow sheen running along the petal grain', tags: 'rainbow holographic opal nacre shimmer' },
  { key: 'style.sparkle', label: 'Sparkle', type: 'range', min: 0, max: 1, step: 0.01, def: 0.45, group: 'Pearl', show: pearl, hint: 'Tiny glinting gems on the petals', tags: 'glitter gems dew diamonds twinkle' },

  // ── Scene ─────────────────────────────────────────────────────────────────
  // The backdrop's colors and sliders take their names from its style.
  { key: 'scene.backdrop', label: 'Estilo', type: 'chips', options: BACKDROP_STYLES, def: 'gradient', group: 'Fundo', hint: 'Tipo de fundo atrás da flor', tags: 'fundo estilo brilho holofote horizonte sólido gradiente' },
  { key: 'scene.bgTop', label: (s) => BG_LABELS[s.scene.backdrop]?.[0] ?? 'Top', type: 'color', def: '#efe9ee', group: 'Backdrop', hint: 'The backdrop’s main color: the top of a gradient, a glow, a pool of light or the sky', tags: 'background wall gradient glow sky light' },
  { key: 'scene.bgBottom', label: (s) => BG_LABELS[s.scene.backdrop]?.[1] ?? 'Bottom', type: 'color', def: '#dacfd8', group: 'Backdrop', show: (s) => backdropUses(s, 'bgBottom'), hint: 'The backdrop’s second color: the bottom of a gradient, the edges, the wall or the ground', tags: 'background wall gradient edges' },
  { key: 'scene.bgAccent', label: (s) => BG_LABELS[s.scene.backdrop]?.[2] ?? 'Accent', type: 'color', def: '#fff4e0', group: 'Backdrop', show: (s) => backdropUses(s, 'bgAccent'), hint: 'The color of the lights, or of the glow along the horizon', tags: 'background lights bokeh horizon band accent' },
  { key: 'scene.bgAngle', label: 'Angle', type: 'range', min: -180, max: 180, step: 1, def: 0, unit: '°', group: 'Backdrop', show: (s) => backdropUses(s, 'bgAngle'), hint: 'Turns the gradient. At 0° the top color is at the top', tags: 'gradient direction rotate tilt' },
  { key: 'scene.glowSize', label: (s) => (s.scene.backdrop === 'horizon' ? 'Width' : 'Size'), type: 'range', min: 0.2, max: 2, step: 0.01, def: 1, group: 'Backdrop', show: (s) => backdropUses(s, 'glowSize'), hint: 'How far the light spreads, or how wide the glow along the horizon is', tags: 'radius spread glow spotlight band' },
  { key: 'scene.glowX', label: 'Center X', type: 'range', min: -1, max: 1, step: 0.01, def: 0, group: 'Backdrop', show: (s) => backdropUses(s, 'glowX'), hint: 'Moves the light left or right of the flower', tags: 'offset position left right' },
  { key: 'scene.glowY', label: (s) => (s.scene.backdrop === 'horizon' ? 'Height' : 'Center Y'), type: 'range', min: -1, max: 1, step: 0.01, def: 0, group: 'Backdrop', show: (s) => backdropUses(s, 'glowY'), hint: 'Moves the light, or the horizon, up or down', tags: 'offset position up down horizon height' },
  { key: 'scene.bokehAmount', label: 'Amount', type: 'range', min: 0, max: 1, step: 0.01, def: 0.5, group: 'Backdrop', show: (s) => backdropUses(s, 'bokehAmount'), hint: 'How many out-of-focus lights float behind the flower', tags: 'bokeh lights count density' },
  { key: 'scene.bokehSize', label: 'Size', type: 'range', min: 0, max: 1, step: 0.01, def: 0.5, group: 'Backdrop', show: (s) => backdropUses(s, 'bokehSize'), hint: 'How large the out-of-focus lights are', tags: 'bokeh lights radius blur' },
  { key: 'scene.texture', label: 'Texture', type: 'range', min: 0, max: 1, step: 0.01, def: 0, group: 'Backdrop', hint: 'A fine paper grain on the backdrop', tags: 'grain paper noise linen' },
  { key: 'scene.shadow', label: 'Shadow', type: 'range', min: 0, max: 1, step: 0.01, def: 0.5, group: 'Backdrop', hint: 'The shadow the flower casts on the wall behind it', tags: 'wall cast dark' },
  { key: 'scene.softness', label: 'Softness', type: 'range', min: 0, max: 1, step: 0.01, def: 0.6, group: 'Backdrop', show: (s) => s.scene.shadow > 0, hint: 'From a crisp shadow to a soft, diffused one', tags: 'blur shadow diffuse' },
  { key: 'scene.lightAngle', label: 'Direction', type: 'range', min: -180, max: 180, step: 1, def: 135, unit: '°', group: 'Light', hint: 'Where the light comes from, around the screen. 135° is the upper left', tags: 'angle sun key light rotate' },
  { key: 'scene.lightHeight', label: 'Height', type: 'range', min: 10, max: 80, step: 1, def: 40, unit: '°', group: 'Light', hint: 'Low light rakes across the petals; high light shines from the front', tags: 'elevation angle' },
  { key: 'scene.exposure', label: 'Exposure', type: 'range', min: -1, max: 1, step: 0.01, def: 0.08, group: 'Light', hint: 'Overall brightness of the flower', tags: 'brightness ev bright dark' },
  { key: 'scene.vignette', label: 'Vignette', type: 'range', min: 0, max: 1, step: 0.01, def: 0.12, group: 'Light', hint: 'Gently darkens the corners', tags: 'corners darken edges' },

  // ── Motion ────────────────────────────────────────────────────────────────
  { key: 'motion.sway', label: 'Sway', type: 'range', min: 0, max: 1, step: 0.01, def: 0.35, hint: 'The whole stem bends softly, as if in a breeze', tags: 'breeze wind bend move' },
  { key: 'motion.flutter', label: 'Flutter', type: 'range', min: 0, max: 1, step: 0.01, def: 0.25, hint: 'Petals and leaves tremble at their tips', tags: 'tremble ripple petals' },
  { key: 'motion.wind', label: 'Breeze speed', type: 'range', min: 0, max: 1, step: 0.01, def: 0.3, show: (s) => s.motion.sway > 0 || s.motion.flutter > 0, hint: 'How quickly the air moves', tags: 'wind speed tempo fast slow gust' },
  { key: 'motion.spin', label: 'Turn', type: 'range', min: -1, max: 1, step: 0.01, def: 0, hint: 'Slowly turns the flower on its stem. Left of center turns the other way', tags: 'spin rotate turntable revolve' },
  { key: 'motion.reveal', label: 'Bloom on open', type: 'toggle', def: true, hint: 'When someone opens your link, the flower unfolds from a bud', tags: 'reveal intro unfold open animation gift' },

  // ── View (set by turning the flower on the canvas) ────────────────────────
  { key: 'view.qx', type: 'range', min: -1, max: 1, def: 0, ui: false },
  { key: 'view.qy', type: 'range', min: -1, max: 1, def: 0, ui: false },
  { key: 'view.qz', type: 'range', min: -1, max: 1, def: 0, ui: false },
  { key: 'view.qw', type: 'range', min: -1, max: 1, def: 1, ui: false },
  { key: 'view.zoom', type: 'range', min: 0.5, max: 3, def: 1, ui: false },
  { key: 'view.panX', type: 'range', min: -1, max: 1, def: 0, ui: false },
  { key: 'view.panY', type: 'range', min: -1, max: 1, def: 0, ui: false },

  // ── Note (edited in the Send panel) ───────────────────────────────────────
  { key: 'note.to', type: 'text', max: NOTE_LIMITS.to, def: '', ui: false },
  { key: 'note.message', type: 'text', max: NOTE_LIMITS.message, def: '', ui: false, multiline: true },
  { key: 'note.from', type: 'text', max: NOTE_LIMITS.from, def: '', ui: false },
];

// One entry per key (aliases excluded): what defaults and sanitize walk.
const KEYED = PARAMS.filter((p) => !p.alias);
export const PARAM_MAP = Object.fromEntries(KEYED.map((p) => [p.key, p]));

export function getPath(obj, path) {
  const [a, b] = path.split('.');
  return obj?.[a]?.[b];
}

export function setPath(obj, path, value) {
  const [a, b] = path.split('.');
  (obj[a] ??= {})[b] = value;
}

/** A fresh design with every setting at its default. */
export function defaultState() {
  const s = {};
  for (const p of KEYED) setPath(s, p.key, structuredClone(p.def));
  return s;
}

function deepFreeze(o) {
  for (const v of Object.values(o)) if (v && typeof v === 'object') deepFreeze(v);
  return Object.freeze(o);
}

/** The defaults share links are diffed against (frozen: never edit it). */
export const DEFAULTS = deepFreeze(defaultState());

// ── sanitize ────────────────────────────────────────────────────────────────
// Links and saved designs are untrusted: every value is checked against the
// schema, and anything unknown or malformed falls back to its default.

const HEX = /^#[0-9a-f]{6}$/i;
// C0/C1 controls (tabs and newlines aside) and the bidi overrides and
// isolates that could make a message read differently from what was typed.
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ufeff]/g;

/**
 * Cleans one line of the note (or the message, when `multiline`). Lengths
 * count UTF-16 units, like the fields' maxlength, without splitting an emoji.
 * Nothing is trimmed: this runs on every keystroke.
 */
export function cleanText(v, max, multiline = false) {
  if (typeof v !== 'string') return '';
  let s = v.replace(/\r\n?|[\u2028\u2029]/g, '\n').replace(CONTROL, '');
  s = multiline ? s.replace(/\n{3,}/g, '\n\n') : s.replace(/\n+/g, ' ');
  if (s.length <= max) return s;
  const c = s.charCodeAt(max - 1);
  return s.slice(0, c >= 0xd800 && c <= 0xdbff ? max - 1 : max);
}

export function sanitizeNote(note) {
  const n = note && typeof note === 'object' ? note : {};
  return {
    to: cleanText(n.to, NOTE_LIMITS.to),
    message: cleanText(n.message, NOTE_LIMITS.message, true),
    from: cleanText(n.from, NOTE_LIMITS.from),
  };
}

function cleanValue(p, v) {
  switch (p.type) {
    case 'range':
    case 'int':
    case 'seed': {
      let n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
      if (!Number.isFinite(n)) return p.def;
      n = Math.min(p.max, Math.max(p.min, n));
      return p.type === 'range' ? n : Math.round(n);
    }
    case 'chips':
    case 'select':
      return p.options.some((o) => o.value === v) ? v : p.def;
    case 'toggle':
      return typeof v === 'boolean' ? v : v === 1 || v === 'true' ? true : v === 0 || v === 'false' ? false : p.def;
    case 'color':
      return typeof v === 'string' && HEX.test(v.trim()) ? v.trim().toLowerCase() : p.def;
    case 'text':
      return cleanText(v, p.max, p.multiline);
    default:
      return p.def;
  }
}

/**
 * Returns a complete, valid design from any input (a partial design, an old
 * save, a decoded link). Never throws; never returns references into `raw`.
 */
export function sanitize(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const p of KEYED) {
    const sec = src[p.key.split('.')[0]];
    const v = sec && typeof sec === 'object' ? getPath(src, p.key) : undefined;
    setPath(out, p.key, v === undefined ? structuredClone(p.def) : cleanValue(p, v));
  }
  if (out.flower.species === 'lotus' || out.flower.species === 'rose') {
    out.flower.blooms = Math.min(out.flower.blooms, MAX_LOTUS_BLOOMS);
    out.flower.buds = Math.min(out.flower.buds, MAX_LOTUS_BUDS);
  }
  // The view is a rotation: keep it a unit quaternion.
  const v = out.view;
  const len = Math.hypot(v.qx, v.qy, v.qz, v.qw);
  if (!(len > 1e-6)) Object.assign(v, { qx: 0, qy: 0, qz: 0, qw: 1 });
  else {
    const k = (v.qw < 0 ? -1 : 1) / len;   // q and -q are the same turn
    v.qx *= k; v.qy *= k; v.qz *= k; v.qw *= k;
  }
  return out;
}

/** The view's rotation as an [x, y, z, w] quaternion. */
export const viewQuat = (view) => [view.qx, view.qy, view.qz, view.qw];

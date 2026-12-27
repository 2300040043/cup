import * as THREE from 'three';
import type { EyeAbilityKind, EyeSkinId } from './types';

export type WingStyle = 'bat' | 'dragon' | 'feathered' | 'crystal' | 'blade' | 'spectral';
export type AccessoryStyle = 'none' | 'horns' | 'halo' | 'ring' | 'shards';
export type IrisPattern =
  | 'starburst'
  | 'viper'
  | 'flame'
  | 'lightning'
  | 'toxic'
  | 'eclipse'
  | 'frost'
  | 'gold'
  | 'sunburst'
  | 'galaxy'
  | 'plasma'
  | 'crystal'
  | 'lava'
  | 'circuit'
  | 'ghost'
  | 'vortex'
  | 'rainbow'
  | 'dragon'
  | 'mandala';
export type PupilShape = 'round' | 'slit' | 'diamond' | 'crescent' | 'void' | 'cross' | 'star';
export type OrbitPattern = 'ring' | 'spiral' | 'figure8' | 'flutter' | 'pulse';

export interface EyeAbilityConfig {
  kind: EyeAbilityKind;
  name: string;
  summary: string;
  duration: number; // seconds
  cooldown: number; // seconds
  accentHex: string;
}

export interface EyeSkinConfig {
  id: EyeSkinId;
  index: number; // 1..20
  name: string;
  tierLabel: 'Classic' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
  price: number; // Diamonds (0 for Azure Classic & Emerald Viper)
  tagline: string;
  thumbnailPath: string; // Individual asset under public/assets/skins/
  usesGeneratedArt: boolean;
  irisCoreHex: string;
  irisMidHex: string;
  irisRimHex: string;
  irisPattern: IrisPattern;
  pupilShape: PupilShape;
  scleraTintHex: number;
  scleraEmissiveHex: number;
  scleraRoughness: number;
  scleraMetalness: number;
  emissiveHex: number;
  wingStyle: WingStyle;
  wingColorHex: number;
  wingEmissiveHex: number;
  wingBoneHex: number;
  wingOpacity: number;
  lidColorHex: number;
  browColorHex: number;
  auraColorHex: number;
  trailColorHex: number;
  secondaryTrailHex: number;
  accessory: AccessoryStyle;
  accessoryColorHex: number;
  orbitPattern: OrbitPattern;
  idleBobAmp: number;
  idleBobSpeed: number;
  flapSpeedBase: number;
  flapAmp: number;
  collectPulseHex: number;
  previewGradient: string;
  ability: EyeAbilityConfig;
}

/**
 * Official exponential diamond price progression formula:
 * Price = 8,000 × 2^(premiumIndex - 1)
 * where premiumIndex starts at 1 for Fire Eye.
 */
export const BASE_PREMIUM_SKIN_PRICE = 8000;

export function computeEyeSkinPrice(premiumIndex: number): number {
  if (premiumIndex <= 0) return 0;
  return BASE_PREMIUM_SKIN_PRICE * Math.pow(2, premiumIndex - 1);
}

export const EYE_SKIN_ORDER: EyeSkinId[] = [
  'azure',
  'emerald',
  'fire',
  'blueFire',
  'thunder',
  'toxic',
  'shadow',
  'ice',
  'golden',
  'solar',
  'galaxy',
  'plasma',
  'crystal',
  'lava',
  'neon',
  'ghost',
  'void',
  'rainbow',
  'dragon',
  'divine',
];

const NO_ABILITY: EyeAbilityConfig = {
  kind: 'none',
  name: 'Classic Glide',
  summary: 'Balanced agile flight with no active power cooldown.',
  duration: 0,
  cooldown: 0,
  accentHex: '#38bdf8',
};

export const EYE_SKINS: Record<EyeSkinId, EyeSkinConfig> = {
  azure: {
    id: 'azure',
    index: 1,
    name: 'Azure Classic',
    tierLabel: 'Classic',
    price: 0,
    tagline: 'Sapphire-violet iris & smooth bat wings',
    thumbnailPath: 'assets/skins/azure.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#bae6fd',
    irisMidHex: '#3b82f6',
    irisRimHex: '#312e81',
    irisPattern: 'starburst',
    pupilShape: 'round',
    scleraTintHex: 0xffffff,
    scleraEmissiveHex: 0x1a2038,
    scleraRoughness: 0.14,
    scleraMetalness: 0.02,
    emissiveHex: 0x4338ca,
    wingStyle: 'bat',
    wingColorHex: 0x7c3aed,
    wingEmissiveHex: 0x4f46e5,
    wingBoneHex: 0x3b2670,
    wingOpacity: 0.9,
    lidColorHex: 0x5b3fa6,
    browColorHex: 0x2e1a61,
    auraColorHex: 0x38bdf8,
    trailColorHex: 0x38bdf8,
    secondaryTrailHex: 0xc4b5fd,
    accessory: 'none',
    accessoryColorHex: 0x38bdf8,
    orbitPattern: 'ring',
    idleBobAmp: 0.22,
    idleBobSpeed: 2.0,
    flapSpeedBase: 6.2,
    flapAmp: 0.56,
    collectPulseHex: 0x7dd3fc,
    previewGradient: 'radial-gradient(circle, #060912 24%, #bae6fd 38%, #3b82f6 64%, #312e81 100%)',
    ability: NO_ABILITY,
  },
  emerald: {
    id: 'emerald',
    index: 2,
    name: 'Emerald Viper',
    tierLabel: 'Classic',
    price: 0,
    tagline: 'Vertical serpent slit & jade moss wings',
    thumbnailPath: 'assets/skins/emerald.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#d9f99d',
    irisMidHex: '#10b981',
    irisRimHex: '#064e3b',
    irisPattern: 'viper',
    pupilShape: 'slit',
    scleraTintHex: 0xf4fff8,
    scleraEmissiveHex: 0x0b2a22,
    scleraRoughness: 0.16,
    scleraMetalness: 0.04,
    emissiveHex: 0x059669,
    wingStyle: 'bat',
    wingColorHex: 0x0d9488,
    wingEmissiveHex: 0x047857,
    wingBoneHex: 0x0f3f3a,
    wingOpacity: 0.92,
    lidColorHex: 0x115e59,
    browColorHex: 0x064e3b,
    auraColorHex: 0x34d399,
    trailColorHex: 0x34d399,
    secondaryTrailHex: 0xa3e635,
    accessory: 'none',
    accessoryColorHex: 0x34d399,
    orbitPattern: 'figure8',
    idleBobAmp: 0.24,
    idleBobSpeed: 2.2,
    flapSpeedBase: 6.5,
    flapAmp: 0.58,
    collectPulseHex: 0x6ee7b7,
    previewGradient: 'radial-gradient(circle, #060912 24%, #d9f99d 38%, #10b981 64%, #064e3b 100%)',
    ability: NO_ABILITY,
  },
  fire: {
    id: 'fire',
    index: 3,
    name: 'Fire Eye',
    tierLabel: 'Rare',
    price: computeEyeSkinPrice(1), // 8,000
    tagline: 'Blazing amber iris & flame-wrapped dragon wings',
    thumbnailPath: 'assets/skins/fire.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#fef08a',
    irisMidHex: '#f97316',
    irisRimHex: '#7c2d12',
    irisPattern: 'flame',
    pupilShape: 'slit',
    scleraTintHex: 0x2a1814,
    scleraEmissiveHex: 0x5c1a04,
    scleraRoughness: 0.28,
    scleraMetalness: 0.18,
    emissiveHex: 0xea580c,
    wingStyle: 'dragon',
    wingColorHex: 0xf97316,
    wingEmissiveHex: 0xc2410c,
    wingBoneHex: 0x3a1810,
    wingOpacity: 0.94,
    lidColorHex: 0x7c2d12,
    browColorHex: 0x29120a,
    auraColorHex: 0xfb923c,
    trailColorHex: 0xf97316,
    secondaryTrailHex: 0xfef08a,
    accessory: 'horns',
    accessoryColorHex: 0x4b1d0e,
    orbitPattern: 'spiral',
    idleBobAmp: 0.26,
    idleBobSpeed: 2.6,
    flapSpeedBase: 7.4,
    flapAmp: 0.62,
    collectPulseHex: 0xfde047,
    previewGradient: 'radial-gradient(circle, #0a0402 22%, #fef08a 38%, #f97316 62%, #7c2d12 100%)',
    ability: {
      kind: 'shield',
      name: 'Fire Shield',
      summary: 'Surrounds you in blazing orange flames that absorb 1 obstacle hit.',
      duration: 3.6,
      cooldown: 14,
      accentHex: '#fb923c',
    },
  },
  blueFire: {
    id: 'blueFire',
    index: 4,
    name: 'Blue Fire Eye',
    tierLabel: 'Rare',
    price: computeEyeSkinPrice(2), // 16,000
    tagline: 'Sapphire spectral flames & frost-tipped wings',
    thumbnailPath: 'assets/skins/blueFire.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#e0f2fe',
    irisMidHex: '#0284c7',
    irisRimHex: '#0c4a6e',
    irisPattern: 'flame',
    pupilShape: 'round',
    scleraTintHex: 0xd9ecff,
    scleraEmissiveHex: 0x0c4a6e,
    scleraRoughness: 0.14,
    scleraMetalness: 0.22,
    emissiveHex: 0x0ea5e9,
    wingStyle: 'feathered',
    wingColorHex: 0x38bdf8,
    wingEmissiveHex: 0x0369a1,
    wingBoneHex: 0x0c2d48,
    wingOpacity: 0.88,
    lidColorHex: 0x0369a1,
    browColorHex: 0x082f49,
    auraColorHex: 0x38bdf8,
    trailColorHex: 0x38bdf8,
    secondaryTrailHex: 0x93c5fd,
    accessory: 'shards',
    accessoryColorHex: 0x7dd3fc,
    orbitPattern: 'spiral',
    idleBobAmp: 0.25,
    idleBobSpeed: 2.5,
    flapSpeedBase: 7.2,
    flapAmp: 0.6,
    collectPulseHex: 0xbae6fd,
    previewGradient: 'radial-gradient(circle, #020a18 22%, #e0f2fe 38%, #0ea5e9 64%, #0c4a6e 100%)',
    ability: {
      kind: 'frostShield',
      name: 'Frost Flame Shield',
      summary: 'Blue flame barrier absorbs 1 hit and chills nearby hazards briefly.',
      duration: 3.5,
      cooldown: 14,
      accentHex: '#38bdf8',
    },
  },
  thunder: {
    id: 'thunder',
    index: 5,
    name: 'Thunder Eye',
    tierLabel: 'Rare',
    price: computeEyeSkinPrice(3), // 32,000
    tagline: 'Storm-blade wings & crackling lightning rings',
    thumbnailPath: 'assets/skins/thunder.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#f0f9ff',
    irisMidHex: '#22d3ee',
    irisRimHex: '#1e3a8a',
    irisPattern: 'lightning',
    pupilShape: 'star',
    scleraTintHex: 0xe6f0fa,
    scleraEmissiveHex: 0x172554,
    scleraRoughness: 0.12,
    scleraMetalness: 0.34,
    emissiveHex: 0x06b6d4,
    wingStyle: 'blade',
    wingColorHex: 0x06b6d4,
    wingEmissiveHex: 0x0e7490,
    wingBoneHex: 0x1e293b,
    wingOpacity: 0.94,
    lidColorHex: 0x1e40af,
    browColorHex: 0x0f172a,
    auraColorHex: 0x22d3ee,
    trailColorHex: 0x22d3ee,
    secondaryTrailHex: 0xfef08a,
    accessory: 'ring',
    accessoryColorHex: 0x67e8f9,
    orbitPattern: 'pulse',
    idleBobAmp: 0.2,
    idleBobSpeed: 3.4,
    flapSpeedBase: 8.6,
    flapAmp: 0.54,
    collectPulseHex: 0xfef08a,
    previewGradient: 'radial-gradient(circle, #030712 22%, #e0f2fe 36%, #06b6d4 62%, #1e3a8a 100%)',
    ability: {
      kind: 'boostShield',
      name: 'Volt Surge',
      summary: 'Short crackling speed surge with temporary lightning shield protection.',
      duration: 2.6,
      cooldown: 12,
      accentHex: '#22d3ee',
    },
  },
  toxic: {
    id: 'toxic',
    index: 6,
    name: 'Toxic Eye',
    tierLabel: 'Rare',
    price: computeEyeSkinPrice(4), // 64,000
    tagline: 'Acid bio-hazard iris & venomous spore mist',
    thumbnailPath: 'assets/skins/toxic.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ecfccb',
    irisMidHex: '#84cc16',
    irisRimHex: '#1a2e05',
    irisPattern: 'toxic',
    pupilShape: 'cross',
    scleraTintHex: 0x2d3b1e,
    scleraEmissiveHex: 0x1a3605,
    scleraRoughness: 0.3,
    scleraMetalness: 0.14,
    emissiveHex: 0x65a30d,
    wingStyle: 'bat',
    wingColorHex: 0x84cc16,
    wingEmissiveHex: 0x4d7c0f,
    wingBoneHex: 0x1a2e05,
    wingOpacity: 0.88,
    lidColorHex: 0x3f6212,
    browColorHex: 0x1a2e05,
    auraColorHex: 0xa3e635,
    trailColorHex: 0x84cc16,
    secondaryTrailHex: 0xd9f99d,
    accessory: 'shards',
    accessoryColorHex: 0xa3e635,
    orbitPattern: 'flutter',
    idleBobAmp: 0.28,
    idleBobSpeed: 1.9,
    flapSpeedBase: 6.0,
    flapAmp: 0.64,
    collectPulseHex: 0xd9f99d,
    previewGradient: 'radial-gradient(circle, #060a02 22%, #ecfccb 36%, #84cc16 62%, #1a2e05 100%)',
    ability: {
      kind: 'shield',
      name: 'Venom Cloud',
      summary: 'Releases a green toxic mist shell protecting against 1 obstacle impact.',
      duration: 3.4,
      cooldown: 13,
      accentHex: '#a3e635',
    },
  },
  shadow: {
    id: 'shadow',
    index: 7,
    name: 'Shadow Eye',
    tierLabel: 'Epic',
    price: computeEyeSkinPrice(5), // 128,000
    tagline: 'Eclipse crescent gaze & dark phantom wings',
    thumbnailPath: 'assets/skins/shadow.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#e9d5ff',
    irisMidHex: '#6b21a8',
    irisRimHex: '#090312',
    irisPattern: 'eclipse',
    pupilShape: 'crescent',
    scleraTintHex: 0x1b1429,
    scleraEmissiveHex: 0x2e1065,
    scleraRoughness: 0.42,
    scleraMetalness: 0.3,
    emissiveHex: 0x7e22ce,
    wingStyle: 'spectral',
    wingColorHex: 0x4c1d95,
    wingEmissiveHex: 0x6b21a8,
    wingBoneHex: 0x140826,
    wingOpacity: 0.72,
    lidColorHex: 0x2e1065,
    browColorHex: 0x0d0418,
    auraColorHex: 0xa855f7,
    trailColorHex: 0x7e22ce,
    secondaryTrailHex: 0xc084fc,
    accessory: 'none',
    accessoryColorHex: 0x9333ea,
    orbitPattern: 'figure8',
    idleBobAmp: 0.3,
    idleBobSpeed: 1.6,
    flapSpeedBase: 5.4,
    flapAmp: 0.52,
    collectPulseHex: 0xd8b4fe,
    previewGradient: 'radial-gradient(circle, #030107 24%, #d8b4fe 36%, #6b21a8 62%, #090312 100%)',
    ability: {
      kind: 'phase',
      name: 'Shadow Veil',
      summary: 'Become semi-invisible and safely phase through obstacles briefly.',
      duration: 2.5,
      cooldown: 14,
      accentHex: '#c084fc',
    },
  },
  ice: {
    id: 'ice',
    index: 8,
    name: 'Ice Eye',
    tierLabel: 'Epic',
    price: computeEyeSkinPrice(6), // 256,000
    tagline: 'Glacial snowflake iris & crystalline ice wings',
    thumbnailPath: 'assets/skins/ice.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ffffff',
    irisMidHex: '#7dd3fc',
    irisRimHex: '#0369a1',
    irisPattern: 'frost',
    pupilShape: 'diamond',
    scleraTintHex: 0xe6f6ff,
    scleraEmissiveHex: 0x075985,
    scleraRoughness: 0.08,
    scleraMetalness: 0.12,
    emissiveHex: 0x38bdf8,
    wingStyle: 'crystal',
    wingColorHex: 0xbae6fd,
    wingEmissiveHex: 0x0ea5e9,
    wingBoneHex: 0x0c4a6e,
    wingOpacity: 0.82,
    lidColorHex: 0x38bdf8,
    browColorHex: 0x0369a1,
    auraColorHex: 0xbae6fd,
    trailColorHex: 0xe0f2fe,
    secondaryTrailHex: 0x38bdf8,
    accessory: 'shards',
    accessoryColorHex: 0xe0f2fe,
    orbitPattern: 'ring',
    idleBobAmp: 0.18,
    idleBobSpeed: 1.7,
    flapSpeedBase: 5.8,
    flapAmp: 0.48,
    collectPulseHex: 0xffffff,
    previewGradient: 'radial-gradient(circle, #061829 22%, #ffffff 38%, #7dd3fc 64%, #0369a1 100%)',
    ability: {
      kind: 'slow',
      name: 'Glacial Slow',
      summary: 'Chills the cave air, temporarily slowing incoming obstacles by 35%.',
      duration: 3.8,
      cooldown: 13,
      accentHex: '#bae6fd',
    },
  },
  golden: {
    id: 'golden',
    index: 9,
    name: 'Golden Eye',
    tierLabel: 'Epic',
    price: computeEyeSkinPrice(7), // 512,000
    tagline: 'Royal engraved gold & metallic gilded wings',
    thumbnailPath: 'assets/skins/golden.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#fefce8',
    irisMidHex: '#f59e0b',
    irisRimHex: '#78350f',
    irisPattern: 'gold',
    pupilShape: 'diamond',
    scleraTintHex: 0xfff8dc,
    scleraEmissiveHex: 0x713f12,
    scleraRoughness: 0.18,
    scleraMetalness: 0.72,
    emissiveHex: 0xd97706,
    wingStyle: 'feathered',
    wingColorHex: 0xfbbf24,
    wingEmissiveHex: 0xb45309,
    wingBoneHex: 0x78350f,
    wingOpacity: 0.96,
    lidColorHex: 0xb45309,
    browColorHex: 0x451a03,
    auraColorHex: 0xfacc15,
    trailColorHex: 0xfacc15,
    secondaryTrailHex: 0xfef08a,
    accessory: 'halo',
    accessoryColorHex: 0xfde047,
    orbitPattern: 'ring',
    idleBobAmp: 0.2,
    idleBobSpeed: 1.9,
    flapSpeedBase: 6.1,
    flapAmp: 0.56,
    collectPulseHex: 0xfef08a,
    previewGradient: 'radial-gradient(circle, #180c02 22%, #fefce8 36%, #f59e0b 64%, #78350f 100%)',
    ability: {
      kind: 'magnet',
      name: 'Coin Magnet',
      summary: 'Pulls nearby golden coins and royal coins smoothly toward you.',
      duration: 4.5,
      cooldown: 12,
      accentHex: '#facc15',
    },
  },
  solar: {
    id: 'solar',
    index: 10,
    name: 'Solar Eye',
    tierLabel: 'Epic',
    price: computeEyeSkinPrice(8), // 1,024,000
    tagline: 'Blazing sunburst iris & radiant solar halo',
    thumbnailPath: 'assets/skins/solar.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ffffff',
    irisMidHex: '#eab308',
    irisRimHex: '#9a3412',
    irisPattern: 'sunburst',
    pupilShape: 'round',
    scleraTintHex: 0xfffbeb,
    scleraEmissiveHex: 0x92400e,
    scleraRoughness: 0.12,
    scleraMetalness: 0.35,
    emissiveHex: 0xf59e0b,
    wingStyle: 'feathered',
    wingColorHex: 0xf59e0b,
    wingEmissiveHex: 0xea580c,
    wingBoneHex: 0x7c2d12,
    wingOpacity: 0.94,
    lidColorHex: 0xc2410c,
    browColorHex: 0x78350f,
    auraColorHex: 0xfde047,
    trailColorHex: 0xfde047,
    secondaryTrailHex: 0xf97316,
    accessory: 'halo',
    accessoryColorHex: 0xfef08a,
    orbitPattern: 'pulse',
    idleBobAmp: 0.22,
    idleBobSpeed: 2.3,
    flapSpeedBase: 6.6,
    flapAmp: 0.6,
    collectPulseHex: 0xffffff,
    previewGradient: 'radial-gradient(circle, #1a0902 22%, #ffffff 36%, #facc15 62%, #c2410c 100%)',
    ability: {
      kind: 'shield',
      name: 'Solar Barrier',
      summary: 'Bright sunfire energy dome shields you from 1 direct collision.',
      duration: 4.0,
      cooldown: 13,
      accentHex: '#fde047',
    },
  },
  galaxy: {
    id: 'galaxy',
    index: 11,
    name: 'Galaxy Eye',
    tierLabel: 'Legendary',
    price: computeEyeSkinPrice(9), // 2,048,000
    tagline: 'Spiral nebula iris & orbiting planetary ring',
    thumbnailPath: 'assets/skins/galaxy.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#f5d0fe',
    irisMidHex: '#a855f7',
    irisRimHex: '#1e1b4b',
    irisPattern: 'galaxy',
    pupilShape: 'void',
    scleraTintHex: 0x221b42,
    scleraEmissiveHex: 0x3b0764,
    scleraRoughness: 0.16,
    scleraMetalness: 0.45,
    emissiveHex: 0x9333ea,
    wingStyle: 'spectral',
    wingColorHex: 0xa855f7,
    wingEmissiveHex: 0x6366f1,
    wingBoneHex: 0x1e1b4b,
    wingOpacity: 0.8,
    lidColorHex: 0x4c1d95,
    browColorHex: 0x1e1b4b,
    auraColorHex: 0xc084fc,
    trailColorHex: 0xa855f7,
    secondaryTrailHex: 0x38bdf8,
    accessory: 'ring',
    accessoryColorHex: 0xf472b6,
    orbitPattern: 'spiral',
    idleBobAmp: 0.28,
    idleBobSpeed: 1.8,
    flapSpeedBase: 6.0,
    flapAmp: 0.56,
    collectPulseHex: 0x38bdf8,
    previewGradient: 'radial-gradient(circle, #05020f 24%, #f5d0fe 38%, #a855f7 62%, #1e1b4b 100%)',
    ability: {
      kind: 'blink',
      name: 'Cosmic Blink',
      summary: 'Brief warp-phase glow letting you pass through hazards with stardust.',
      duration: 2.8,
      cooldown: 13,
      accentHex: '#c084fc',
    },
  },
  plasma: {
    id: 'plasma',
    index: 12,
    name: 'Plasma Eye',
    tierLabel: 'Legendary',
    price: computeEyeSkinPrice(10), // 4,096,000
    tagline: 'Hyper-charged magenta arc & energy pulse rings',
    thumbnailPath: 'assets/skins/plasma.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ffffff',
    irisMidHex: '#e879f9',
    irisRimHex: '#4a044e',
    irisPattern: 'plasma',
    pupilShape: 'star',
    scleraTintHex: 0x2e1042,
    scleraEmissiveHex: 0x701a75,
    scleraRoughness: 0.1,
    scleraMetalness: 0.5,
    emissiveHex: 0xd946ef,
    wingStyle: 'blade',
    wingColorHex: 0xe879f9,
    wingEmissiveHex: 0xa21caf,
    wingBoneHex: 0x2e1042,
    wingOpacity: 0.9,
    lidColorHex: 0x86198f,
    browColorHex: 0x3b0764,
    auraColorHex: 0xf0abfc,
    trailColorHex: 0xd946ef,
    secondaryTrailHex: 0x38bdf8,
    accessory: 'ring',
    accessoryColorHex: 0x38bdf8,
    orbitPattern: 'pulse',
    idleBobAmp: 0.22,
    idleBobSpeed: 3.1,
    flapSpeedBase: 7.8,
    flapAmp: 0.58,
    collectPulseHex: 0x67e8f9,
    previewGradient: 'radial-gradient(circle, #0e0218 22%, #ffffff 36%, #e879f9 62%, #4a044e 100%)',
    ability: {
      kind: 'pulse',
      name: 'Plasma Pulse',
      summary: 'Emits an expanding energy shockwave and shields against 1 impact.',
      duration: 3.4,
      cooldown: 12,
      accentHex: '#e879f9',
    },
  },
  crystal: {
    id: 'crystal',
    index: 13,
    name: 'Crystal Eye',
    tierLabel: 'Legendary',
    price: computeEyeSkinPrice(11), // 8,192,000
    tagline: 'Faceted amethyst-cyan gem & shard wings',
    thumbnailPath: 'assets/skins/crystal.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ecfeff',
    irisMidHex: '#2dd4bf',
    irisRimHex: '#312e81',
    irisPattern: 'crystal',
    pupilShape: 'diamond',
    scleraTintHex: 0xe0f7fa,
    scleraEmissiveHex: 0x155e75,
    scleraRoughness: 0.06,
    scleraMetalness: 0.32,
    emissiveHex: 0x06b6d4,
    wingStyle: 'crystal',
    wingColorHex: 0x67e8f9,
    wingEmissiveHex: 0x7c3aed,
    wingBoneHex: 0x1e293b,
    wingOpacity: 0.78,
    lidColorHex: 0x0e7490,
    browColorHex: 0x312e81,
    auraColorHex: 0x67e8f9,
    trailColorHex: 0x67e8f9,
    secondaryTrailHex: 0xc084fc,
    accessory: 'shards',
    accessoryColorHex: 0xa5f3fc,
    orbitPattern: 'ring',
    idleBobAmp: 0.2,
    idleBobSpeed: 2.0,
    flapSpeedBase: 6.4,
    flapAmp: 0.5,
    collectPulseHex: 0xa5f3fc,
    previewGradient: 'radial-gradient(circle, #061322 22%, #ecfeff 36%, #2dd4bf 62%, #312e81 100%)',
    ability: {
      kind: 'shield',
      name: 'Crystal Shield',
      summary: 'Forms a faceted prism shell that shatters instead of you on impact.',
      duration: 4.0,
      cooldown: 12,
      accentHex: '#67e8f9',
    },
  },
  lava: {
    id: 'lava',
    index: 14,
    name: 'Lava Eye',
    tierLabel: 'Legendary',
    price: computeEyeSkinPrice(12), // 16,384,000
    tagline: 'Cracked obsidian magma shell & volcanic horns',
    thumbnailPath: 'assets/skins/lava.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#fef08a',
    irisMidHex: '#ef4444',
    irisRimHex: '#450a0a',
    irisPattern: 'lava',
    pupilShape: 'slit',
    scleraTintHex: 0x241515,
    scleraEmissiveHex: 0x7f1d1d,
    scleraRoughness: 0.52,
    scleraMetalness: 0.18,
    emissiveHex: 0xdc2626,
    wingStyle: 'dragon',
    wingColorHex: 0xdc2626,
    wingEmissiveHex: 0xf97316,
    wingBoneHex: 0x1f0a0a,
    wingOpacity: 0.96,
    lidColorHex: 0x450a0a,
    browColorHex: 0x1c0808,
    auraColorHex: 0xef4444,
    trailColorHex: 0xef4444,
    secondaryTrailHex: 0xfbbf24,
    accessory: 'horns',
    accessoryColorHex: 0x2b0b0b,
    orbitPattern: 'pulse',
    idleBobAmp: 0.24,
    idleBobSpeed: 2.3,
    flapSpeedBase: 6.2,
    flapAmp: 0.64,
    collectPulseHex: 0xfb923c,
    previewGradient: 'radial-gradient(circle, #0e0202 22%, #fef08a 36%, #ef4444 62%, #450a0a 100%)',
    ability: {
      kind: 'pulse',
      name: 'Lava Eruption',
      summary: 'Volcanic shockwave burst with molten ember particles & 1-hit shield.',
      duration: 3.6,
      cooldown: 12,
      accentHex: '#ef4444',
    },
  },
  neon: {
    id: 'neon',
    index: 15,
    name: 'Neon Eye',
    tierLabel: 'Legendary',
    price: computeEyeSkinPrice(13), // 32,768,000
    tagline: 'Synth-circuit iris & razor cyber blade wings',
    thumbnailPath: 'assets/skins/neon.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#f0fdfa',
    irisMidHex: '#14b8a6',
    irisRimHex: '#db2777',
    irisPattern: 'circuit',
    pupilShape: 'cross',
    scleraTintHex: 0x0b1120,
    scleraEmissiveHex: 0x0f766e,
    scleraRoughness: 0.14,
    scleraMetalness: 0.7,
    emissiveHex: 0x2dd4bf,
    wingStyle: 'blade',
    wingColorHex: 0xf43f5e,
    wingEmissiveHex: 0x14b8a6,
    wingBoneHex: 0x0f172a,
    wingOpacity: 0.92,
    lidColorHex: 0x0f766e,
    browColorHex: 0xbe185d,
    auraColorHex: 0x2dd4bf,
    trailColorHex: 0x2dd4bf,
    secondaryTrailHex: 0xf43f5e,
    accessory: 'ring',
    accessoryColorHex: 0xf472b6,
    orbitPattern: 'figure8',
    idleBobAmp: 0.2,
    idleBobSpeed: 3.2,
    flapSpeedBase: 8.2,
    flapAmp: 0.52,
    collectPulseHex: 0xf472b6,
    previewGradient: 'radial-gradient(circle, #020617 22%, #5eead4 36%, #14b8a6 58%, #db2777 100%)',
    ability: {
      kind: 'overdrive',
      name: 'Neon Overdrive',
      summary: 'Bright neon speed burst combined with short coin magnet attraction.',
      duration: 3.4,
      cooldown: 11,
      accentHex: '#2dd4bf',
    },
  },
  ghost: {
    id: 'ghost',
    index: 16,
    name: 'Ghost Eye',
    tierLabel: 'Mythic',
    price: computeEyeSkinPrice(14), // 65,536,000
    tagline: 'Translucent spirit sclera & tattered phantom wings',
    thumbnailPath: 'assets/skins/ghost.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#f8fafc',
    irisMidHex: '#94a3b8',
    irisRimHex: '#0f766e',
    irisPattern: 'ghost',
    pupilShape: 'void',
    scleraTintHex: 0xcbd5e1,
    scleraEmissiveHex: 0x1e3a4c,
    scleraRoughness: 0.22,
    scleraMetalness: 0.05,
    emissiveHex: 0x5eead4,
    wingStyle: 'spectral',
    wingColorHex: 0x99f6e4,
    wingEmissiveHex: 0x14b8a6,
    wingBoneHex: 0x334155,
    wingOpacity: 0.56,
    lidColorHex: 0x475569,
    browColorHex: 0x1e293b,
    auraColorHex: 0x99f6e4,
    trailColorHex: 0x99f6e4,
    secondaryTrailHex: 0xe2e8f0,
    accessory: 'none',
    accessoryColorHex: 0x5eead4,
    orbitPattern: 'flutter',
    idleBobAmp: 0.34,
    idleBobSpeed: 1.5,
    flapSpeedBase: 4.8,
    flapAmp: 0.46,
    collectPulseHex: 0xf8fafc,
    previewGradient: 'radial-gradient(circle, #0b141a 22%, #f8fafc 38%, #5eead4 64%, #1e293b 100%)',
    ability: {
      kind: 'phase',
      name: 'Ghost Phase',
      summary: 'Turn ghostly translucent and glide straight through obstacles.',
      duration: 3.1,
      cooldown: 13,
      accentHex: '#99f6e4',
    },
  },
  void: {
    id: 'void',
    index: 17,
    name: 'Void Eye',
    tierLabel: 'Mythic',
    price: computeEyeSkinPrice(15), // 131,072,000
    tagline: 'Abyssal singularity iris & dark gravity ring',
    thumbnailPath: 'assets/skins/void.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#a5b4fc',
    irisMidHex: '#4338ca',
    irisRimHex: '#020617',
    irisPattern: 'vortex',
    pupilShape: 'void',
    scleraTintHex: 0x0b0716,
    scleraEmissiveHex: 0x1e1b4b,
    scleraRoughness: 0.35,
    scleraMetalness: 0.6,
    emissiveHex: 0x6366f1,
    wingStyle: 'spectral',
    wingColorHex: 0x312e81,
    wingEmissiveHex: 0x4f46e5,
    wingBoneHex: 0x020617,
    wingOpacity: 0.85,
    lidColorHex: 0x1e1b4b,
    browColorHex: 0x020617,
    auraColorHex: 0x818cf8,
    trailColorHex: 0x4f46e5,
    secondaryTrailHex: 0xc084fc,
    accessory: 'ring',
    accessoryColorHex: 0x818cf8,
    orbitPattern: 'spiral',
    idleBobAmp: 0.26,
    idleBobSpeed: 1.7,
    flapSpeedBase: 5.5,
    flapAmp: 0.54,
    collectPulseHex: 0xa5b4fc,
    previewGradient: 'radial-gradient(circle, #000004 28%, #a5b4fc 38%, #4338ca 62%, #020617 100%)',
    ability: {
      kind: 'pulse',
      name: 'Void Pulse',
      summary: 'Dark gravity shockwave absorbs 1 hit and briefly bends obstacles slower.',
      duration: 3.4,
      cooldown: 12,
      accentHex: '#818cf8',
    },
  },
  rainbow: {
    id: 'rainbow',
    index: 18,
    name: 'Rainbow Eye',
    tierLabel: 'Mythic',
    price: computeEyeSkinPrice(16), // 262,144,000
    tagline: 'Prismatic chroma iris & luminous spectrum wings',
    thumbnailPath: 'assets/skins/rainbow.webp',
    usesGeneratedArt: false,
    irisCoreHex: '#ffffff',
    irisMidHex: '#f472b6',
    irisRimHex: '#38bdf8',
    irisPattern: 'rainbow',
    pupilShape: 'star',
    scleraTintHex: 0xffffff,
    scleraEmissiveHex: 0x3b2c5e,
    scleraRoughness: 0.08,
    scleraMetalness: 0.24,
    emissiveHex: 0xf472b6,
    wingStyle: 'crystal',
    wingColorHex: 0x38bdf8,
    wingEmissiveHex: 0xf472b6,
    wingBoneHex: 0xfef08a,
    wingOpacity: 0.88,
    lidColorHex: 0xa855f7,
    browColorHex: 0xec4899,
    auraColorHex: 0xf472b6,
    trailColorHex: 0xf472b6,
    secondaryTrailHex: 0x38bdf8,
    accessory: 'halo',
    accessoryColorHex: 0x67e8f9,
    orbitPattern: 'figure8',
    idleBobAmp: 0.26,
    idleBobSpeed: 2.6,
    flapSpeedBase: 7.4,
    flapAmp: 0.6,
    collectPulseHex: 0xfde047,
    previewGradient: 'conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #38bdf8, #a855f7, #f472b6, #ef4444)',
    ability: {
      kind: 'chromaMagnet',
      name: 'Chroma Magnet',
      summary: 'Attracts coins with rainbow stardust trail and gentle speed lift.',
      duration: 5.0,
      cooldown: 11,
      accentHex: '#f472b6',
    },
  },
  dragon: {
    id: 'dragon',
    index: 19,
    name: 'Dragon Eye',
    tierLabel: 'Mythic',
    price: computeEyeSkinPrice(17), // 524,288,000
    tagline: 'Molten gold slit, curved obsidian horns & dragon wings',
    thumbnailPath: 'assets/skins/dragon.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#fef08a',
    irisMidHex: '#f59e0b',
    irisRimHex: '#991b1b',
    irisPattern: 'dragon',
    pupilShape: 'slit',
    scleraTintHex: 0x1c1414,
    scleraEmissiveHex: 0x450a0a,
    scleraRoughness: 0.24,
    scleraMetalness: 0.45,
    emissiveHex: 0xea580c,
    wingStyle: 'dragon',
    wingColorHex: 0xb91c1c,
    wingEmissiveHex: 0xf97316,
    wingBoneHex: 0x1a0a0a,
    wingOpacity: 0.98,
    lidColorHex: 0x3b0d0d,
    browColorHex: 0x0f0505,
    auraColorHex: 0xf97316,
    trailColorHex: 0xef4444,
    secondaryTrailHex: 0xfacc15,
    accessory: 'horns',
    accessoryColorHex: 0x3f3f46,
    orbitPattern: 'spiral',
    idleBobAmp: 0.28,
    idleBobSpeed: 2.2,
    flapSpeedBase: 6.4,
    flapAmp: 0.68,
    collectPulseHex: 0xfacc15,
    previewGradient: 'radial-gradient(circle, #0e0202 20%, #fef08a 34%, #f59e0b 56%, #991b1b 100%)',
    ability: {
      kind: 'dragonBurst',
      name: 'Dragon Flame Burst',
      summary: 'Blazing dragon fire ring absorbs 1 collision with a heroic surge.',
      duration: 4.0,
      cooldown: 11,
      accentHex: '#f97316',
    },
  },
  divine: {
    id: 'divine',
    index: 20,
    name: 'Divine Eye',
    tierLabel: 'Mythic',
    price: computeEyeSkinPrice(18), // 1,048,576,000
    tagline: 'Sacred golden mandala, angel wings & celestial halo',
    thumbnailPath: 'assets/skins/divine.webp',
    usesGeneratedArt: true,
    irisCoreHex: '#ffffff',
    irisMidHex: '#fde047',
    irisRimHex: '#a16207',
    irisPattern: 'mandala',
    pupilShape: 'round',
    scleraTintHex: 0xfffef5,
    scleraEmissiveHex: 0x854d0e,
    scleraRoughness: 0.08,
    scleraMetalness: 0.36,
    emissiveHex: 0xfacc15,
    wingStyle: 'feathered',
    wingColorHex: 0xfef3c7,
    wingEmissiveHex: 0xfbbf24,
    wingBoneHex: 0xf59e0b,
    wingOpacity: 0.96,
    lidColorHex: 0xd97706,
    browColorHex: 0xb45309,
    auraColorHex: 0xfef08a,
    trailColorHex: 0xfef08a,
    secondaryTrailHex: 0xffffff,
    accessory: 'halo',
    accessoryColorHex: 0xfef08a,
    orbitPattern: 'ring',
    idleBobAmp: 0.24,
    idleBobSpeed: 1.8,
    flapSpeedBase: 6.0,
    flapAmp: 0.62,
    collectPulseHex: 0xffffff,
    previewGradient: 'radial-gradient(circle, #1e1606 20%, #ffffff 36%, #fde047 64%, #a16207 100%)',
    ability: {
      kind: 'divineAura',
      name: 'Divine Aura',
      summary: 'Radiant halo shield absorbs 1 hit, attracts coins, and calms hazards.',
      duration: 4.4,
      cooldown: 11,
      accentHex: '#fef08a',
    },
  },
};

/** Safe migration for legacy 6-skin saves so existing unlocks are never lost. */
export const LEGACY_SKIN_MIGRATION: Record<string, EyeSkinId> = {
  amber: 'fire',
  amethyst: 'galaxy',
  crimson: 'lava',
};

export function resolveEyeSkinId(val: unknown): EyeSkinId | null {
  if (typeof val !== 'string') return null;
  if (val in LEGACY_SKIN_MIGRATION) return LEGACY_SKIN_MIGRATION[val];
  return EYE_SKIN_ORDER.includes(val as EyeSkinId) ? (val as EyeSkinId) : null;
}

export function isValidEyeSkinId(val: unknown): val is EyeSkinId {
  return typeof val === 'string' && EYE_SKIN_ORDER.includes(val as EyeSkinId);
}

export function getEyeSkinConfig(id: EyeSkinId): EyeSkinConfig {
  return EYE_SKINS[id] ?? EYE_SKINS.emerald;
}

export function getAllEyeSkins(): EyeSkinConfig[] {
  return EYE_SKIN_ORDER.map((id) => EYE_SKINS[id]);
}

function drawPupilShape(ctx: CanvasRenderingContext2D, shape: PupilShape, half: number, size: number): void {
  ctx.fillStyle = '#05070e';
  ctx.save();
  ctx.translate(half, half);
  switch (shape) {
    case 'slit':
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.065, size * 0.29, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'diamond':
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.2);
      ctx.lineTo(size * 0.14, 0);
      ctx.lineTo(0, size * 0.2);
      ctx.lineTo(-size * 0.14, 0);
      ctx.closePath();
      ctx.fill();
      break;
    case 'crescent':
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath();
      ctx.arc(size * 0.075, -size * 0.03, size * 0.125, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'cross':
      ctx.fillRect(-size * 0.045, -size * 0.2, size * 0.09, size * 0.4);
      ctx.fillRect(-size * 0.2, -size * 0.045, size * 0.4, size * 0.09);
      break;
    case 'star': {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? size * 0.22 : size * 0.09;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'void':
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.21, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
  }
  ctx.restore();
}

/** Synthesizes a genuinely distinct radial iris texture tailored to each of the 20 skins. */
export function createIrisTextureForSkin(skinId: EyeSkinId): THREE.CanvasTexture {
  const cfg = getEyeSkinConfig(skinId);
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const half = size / 2;

  if (cfg.irisPattern === 'rainbow') {
    const colors = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#38bdf8', '#6366f1', '#ec4899'];
    for (let i = 0; i < colors.length; i++) {
      const a0 = (i / colors.length) * Math.PI * 2;
      const a1 = ((i + 1) / colors.length) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(half, half);
      ctx.arc(half, half, half, a0, a1);
      ctx.closePath();
      ctx.fillStyle = colors[i];
      ctx.fill();
    }
    const core = ctx.createRadialGradient(half, half, 4, half, half, half * 0.55);
    core.addColorStop(0, 'rgba(255,255,255,0.92)');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, size, size);
  } else {
    const grad = ctx.createRadialGradient(half, half, size * 0.1, half, half, half);
    grad.addColorStop(0.0, cfg.irisCoreHex);
    grad.addColorStop(0.36, cfg.irisMidHex);
    grad.addColorStop(0.76, cfg.irisRimHex);
    grad.addColorStop(0.96, '#05070e');
    grad.addColorStop(1.0, '#020408');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  ctx.save();
  ctx.translate(half, half);

  switch (cfg.irisPattern) {
    case 'flame':
    case 'dragon':
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const r1 = size * 0.14;
        const r2 = size * (0.36 + (i % 3) * 0.05);
        ctx.strokeStyle = i % 2 === 0 ? cfg.irisCoreHex : 'rgba(255,100,20,0.6)';
        ctx.lineWidth = i % 3 === 0 ? 3.5 : 1.8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.quadraticCurveTo(
          Math.cos(a + 0.12) * (r1 + r2) * 0.5,
          Math.sin(a + 0.12) * (r1 + r2) * 0.5,
          Math.cos(a) * r2,
          Math.sin(a) * r2
        );
        ctx.stroke();
      }
      break;
    case 'lightning':
    case 'plasma':
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : cfg.irisCoreHex;
        ctx.lineWidth = i % 3 === 0 ? 2.8 : 1.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.14, Math.sin(a) * size * 0.14);
        ctx.lineTo(Math.cos(a + 0.1) * size * 0.27, Math.sin(a + 0.1) * size * 0.27);
        ctx.lineTo(Math.cos(a - 0.08) * size * 0.36, Math.sin(a - 0.08) * size * 0.36);
        ctx.lineTo(Math.cos(a) * size * 0.45, Math.sin(a) * size * 0.45);
        ctx.stroke();
      }
      break;
    case 'galaxy':
    case 'vortex':
    case 'ghost':
      for (let arm = 0; arm < 5; arm++) {
        ctx.strokeStyle = arm % 2 === 0 ? 'rgba(255,255,255,0.48)' : cfg.irisCoreHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let s = 0; s < 30; s++) {
          const t = s / 29;
          const a = arm * ((Math.PI * 2) / 5) + t * 2.8;
          const r = size * (0.12 + t * 0.35);
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (cfg.irisPattern === 'galaxy') {
        for (let i = 0; i < 40; i++) {
          const a = i * 2.39996;
          const r = size * (0.18 + ((i * 7) % 28) / 100);
          ctx.fillStyle = i % 3 === 0 ? '#ffffff' : '#f5d0fe';
          ctx.fillRect(Math.cos(a) * r, Math.sin(a) * r, 2.5, 2.5);
        }
      }
      break;
    case 'mandala':
    case 'gold':
    case 'sunburst':
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.38, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.16, Math.sin(a) * size * 0.16);
        ctx.lineTo(Math.cos(a + 0.08) * size * 0.31, Math.sin(a + 0.08) * size * 0.31);
        ctx.lineTo(Math.cos(a) * size * 0.44, Math.sin(a) * size * 0.44);
        ctx.lineTo(Math.cos(a - 0.08) * size * 0.31, Math.sin(a - 0.08) * size * 0.31);
        ctx.closePath();
        ctx.strokeStyle = i % 2 === 0 ? '#fffef0' : cfg.irisCoreHex;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      break;
    case 'frost':
    case 'crystal':
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.strokeStyle = 'rgba(255,255,255,0.72)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.12, Math.sin(a) * size * 0.12);
        ctx.lineTo(Math.cos(a) * size * 0.44, Math.sin(a) * size * 0.44);
        ctx.stroke();
        ctx.lineWidth = 1.8;
        const bx = Math.cos(a) * size * 0.3;
        const by = Math.sin(a) * size * 0.3;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.65) * 20, by + Math.sin(a + 0.65) * 20);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.65) * 20, by + Math.sin(a - 0.65) * 20);
        ctx.stroke();
      }
      break;
    case 'circuit':
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? '#5eead4' : '#f472b6';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.2, Math.sin(a) * size * 0.2);
        ctx.lineTo(Math.cos(a) * size * 0.42, Math.sin(a) * size * 0.42);
        ctx.stroke();
      }
      break;
    case 'toxic':
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        ctx.fillStyle = 'rgba(20,40,4,0.65)';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * size * 0.24, Math.sin(a) * size * 0.24, size * 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d9f99d';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      break;
    case 'lava':
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? '#fef08a' : '#f97316';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.16, Math.sin(a) * size * 0.16);
        ctx.lineTo(Math.cos(a + 0.14) * size * 0.29, Math.sin(a + 0.14) * size * 0.29);
        ctx.lineTo(Math.cos(a - 0.05) * size * 0.44, Math.sin(a - 0.05) * size * 0.44);
        ctx.stroke();
      }
      break;
    case 'viper':
      for (let i = 0; i < 56; i++) {
        const a = (i / 56) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? '#d9f99d' : 'rgba(6,78,59,0.5)';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.15, Math.sin(a) * size * 0.15);
        ctx.lineTo(Math.cos(a) * size * 0.42, Math.sin(a) * size * 0.42);
        ctx.stroke();
      }
      break;
    case 'eclipse':
      ctx.strokeStyle = '#e9d5ff';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2);
      ctx.stroke();
      break;
    default:
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.24)';
        ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.17, Math.sin(a) * size * 0.17);
        ctx.lineTo(Math.cos(a) * size * (0.4 + (i % 4) * 0.025), Math.sin(a) * size * (0.4 + (i % 4) * 0.025));
        ctx.stroke();
      }
      break;
  }

  ctx.restore();
  // Crisp outer limbal ring
  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(half, half, half - 4, 0, Math.PI * 2);
  ctx.stroke();

  // Draw skin-unique pupil directly onto iris texture (baked crisp at pole)
  drawPupilShape(ctx, cfg.pupilShape, half, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

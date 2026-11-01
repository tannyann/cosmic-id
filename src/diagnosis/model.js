/**
 * DAY SIGNAL のモデル定義。
 * 表示文言を持たず、採点に必要な安定ID・座標・色だけを管理する。
 */

export const MODEL_VERSION = '0.1.0';

export const VECTOR_IDS = Object.freeze([
  'initiation',
  'resonance',
  'sensemaking',
  'motion'
]);

export const SURFACE_TYPES = Object.freeze([
  {
    id: 'torch',
    color: '#E98A5B',
    coordinates: { initiation: 80, resonance: 10, sensemaking: -40, motion: 60 }
  },
  {
    id: 'prism',
    color: '#A68BFF',
    coordinates: { initiation: 10, resonance: -20, sensemaking: 85, motion: 60 }
  },
  {
    id: 'bridge',
    color: '#79C8C0',
    coordinates: { initiation: 40, resonance: 85, sensemaking: 0, motion: 20 }
  },
  {
    id: 'harbor',
    color: '#8FAFD1',
    coordinates: { initiation: -35, resonance: 70, sensemaking: -45, motion: -75 }
  },
  {
    id: 'compass',
    color: '#D3B35C',
    coordinates: { initiation: 75, resonance: -55, sensemaking: -65, motion: -45 }
  },
  {
    id: 'echo',
    color: '#D28FB0',
    coordinates: { initiation: -70, resonance: 75, sensemaking: 30, motion: -20 }
  },
  {
    id: 'comet',
    color: '#8E6EF4',
    coordinates: { initiation: 65, resonance: -40, sensemaking: 45, motion: 90 }
  },
  {
    id: 'lens',
    color: '#84AFA8',
    coordinates: { initiation: -75, resonance: -55, sensemaking: -30, motion: -60 }
  }
]);

export const SURFACE_TYPE_BY_ID = Object.freeze(
  Object.fromEntries(SURFACE_TYPES.map(type => [type.id, type]))
);

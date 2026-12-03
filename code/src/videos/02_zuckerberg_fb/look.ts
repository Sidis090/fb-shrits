// Light story for 02_zuckerberg_fb (rendered with Full light tier)
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [16.0, 'golden'],
  [29.0, 'workshop'],
  [42.0, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.2] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 6.2] as [number, number, number],
  lampPt: [0, 2.25, 6.2] as [number, number, number],
  cool: [0, 2.2, 6.2] as [number, number, number],
  warm: [0, 2.7, 6.2] as [number, number, number],
};

/** night mood 0..1 */
export const MOOD = (f: number) => (f >= 870 && f < 1260 ? 0.35 : 0);

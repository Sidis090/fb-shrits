// Solids for logic/framing checkers + gate waivers
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const STORY_SOLIDS: Box[] = [
  [-0.43, 0.93, 0, 1.1, 5.24, 5.96, 'dorm desk'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...STORY_SOLIDS,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

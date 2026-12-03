// Camera TAKES for 02_zuckerberg_fb following 03_CAMERA_GRAMMAR.md
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  desk: [[0.25, 0.85, 5.6], [0.7, 0.55, 0.4]],
  globe: [[1.6, 1.5, 5.6], 0.65],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'MCU on Mark -> push to Facemash laptop -> pull back to reveal dorm setup',
    keys: [
      K(R.hook, 'youngman', 'MCU', 12, 6, 40, {push: 1.08}),
      K(T('hook', 'dorm'), ['youngman', 'desk'], 'MS', -14, 7, 42, {move: 'pullpush', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'facemash',
    why: 'Facemash blowup: laptop to cheering campus students',
    keys: [
      K(R.facemash, ['youngman', 'desk'], 'MS', 15, 6, 42, {push: 1.07}),
      K(T('facemash', '450'), ['youngwoman', 'woman'], 'MS', -18, 6, 42, {move: 'arc', dur: 0.85, push: 1.08}),
      K(T('facemash', '22,000'), ['youngman', 'youngwoman'], 'FS', 10, 8, 44, {move: 'pullpush', dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'shutdown',
    why: 'Hard cut to Harvard Dean -> arc to Mark -> pan to 3 accusing seniors',
    keys: [
      K(R.shutdown, 'preacher', 'MCU', 14, 5, 40, {push: 1.1}),
      K(T('shutdown', 'disciplinary'), 'youngman', 'MS', -12, 6, 42, {move: 'arc', dur: 0.85, push: 1.06}),
      K(T('shutdown', 'tatlong'), ['goldman', 'magee', 'shopper2'], 'MS', 16, 6, 42, {move: 'pan', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'theturn',
    why: 'Dorm idea -> push in on Mark and 3 co-founders building TheFacebook',
    keys: [
      K(R.theturn, 'youngman', 'MCU', -10, 6, 40, {push: 1.07}),
      K(T('theturn', 'TheFacebook'), ['youngman', 'desk', 'shopper2'], 'FS', 12, 8, 44, {move: 'pullpush', dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'explode',
    why: 'Campus explosion: 1200 in 24h -> Harvard/Yale/Stanford -> 3B globe',
    keys: [
      K(R.explode, ['youngman', 'youngwoman'], 'FS', 14, 8, 44, {push: 1.06}),
      K(T('explode', 'Stanford.'), ['youngwoman', 'grandma'], 'MS', -15, 7, 42, {move: 'arc', dur: 0.8, push: 1.07}),
      K(T('explode', 'bilyong'), ['youngman', 'globe'], 'FS', 8, 9, 44, {move: 'pullpush', dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'ending',
    why: 'Final push-in on Mark next to the glowing 3B globe',
    keys: [
      K(R.ending, ['youngman', 'globe'], 'MS', 12, 6, 40, {push: 1.1}),
    ],
  },
];

export const KICKS: Kick[] = [{t: R.shutdown, a: 0.04, z: 0.15}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: R.theturn, a: 0.35}];

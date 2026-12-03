// Staging for 02_zuckerberg_fb: all characters on near sidewalk z=5.5..7.8 (clear of townSolids)
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {ScreenMode} from './props';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  screenMode: ScreenMode;
  countText: string;
  showBanners: boolean;
  showPodium: boolean;
  showGlobe: boolean;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [
    {p: [14.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-14.5, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];
  const Mt: MeterP[] = [];

  let screenMode: ScreenMode = 'facemash';
  let countText = '450 -> 22,000';
  let showBanners = false;
  let showPodium = false;
  let showGlobe = false;

  switch (s.name) {
    case 'hook': {
      screenMode = 'facemash';
      countText = 'FACING OFF...';
      // Mark at his dorm desk (desk at [0, 0, 6.2])
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [[0, 'talk', 'smug'], [60, 'eureka', 'shock'], [110, 'present', 'worried']]),
        gaze: [0.25, 1.0, 5.6],
      });
      // Background students passing by on the sidewalk
      P.push({who: 'woman', p: [-4.2 + lf * 0.015, 0, 7.6], act: 'walk', expr: 'neutral', bg: true});
      P.push({who: 'shopper2', p: [4.5 - lf * 0.012, 0, 7.7], act: 'walk', expr: 'neutral', bg: true});
      break;
    }

    case 'facemash': {
      screenMode = 'facemash';
      countText = lf < 140 ? '450 VISITORS' : '22,000 VOTES!';
      // Mark presenting Facemash
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [[0, 'present', 'grin'], [120, 'cheer', 'proud']]),
        gaze: 'cam',
      });
      // Campus students crowding in (spaced >= 0.9 m apart to pass LOGIC PP gate)
      P.push({who: 'youngwoman', p: [1.3, 0, 6.6], ...seq(lf, [[0, 'lookSide', 'surprised'], [90, 'cheer', 'happy']]), gaze: [0.25, 1.0, 5.6]});
      P.push({who: 'woman', p: [2.4, 0, 6.9], ...seq(lf, [[0, 'talk', 'happy'], [100, 'point', 'grin']]), gaze: [0.25, 1.0, 5.6]});
      P.push({who: 'shopper', p: [-2.2, 0, 6.8], ...seq(lf, [[0, 'idle', 'surprised'], [80, 'talk', 'smug']]), gaze: [0.25, 1.0, 5.6]});
      break;
    }

    case 'shutdown': {
      screenMode = 'shutdown';
      countText = 'SHUT DOWN';
      showPodium = true;
      // Dean / Harvard Admin at podium [-2.4, 0, 6.1]
      P.push({
        who: 'preacher',
        p: [-2.4, 0, 6.9],
        ...seq(lf, [[0, 'point', 'rage'], [110, 'point', 'angry']]),
        gaze: [0.2, 1.0, 6.6],
      });
      // Mark defending himself
      P.push({
        who: 'youngman',
        p: [0.2, 0, 7.2],
        ...seq(lf, [[0, 'slump', 'worried'], [120, 'shrug', 'sad'], [240, 'think', 'worried']]),
        gaze: [-2.4, 1.0, 6.9],
      });
      // 3 accusing Harvard seniors on the right (spaced cleanly)
      P.push({who: 'goldman', p: [2.2, 0, 6.5], ...seq(lf, [[0, 'cross', 'angry'], [160, 'point', 'rage']]), gaze: [0.2, 1.0, 6.6]});
      P.push({who: 'magee', p: [3.3, 0, 6.7], ...seq(lf, [[0, 'cross', 'smug'], [180, 'talk', 'angry']]), gaze: [0.2, 1.0, 6.6]});
      P.push({who: 'shopper2', p: [4.4, 0, 6.9], ...seq(lf, [[0, 'cross', 'angry'], [200, 'point', 'angry']]), gaze: [0.2, 1.0, 6.6]});
      break;
    }

    case 'theturn': {
      screenMode = 'thefacebook';
      countText = '[ thefacebook ]';
      // Mark has the idea + builds with 3 friends
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [[0, 'think', 'neutral'], [50, 'eureka', 'happy'], [130, 'present', 'proud']]),
        gaze: [0.25, 1.0, 5.6],
      });
      // 3 dorm co-founders (Eduardo, Dustin, Chris)
      P.push({who: 'shopper2', p: [1.3, 0, 6.5], ...seq(lf, [[0, 'idle', 'neutral'], [90, 'talk', 'happy']]), gaze: [0.25, 1.0, 5.6]});
      P.push({who: 'man', p: [2.5, 0, 6.7], ...seq(lf, [[0, 'think', 'neutral'], [110, 'cheer', 'grin']]), gaze: [0.25, 1.0, 5.6]});
      P.push({who: 'rancher', p: [-2.1, 0, 6.7], ...seq(lf, [[0, 'idle', 'happy'], [140, 'present', 'proud']]), gaze: [0.25, 1.0, 5.6]});
      break;
    }

    case 'explode': {
      screenMode = 'thefacebook';
      countText = lf < 140 ? '1,200 IN 24H' : '3 BILLION USERS';
      showBanners = true;
      showGlobe = lf >= W('explode', 'Halos') || lf >= 240;
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [[0, 'proud', 'happy'], [150, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      // Cheering students across Harvard, Yale, Stanford
      P.push({who: 'youngwoman', p: [1.4, 0, 6.7], ...seq(lf, [[0, 'cheer', 'grin'], [180, 'wave', 'happy']]), gaze: 'cam'});
      P.push({who: 'grandma', p: [2.8, 0, 6.8], ...seq(lf, [[0, 'present', 'happy'], [160, 'cheer', 'proud']]), gaze: 'cam'});
      P.push({who: 'woman', p: [-2.3, 0, 6.8], ...seq(lf, [[0, 'wave', 'happy'], [190, 'cheer', 'grin']]), gaze: 'cam'});
      P.push({who: 'kid', p: [4.2, 0, 7.0], ...seq(lf, [[0, 'bounce', 'grin']]), gaze: 'cam'});
      break;
    }

    case 'ending': {
      screenMode = 'globe';
      countText = '3,000,000,000+';
      showGlobe = true;
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [[0, 'proud', 'smirk'], [45, 'present', 'proud']]),
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: 9 + f / 30 / 120,
    nStoryCars: K.length,
    screenMode,
    countText,
    showBanners,
    showPodium,
    showGlobe,
  };
}

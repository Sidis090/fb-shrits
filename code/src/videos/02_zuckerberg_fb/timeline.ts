// 02_zuckerberg_fb timeline (60.0 s Tagalog script, 30 fps = 1800 frames)
export const FPS = 30;
export const OLD_TOTAL = 1800;

type WSpec = [string, number, number];

// Helper to build even word timings inside each shot
function pack(startSec: number, endSec: number, text: string): WSpec[] {
  const tokens = text.trim().split(/\s+/);
  const dt = (endSec - startSec) / tokens.length;
  return tokens.map((w, i) => [w, +(startSec + i * dt).toFixed(3), +(startSec + (i + 1) * dt).toFixed(3)]);
}

const S_HOOK = pack(0.15, 4.85,
  'Nag-hack siya ng mga litrato ng kaklase mula sa dorm niya—at muntik nang mapatalsik sa Harvard dahil dito.');
const S_FACEMASH = pack(5.05, 15.85,
  'Gumawa si Mark Zuckerberg ng isang simpleng website na tinawag na Facemash, kung saan pipili ang mga estudyante kung sino ang mas kaakit-akit sa dalawang litrato. Sa loob lang ng apat na oras, 450 tao ang bumisita at 22,000 beses na bumoto.');
const S_SHUTDOWN = pack(16.10, 28.80,
  'Kinabukasan, pinatay ng Harvard ang website. "Nilabag mo ang privacy ng buong campus!" galit na sabi ng administrasyon. Pinatawag siya sa disciplinary board. Halos mawalan siya ng school—at maya-maya pa, may tatlong senior na nag-akusa na ninakaw niya ang ideya nila.');
const S_THETURN = pack(29.10, 41.80,
  'Pero may nakita si Mark na hindi napansin ng iba. Hindi pala simpleng botohan ang gusto ng mga tao—gusto nilang makita kung sino ang nasa paligid nila, parang digital na yearbook na buhay. Kaya sa loob ng dorm room niya, kasama ang tatlong kaibigan, binuo niya ang TheFacebook.');
const S_EXPLODE = pack(42.10, 55.20,
  'Sa unang 24 na oras, 1,200 estudyante agad ang sumali. Pagkalipas ng isang buwan, kalahati ng buong Harvard ay may profile na. Sumunod ang Yale. Sumunod ang Stanford. Hanggang sa umabot ito sa halos 3 bilyong tao sa buong mundo.');
const S_ENDING = pack(55.50, 59.60,
  'Yung estudyanteng muntik nang paalisin sa dorm? Siya ang gumawa ng kwartong pinapasukan ng buong mundo araw-araw.');

export const WORDS: WSpec[] = [
  ...S_HOOK,
  ...S_FACEMASH,
  ...S_SHUTDOWN,
  ...S_THETURN,
  ...S_EXPLODE,
  ...S_ENDING,
];

// Group captions 2-3 words at a time (02_STORY_FORMULA.md)
export const CAPS: [number, number][] = (() => {
  const out: [number, number][] = [];
  for (let i = 0; i < WORDS.length; i += 3) {
    out.push([i, Math.min(WORDS.length - 1, i + 2)]);
  }
  return out;
})();

export const SHOT_REAL: Record<string, number> = {
  hook: 0,
  facemash: 5.0,
  shutdown: 16.0,
  theturn: 29.0,
  explode: 42.0,
  ending: 55.5,
};

export const SHOT_START: Record<string, number> = {
  hook: 0,
  facemash: 150,
  shutdown: 480,
  theturn: 870,
  explode: 1260,
  ending: 1665,
};

export const WORDS_REAL = WORDS;
export const END_REAL = 60.0;
export const VOICE_END = 59.6;
export const WARP: [number, number][] = [[0, 0], [60.0, 60.0]];
export const warp = (t: number) => t;

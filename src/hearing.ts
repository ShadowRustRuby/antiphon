// What a being hears of another's singing. Close to, it is exactly what was sung. Further off, each note's height,
// length and slide come through a little wrong, more so the further away, and now and then a note is lost altogether.
// Which voice a note was on always comes through.
//
// Until 9 December 2026 a song was blurred even side by side. That was deliberate: both beings know codes such as
// Morse, and with a perfect channel they might agree on one at once and invent nothing. Phil, 9 December: "The
// Antiphon's should hear each other properly not blurred?", and chose clear when close, blurred far away, as real
// hearing is. In the run `genesis` the close-up blur had also cost them: a misheard note was taken for a change of
// meaning and chased for many turns. Whether a new pair, hearing clearly, falls back on a code they already know is
// now something to watch for.
import type { Note, VoiceName } from './voice';

export interface Heard {
    readonly voice: VoiceName;
    /** as heard: to two places for height and slide, one for length; `lost` notes are not in the list at all */
    readonly pitch: number;
    readonly length: number;
    readonly slide: number;
}

/**
 * within `near` steps a song is heard exactly; beyond, each further step blurs a note's height, length and slide by so
 * much more and makes it so much likelier to be lost. Set so that from one end of the garden to the other (48 steps) a
 * song is as hard to make out as it was before: hard, not hopeless
 */
export const BLUR = { near: 3, pitch: 0.00325, length: 0.00975, slide: 0.013, lost: 0.003 } as const;

/** a run of numbers between 0 and 1, the same for the same seed: so a run can be played again exactly */
export function seeded(seed: number): () => number {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** a draw from a bell curve about 0, of width 1, from two even draws */
const bell = (next: () => number): number => Math.sqrt(-2 * Math.log(Math.max(1e-12, next()))) * Math.cos(2 * Math.PI * next());
const within = (low: number, high: number, v: number): number => Math.min(high, Math.max(low, v));
const places = (v: number, n: number): number => Math.round(v * 10 ** n) / 10 ** n;

/** a phrase as heard from `distance` steps away, and which of its notes (counted from 0) were lost on the way */
export function hearing(phrase: readonly Note[], distance: number, next: () => number): { heard: Heard[]; lost: number[] } {
    const far = Math.max(0, distance - BLUR.near);
    const heard: Heard[] = [];
    const lost: number[] = [];
    for (const [k, note] of phrase.entries()) {
        if (next() < BLUR.lost * far) {
            lost.push(k);
            continue;
        }
        heard.push({
            voice: note.voice,
            pitch: places(within(0, 1, note.pitch + bell(next) * BLUR.pitch * far), 2),
            length: places(Math.max(0.1, note.length * (1 + bell(next) * BLUR.length * far)), 1),
            slide: places(within(-1, 1, note.slide + bell(next) * BLUR.slide * far), 2),
        });
    }
    return { heard, lost };
}

/** a phrase as heard: only what the listener is given */
export const hear = (phrase: readonly Note[], distance: number, next: () => number): Heard[] => hearing(phrase, distance, next).heard;

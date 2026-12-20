// The tone shaped by a real grand (Phil, 9 December 2026: "use a modelled frequency range sampled from a real piano eg
// like a grand piano to then shape the sound some more"). The strings still give every pitch, every dying-away and all
// the ringing in sympathy; what the real piano supplies is how loud each overtone of a note comes out of the
// instrument, which is the part this model only guessed at (its hammer and its soundboard). Ten notes across the
// keyboard were measured (measured.json, written by the piano experiment's comparison tool, which is not part of the garden's own code); a key between two of them is a
// blend of the two.
//
// Measured from the Salamander Grand Piano V3 (a Yamaha C5), recorded by Alexander Holm, CC-BY 3.0:
// https://github.com/sfzinstruments/SalamanderGrandPiano
import measured from './measured.json';
import { struck, type Overtone, type PianoString } from './strings';

/** who is owed the credit for the measurements */
export const CREDIT: string = measured.credit;

interface RealNote { readonly key: number; readonly levels: ReadonlyMap<number, number> }
const REAL: readonly RealNote[] = measured.notes.map((note) => ({ key: note.key, levels: new Map(note.overtones.map((o) => [o.n, o.level ?? -90])) })).sort((a, b) => a.key - b.key);
/** below this an overtone was lost in the recording's own hiss */
const FLOOR = -70;

/** how loud one measured note has an overtone, decibels below its strongest; past the last one measured it keeps falling */
function levelIn(note: RealNote, n: number): number {
    const level = note.levels.get(n);
    if (level !== undefined) return Math.max(FLOOR, level);
    const last = Math.max(...note.levels.keys());
    return n > last ? Math.max(FLOOR, (note.levels.get(last) ?? FLOOR) - 6 * (n - last)) : FLOOR;
}

/** how loud the real piano has a key's nth overtone, decibels below that note's strongest: blended from the measured notes either side */
export function realLevel(key: number, n: number): number {
    const below = [...REAL].reverse().find((note) => note.key <= key);
    const above = REAL.find((note) => note.key >= key);
    if (!below || !above) return levelIn(below ?? above ?? { key, levels: new Map() }, n);
    if (below.key === above.key) return levelIn(below, n);
    const share = (key - below.key) / (above.key - below.key);
    return levelIn(below, n) * (1 - share) + levelIn(above, n) * share;
}

/** the blow the measurements were taken at: the middle of the real piano's sixteen recorded strengths */
export const MEASURED_AT = 0.5;

/**
 * how many of a string's overtones are worth working out: up to the last one that can be heard, shaped by the real
 * piano or not. On the real piano a note in the top half has four or five overtones that matter, not twenty-four,
 * and working out the rest was most of what the engine did. An overtone counts if a firm blow gives it at least a
 * three-hundredth of the strongest's strength once shaped, or a twentieth unshaped
 */
export function worthSounding(s: PianoString, overtones: readonly Overtone[]): number {
    const own = struck(s, overtones, 0.8);
    const most = Math.max(...own, 1e-9);
    const shaped = heardAs(s, overtones).map((h, i) => (h * (own[i] ?? 0)) / most);
    const loudest = Math.max(...shaped, 1e-9);
    let last = 2;
    overtones.forEach((_, i) => { if ((shaped[i] ?? 0) / loudest >= 1 / 300 || (own[i] ?? 0) / most >= 1 / 20) last = i; });
    return Math.min(overtones.length, last + 1);
}

/**
 * how much of each overtone the listener should hear, so that a blow of the measured strength comes out as the real
 * piano has it: the real level over what the model's own hammer gives that overtone. An overtone the model's hammer
 * hardly wakes cannot be made up for without end, so the making-up is held within bounds
 */
export function heardAs(s: PianoString, overtones: readonly Overtone[]): number[] {
    const own = struck(s, overtones, MEASURED_AT);
    const most = Math.max(...own, 1e-9);
    return overtones.map((o, i) => {
        const wanted = 10 ** (realLevel(s.key, o.n) / 20);
        return Math.min(10, Math.max(0.003, wanted / Math.max((own[i] ?? 0) / most, 1e-6)));
    });
}

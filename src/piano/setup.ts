// What the sound engine (engine.ts) needs to be a whole piano, and what to tell it when a key goes down or comes up:
// for anywhere that wants the piano heard without the piano's own page (the garden's viewer, when a being touches it).
import { board, type StringSound } from './bank';
import type { EngineSetup, ToEngine } from './engine';
import { heardAs, worthSounding } from './shape';
import { astray, KEYS, nudged, overtonesOf, stringOf, struck, unisons, type PianoString } from './strings';

/** how far apart a good tuner leaves the strings of one note, hundredths of a semitone */
const SPREAD = 0.3;
/** every string there is, in the engine's order: each key's one, two or three */
export const WIRES: readonly { readonly key: number; readonly which: number }[] = Array.from({ length: KEYS }, (_, k) => Array.from({ length: unisons(k + 1) }, (_, which) => ({ key: k + 1, which }))).flat();
const wireOf = (key: number, which: number): PianoString => nudged(stringOf(key), astray(key, which, SPREAD));

export function pianoSetup(): EngineSetup {
    const strings = WIRES.map((w): StringSound => {
        const s = wireOf(w.key, w.which);
        const all = overtonesOf(s);
        const o = all.slice(0, worthSounding(s, all));
        return { key: w.key, lead: w.which === 0, hertz: o.map((x) => x.hertz), decay: o.map((x) => x.decay), heard: heardAs(s, o) };
    });
    return { strings, board: board(8) };
}

/** a key struck so hard (0 to 1): its one hammer on all its strings */
export function strikeOf(key: number, hardness: number): ToEngine[] {
    return WIRES.flatMap((w, index): ToEngine[] => {
        if (w.key !== key) return [];
        const s = wireOf(key, w.which);
        return [{ type: 'strike', index, levels: struck(s, overtonesOf(s), hardness).map((level) => level / unisons(key)) }];
    });
}

export const releaseOf = (key: number): ToEngine[] => WIRES.flatMap((w, index): ToEngine[] => (w.key === key ? [{ type: 'release', index }] : []));

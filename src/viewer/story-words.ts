// Plain words for a reader who has never seen the beings' world: what a song means, in brackets, as of the turn shown;
// the run's landmarks, found in its own events; and the stretches of the run that "Key moments" plays. Pure: no page,
// no garden, no sound, so it can be tested on its own (tests/story.test.ts).
import type { Note } from '../voice';
import { alike, coinedBy, couldMean, type BeingId, type Event, type World } from '../world';
import { FROM_ABOVE } from '../hint';

/** what a concept is called: an attribute as itself, a colour or kind by its name, a being's name as such */
export const conceptOf = (key: string): string => (key === 'being:a' ? 'the first being’s name' : key === 'being:b' ? 'the second being’s name' : key.startsWith('form:') ? `${key.slice(5)} (found by them)` : key.replace(/^is:/, '').replace(':', ' '));

/** a phrase as the dictionary writes it: each note's voice and how high it is, out of a hundred */
export const plainNotes = (phrase: readonly Note[]): string => phrase.map((x) => `${x.voice === 'dove' ? 'dove' : x.voice === 'first' ? '1st' : '2nd'} ${Math.round(x.pitch * 100)}`).join(' · ');

/** the agreed words sung within a phrase, in the order they are sung, each once (the nearness is world.ts's own: `alike`) */
function wordsWithin(phrase: readonly Note[], world: World): string[] {
    const found: { at: number; key: string }[] = [];
    for (const [key, word] of Object.entries(world.words)) {
        const agreed = word.agreed;
        if (!agreed) continue;
        const at = phrase.findIndex((_, k) => alike(phrase.slice(k, k + agreed.length), agreed));
        if (at >= 0) found.push({ at, key });
    }
    return found.sort((p, q) => p.at - q.at).map((f) => f.key);
}

/**
 * what a song means, in brackets, as of the world after its turn (never the run's end: a song sung before its word was
 * agreed is a try, not the word). In order: the word it states, if agreed and sung alike; a try at a word; the agreed
 * words within it; a sound of its own, with what it could still mean; else not yet a word
 */
export function translate(song: { readonly who: BeingId; readonly phrase: readonly Note[]; readonly states?: string }, world: World): string {
    const { phrase, states } = song;
    if (states) {
        const agreed = world.words[states]?.agreed;
        if (agreed && alike(phrase, agreed)) return `(${conceptOf(states)})`;
        if (!agreed) return `(trying a word for ${conceptOf(states)})`;
        return `(meaning ${conceptOf(states)}, but not sung as their word)`;
    }
    const within = wordsWithin(phrase, world);
    if (within.length > 0) return `(${within.map(conceptOf).join(' · ')})`;
    if (coinedBy(world, song.who).some((c) => alike(c.phrase, phrase))) {
        const could = couldMean(world, phrase).map(conceptOf);
        return could.length === 0 ? '(a sound of its own)' : `(a sound of its own: perhaps ${could.join(' or ')})`;
    }
    return '(not yet a word)';
}

//==== the run's landmarks

export interface Landmark {
    /** the turn it happens in (counted from 0; the page calls it this plus one) */
    readonly turn: number;
    readonly label: string;
}

const whose = (who: BeingId): string => (who === 'a' ? 'first' : 'second');

/** the run's landmarks, found in its events: each word agreed, the house, the music room, living without turns, the piano */
export function landmarks(turns: readonly { readonly events: readonly Event[] }[]): Landmark[] {
    const found: Landmark[] = [];
    let words = 0;
    const once = new Set<string>();
    const first = (what: string, turn: number, label: string): void => {
        if (once.has(what)) return;
        once.add(what);
        found.push({ turn, label });
    };
    for (const [turn, { events }] of turns.entries()) {
        for (const e of events) {
            if (e.type === 'defined') {
                const label = e.key.startsWith('being:') ? `A name for the ${whose(e.key === 'being:a' ? 'a' : 'b')} being` : `${words === 0 ? 'The first word' : 'A word'}: ${conceptOf(e.key)}`;
                words++;
                found.push({ turn, label });
            }
            if (e.type === 'opened') first('opened', turn, 'The house opens');
            if (e.type === 'furnished') first('furnished', turn, 'The music room is furnished');
            if (e.type === 'entered' && e.place === 'music') first(`entered:${e.who}`, turn, `The ${whose(e.who)} being enters the music room`);
            if (e.type === 'mode' && e.live) first('live', turn, 'Living without turns');
            if (e.type === 'pressed') first('pressed', turn, 'The piano first touched');
        }
    }
    return found;
}

//==== the key moments

/** stretches of turns (first and last, both played) clipped to the run, in order, with any that overlap or touch made one */
export function mergeStretches(stretches: readonly (readonly [number, number])[], total: number): [number, number][] {
    const clipped = stretches.map(([p, q]): [number, number] => [Math.max(0, p), Math.min(total - 1, q)]).filter(([p, q]) => p <= q).sort((x, y) => x[0] - y[0]);
    const merged: [number, number][] = [];
    for (const [p, q] of clipped) {
        const last = merged[merged.length - 1];
        if (last && p <= last[1] + 1) last[1] = Math.max(last[1], q);
        else merged.push([p, q]);
    }
    return merged;
}

/** how much of the run "Key moments" plays round each thing worth seeing */
export const AROUND = { opening: 6, before: 3, after: 4, aboveAfter: 2, closing: 6 } as const;

/**
 * the stretches "Key moments" plays: the first turns, a few turns either side of each landmark, each word from above
 * with the turn before it and the two after, and the last turns
 */
export function keyStretches(turns: readonly { readonly events: readonly Event[] }[], marks: readonly Landmark[]): [number, number][] {
    const total = turns.length;
    const wanted: [number, number][] = [[0, AROUND.opening - 1], [total - AROUND.closing, total - 1]];
    for (const m of marks) wanted.push([m.turn - AROUND.before, m.turn + AROUND.after]);
    for (const [turn, { events }] of turns.entries()) if (events.some((e) => e.type === 'told' && e.news.startsWith(FROM_ABOVE))) wanted.push([turn - 1, turn + AROUND.aboveAfter]);
    return mergeStretches(wanted, total);
}

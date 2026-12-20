// The story page's plain words: what a song means in brackets, the run's landmarks, and the stretches the "Key
// moments" reading plays. All pure: worlds are made here by hand, as world.ts would have them.
import { expect, test } from 'bun:test';
import type { Note } from '../src/voice';
import { BEFORE, type Event, type Thing, type World } from '../src/world';
import { trimRun } from '../src/story-run';
import { conceptOf, keyStretches, landmarks, mergeStretches, plainNotes, translate } from '../src/viewer/story-words';

const n = (voice: Note['voice'], pitch: number, length = 0.4): Note => ({ voice, pitch, length, slide: 0 });
const WET = [n('first', 0.7), n('dove', 0.4)];
const COLD = [n('second', 0.2)];
const withWords = (words: World['words'], extra: Partial<World> = {}): World => ({ ...BEFORE, words, ...extra });

test('conceptOf: an attribute as itself, a being’s name as such, a colour by its name', () => {
    expect(conceptOf('is:cold')).toBe('cold');
    expect(conceptOf('being:a')).toBe('the first being’s name');
    expect(conceptOf('colour:copper')).toBe('colour copper');
});

test('plainNotes: as the dictionary writes them', () => {
    expect(plainNotes([n('first', 0.5), n('dove', 0.4), n('second', 0.07)])).toBe('1st 50 · dove 40 · 2nd 7');
});

test('rule 1: a statement of an agreed word, sung alike it, reads as the word', () => {
    const world = withWords({ 'is:wet': { a: { phrase: WET, times: 3 }, b: { phrase: WET, times: 2 }, agreed: WET } });
    expect(translate({ who: 'a', phrase: [n('first', 0.72), n('dove', 0.41)], states: 'is:wet' }, world)).toBe('(wet)');
});

test('rule 2: a statement before the word is agreed is a try, not the word (as of the turn shown, not the run’s end)', () => {
    // the same song, the same meaning: before agreement it must not read as the agreed word
    const before = withWords({ 'is:wet': { a: { phrase: WET, times: 1 } } });
    expect(translate({ who: 'a', phrase: WET, states: 'is:wet' }, before)).toBe('(trying a word for wet)');
    const after = withWords({ 'is:wet': { a: { phrase: WET, times: 2 }, b: { phrase: WET, times: 2 }, agreed: WET } });
    expect(translate({ who: 'a', phrase: WET, states: 'is:wet' }, after)).toBe('(wet)');
});

test('rule 2, its edge: meant as an agreed word but sung unlike it', () => {
    const world = withWords({ 'is:wet': { agreed: WET } });
    expect(translate({ who: 'b', phrase: COLD, states: 'is:wet' }, world)).toBe('(meaning wet, but not sung as their word)');
});

test('rule 3: agreed words sung within a phrase, in the order sung', () => {
    const world = withWords({ 'is:wet': { agreed: WET }, 'is:cold': { agreed: COLD }, 'being:b': { agreed: [n('dove', 0.9)] } });
    expect(translate({ who: 'a', phrase: [...COLD, ...WET] }, world)).toBe('(cold · wet)');
    expect(translate({ who: 'a', phrase: [n('dove', 0.9), ...WET] }, world)).toBe('(the second being’s name · wet)');
    // a word not yet agreed is not read into a song
    expect(translate({ who: 'a', phrase: COLD }, withWords({ 'is:cold': { a: { phrase: COLD, times: 4 } } }))).toBe('(not yet a word)');
});

test('rule 4: a sound of its own, with what it could still mean, or nothing shared', () => {
    const things: Thing[] = [
        { id: 't1', kind: 'stone', colour: 'ivory', x: 0, z: 0 } as Thing,
        { id: 't2', kind: 'fern', colour: 'jade', x: 1, z: 0 } as Thing,
    ];
    const world = withWords({}, { things, coined: { a: [{ phrase: COLD, things: ['t1'] }], b: [] } });
    const said = translate({ who: 'a', phrase: COLD }, world);
    expect(said.startsWith('(a sound of its own')).toBe(true);
    const lone = withWords({}, { things: [], coined: { a: [{ phrase: COLD, things: [] }], b: [] } });
    expect(translate({ who: 'a', phrase: COLD }, lone)).toBe('(a sound of its own)');
});

test('rule 5: anything else is not yet a word', () => {
    expect(translate({ who: 'b', phrase: [n('dove', 0.1)] }, BEFORE)).toBe('(not yet a word)');
});

const turnOf = (...events: Event[]): { events: readonly Event[] } => ({ events });
const said = (who: 'a' | 'b'): Event => ({ type: 'turned', who });

test('landmarks come from the run’s own events, in order, each once', () => {
    const turns = [
        turnOf(said('a')),
        turnOf({ type: 'defined', key: 'is:wet', phrase: WET }, said('b')),
        turnOf({ type: 'defined', key: 'is:cold', phrase: COLD }, { type: 'opened' }, said('a')),
        turnOf({ type: 'defined', key: 'being:a', phrase: COLD }, said('b')),
        turnOf({ type: 'furnished', things: [], names: { a: {}, b: {} } }, said('a')),
        turnOf({ type: 'entered', who: 'b', place: 'music', x: 0, z: 0 }, said('b')),
        turnOf({ type: 'mode', live: true }, said('a')),
        turnOf({ type: 'pressed', who: 'a', thing: 'p', keys: [40], heard: {} }, said('a')),
        turnOf({ type: 'pressed', who: 'b', thing: 'p', keys: [41], heard: {} }, said('b')),
        turnOf({ type: 'mode', live: false }, { type: 'mode', live: true }, said('b')),
    ];
    expect(landmarks(turns)).toEqual([
        { turn: 1, label: 'The first word: wet' },
        { turn: 2, label: 'A word: cold' },
        { turn: 2, label: 'The house opens' },
        { turn: 3, label: 'A name for the first being' },
        { turn: 4, label: 'The music room is furnished' },
        { turn: 5, label: 'The second being enters the music room' },
        { turn: 6, label: 'Living without turns' },
        { turn: 7, label: 'The piano first touched' },
    ]);
});

test('mergeStretches: clipped to the run, sorted, overlapping and touching stretches joined', () => {
    expect(mergeStretches([[8, 12], [-3, 2], [3, 4], [11, 15], [30, 40]], 35)).toEqual([[0, 4], [8, 15], [30, 34]]);
    expect(mergeStretches([], 10)).toEqual([]);
    expect(mergeStretches([[5, 2]], 10)).toEqual([]);
});

test('keyStretches: the opening, around each landmark, each word from above with the two turns after, and the close', () => {
    const turns = Array.from({ length: 100 }, (_, k) => turnOf(said(k % 2 === 0 ? 'a' : 'b')));
    turns[40] = turnOf({ type: 'defined', key: 'is:wet', phrase: WET }, said('a'));
    turns[70] = turnOf({ type: 'told', who: 'a', news: 'A voice from above the garden, kind and unhurried: hello' }, said('a'));
    expect(keyStretches(turns, landmarks(turns))).toEqual([[0, 5], [37, 44], [69, 72], [94, 99]]);
});

test('trimRun: keeps whose thought it was, its mind, part and words; drops tokens and ways; takes out a picture named by its file', () => {
    const run = trimRun([{ type: 'beat', n: 1 }, 'not an event'], [
        { turn: 0, who: 'b', mind: 'fast', role: 'listening', thought: 'I stand with my eyes open toward it (picture sight/t675-b.png). Nothing was heard.', tokens: { in: 9, out: 2 }, ways: [{ id: 'w1' }] },
        { turn: 1, who: 'a', mind: 'smart', thought: 'A plain thought.' },
    ]);
    expect(run.events).toEqual([{ type: 'beat', n: 1 }] as unknown as Event[]);
    expect(run.thoughts).toEqual([
        { who: 'b', mind: 'fast', role: 'listening', thought: 'I stand with my eyes open toward it. Nothing was heard.' },
        { who: 'a', mind: 'smart', thought: 'A plain thought.' },
    ]);
});

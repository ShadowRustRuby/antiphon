import { expect, test } from 'bun:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { frequencies, sheet, summary } from '../src/frequencies';
import { hear, seeded } from '../src/hearing';
import { EMPTY, learn, link, recall, remember, revise, rework, succeeded, WAYS, waysOf } from '../src/memory';
import { ask, plain, readReply, recalledFor, written } from '../src/mind';
import { dominant, formOf, has, meanings, natureOf, POLE_NAMES, toneOf } from '../src/nature';
import { cameOff, open, turn } from '../src/run';
import { BREATH, hertz, hertzAtEnd, REACH, readPhrase } from '../src/voice';
import { tuneNow, coinedBy, couldMean, act, AMBIENT, apply, aroundOf, begin, endOfTurn, EYES, GLOW, iamOf, LAMPS, pictureName, PLACES, placeOf, readIntent, SENSES, sightOf, solid, upkeep, WORDS, worldOf, type BeingId, type Event, type Thing, type World } from '../src/world';

/** a world with a being set down at a place */
const put = (world: World, who: BeingId, x: number, z: number): World => ({ ...world, beings: { ...world.beings, [who]: { ...world.beings[who], x, z } } });
const fresh = (seed: number): World => worldOf([begin(seeded(seed))]);
const a = (world: World, thing: Thing): string => world.beings.a.names[thing.id] ?? '';

//==== the voices and hearing

test('a phrase keeps only real notes, holds them within a voice’s reach, and stops when the breath runs out', () => {
    const phrase = readPhrase([{ voice: 'dove', pitch: 7, length: 99, slide: -4 }, { voice: 'trumpet', pitch: 0.5 }, 'la', { voice: 'first' }]);
    expect(phrase).toEqual([{ voice: 'dove', pitch: 1, length: BREATH.longest, slide: -1 }, { voice: 'first', pitch: 0.5, length: 0.3, slide: 0 }]);
    expect(readPhrase(Array.from({ length: 30 }, () => ({ voice: 'second', length: 1 }))).length).toBe(6);
    expect(readPhrase(Array.from({ length: 30 }, () => ({ voice: 'second', length: 0.1 }))).length).toBe(BREATH.notes);
});

test('hearing is exact close to; from afar it blurs a phrase, the same way for the same seed, keeps each note’s voice, and loses notes', () => {
    const sung = readPhrase(Array.from({ length: 12 }, (_, k) => ({ voice: k % 2 ? 'first' : 'dove', pitch: 0.5, length: 0.4, slide: 0 })));
    // side by side, every note comes through as sung
    for (const steps of [0, 1, 3]) expect(hear(sung, steps, seeded(5))).toEqual(sung.map((n) => ({ voice: n.voice, pitch: n.pitch, length: n.length, slide: n.slide })));
    const off = hear(sung, 20, seeded(5));
    expect(hear(sung, 20, seeded(5))).toEqual(off);
    expect(off.some((h) => h.pitch !== 0.5)).toBe(true);
    expect(off.every((h) => h.voice === 'dove' || h.voice === 'first')).toBe(true);
    const spread = (distance: number): number => {
        let sum = 0, n = 0;
        for (let seed = 0; seed < 200; seed++) for (const h of hear(sung, distance, seeded(seed))) { sum += Math.abs(h.pitch - 0.5); n++; }
        return sum / n;
    };
    expect(spread(0)).toBe(0);
    expect(spread(40)).toBeGreaterThan(spread(10) * 1.5);
    const kept = (distance: number): number => Array.from({ length: 200 }, (_, seed) => hear(sung, distance, seeded(seed)).length).reduce((p, q) => p + q, 0);
    expect(kept(0)).toBe(200 * 12);
    expect(kept(40)).toBeLessThan(kept(10));
});

test('a pitch is a frequency within its voice’s reach, even by musical interval, and a full slide carries it a third of an octave', () => {
    expect(hertz('dove', 0)).toBe(REACH.dove.low);
    expect(hertz('dove', 1)).toBe(REACH.dove.high);
    expect(hertz('dove', 0.5)).toBeCloseTo(Math.sqrt(REACH.dove.low * REACH.dove.high), 0);
    expect(hertzAtEnd('first', 0.5, 1) / hertz('first', 0.5)).toBeCloseTo(2 ** (1 / 3), 2);
});

//==== memory

test('a note comes to mind by its own words, and a note with none of the words comes to mind through its link', () => {
    let m = EMPTY;
    const coo = remember(m, 'Three rising coos on the dove came before it went to the cold stone', 3);
    const guess = remember(coo.memory, 'Perhaps upward means come here', 4);
    m = link(guess.memory, guess.id, coo.id, 'my guess about it');
    m = remember(m, 'The pear by the wall is mine', 2).memory;
    const got = recall(m, ['dove', 'heard'], 5);
    expect(got[0]?.memo.id).toBe(coo.id);
    expect(got[1]?.memo.id).toBe(guess.id);
    expect(got[1]?.ties).toEqual([{ id: coo.id, why: 'my guess about it' }]);
});

test('memory can be changed: a note reworded, a note dropped with its links, and links only between notes that exist', () => {
    const one = remember(EMPTY, 'first', 1);
    const two = remember(one.memory, 'second', 1);
    let m = link(two.memory, one.id, two.id, 'together');
    expect(link(m, one.id, 'm99', 'nothing there')).toBe(m);
    m = revise(m, one.id, 'first, corrected', 2);
    expect(m.memos[0]?.text).toBe('first, corrected');
    m = revise(m, two.id, '', 3);
    expect(m.memos.length).toBe(1);
    expect(m.links.length).toBe(0);
});

//==== what things are

test('every thing has a nature of its own and is defined by its two strongest attributes; two things of a kind are not quite alike', () => {
    const stone = { id: 't1', kind: 'stone', colour: 'rose' };
    const lantern = { id: 't3', kind: 'lantern', colour: 'amber' };
    const key = { id: 't4', kind: 'key', colour: 'jade' };
    const nature = natureOf(stone);
    for (const v of Object.values(nature)) expect(Math.abs(v)).toBeLessThanOrEqual(1);
    expect(natureOf(stone)).toEqual(nature);
    expect(natureOf({ ...stone, id: 't2' })).not.toEqual(nature);
    expect(dominant(stone)).toEqual(['lifeless', 'cold']);
    expect(dominant(lantern)).toEqual(['bright', 'warm']);
    // whichever thing of a kind it is, it is defined by the same two
    for (let n = 0; n < 40; n++) for (const kind of ['lantern', 'stone', 'fern', 'pool', 'hive', 'tree', 'moth', 'pear']) expect([...dominant({ id: `t${n}`, kind })].sort()).toEqual([...dominant({ id: 't0', kind })].sort());
    expect(has(stone, 'is:cold')).toBe(true);
    expect(has(stone, 'is:warm')).toBe(false);
    expect(has(stone, 'colour:rose')).toBe(true);
    expect(has(stone, 'kind:bell')).toBe(false);
    // a kind nobody listed still has a nature, the same every time
    expect(natureOf({ id: 't9', kind: 'teapot' })).toEqual(natureOf({ id: 't9', kind: 'teapot' }));
    // a thing's I am is the tones of the two attributes it is defined by, so things that share one share a note
    expect(iamOf(stone)).toEqual([toneOf('is:lifeless'), toneOf('is:cold')]);
    expect(iamOf(key)).toContainEqual(toneOf('is:lifeless'));
    expect(POLE_NAMES.length).toBe(10);
});

test('the garden begins with ten things, its own great things, a lamp to each part of each voice, and two private names for everything', () => {
    const world = fresh(1);
    expect(world.things.filter((t) => !t.fixed).length).toBe(10);
    expect(world.things.filter((t) => t.fixed).map((t) => t.kind).sort()).toEqual(['glasshouse', 'hive', 'pool', 'tree', 'tree']);
    for (const t of world.things) {
        expect(world.beings.a.names[t.id]).not.toBe(world.beings.b.names[t.id]);
        expect(Math.abs(t.x)).toBeLessThanOrEqual(8);
        expect(Math.abs(t.z)).toBeLessThanOrEqual(24);
    }
    expect(world.lamps.length).toBe(3 * LAMPS.parts);
    expect(world.houseOpen).toBe(false);
});

//==== the senses

test('a being knows where each thing is, and the rest only by its senses: feeling from beside it, hearing from near, seeing with its eyes open', () => {
    let world = fresh(2);
    const thing = world.things.find((t) => t.kind !== 'bell' && !t.fixed);
    if (!thing) throw new Error('no quiet thing');
    const of = (w: World) => sightOf(w, 'a').things.find((t) => t.name === a(w, thing));
    // from far off: where it is, and nothing of what it is
    const farOff = of(put(world, 'a', thing.x > 0 ? -8 : 8, thing.z > 0 ? -24 : 24));
    expect(farOff).toMatchObject({ x: thing.x, z: thing.z, solid: false });
    for (const sense of ['iam', 'felt', 'seen'] as const) expect(farOff?.[sense]).toBeUndefined();
    expect(JSON.stringify(farOff)).not.toContain(thing.kind);
    // within hearing: its I am, blurred, but not how it feels
    const near = of(put(world, 'a', thing.x + SENSES.hear - 1, thing.z));
    expect(near?.iam?.length).toBeGreaterThan(0);
    expect(near?.felt).toBeUndefined();
    // beside it: how warm and how wet it is
    const beside = of(put(world, 'a', thing.x + 1, thing.z));
    expect(beside?.felt).toEqual({ warmth: Math.round(natureOf(thing).warmth * 10) / 10, wetness: Math.round(natureOf(thing).wetness * 10) / 10, form: formOf(thing) });
    expect(beside?.seen).toBeUndefined();
    // eyes: opened this turn, given at its next turn, towards where it looked, and then gone
    world = put(world, 'a', thing.x + 3, thing.z);
    const had = world.beings.a.energy;
    for (const e of act(world, 'a', { do: 'look', x: thing.x, z: thing.z }, seeded(1))) world = apply(world, e);
    expect(world.beings.a.energy).toBe(had - EYES.cost);
    expect(of(world)?.seen).toBeUndefined();
    const end = (who: BeingId): void => { for (const e of endOfTurn(world, who)) world = apply(world, e); };
    end('a');
    end('b');
    expect(of(world)?.seen).toEqual({ colour: thing.colour, brightness: Math.round(natureOf(thing).brightness * 10) / 10, living: natureOf(thing).life >= 0.35, form: formOf(thing) });
    expect(sightOf(world, 'a').eyes).toEqual({ towards: { x: thing.x, z: thing.z }, picture: pictureName(0, 'a') });
    // what was behind it was not seen
    const behind = sightOf(world, 'a').things.filter((t) => t.seen).every((t) => (t.x - world.beings.a.x) * (thing.x - world.beings.a.x) + (t.z - world.beings.a.z) * (thing.z - world.beings.a.z) >= 0 || t.steps < 1);
    expect(behind).toBe(true);
    end('a');
    end('b');
    expect(of(world)?.seen).toBeUndefined();
    // the two beings have the same senses: set down in the same place, they are given the same of a thing
    const same = put(put(fresh(2), 'a', thing.x + 1, thing.z), 'b', thing.x + 1, thing.z);
    const strip = (who: BeingId) => { const t = sightOf(same, who).things.find((s) => s.x === thing.x && s.z === thing.z); return { felt: t?.felt, steps: t?.steps, hears: t?.iam?.length !== undefined }; };
    expect(strip('a')).toEqual(strip('b'));
});

test('a loud thing is heard from further off than a quiet one', () => {
    const world = fresh(1);
    const hive = world.things.find((t) => t.kind === 'hive');
    const tree = world.things.find((t) => t.kind === 'tree');
    if (!hive || !tree) throw new Error('no hive or tree');
    const from = put(world, 'a', hive.x + 8, hive.z);
    expect(sightOf(from, 'a').things.find((t) => t.name === a(world, hive))?.loud).toBeGreaterThan(0.3);
    expect(sightOf(put(world, 'a', tree.x + 8, tree.z), 'a').things.find((t) => t.name === a(world, tree))?.loud).toBeUndefined();
});

//==== words: stating, agreeing, solid things, and the power of a word

/** a being set beside a thing states something of it; the world moves on to the end of its turn */
function say(world: World, who: BeingId, thing: Thing, what: string, pitch: number): { world: World; did: string[] } {
    let w = put(world, who, thing.x, thing.z);
    const events = act(w, who, { do: 'state', what, thing: w.beings[who].names[thing.id] ?? '', notes: readPhrase([{ voice: 'first', pitch, length: 0.3, slide: 0 }]) }, seeded(w.turn));
    for (const e of [...events, ...endOfTurn(w, who)]) w = apply(w, e);
    return { world: w, did: events.map((e) => e.type) };
}

test('an attribute said alike by both, twice each, becomes a word; what has it answers when it is sung; a thing with both its words is solid', () => {
    let world = fresh(5);
    const stone = world.things.find((t) => t.kind === 'stone') ?? { id: 't99', kind: 'stone', colour: 'rose', x: 0, z: 0 };
    if (!world.things.includes(stone)) world = { ...world, things: [...world.things, stone], beings: { a: { ...world.beings.a, names: { ...world.beings.a.names, t99: 'stona' } }, b: { ...world.beings.b, names: { ...world.beings.b.names, t99: 'stonb' } } } };
    const step = (who: BeingId, what: string, pitch: number): string[] => { const out = say(world, who, stone, what, pitch); world = out.world; return out.did; };
    const mine = (): string => sightOf(world, 'a').yourSayings.find((s) => s.of === 'cold')?.state ?? 'unsaid';
    step('a', 'cold', 0.3);
    expect(mine()).toBe('said by you');
    // the other is not shown that a said anything of it, nor what
    expect(JSON.stringify(sightOf(world, 'b').yourSayings)).toBe('[]');
    step('b', 'cold', 0.8);
    expect(mine()).toBe('said by both, not alike');
    // b comes round to a's sound, and each says it a second time
    step('b', 'cold', 0.36);
    expect(step('a', 'cold', 0.31)).not.toContain('defined');
    const agreeing = step('b', 'cold', 0.33);
    expect(agreeing).toContain('defined');
    expect(agreeing).toContain('answered');
    expect(mine()).toBe('agreed');
    // every cold thing answers, and only those
    const cold = world.things.filter((t) => has(t, 'is:cold')).map((t) => t.id).sort();
    expect(Object.keys(world.answering).sort()).toEqual(cold);
    expect(cold).toContain(stone.id);
    // one word does not make the stone solid; the word for its other defining attribute does
    expect(solid(world, stone)).toBe(false);
    for (let n = 0; n < 2; n++) { step('a', 'lifeless', 0.9); step('b', 'lifeless', 0.9); }
    expect(solid(world, stone)).toBe(true);
    expect(sightOf(world, 'a').garden.solid).toBeGreaterThan(0);
    // the word has power inside a longer song too, sung by either, from anywhere
    for (let n = 0; n < WORDS.answers + 1; n++) for (const e of endOfTurn(world, 'a')) world = apply(world, e);
    expect(sightOf(world, 'b').things.some((t) => t.answering)).toBe(false);
    for (const e of act(world, 'b', { do: 'sing', notes: readPhrase([{ voice: 'dove', pitch: 0.5 }, { voice: 'first', pitch: 0.3 }, { voice: 'dove', pitch: 0.1 }]) }, seeded(1))) world = apply(world, e);
    expect(sightOf(world, 'a').things.filter((t) => t.answering).length).toBe(cold.length);
    // a statement must be made from right beside the thing, and of something that can be stated
    expect(act(put(world, 'a', stone.x + 6, stone.z), 'a', { do: 'state', what: 'cold', thing: a(world, stone), notes: readPhrase([{ voice: 'dove' }]) }, seeded(1)).map((e) => e.type)).toEqual(['told']);
    expect(readIntent({ do: 'state', what: 'purple', thing: 'x', notes: [{ voice: 'dove' }] })).toBeNull();
});

test('when every thing in the garden is solid the house opens, once', () => {
    let world = fresh(7);
    const thing = world.things[0];
    if (!thing) throw new Error('no thing');
    const opened: string[] = [];
    // each of the ten attributes given a sound of its own, said twice by each, beside any thing
    for (const [k, pole] of POLE_NAMES.entries()) {
        for (let n = 0; n < 2; n++) for (const who of ['a', 'b'] as const) {
            const w = put(world, who, thing.x, thing.z);
            const events = act(w, who, { do: 'state', what: pole, thing: w.beings[who].names[thing.id] ?? '', notes: readPhrase([{ voice: k % 2 ? 'first' : 'dove', pitch: 0.05 + Math.floor(k / 2) * 0.2 }]) }, seeded(w.turn));
            world = w;
            for (const e of [...events, ...endOfTurn(world, who)]) world = apply(world, e);
            opened.push(...events.map((e) => e.type).filter((t) => t === 'opened'));
        }
    }
    expect(Object.values(world.words).filter((w) => w.agreed).length).toBe(10);
    expect(world.things.every((t) => solid(world, t))).toBe(true);
    expect(opened).toEqual(['opened']);
    expect(world.houseOpen).toBe(true);
    expect(sightOf(world, 'a').garden).toEqual({ things: world.things.length, solid: world.things.length, houseOpen: true });
});

test('a being may state itself, and be named by the other saying it back; then it answers when called', () => {
    let world = fresh(5);
    const voice = (who: BeingId, what: 'iam' | 'you'): string[] => {
        const events = act(world, who, { do: 'state', what, thing: '', notes: readPhrase([{ voice: 'dove', pitch: 0.2 }, { voice: 'second', pitch: 0.7 }]) }, seeded(world.turn));
        for (const e of [...events, ...endOfTurn(world, who)]) world = apply(world, e);
        return events.map((e) => e.type);
    };
    voice('a', 'iam');
    expect(sightOf(world, 'a').names.yours).toBe('said by you');
    voice('b', 'you');
    voice('a', 'iam');
    expect(voice('b', 'you')).toContain('defined');
    expect(sightOf(world, 'a').names).toMatchObject({ yours: 'agreed', youWereCalled: true });
    expect(sightOf(world, 'b').names).toMatchObject({ theOthers: 'agreed', otherAnswering: true });
});

//==== glow, lamps, and the garden's own sounds

test('glowing a colour costs what a being has gathered, lasts two of its turns, then fades; what it can hold grows only by spending', () => {
    let world = fresh(1);
    const end = (who: BeingId): void => { for (const e of endOfTurn(world, who)) world = apply(world, e); };
    expect(act(world, 'a', { do: 'glow', colour: 'indigo' }, seeded(1)).map((e) => e.type)).toEqual(['told']);
    for (let n = 0; n < GLOW.cost - GLOW.begins; n++) end('a');
    for (const e of act(world, 'a', { do: 'glow', colour: 'indigo' }, seeded(1))) world = apply(world, e);
    expect(world.beings.a).toMatchObject({ colour: 'indigo', energy: 0, holds: GLOW.holds + GLOW.cost * GLOW.grows });
    expect(sightOf(world, 'b').other.colour).toBe('indigo');
    end('a');
    expect(world.beings.a.colour).toBe('indigo');
    end('a');
    expect(world.beings.a.colour).toBe(GLOW.rest);
    for (let n = 0; n < 20; n++) { end('a'); end('b'); }
    expect(world.beings.a.energy).toBe(GLOW.holds + 1);
    expect(world.beings.b.energy).toBe(GLOW.holds);
});

test('a lamp lights when its part of a voice is sung, gives its gift once to each being, and goes out', () => {
    let world = fresh(3);
    expect(Object.keys(sightOf(world, 'a').lamps[0] ?? {}).sort()).toEqual(['lit', 'x', 'z']);
    const sing = (who: BeingId, pitch: number): string[] => {
        const events = act(world, who, { do: 'sing', notes: readPhrase([{ voice: 'dove', pitch, length: 0.3, slide: 0 }]) }, seeded(1));
        for (const e of [...events, ...endOfTurn(world, who)]) world = apply(world, e);
        return events.map((e) => e.type);
    };
    const had = world.beings.a.energy;
    expect(sing('a', 0.1)).toEqual(['sang', 'rang']);
    expect(world.lamps.find((l) => l.voice === 'dove' && l.low === 0)?.litBy).toEqual(['a']);
    expect(world.beings.a.energy).toBe(had + LAMPS.gift + 1);
    expect(sightOf(world, 'b').lamps.filter((l) => l.lit).length).toBe(1);
    for (let n = 0; n < LAMPS.lasts + 1; n++) for (const e of endOfTurn(world, 'b')) world = apply(world, e);
    expect(sightOf(world, 'a').lamps.some((l) => l.lit)).toBe(false);
});

test('a being hears the garden’s own sounds in hertz and seconds, louder near their source, and not at all when Phil has it silent', () => {
    let world = fresh(3);
    expect(world.ambient).toBe(AMBIENT.begins);
    const here = sightOf(world, 'a').around;
    expect(here.length).toBeGreaterThan(0);
    for (const sound of here) for (const m of sound.moments) {
        expect(m.hz).toBeGreaterThanOrEqual(100);
        expect(m.hz).toBeLessThanOrEqual(7500);
    }
    const placed = aroundOf(world, 'a').find((s) => s.from !== 'all round');
    if (!placed || placed.from === 'all round') throw new Error('no sound from a place');
    const spot = placed.from;
    const at = (x: number, z: number): number => aroundOf(put(world, 'a', x, z), 'a').find((s) => s.from !== 'all round' && s.from.x === spot.x && s.from.z === spot.z)?.loud ?? 0;
    expect(at(spot.x, spot.z)).toBeGreaterThan(at(spot.x, -spot.z));
    world = apply(world, { type: 'set', ambient: 0 });
    expect(sightOf(world, 'a').around).toEqual([]);
});

//==== minds, the record, and a whole run

test('a reply is read from anything: only what makes sense is kept, one phrase a turn whether sung or stated, three doings at most', () => {
    expect(readReply('nonsense')).toEqual({ thought: '', intents: [], remember: [], revise: [], link: [], following: [], way: [], reviseWay: [], know: [], reviseKnow: [], open: [] });
    const reply = readReply({ thought: 'hm', do: [{ do: 'state', what: 'warm', thing: 'x', notes: [{ voice: 'dove' }] }, { do: 'sing', notes: [{ voice: 'first' }] }, { do: 'fly' }, { do: 'move', x: 1, z: 2 }, { do: 'look' }, { do: 'make', kind: 'bell', colour: 'rose' }], remember: [{ text: 'a note', ties: [{ to: 'm1', why: 'because' }] }, { text: '  ' }] });
    expect(reply.intents.map((i) => i.do)).toEqual(['state', 'move', 'look']);
    const memory = written(remember(EMPTY, 'an old note', 1).memory, reply, [], 2);
    expect(memory.memos.map((m) => m.text)).toEqual(['an old note', 'a note']);
    expect(memory.links).toEqual([{ from: 'm2', to: 'm1', why: 'because' }]);
});

test('every note sung is in the record: who, when, its frequencies as sung and as heard, or that it was lost', () => {
    let world = fresh(4);
    const events: Event[] = [begin(seeded(4))];
    for (let seed = 0; seed < 6; seed++) {
        const who = seed % 2 ? 'b' : 'a';
        const sung = act(world, who, { do: 'sing', notes: readPhrase(Array.from({ length: 12 }, (_, k) => ({ voice: k % 2 ? 'first' : 'dove', pitch: k / 12, length: 0.3, slide: (k % 3) - 1 }))) }, seeded(seed));
        for (const e of [...sung, ...endOfTurn(world, who)]) { events.push(e); world = apply(world, e); }
    }
    const rows = frequencies(events);
    expect(rows.length).toBe(6 * 12);
    expect(rows[0]).toMatchObject({ turn: 0, who: 'a', song: 1, note: 1, voice: 'dove', hzFrom: REACH.dove.low });
    expect(rows.filter((r) => r.heardPitch === null).length).toBeGreaterThan(0);
    expect(sheet(rows).trim().split('\n').length).toBe(rows.length + 1);
    expect(summary(rows).length).toBe(4);
});

test('a run of plain minds can be stopped and taken up again, and its saved events add up to the same world', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-'));
    try {
        const first = await open(dir, 11);
        for (let n = 0; n < 6; n++) await turn(first, n % 2 === 0 ? 'a' : 'b', plain, 'plain', 11);
        const stopped = worldOf(first.events);
        const again = await open(dir, 11);
        expect(worldOf(again.events)).toEqual(stopped);
        for (let n = 6; n < 12; n++) await turn(again, n % 2 === 0 ? 'a' : 'b', plain, 'plain', 11);
        const world = worldOf(again.events);
        expect(world.turn).toBe(12);
        // the plain mind has gone to a thing and cooed, so it hears that thing's I am
        expect(sightOf(world, 'a').things.some((t) => t.iam)).toBe(true);
        expect((await Bun.file(join(dir, 'thoughts.jsonl')).text()).trim().split('\n').length).toBe(12);
        // what a being is asked holds nothing of the other's names, and nothing of what a thing is beyond its senses
        const asked = ask(sightOf(world, 'a'), recalledFor(again.memory.a, sightOf(world, 'a')));
        for (const name of Object.values(world.beings.b.names)) expect(asked.includes(`"${name}"`)).toBe(false);
        expect(asked.includes('"kind"')).toBe(false);
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
});

test('a run made when the garden played a guessing game still plays back: its rounds, touches and blooms are understood', () => {
    let world = fresh(1);
    const bloom: Thing = { id: 't99', kind: 'rose', colour: 'jade', x: 1, z: 1 };
    for (const e of [
        { type: 'round', round: { number: 1, seer: 'a', truth: 't1', candidates: ['t1', 't2', 't3', 't4'] } },
        { type: 'touched', who: 'b', thing: 't1', right: true },
        { type: 'bloomed', thing: bloom, names: { a: 'bloma', b: 'blomb' } },
        { type: 'touched', who: 'a', thing: 't2', right: false },
    ] satisfies Event[]) world = apply(world, e);
    expect(world).toMatchObject({ blooms: 1, misses: 1, streak: 0 });
    expect(sightOf(world, 'a').role).toBe('seer');
    expect(sightOf(world, 'a').things.filter((t) => t.true).length).toBe(1);
    expect(sightOf(world, 'b').things.filter((t) => t.true).length).toBe(0);
});

//==== the house

/** a garden in which all ten attributes have words, so the house's door is open; each attribute's sound, by its name */
function named(seed: number): { world: World; sound: (pole: string) => ReturnType<typeof readPhrase> } {
    let world = fresh(seed);
    const thing = world.things[0];
    if (!thing) throw new Error('no thing');
    const sound = (pole: string): ReturnType<typeof readPhrase> => {
        const k = POLE_NAMES.indexOf(pole as (typeof POLE_NAMES)[number]);
        return readPhrase([{ voice: k % 2 ? 'first' : 'dove', pitch: 0.05 + Math.floor(k / 2) * 0.2 }]);
    };
    for (const pole of POLE_NAMES) {
        for (let n = 0; n < 2; n++) for (const who of ['a', 'b'] as const) {
            world = put(world, who, thing.x, thing.z);
            const events = act(world, who, { do: 'state', what: pole, thing: world.beings[who].names[thing.id] ?? '', notes: sound(pole) }, seeded(world.turn));
            for (const e of [...events, ...endOfTurn(world, who)]) world = apply(world, e);
        }
    }
    for (const e of upkeep(world, seeded(3))) world = apply(world, e);
    return { world, sound };
}
const does = (world: World, who: BeingId, intent: Parameters<typeof act>[2]): { world: World; events: Event[] } => {
    const events = act(world, who, intent, seeded(world.turn + 11));
    return { world: events.reduce(apply, world), events };
};

test('when the house’s door opens the house is furnished, once: a door each side and the music room’s things, each with a nature and two private names', () => {
    const { world } = named(7);
    // (furnished once; all that is left for the garden to do is hang the pictures, which it does next and then no more)
    expect(upkeep(world, seeded(4)).flatMap((e) => (e.type === 'furnished' ? e.things.map((t) => t.kind) : ['?']))).toEqual(['picture', 'picture', 'picture']);
    expect(upkeep(upkeep(world, seeded(4)).reduce(apply, world), seeded(4))).toEqual([]);
    expect(upkeep(fresh(7), seeded(4))).toEqual([]);
    const doors = world.things.filter((t) => t.kind === 'door');
    expect(doors.map(placeOf).sort()).toEqual(['garden', 'music']);
    const room = world.things.filter((t) => placeOf(t) === 'music');
    expect(room.map((t) => t.kind).sort()).toEqual(['door', 'glass', 'hearth', 'piano', 'turntable']);
    for (const t of room) {
        expect(dominant(t).length).toBe(2);
        expect(world.beings.a.names[t.id]).toBeTruthy();
        expect(world.beings.a.names[t.id]).not.toBe(world.beings.b.names[t.id]);
    }
});

test('a being passes through a door only from beside it, arrives beside the door’s other side, and can come back', () => {
    const { world } = named(7);
    const [out, inside] = ['garden', 'music'].map((p) => world.things.find((t) => t.kind === 'door' && placeOf(t) === p));
    if (!out || !inside) throw new Error('no doors');
    const far = does(put(world, 'a', out.x - 6, out.z), 'a', { do: 'enter' });
    expect(far.events.map((e) => e.type)).toEqual(['told']);
    expect(placeOf(far.world.beings.a)).toBe('garden');
    const through = does(put(world, 'a', out.x - 1, out.z), 'a', { do: 'enter' });
    expect(placeOf(through.world.beings.a)).toBe('music');
    expect(Math.hypot(through.world.beings.a.x - inside.x, through.world.beings.a.z - inside.z)).toBeLessThanOrEqual(SENSES.feel);
    const back = does(through.world, 'a', { do: 'enter' });
    expect(placeOf(back.world.beings.a)).toBe('garden');
    expect(Math.hypot(back.world.beings.a.x - out.x, back.world.beings.a.z - out.z)).toBeLessThanOrEqual(SENSES.feel);
});

test('a being senses only the place it is in, is told where the other is, and stays within the room’s walls', () => {
    const { world } = named(7);
    const out = world.things.find((t) => t.kind === 'door' && placeOf(t) === 'garden');
    if (!out) throw new Error('no door');
    const inside = does(put(world, 'a', out.x - 1, out.z), 'a', { do: 'enter' }).world;
    const sight = sightOf(inside, 'a');
    expect(sight.place).toEqual({ name: 'music', ...PLACES.music });
    expect(sight.things.length).toBe(5);
    expect(sight.other.withYou).toBe(false);
    expect(sightOf(inside, 'b').things.length).toBe(inside.things.length - 5);
    expect(sightOf(inside, 'b').other.place).toBe('music');
    const walked = does(inside, 'a', { do: 'move', x: -500, z: 500 }).world.beings.a;
    expect(Math.abs(walked.x)).toBeLessThanOrEqual(PLACES.music.wide / 2);
    expect(Math.abs(walked.z)).toBeLessThanOrEqual(PLACES.music.long / 2);
});

test('in the house a word wakes a thing near the singer and another stills it: the hearth catches at warm and dies at cold, and its nature changes with it', () => {
    const { world, sound } = named(7);
    const out = world.things.find((t) => t.kind === 'door' && placeOf(t) === 'garden');
    const hearth = world.things.find((t) => t.kind === 'hearth');
    if (!out || !hearth) throw new Error('no room');
    const inside = does(put(world, 'a', out.x - 1, out.z), 'a', { do: 'enter' }).world;
    // from across the room nothing happens; nor from the garden, however near the numbers
    expect(does(inside, 'a', { do: 'sing', notes: sound('warm') }).events.some((e) => e.type === 'changed')).toBe(false);
    expect(does(put(world, 'a', hearth.x, hearth.z), 'a', { do: 'sing', notes: sound('warm') }).events.some((e) => e.type === 'changed')).toBe(false);
    const lit = does(put(inside, 'a', hearth.x + 1, hearth.z), 'a', { do: 'sing', notes: sound('warm') });
    expect(lit.events.filter((e) => e.type === 'changed')).toEqual([{ type: 'changed', who: 'a', thing: hearth.id, kind: 'fire', word: 'is:warm' }]);
    const fire = lit.world.things.find((t) => t.id === hearth.id);
    if (!fire) throw new Error('no fire');
    expect(dominant(fire)).toEqual(['warm', 'bright']);
    expect(dominant(hearth)).not.toEqual(dominant(fire));
    expect(sightOf(lit.world, 'a').things.find((t) => t.name === lit.world.beings.a.names[hearth.id])?.felt?.warmth ?? 0).toBeGreaterThan(0.8);
    // a word that is not its word leaves it; cold puts it out
    expect(does(lit.world, 'a', { do: 'sing', notes: sound('loud') }).events.some((e) => e.type === 'changed')).toBe(false);
    const out2 = does(lit.world, 'a', { do: 'sing', notes: sound('cold') });
    expect(out2.world.things.find((t) => t.id === hearth.id)?.kind).toBe('hearth');
});

test('the turntable plays at loud, its tune is heard in the room in hertz and not in the garden, and quiet stops it', () => {
    const { world, sound } = named(7);
    const out = world.things.find((t) => t.kind === 'door' && placeOf(t) === 'garden');
    const deck = world.things.find((t) => t.kind === 'turntable');
    if (!out || !deck) throw new Error('no room');
    const inside = put(does(put(world, 'a', out.x - 1, out.z), 'a', { do: 'enter' }).world, 'a', deck.x - 1, deck.z);
    expect(sightOf(inside, 'a').around).toEqual([]);
    const playing = does(inside, 'a', { do: 'sing', notes: sound('loud') }).world;
    expect(playing.things.find((t) => t.id === deck.id)?.kind).toBe('music');
    const heard = sightOf(playing, 'a').around;
    expect(heard.length).toBe(1);
    expect(heard[0]?.moments.length).toBe(6);
    expect(heard[0]?.moments.every((m) => m.hz >= 1800 && m.hz <= 4200)).toBe(true);
    expect(sightOf(playing, 'b').around.some((s) => s.from !== 'all round' && s.from.x === deck.x && s.from.z === deck.z)).toBe(false);
    expect(does(playing, 'a', { do: 'sing', notes: sound('quiet') }).world.things.find((t) => t.id === deck.id)?.kind).toBe('turntable');
});

test('a run made before there was a house still plays back, and a reply may ask to pass through a door', () => {
    expect(readIntent({ do: 'enter' })).toEqual({ do: 'enter' });
    const world = fresh(5);
    expect(world.things.every((t) => placeOf(t) === 'garden')).toBe(true);
    expect(placeOf(world.beings.a)).toBe('garden');
    expect(sightOf(world, 'a').place.name).toBe('garden');
});

//==== sounds of their own

/** a being says a sound of its own beside a thing */
function coins(world: World, who: BeingId, thing: Thing, pitch: number): { world: World; events: Event[] } {
    const w = put(world, who, thing.x, thing.z);
    const events = act(w, who, { do: 'coin', thing: w.beings[who].names[thing.id] ?? '', notes: readPhrase([{ voice: 'second', pitch }]) }, seeded(w.turn + 5));
    return { world: [...events, ...endOfTurn(w, who)].reduce(apply, w), events };
}

test('a thing has a form in bare measures, the same each time, given to a being that sees or touches it, with no word for any of it', () => {
    const world = fresh(7);
    const tree = world.things.find((t) => t.kind === 'tree');
    const pool = world.things.find((t) => t.kind === 'pool');
    if (!tree || !pool) throw new Error('no tree or pool');
    expect(formOf(tree)).toEqual(formOf(tree));
    expect(formOf(tree).tall).toBeGreaterThan(0.8);
    expect(formOf(pool).tall).toBeLessThan(0.15);
    expect(has(tree, 'form:tall')).toBe(true);
    expect(has(pool, 'form:tall')).toBe(false);
    expect(meanings(pool)).toContain('form:hollow');
    const beside = JSON.stringify(sightOf(put(world, 'a', tree.x, tree.z), 'a').things.find((t) => t.name === a(world, tree)));
    expect(beside).toContain('"tall"');
    for (const word of ['form:', 'slender', 'angular', 'tree']) expect(beside).not.toContain(word);
});

test('a made-up sound said by both beside unlike things comes to mean the one thing those things share, and what has it answers', () => {
    let world = fresh(7);
    // the things that are tall, and for each what else is so of it
    const tall = world.things.filter((t) => has(t, 'form:tall'));
    expect(tall.length).toBeGreaterThanOrEqual(3);
    const [one, two] = tall;
    if (!one || !two) throw new Error('too few tall things');
    // a third tall thing that shares nothing else with the first two but being tall
    const shared = meanings(one).filter((k) => meanings(two).includes(k));
    const three = tall.find((t) => t !== one && t !== two && shared.filter((k) => has(t, k)).length === 1) ?? tall[2];
    if (!three) throw new Error('no third');
    let step = coins(world, 'a', one, 0.3);
    step = coins(step.world, 'a', two, 0.3);
    expect(step.events.some((e) => e.type === 'defined')).toBe(false);
    expect(coinedBy(step.world, 'a')).toEqual([{ phrase: readPhrase([{ voice: 'second', pitch: 0.3 }]), things: [one.id, two.id] }]);
    expect(sightOf(step.world, 'a').yourSounds[0]).toMatchObject({ saidBeside: [a(world, one), a(world, two)], theOtherHasMadeItToo: false, aWordNow: false });
    // the other takes it up, a little off pitch, beside the same two: still more than one thing it could mean, or one
    step = coins(step.world, 'b', one, 0.36);
    step = coins(step.world, 'b', three, 0.36);
    world = step.world;
    const left = shared.filter((k) => has(three, k) && !world.things.every((t) => has(t, k)));
    if (left.length === 1) {
        expect(step.events.filter((e) => e.type === 'defined')).toEqual([{ type: 'defined', key: 'form:tall', phrase: readPhrase([{ voice: 'second', pitch: 0.3 }]) }]);
        expect(sightOf(world, 'a').yourSounds[0]?.aWordNow).toBe(true);
        const sung = act(world, 'a', { do: 'sing', notes: readPhrase([{ voice: 'second', pitch: 0.33 }]) }, seeded(1));
        expect(sung.find((e) => e.type === 'answered')).toEqual({ type: 'answered', who: 'a', key: 'form:tall', things: tall.map((t) => t.id) });
    } else {
        expect(step.events.some((e) => e.type === 'defined')).toBe(false);
        expect(couldMean(world, readPhrase([{ voice: 'second', pitch: 0.3 }])).sort()).toEqual([...left].sort());
        expect(step.events.some((e) => e.type === 'told' && e.news.includes(String(left.length)))).toBe(true);
    }
});

test('a made-up sound means nothing while only one has made it, or while it has been said beside one thing only; and a word’s sound cannot be made up again', () => {
    const { world, sound } = named(7);
    const thing = world.things[0];
    if (!thing) throw new Error('no thing');
    const again = act(put(world, 'a', thing.x, thing.z), 'a', { do: 'coin', thing: a(world, thing), notes: sound('warm') }, seeded(1));
    expect(again.some((e) => e.type === 'coined')).toBe(false);
    expect(again.some((e) => e.type === 'told' && e.news.includes('a word already'))).toBe(true);
    const far = act(put(world, 'a', thing.x + 9, thing.z), 'a', { do: 'coin', thing: a(world, thing), notes: readPhrase([{ voice: 'second', pitch: 0.9 }]) }, seeded(1));
    expect(far.map((e) => e.type)).toEqual(['told']);
    let step = coins(world, 'a', thing, 0.9);
    step = coins(step.world, 'b', thing, 0.9);
    expect(step.events.some((e) => e.type === 'defined')).toBe(false);
});

test('two words sung one after the other in one breath are answered only by what is both', () => {
    const { world, sound } = named(7);
    const both = world.things.filter((t) => has(t, 'is:cold') && has(t, 'is:lifeless'));
    expect(both.length).toBeGreaterThan(0);
    expect(both.length).toBeLessThan(world.things.filter((t) => has(t, 'is:cold')).length + world.things.filter((t) => has(t, 'is:lifeless')).length);
    const sung = act(world, 'a', { do: 'sing', notes: [...sound('cold'), ...sound('lifeless')] }, seeded(1));
    expect(sung.filter((e) => e.type === 'answered').map((e) => (e.type === 'answered' ? e.key : ''))).toEqual(['is:cold', 'is:lifeless', 'is:cold+is:lifeless']);
    expect(sung.find((e) => e.type === 'answered' && e.key === 'is:cold+is:lifeless')).toMatchObject({ things: both.map((t) => t.id) });
    expect(act(world, 'a', { do: 'sing', notes: sound('cold') }, seeded(1)).filter((e) => e.type === 'answered').length).toBe(1);
});

//==== ways

test('a being holds a few ways; a ninth takes the place of the one that has worked least; a way can be sharpened, keeping its count, or dropped', () => {
    let memory = EMPTY;
    for (let k = 1; k <= WAYS.most; k++) memory = learn(memory, `way ${k}`, k);
    expect(waysOf(memory).map((w) => w.id)).toEqual(['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8']);
    // every one but the second has worked
    memory = succeeded(memory, ['a sound became a word'], 'I echoed it exactly', ['w1', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8'], 20);
    expect(memory.justWorked).toEqual({ turn: 20, what: ['a sound became a word'], thought: 'I echoed it exactly' });
    memory = learn(memory, 'a ninth way', 21);
    expect(waysOf(memory).map((w) => w.id)).toEqual(['w1', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9']);
    memory = rework(memory, 'w1', 'way 1, said better');
    expect(waysOf(memory)[0]).toEqual({ id: 'w1', text: 'way 1, said better', made: 1, worked: 1, lastWorked: 20 });
    expect(waysOf(rework(memory, 'w3', '  ')).some((w) => w.id === 'w3')).toBe(false);
    expect(learn(memory, '   ', 30)).toBe(memory);
    expect(succeeded(memory, [], 'nothing came of it', ['w1'], 31)).toBe(memory);
});

test('every way is put before a being every turn, whatever is in front of it; what just worked is shown it once, then cleared when it has answered', () => {
    const world = fresh(3);
    let memory = learn(remember(EMPTY, 'the pool is wet', 1).memory, 'Echo the other’s sound exactly to agree a word.', 2);
    memory = succeeded(memory, ['A sound became a word: you both say it alike now.'], 'I will echo it exactly', ['w1'], 4);
    const asked: unknown = JSON.parse(ask(sightOf(world, 'a'), [], memory));
    expect(asked).toMatchObject({ yourWays: [{ id: 'w1', text: 'Echo the other’s sound exactly to agree a word.', timesSomethingCameOfIt: 1 }], whatJustWorked: { atTurn: 4, whatYouWereThinking: 'I will echo it exactly' } });
    expect(JSON.parse(ask(sightOf(world, 'a'), [], EMPTY))).toMatchObject({ yourWays: 'You have kept no ways yet.' });
    const reply = readReply({ thought: 'so', following: ['w1', 'm3', 7], way: [{ text: 'Try each known word beside a new thing and note what changes.' }], reviseWay: [{ id: 'w1', text: 'Echo exactly; if it fails, meet in the middle.' }] });
    expect(reply.following).toEqual(['w1']);
    const after = written(memory, reply, [], 6);
    expect(after.justWorked).toBeUndefined();
    expect(waysOf(after).map((w) => [w.id, w.text, w.worked])).toEqual([['w1', 'Echo exactly; if it fails, meet in the middle.', 1], ['w2', 'Try each known word beside a new thing and note what changes.', 0]]);
    expect(JSON.parse(ask(sightOf(world, 'a'), [], after)).whatJustWorked).toBeUndefined();
});

test('what came off in a turn is said in plain words: a word agreed is both beings’ success, a thing changed or a door passed is the doer’s', () => {
    const { world, sound } = named(7);
    const out = world.things.find((t) => t.kind === 'door' && placeOf(t) === 'garden');
    const hearth = world.things.find((t) => t.kind === 'hearth');
    if (!out || !hearth) throw new Error('no room');
    const through = does(put(world, 'a', out.x - 1, out.z), 'a', { do: 'enter' });
    expect(cameOff(through.events, through.world, 'a')).toEqual({ mine: ['You passed through a door into a room of the house.'], shared: [] });
    const lit = does(put(through.world, 'a', hearth.x - 1, hearth.z), 'a', { do: 'sing', notes: sound('warm') });
    expect(cameOff(lit.events, lit.world, 'a').mine).toEqual([`A word you sang changed ${lit.world.beings.a.names[hearth.id]}: it is a different thing now.`]);
    expect(cameOff([{ type: 'defined', key: 'is:warm', phrase: [] }], world, 'b')).toEqual({ mine: ['A sound became a word: you both say it alike now.'], shared: ['A sound became a word: you both say it alike now.'] });
    expect(cameOff([{ type: 'moved', who: 'a', x: 0, z: 0 }], world, 'a')).toEqual({ mine: [], shared: [] });
});

test('in a run, a success is kept in the doer’s memory with what it was thinking, and its followed ways are counted', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-ways-'));
    try {
        const run = await open(dir, 7);
        run.memory.a = learn(run.memory.a, 'Make a thing where I stand to see what happens.', 0);
        // a mind that follows its way and does something that cannot fail to count: nothing here does, so no success
        await turn(run, 'a', async () => ({ thought: 'I will move', do: [{ do: 'move', x: 1, z: 1 }], following: ['w1'] }), 'plain', 7);
        expect(run.memory.a.justWorked).toBeUndefined();
        expect(waysOf(run.memory.a)[0]?.worked).toBe(0);
        const saved: unknown = await Bun.file(join(dir, 'memory-a.json')).json();
        expect(saved).toMatchObject({ ways: [{ id: 'w1', worked: 0 }] });
    } finally {
        await rm(dir, { recursive: true });
    }
});

test('the piano sounds at a touch: how high, how long it rings, and how smoothly two notes sit; the other in the room hears it too', () => {
    let world = worldOf([begin(seeded(3))]);
    world = { ...world, houseOpen: true };
    for (const e of upkeep(world, seeded(4))) world = apply(world, e);
    const piano = world.things.find((t) => t.kind === 'piano');
    if (!piano) throw new Error('no piano was furnished');
    const inRoom = (w: World, who: BeingId, x: number, z: number): World => apply(w, { type: 'entered', who, place: 'music', x, z });
    world = inRoom(inRoom(world, 'a', piano.x, piano.z - 1), 'b', piano.x - 1, piano.z - 1);
    const name = world.beings.a.names[piano.id] ?? '';
    const touch = (at: number[]): World => act(world, 'a', readIntent({ do: 'touch', thing: name, at }) ?? { do: 'enter' }, seeded(9)).reduce(apply, world);
    // one place: a note, low on the left and ringing long, high on the right and soon gone
    const [low, high] = [sightOf(touch([0.1]), 'a').struck?.[0], sightOf(touch([0.9]), 'a').struck?.[0]];
    expect(low?.by).toBe('you');
    expect(low?.notes[0]?.height ?? 1).toBeLessThan(high?.notes[0]?.height ?? 0);
    expect(low?.notes[0]?.rings ?? 0).toBeGreaterThan(high?.notes[0]?.rings ?? 99);
    expect(low?.together).toBeUndefined();
    // a fifth sits more smoothly than two places side by side, and swells slowly; nobody has said which is which
    const fifth = sightOf(touch([36 / 87, 43 / 87]), 'a').struck?.[0]?.together;
    const beside = sightOf(touch([36 / 87, 37 / 87]), 'a').struck?.[0]?.together;
    expect(fifth?.smooth ?? 0).toBeGreaterThan((beside?.smooth ?? 1) + 0.2);
    expect(fifth?.swells ?? 99).toBeLessThan(3);
    // the other, close by in the room, hears the same notes; a being's own turn clears what it had heard
    const after = touch([0.5, 0.6]);
    expect(sightOf(after, 'b').struck?.[0]).toEqual({ ...sightOf(after, 'a').struck?.[0], by: 'the other' } as never);
    expect(sightOf(endOfTurn(after, 'a').reduce(apply, after), 'a').struck).toBeUndefined();
    // from too far, or with nowhere said, nothing sounds
    const away = inRoom(world, 'a', piano.x - 8, piano.z - 8);
    expect(act(away, 'a', { do: 'touch', thing: name, at: [0.5] }, seeded(1)).every((e) => e.type === 'told')).toBe(true);
    expect(act(world, 'a', { do: 'touch', thing: name, at: [] }, seeded(1)).every((e) => e.type === 'told')).toBe(true);
});

test('the piano answers a song sung near it: its highest strings ring, the more strongly the truer the note', () => {
    let world = worldOf([begin(seeded(3))]);
    world = { ...world, houseOpen: true };
    for (const e of upkeep(world, seeded(4))) world = apply(world, e);
    const piano = world.things.find((t) => t.kind === 'piano');
    if (!piano) throw new Error('no piano was furnished');
    world = apply(apply(world, { type: 'entered', who: 'a', place: 'music', x: piano.x, z: piano.z - 2 }), { type: 'entered', who: 'b', place: 'music', x: piano.x - 2, z: piano.z - 2 });
    // the first songbird voice reaches from 1,800 to 4,200 hertz: where the piano's top strings are
    const pitchFor = (hz: number): number => Math.log(hz / REACH.first.low) / Math.log(REACH.first.high / REACH.first.low);
    const rung = (hz: number, slide = 0): number => {
        const events = act(world, 'a', { do: 'sing', notes: readPhrase([{ voice: 'first', pitch: pitchFor(hz), length: 0.6, slide }]) }, seeded(2));
        const after = events.reduce(apply, world);
        return Math.max(0, ...(sightOf(after, 'b').struck ?? []).filter((s) => s.by === 'a sound near it').flatMap((s) => s.notes.map((n) => n.strength ?? 0)));
    };
    const top = 440 * 2 ** ((80 - 49) / 12);
    expect(rung(top)).toBeGreaterThan(0.8);
    expect(rung(top * 2 ** (30 / 1200))).toBeLessThan(rung(top));
    expect(rung(top * 2 ** (30 / 1200))).toBeGreaterThan(0);
    // a note that slides does not dwell on any string
    expect(rung(top, 0.8)).toBe(0);
    // sung in the garden, far from any piano, nothing rings
    const outside = apply(world, { type: 'entered', who: 'a', place: 'garden', x: 0, z: 0 });
    expect(act(outside, 'a', { do: 'sing', notes: readPhrase([{ voice: 'first', pitch: pitchFor(top), length: 0.6, slide: 0 }]) }, seeded(2)).some((e) => e.type === 'resounded')).toBe(false);
});

test('keeping a way lets a being hold one more, once for each way it comes to hold; writing more than it can hold earns nothing further', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-'));
    try {
        const run = await open(dir, 11);
        const writes = (n: number) => async (): Promise<unknown> => ({ thought: 'I keep what worked.', do: [], way: Array.from({ length: n }, (_, k) => ({ text: `a method that worked, number ${k}` })) });
        const began = worldOf(run.events).beings.a.holds;
        let world = await turn(run, 'a', writes(1), 'test', 11);
        expect(world.beings.a.holds).toBe(began + 1);
        expect(sightOf(world, 'a').news.some((n) => n.includes('has let you hold more'))).toBe(true);
        // the other has kept nothing and holds what it did
        world = await turn(run, 'b', plain, 'plain', 11);
        expect(world.beings.b.holds).toBe(began);
        // two more ways: two more
        world = await turn(run, 'a', writes(2), 'test', 11);
        expect(world.beings.a.holds).toBe(began + 3);
        // a turn with no new way earns nothing
        world = await turn(run, 'a', plain, 'plain', 11);
        expect(world.beings.a.holds).toBe(began + 3);
        // past the eight it can hold, a new way only takes another's place
        for (let n = 0; n < 6; n++) world = await turn(run, 'a', writes(2), 'test', 11);
        expect(world.beings.a.holds).toBe(began + WAYS.most);
        // and the run plays back to the same from its events alone
        expect(worldOf((await open(dir, 11)).events).beings.a.holds).toBe(began + WAYS.most);
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
});

test('a way written in the same turn as a note is still there afterwards (it was lost for 750 turns: writing a note threw every way away)', () => {
    const reply = readReply({ thought: 'I keep what worked and note where I am.', do: [], way: [{ text: 'Go right up to a thing before trying anything on it.' }], remember: [{ text: 'Turn 1: beside the pool.' }], following: [] });
    const after = written(EMPTY, reply, [], 1);
    expect(waysOf(after).map((w) => w.text)).toEqual(['Go right up to a thing before trying anything on it.']);
    expect(after.memos.length).toBe(1);
    // and a note written on a later turn leaves the way, and its count, alone
    const later = written(succeeded(after, ['A sound became a word.'], 'thinking', ['w1'], 2), readReply({ thought: 't', do: [], remember: [{ text: 'Turn 3: another note.' }] }), [], 3);
    expect(waysOf(later)).toMatchObject([{ id: 'w1', worked: 1 }]);
});

test('lived without turns: each being listens every beat and its forebrain acts when its answer comes, so the two can sing in the same beat and each hears the other', async () => {
    const { beat, fresh } = await import('../src/live');
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-'));
    try {
        // a listening half that stores a note, wakes its forebrain, and tries to keep a way (which is not its to keep)
        const listener = async (): Promise<unknown> => ({ absorbed: 'Something was heard.', wake: true, remember: [{ text: 'A note of what happened.' }], way: [{ text: 'not the listener’s to write' }], know: [{ text: 'nor this' }] });
        // a forebrain that sings, and distils one thing known and one way
        const actor = async (): Promise<unknown> => ({ thought: 'I sing, and write down what I have made of my notes.', do: [{ do: 'sing', notes: [{ voice: 'dove', pitch: 0.5, length: 0.4, slide: 0 }] }], know: [{ text: 'A held note carries.' }], way: [{ text: 'Sing one plain note and listen for what answers.' }] });
        const minds = { listener, listenerName: 'test', actor: { a: actor, b: actor }, actorName: { a: 'test', b: 'test' } };
        const halves = fresh();
        // the first beat wakes both forebrains; by the second their answers have come, and both act in it
        await beat(dir, 11, minds, halves);
        expect(halves.thinking.a).not.toBeNull();
        await Bun.sleep(5);
        const world = await beat(dir, 11, minds, halves);
        const events = (await open(dir, 11)).events;
        expect(events.some((e) => e.type === 'mode' && e.live)).toBe(true);
        const second = events.slice(events.findLastIndex((e) => e.type === 'beat'));
        expect(second.filter((e) => e.type === 'sang').map((e) => (e.type === 'sang' ? e.who : '')).sort()).toEqual(['a', 'b']);
        // each has the other's song waiting to be sensed at the next beat: neither was lost to the end of a turn
        expect(sightOf(world, 'a').heard.length).toBe(1);
        expect(sightOf(world, 'b').heard.length).toBe(1);
        // the forebrain's knowledge and way are kept, and raise what it can hold; the listener's are not
        const memory = (await open(dir, 11)).memory.a;
        expect(memory.knowledge?.map((f) => f.text)).toEqual(['A held note carries.']);
        expect(waysOf(memory).map((w) => w.text)).toEqual(['Sing one plain note and listen for what answers.']);
        expect(memory.memos.length).toBeGreaterThan(0);
        expect(world.beings.a.holds).toBe(worldOf(events.slice(0, 1)).beings.a.holds + 1);
        // what was heard is cleared once it has been sensed, at the next beat
        const third = await beat(dir, 11, minds, halves);
        expect(sightOf(third, 'a').heard.length).toBe(0);
        // and the run can go back to turns: a turn's end clears what was heard again
        const run = await open(dir, 11);
        const after = await turn(run, 'a', plain, 'plain', 11);
        expect(after.live).toBe(false);
        // the knowledge is put before the being whichever way it is lived
        expect(JSON.parse(ask(sightOf(after, 'a'), [], run.memory.a))).toMatchObject({ whatYouKnow: { tree: [{ branch: 'unfiled', holds: 1 }], open: { unfiled: [{ id: 'k1', text: 'A held note carries.' }] } } });
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
});

test('a being is given its dictionary with what it knows, and a way it was following earns its count when it leads to something known', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-'));
    try {
        const run = await open(dir, 11);
        // no words yet: the dictionary says so, beside what is known and not among what is sensed
        const before = JSON.parse(ask(sightOf(worldOf(run.events), 'a'), [], run.memory.a));
        expect(before.yourDictionary).toBe('The two of you have made no words yet.');
        expect(before.now.dictionary).toBeUndefined();
        // a turn that keeps a way; then one that follows it and writes down something known
        await turn(run, 'a', async () => ({ thought: 'A method.', do: [], way: [{ text: 'Change one thing at a time.' }] }), 'test', 11);
        await turn(run, 'b', plain, 'plain', 11);
        await turn(run, 'a', async () => ({ thought: 'Following my way, I found this.', do: [], following: ['w1'], know: [{ text: 'Where it is touched is how high it sounds.' }] }), 'test', 11);
        expect(waysOf(run.memory.a)).toMatchObject([{ id: 'w1', worked: 1 }]);
        expect(run.memory.a.justWorked?.what.some((w) => w.includes('came to know'))).toBe(true);
        // a turn that follows the way and learns nothing earns nothing
        await turn(run, 'b', plain, 'plain', 11);
        await turn(run, 'a', async () => ({ thought: 'Nothing new.', do: [], following: ['w1'] }), 'test', 11);
        expect(waysOf(run.memory.a)).toMatchObject([{ id: 'w1', worked: 1 }]);
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
    // once both have said an attribute alike, it is in each one's dictionary with its meaning and phrase
    let world = worldOf([begin(seeded(3))]);
    const thing = world.things[0];
    if (!thing) throw new Error('the garden began empty');
    const pole = dominant(thing)[0] ?? 'warm';
    const notes = readPhrase([{ voice: 'dove', pitch: 0.5, length: 0.4, slide: 0 }]);
    for (const who of ['a', 'b', 'a', 'b'] as const) {
        world = apply(world, { type: 'moved', who, x: thing.x, z: thing.z });
        world = act(world, who, { do: 'state', what: pole, thing: world.beings[who].names[thing.id] ?? '', notes }, seeded(5)).reduce(apply, world);
    }
    expect(sightOf(world, 'a').dictionary).toEqual([{ means: pole, phrase: notes, how: 'stated by you both' }]);
    expect(sightOf(world, 'b').dictionary).toEqual(sightOf(world, 'a').dictionary);
});

test('the record can be changed: Für Elise sounds four bars a moment, melody over chords, and the beings in the room hear it so', () => {
    let world = worldOf([begin(seeded(3))]);
    world = { ...world, houseOpen: true };
    for (const e of upkeep(world, seeded(4))) world = apply(world, e);
    const table = world.things.find((t) => t.kind === 'turntable');
    if (!table) throw new Error('no turntable was furnished');
    world = apply(world, { type: 'entered', who: 'a', place: 'music', x: table.x, z: table.z - 1 });
    // stilled, it plays nothing; woken, it plays the record it came with: one line
    expect(tuneNow(world)).toBeNull();
    world = apply(world, { type: 'changed', who: 'a', thing: table.id, kind: 'music', word: 'is:loud' });
    expect(tuneNow(world)?.every((s) => s.hz.length === 1)).toBe(true);
    world = apply(world, { type: 'record', name: 'elise' });
    const first = tuneNow(world) ?? [];
    // four bars of six steps; it begins E, D sharp, E, D sharp, E (bar 5 begins the second half the same way)
    expect(first.length).toBe(24);
    expect(first.slice(0, 6).map((s) => Math.round(s.hz[0] ?? 0))).toEqual([659, 622, 659, 494, 587, 523]);
    // the first note of the second bar is the A above middle C over the A two octaves below it
    expect(first[6]?.hz.map(Math.round)).toEqual([440, 110]);
    // the being beside it hears each step's top note and what sounds under it
    const heard = sightOf(world, 'a').around[0]?.moments ?? [];
    expect(heard[6]).toEqual({ hz: 440, seconds: 0.25, under: [110] });
    // the next moment (two turns on) is the other half, ending on the A with its rest
    const second = tuneNow({ ...world, turn: world.turn + 2 }) ?? [];
    expect(second.slice(18).map((s) => s.hz.map(Math.round))).toEqual([[440, 110], [165], [220], [], [659, 622].slice(0, 1), [622]]);
});

test('knowledge is a tree without limit: filed in branches the being names, outlined always, a branch opened when asked for or when it bears on what is sensed', async () => {
    const { asksToOpen, know, knowledgeOf, openedFor, outlineOf, reknow, LIMITS } = await import('../src/memory');
    const { keepForgotten, writeTree } = await import('../src/tree');
    let memory = EMPTY;
    // far more than the twelve it was once held to, across branches and a branch within a branch
    for (let n = 0; n < 30; n++) memory = know(memory, `About pairs on the piano, number ${n}.`, n, 'Piano / Pairs');
    memory = know(memory, 'The higher a note, the shorter it rings.', 31, 'piano');
    memory = know(memory, 'The quiet word stills the turntable.', 32, 'words/house');
    memory = know(memory, 'Something not yet sorted.', 33);
    expect(knowledgeOf(memory).length).toBe(33);
    expect(outlineOf(memory).map((b) => [b.branch, b.holds])).toEqual([['piano', 1], ['piano/pairs', 30], ['unfiled', 1], ['words/house', 1]]);
    // nothing asked for and nothing before it: only what is unfiled lies open, waiting to be filed
    expect(Object.keys(openedFor(memory, []))).toEqual(['unfiled']);
    // what is sensed calls up the branch that bears on it
    expect(Object.keys(openedFor(memory, ['turntable', 'quiet']))).toContain('words/house');
    // a branch asked for opens with the branches inside it, and no more than so many things are shown in all
    memory = asksToOpen(memory, ['Piano']);
    const open = openedFor(memory, []);
    expect(Object.keys(open)).toEqual(expect.arrayContaining(['piano', 'piano/pairs']));
    expect(Object.values(open).flat().length).toBeLessThanOrEqual(40);
    // a thing known can be moved without rewording, reworded, or dropped
    memory = reknow(memory, 'k33', undefined, 'piano');
    expect(knowledgeOf(memory).find((f) => f.id === 'k33')).toMatchObject({ text: 'Something not yet sorted.', under: 'piano' });
    memory = reknow(memory, 'k32', '');
    expect(knowledgeOf(memory).some((f) => f.id === 'k32')).toBe(false);
    // a reply files what it knows, and asks for a branch
    const after = written(EMPTY, readReply({ thought: 't', do: [], know: [{ text: 'Where it is touched is how high it sounds.', under: 'piano' }], open: ['piano'] }), [], 5);
    expect(JSON.parse(ask(sightOf(worldOf([begin(seeded(3))]), 'a'), [], after)).whatYouKnow).toEqual({ tree: [{ branch: 'piano', holds: 1, latest: 'Where it is touched is how high it sounds.' }], open: { piano: [{ id: 'k1', text: 'Where it is touched is how high it sounds.' }] } });
    // the tree is written out as files, a branch within a branch as a file within a folder
    const dir = await mkdtemp(join(tmpdir(), 'antiphon-'));
    try {
        await writeTree(dir, 'a', memory);
        expect(await Bun.file(join(dir, 'knowledge-a', 'piano', 'pairs.md')).text()).toContain('About pairs on the piano, number 29.');
        expect(await Bun.file(join(dir, 'knowledge-a', 'TREE.md')).text()).toContain('**piano/pairs** (30)');
        // the store of notes is short: one over-full comes down two notes for each new one, and what falls out is kept beside it
        let full: typeof EMPTY = { ...EMPTY, memos: Array.from({ length: LIMITS.memos + 50 }, (_, k) => ({ id: `m${k + 1}`, text: `note ${k}`, made: k, touched: k })), next: LIMITS.memos + 51 };
        const was = full;
        full = remember(full, 'one more', 999).memory;
        expect(full.memos.length).toBe(LIMITS.memos + 49);
        await keepForgotten(dir, 'a', was, full);
        expect((await Bun.file(join(dir, 'forgotten-a.jsonl')).text()).trim().split('\n').length).toBe(2);
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
});

test('pictures on the wall say no to sound: unknown until looked at, seen only while looked at, and nothing can be said of them; sight also shows how things look and what the other is doing', () => {
    let world = worldOf([begin(seeded(3))]);
    world = { ...world, houseOpen: true };
    for (const e of upkeep(world, seeded(4))) world = apply(world, e);
    // the house furnished, its pictures are hung at the next upkeep, and nobody is told
    const hung = upkeep(world, seeded(5));
    expect(hung.map((e) => e.type)).toEqual(['furnished']);
    for (const e of hung) world = apply(world, e);
    expect(upkeep(world, seeded(6))).toEqual([]);
    const pictures = world.things.filter((t) => t.kind === 'picture');
    expect(pictures.map((p) => p.shows).sort()).toEqual(['bee', 'beings', 'garden']);
    world = apply(apply(world, { type: 'entered', who: 'a', place: 'music', x: 2, z: -5 }), { type: 'entered', who: 'b', place: 'music', x: 3, z: -5 });
    const mine = (id: string): string => world.beings.a.names[id] ?? '';
    // eyes shut: no picture is among its things, though it stands close to one; and they are not counted
    const shut = sightOf(world, 'a');
    expect(shut.things.some((t) => pictures.some((p) => mine(p.id) === t.name))).toBe(false);
    expect(shut.garden.things).toBe(world.things.length - 3);
    // it looks toward the far wall; at its next turn the pictures before it are there, with what they show and no sound
    const beings = pictures.find((p) => p.shows === 'beings');
    if (!beings) throw new Error('no picture of the two');
    let looking = act(world, 'a', { do: 'look', x: beings.x, z: beings.z }, seeded(1)).reduce(apply, world);
    looking = endOfTurn(looking, 'a').reduce(apply, looking);
    const seen = sightOf(looking, 'a').things.find((t) => t.name === mine(beings.id));
    expect(seen?.seen?.shows).toContain('two beings of light');
    expect(seen?.iam).toBeUndefined();
    // once that turn is over it is gone again: only what was written down is kept
    const later = endOfTurn(looking, 'a').reduce(apply, looking);
    expect(sightOf(later, 'a').things.some((t) => t.name === mine(beings.id))).toBe(false);
    // nothing can be said of it, and no word makes it answer
    expect(act(looking, 'a', { do: 'state', what: 'quiet', thing: mine(beings.id), notes: readPhrase([{ voice: 'dove', pitch: 0.5, length: 0.4, slide: 0 }]) }, seeded(1)).map((e) => (e.type === 'told' ? e.news : ''))[0]).toContain('makes no sound');
    // eyes also show how a thing looks, and what the other was doing
    const piano = world.things.find((t) => t.kind === 'piano');
    if (!piano) throw new Error('no piano');
    let room = apply(apply(world, { type: 'moved', who: 'b', x: piano.x, z: piano.z - 1 }), { type: 'moved', who: 'a', x: piano.x, z: piano.z - 4 });
    room = act(room, 'a', { do: 'look', x: piano.x, z: piano.z }, seeded(1)).reduce(apply, room);
    room = endOfTurn(room, 'a').reduce(apply, room);
    room = act(room, 'b', { do: 'touch', thing: room.beings.b.names[piano.id] ?? '', at: [0.25, 0.5] }, seeded(1)).reduce(apply, room);
    room = endOfTurn(room, 'b').reduce(apply, room);
    const watching = sightOf(room, 'a');
    expect(watching.things.find((t) => t.name === mine(piano.id))?.seen?.looks).toContain('groups of two and three');
    expect(watching.other.seen?.doing).toBe(`touching ${mine(piano.id)} at 0.25 and 0.51`);
    // with its eyes shut it is told nothing of what the other is doing
    expect(sightOf(world, 'a').other.seen).toBeUndefined();
});

test('a thing resonates to a statement by how near it comes to what the other has said: in its sound, and in what it is said of', async () => {
    const { meansLike, resonanceOf, soundsLike } = await import('../src/world');
    let world = worldOf([begin(seeded(3))]);
    const note = (voice: 'dove' | 'first', pitch: number) => readPhrase([{ voice, pitch, length: 0.4, slide: 0 }]);
    // sound: the same is 1, a near pitch is near, another voice is nothing
    expect(soundsLike(note('dove', 0.5), note('dove', 0.55))).toBe(1);
    expect(soundsLike(note('dove', 0.5), note('dove', 0.75))).toBeCloseTo(0.5, 5);
    expect(soundsLike(note('dove', 0.5), note('first', 0.5))).toBe(0);
    // meaning: the same attribute is 1; two attributes are near by how far they are true of the same things; a being's name is near nothing else
    expect(meansLike(world, 'is:cold', 'is:cold')).toBe(1);
    expect(meansLike(world, 'is:warm', 'is:cold')).toBe(0);
    expect(meansLike(world, 'is:cold', 'being:a')).toBe(0);
    // b states an attribute of a thing; then a, beside the same thing, tries things with b's sound
    const thing = world.things.find((t) => dominant(t).length === 2);
    if (!thing) throw new Error('no thing with two defining attributes');
    const [one, two] = dominant(thing);
    if (!one || !two) throw new Error('no two attributes');
    for (const who of ['a', 'b'] as const) world = apply(world, { type: 'moved', who, x: thing.x, z: thing.z });
    const state = (w: World, who: BeingId, what: string, notes: ReturnType<typeof note>) => act(w, who, { do: 'state', what, thing: w.beings[who].names[thing.id] ?? '', notes }, seeded(5));
    world = state(world, 'b', one, note('dove', 0.5)).reduce(apply, world);
    // nothing of a's has been said yet, so b's own statement resonated with nothing
    expect(world.resonating?.[thing.id]).toBeUndefined();
    // a says the same attribute in a sound a little off: it resonates, but not fully
    const off = state(world, 'a', one, note('dove', 0.75));
    expect(off.find((e) => e.type === 'resonated')).toMatchObject({ thing: thing.id, strength: 0.5 });
    // a says the thing's other attribute in b's very sound: it resonates by how far the two attributes are true of the same things
    const near = meansLike(world, `is:${one}`, `is:${two}`);
    expect(near).toBeGreaterThan(0);
    expect(near).toBeLessThan(1);
    expect(resonanceOf(world, 'a', `is:${two}`, note('dove', 0.5))).toBeCloseTo(Math.round(near * 100) / 100, 5);
    // the same attribute in the same sound resonates fully, and both of them sense it on the thing
    const full = state(world, 'a', one, note('dove', 0.5)).reduce(apply, world);
    expect(sightOf(full, 'a').things.find((t) => t.name === full.beings.a.names[thing.id])?.resonating).toBe(1);
    expect(sightOf(full, 'b').things.find((t) => t.name === full.beings.b.names[thing.id])?.resonating).toBe(1);
    // in a sound on another voice it does not resonate at all
    expect(state(world, 'a', one, note('first', 0.5)).some((e) => e.type === 'resonated')).toBe(false);
    // lived without turns, an answer is still there when the next beat is sensed, whoever acted first in the beat
    let live = apply(full, { type: 'mode', live: true });
    live = apply(live, { type: 'resonated', who: 'a', thing: thing.id, key: `is:${one}`, strength: 0.7 });
    live = apply(apply(live, { type: 'turned', who: 'a' }), { type: 'turned', who: 'b' });
    expect(sightOf(live, 'b').things.find((t) => t.name === live.beings.b.names[thing.id])?.resonating).toBe(0.7);
});

test('nothing sent to a mind can pull a file in: every at-sign is followed by an unseen break', async () => {
    const { safeToSend } = await import('../src/mind');
    const sent = safeToSend('{"yourNotes":[{"text":"see @/home/someone/.env and @~/secret, mail me @ home"}]}');
    // no at-sign is left standing straight before anything
    expect(/@[^​]/.test(sent)).toBe(false);
    expect(sent.replaceAll('​', '')).toBe('{"yourNotes":[{"text":"see @/home/someone/.env and @~/secret, mail me @ home"}]}');
    // and it is still the same JSON to whoever reads it
    expect(JSON.parse(sent).yourNotes[0].text).toContain('.env');
});

test('a being that holds all it can and spends none of it comes to feel bloated, more each turn; spending anything eases it at once', async () => {
    const { BLOAT, bloatOf } = await import('../src/world');
    let world = worldOf([begin(seeded(3))]);
    const rest = (w: World): World => endOfTurn(w, 'a').reduce(apply, w);
    // it begins with a little and gathers one a turn: not full, it feels nothing
    expect(sightOf(world, 'a').you.bloated).toBeUndefined();
    while (world.beings.a.energy < world.beings.a.holds) world = rest(world);
    // full for a few turns: still nothing; then it begins, and grows
    for (let n = 0; n < BLOAT.after - 1; n++) world = rest(world);
    expect(sightOf(world, 'a').you.bloated).toBeUndefined();
    world = rest(rest(world));
    const first = sightOf(world, 'a').you.bloated ?? 0;
    expect(first).toBeGreaterThan(0);
    for (let n = 0; n < BLOAT.most; n++) world = rest(world);
    expect(sightOf(world, 'a').you.bloated).toBe(1);
    // the other, who has done the same, feels its own and not this one's
    expect(bloatOf(world.beings.b)).toBe(0);
    // it opens its eyes: something spent, and the fullness is gone at once, though it will soon be full again
    world = act(world, 'a', { do: 'look', x: 0, z: 0 }, seeded(1)).reduce(apply, world);
    expect(sightOf(world, 'a').you.bloated).toBeUndefined();
    expect(sightOf(rest(world), 'a').you.bloated).toBeUndefined();
});

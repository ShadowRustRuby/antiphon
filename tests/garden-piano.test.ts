// The garden's piano: the strings, the soundboard's bank of them and how overtones meet (src/piano/strings.ts, bank.ts,
// meeting.ts, shape.ts), which the beings touch and hear in the music room. The piano experiment's own page and what
// only it uses (measuring a recording, the air round the lid, MIDI files, written music, a pianist) are tested beside the experiment.
import { expect, test } from 'bun:test';
import { Bank, board } from '../src/piano/bank';
import { curve, meetings, roughness, type Sounding } from '../src/piano/meeting';
import { allStrings, idealHertz, KEYS, overtonesOf, pitchOf, retensioned, stringOf, struck, WOUND_TO } from '../src/piano/strings';

const RATE = 44100;
const sounding = (key: number, hardness = 0.55): Sounding[] => {
    const s = stringOf(key);
    const o = overtonesOf(s);
    const level = struck(s, o, hardness);
    return o.map((x, i) => ({ n: x.n, hertz: x.hertz, level: level[i] ?? 0 }));
};
const bank = (): Bank => new Bank(RATE, allStrings().map((s) => { const o = overtonesOf(s); return { key: s.key, hertz: o.map((x) => x.hertz), decay: o.map((x) => x.decay) }; }), board(8));
const blow = (key: number): number[] => struck(stringOf(key), overtonesOf(stringOf(key)), 0.55);
/** how much of one pitch is in a stretch of sound */
function strength(sound: Float32Array, hertz: number): number {
    let [re, im] = [0, 0];
    for (let i = 0; i < sound.length; i++) {
        re += (sound[i] ?? 0) * Math.cos((2 * Math.PI * hertz * i) / RATE);
        im += (sound[i] ?? 0) * Math.sin((2 * Math.PI * hertz * i) / RATE);
    }
    return Math.hypot(re, im) / sound.length;
}

test('every string gives its key\'s pitch from its length, weight and tension, with no table of pitches', () => {
    for (let key = 1; key <= KEYS; key++) {
        const s = stringOf(key);
        expect(Math.abs((overtonesOf(s)[0]?.hertz ?? 0) - pitchOf(key))).toBeLessThan(0.01);
        expect(s.tension).toBeGreaterThan(550);
        expect(s.tension).toBeLessThan(1450);
        expect(s.wrap > 0).toBe(key <= WOUND_TO);
    }
});

test('a slacker string sounds lower, by the square root of the tension', () => {
    const s = stringOf(49);
    expect(idealHertz(retensioned(s, -0.5)) / idealHertz(s)).toBeCloseTo(Math.sqrt(0.5), 6);
    expect(overtonesOf(retensioned(s, 0.02))[0]?.hertz ?? 0).toBeGreaterThan(440);
});

test('stiff steel makes each overtone a little sharper than a whole multiple, more so the higher it is', () => {
    const o = overtonesOf(stringOf(49));
    const sharp = (n: number): number => (o[n - 1]?.hertz ?? 0) / (n * (o[0]?.hertz ?? 1));
    expect(sharp(2)).toBeGreaterThan(1);
    expect(sharp(8)).toBeGreaterThan(sharp(2));
});

test('a hammer an eighth of the way along hardly wakes the eighth overtone', () => {
    const level = blow(37);
    expect(level[7] ?? 1).toBeLessThan(0.001);
    expect(level[6] ?? 0).toBeGreaterThan(0.01);
});

test('a fifth has overtones that nearly meet and beat slowly; a semitone has no strong ones that do', () => {
    const fifth = meetings(sounding(37), sounding(44));
    const lead = fifth.find((m) => m.a === 3 && m.b === 2);
    expect(lead?.kind).toBe('beating');
    expect(lead?.beats ?? 99).toBeLessThan(2);
    expect(meetings(sounding(37), sounding(38)).some((m) => m.weight > 0.05 && m.beats < 10)).toBe(false);
    expect(roughness(sounding(37), sounding(38))).toBeGreaterThan(2 * roughness(sounding(37), sounding(44)));
});

test('the sweet intervals fall out as valleys: the fifth and the octave are each smoother than the notes either side', () => {
    const line = curve(sounding(37));
    const at = (cents: number): number => line.find((p) => p.cents === cents)?.rough ?? NaN;
    expect(at(700)).toBeLessThan(at(600));
    expect(at(700)).toBeLessThan(at(800));
    expect(at(1200)).toBeLessThan(at(1100));
    expect(at(1200)).toBeLessThan(at(1300));
    expect(at(0)).toBeLessThan(at(100));
});

test('a struck string sounds its own pitch and not its neighbour\'s', () => {
    const b = bank();
    b.strike(48, blow(49));
    const sound = new Float32Array(RATE / 2);
    b.process(sound);
    expect(strength(sound, 440)).toBeGreaterThan(20 * strength(sound, pitchOf(50)));
});

test('a free string rings in sympathy when another sounds one of its overtones, and hardly at all otherwise', () => {
    const answer = (other: number): number => {
        const b = bank();
        b.strike(other - 1, []);
        b.strike(24, blow(25));
        b.process(new Float32Array(RATE * 2));
        return b.levels()[other - 1] ?? 0;
    };
    expect(answer(37)).toBeGreaterThan(30 * answer(38));
});

test('a damper stops a string once its key is let go, unless the pedal holds the dampers off', () => {
    const left = (pedal: boolean): number => {
        const b = bank();
        b.setPedal(pedal);
        b.strike(48, blow(49));
        b.process(new Float32Array(RATE / 10));
        b.release(48);
        b.process(new Float32Array(RATE / 2));
        return b.levels()[48] ?? 0;
    };
    expect(left(false)).toBeLessThan(0.001);
    expect(left(true)).toBeGreaterThan(0.3);
});

test('the whole piano with every damper off is worked out faster than it sounds', () => {
    const b = bank();
    b.setPedal(true);
    b.strike(24, blow(25));
    const began = performance.now();
    b.process(new Float32Array(RATE));
    expect(performance.now() - began).toBeLessThan(700);
});

test('two strings of one note a hair apart drift out of step and back: the note swells and fades by itself', () => {
    const ring = (apart: number): number[] => {
        const o = overtonesOf(stringOf(49)).slice(0, 1);
        const wire = (hertz: number) => ({ key: 49, hertz: [hertz], decay: [0.01] });
        const b = new Bank(RATE, [wire(440), wire(440 + apart)], board(8));
        b.strike(0, [0.4]);
        b.strike(1, [0.4]);
        expect(o.length).toBe(1);
        // how loud each tenth of a second is
        return Array.from({ length: 10 }, () => { const s = new Float32Array(RATE / 10); b.process(s); return Math.sqrt(s.reduce((sum, v) => sum + v * v, 0) / s.length); });
    };
    const [alike, astray] = [ring(0), ring(2)];
    expect(Math.max(...alike) / Math.min(...alike)).toBeLessThan(1.5);
    // two hertz apart: out of step a quarter of a second in, back in step at half a second
    expect(Math.max(...astray) / Math.min(...astray)).toBeGreaterThan(3);
});

test('the real grand\'s measurements are credited, and a key between two measured ones is a blend of the two', async () => {
    const { realLevel, CREDIT } = await import('../src/piano/shape');
    expect(CREDIT).toContain('Alexander Holm');
    expect(realLevel(43, 2)).toBeLessThan(Math.max(realLevel(40, 2), realLevel(49, 2)) + 0.01);
    expect(realLevel(43, 2)).toBeGreaterThan(Math.min(realLevel(40, 2), realLevel(49, 2)) - 0.01);
});

test('an echo half a wave late cancels a tone and one a whole wave late doubles it: worked out, not decided', () => {
    const loud = (hertz: number, echo: boolean): number => {
        const b = new Bank(RATE, [{ key: 49, hertz: [hertz], decay: [0.01] }], board(8));
        // one place, the sound arriving straight and again 50 samples late, as strong
        if (echo) b.setAir(Array.from({ length: 8 }, () => [{ late: 0, strength: 1, dulled: false }, { late: 50, strength: 1, dulled: false }]));
        b.setShaped(true);
        b.strike(0, [0.3]);
        const sound = new Float32Array(RATE / 2);
        b.process(sound);
        return strength(sound.subarray(RATE / 4), hertz);
    };
    const half = RATE / 100;
    expect(loud(half, true)).toBeLessThan(0.1 * loud(half, false));
    expect(loud(2 * half, true)).toBeGreaterThan(1.8 * loud(2 * half, false));
});


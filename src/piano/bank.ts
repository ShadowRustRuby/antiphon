// The piano sounding, a sample at a time (Phil, 9 December 2026: "the calculation within the chamber when a second
// note plays"). Every overtone of every string is its own small ringing thing, and so is every resonance of the
// soundboard. They are joined the way a piano joins them: each string pulls on the bridge; the bridge shakes the
// soundboard; and the soundboard, moving, shakes every string whose damper is off it. So a string that was never
// struck starts to ring when another string sounds one of its overtones (sympathetic ringing), and a string gives up
// its sound faster for being tied to the board. What is heard is the soundboard moving, with the strings' own pull on
// the bridge added for the high sounds the board's worked-out resonances do not reach.
//
// Simplified, and said so: the soundboard is a flat ribbed plate held at its edges (board below), the bridge is felt
// at a few places along it and not at every string, and a hammer blow sets the overtones going at once and not over
// the thousandths of a second a felt hammer takes.
import { DAMPERS_TO } from './strings';

/** how the browser names the sound engine (engine.ts) */
export const ENGINE = 'antiphon-piano';

export interface StringSound {
    readonly key: number;
    /** a note's first string answers other strings in sympathy; its second and third are worked out only once struck */
    readonly lead?: boolean;
    readonly hertz: readonly number[];
    /** how fast each overtone dies with the damper off, per second */
    readonly decay: readonly number[];
    /** how much of each overtone the listener hears once the sound is shaped by a real piano's measured body (body.ts) */
    readonly heard?: readonly number[];
}

export interface Board {
    readonly hertz: readonly number[];
    readonly decay: readonly number[];
    /** how much each resonance moves at each place on the bridge, -1 to 1: one row for each resonance */
    readonly moves: readonly (readonly number[])[];
    /** how much of each resonance reaches the listener, -1 to 1 */
    readonly heard: readonly number[];
}

/** one way the sound from a place on the bridge reaches the ear (worked out by the piano experiment from the lid and the room): how many samples late, how strong, and whether dulled */
export interface Tap { readonly late: number; readonly strength: number; readonly dulled: boolean }
/** the longest an echo may lag, in samples (a power of two) */
const ECHO = 4096;

export const MIX = {
    /** how strongly the moving board shakes a free string, per second */
    sympathy: 0.3,
    /** how much the bridge gives under a string's own pull, beside what the board's resonances add */
    bridge: 0.5,
    /** how much of a pull is felt all along the bridge, beside where it lands */
    along: 0.4,
    /** a string that was not struck is worked out only in its lowest overtones: the ones that ring loudest in sympathy */
    // (five, not eight, since 11 December 2026: with the pedal down every string is free, and eight to each was more than the engine could keep up with beside the notes being played)
    unstruck: 5,
    /** below this a string's ringing counts as stopped, and below the second as a whisper (both as the sum of its overtones' strengths squared: a ten-thousandth and a thousandth of a full blow) */
    stopped: 1e-8,
    whisper: 1e-6,
    /** the most overtones worked out at once, across every string: what the engine can do in about a quarter of the time the sound takes */
    most: 1000,
    board: 0.5,
    /** what the listener hears: the strings' pull on the bridge, the board's resonances, and the knock of the hammer */
    direct: 0.5,
    boardOut: 0.6,
    /** shaped by a real piano's body, the strings are heard through that and the worked-out board adds only its knock and a little ring */
    shapedDirect: 1,
    shapedBoard: 0.15,
    /** sound that has bent round the case keeps only what lies below about this pitch, hertz */
    dulledBelow: 900,
    knock: 0.012,
    /** a damper stops a string in about a twentieth of a second */
    damped: 22,
    // (it was 0.28, and a full chord pressed against the ceiling: measured at 0.98 of full scale in every piece)
    out: 0.09,
} as const;

/** the soundboard as a ribbed spruce plate held at its edges, its lowest resonance set near 50 hertz as on real boards */
export function board(places: number, most = 120, upTo = 3000): Board {
    const [a, b] = [1.4, 1.0];
    const [along, across, twist] = [470, 600, 265];
    const raw = (m: number, n: number): number => Math.sqrt((along * m ** 4) / a ** 4 + (2 * twist * m * m * n * n) / (a * a * b * b) + (across * n ** 4) / b ** 4);
    const scale = 50 / raw(1, 1);
    const all: { m: number; n: number; hertz: number }[] = [];
    for (let m = 1; m <= 16; m++) for (let n = 1; n <= 16; n++) all.push({ m, n, hertz: raw(m, n) * scale });
    const kept = all.filter((r) => r.hertz < upTo).sort((p, q) => p.hertz - q.hertz).slice(0, most);
    const shape = (r: { m: number; n: number }, x: number, y: number): number => Math.sin(r.m * Math.PI * x) * Math.sin(r.n * Math.PI * y);
    // the bridge runs in a long curve from the bass corner to the treble
    const bridge = Array.from({ length: places }, (_, z) => {
        const u = places > 1 ? z / (places - 1) : 0.5;
        return [0.12 + 0.76 * u, 0.62 - 0.3 * u + 0.12 * Math.sin(Math.PI * u)] as const;
    });
    return {
        hertz: kept.map((r) => r.hertz),
        decay: kept.map((r) => (Math.PI * r.hertz) / 35),
        moves: kept.map((r) => bridge.map(([x, y]) => shape(r, x, y))),
        heard: kept.map((r) => shape(r, 0.37, 0.61)),
    };
}

export class Bank {
    private readonly first: Int32Array;
    private readonly count: Int32Array;
    /** how many of a string's overtones are being worked out now */
    private readonly used: Int32Array;
    private readonly place: Int32Array;
    private readonly re: Float64Array;
    private readonly im: Float64Array;
    private readonly cos: Float64Array;
    private readonly sin: Float64Array;
    /** what is left of each overtone after one sample, as things stand (damper on or off) */
    private readonly keep: Float64Array;
    private readonly keepFree: Float64Array;
    private readonly keepDamped: number;
    /** how much of each overtone reaches the listener as things stand, and how much when shaped by the measured body */
    private readonly hear: Float64Array;
    private readonly hearShaped: Float64Array;
    private shaped = false;
    private readonly held: Uint8Array;
    private readonly free: Uint8Array;
    private readonly awake: Uint8Array;
    private pedal = false;

    private readonly modes: number;
    private readonly places: number;
    private readonly bRe: Float64Array;
    private readonly bIm: Float64Array;
    private readonly bCos: Float64Array;
    private readonly bSin: Float64Array;
    private readonly bGain: Float64Array;
    private readonly bMoves: Float64Array;
    private readonly bHeard: Float64Array;
    private readonly pull: Float64Array;
    private readonly shake: Float64Array;
    private readonly shakeNext: Float64Array;
    private sinceRest = 0;
    /** how many housekeepings in a row have found nothing sounding: after a few, nothing is worked out until a key is struck */
    private quiet = 0;
    /** kept for the housekeeping to write in: each string's ringing, or -1 where it is asleep or its key is held */
    private energyNow = new Float64Array(0);
    /** what each place on the bridge sends toward the listener, this sample */
    private readonly voice: Float64Array;
    /** the air between the soundboard and the ear: each place's recent sound, and the ways it arrives; none when the case is left out */
    private readonly past: Float64Array;
    private pastAt = 0;
    private air: { place: Int32Array; late: Int32Array; strength: Float64Array; dulled: Uint8Array } | null = null;
    private dull = 0;

    constructor(private readonly rate: number, private readonly strings: readonly StringSound[], soundboard: Board) {
        const n = strings.length;
        this.places = soundboard.moves[0]?.length ?? 1;
        this.first = new Int32Array(n);
        this.count = new Int32Array(n);
        this.used = new Int32Array(n);
        this.place = new Int32Array(n);
        let total = 0;
        strings.forEach((s, i) => {
            this.first[i] = total;
            this.count[i] = s.hertz.length;
            this.used[i] = Math.min(MIX.unstruck, s.hertz.length);
            this.place[i] = Math.round((i / Math.max(1, n - 1)) * (this.places - 1));
            total += s.hertz.length;
        });
        this.re = new Float64Array(total);
        this.im = new Float64Array(total);
        this.cos = new Float64Array(total);
        this.sin = new Float64Array(total);
        this.keep = new Float64Array(total);
        this.keepFree = new Float64Array(total);
        this.keepDamped = Math.exp(-MIX.damped / rate);
        this.energyNow = new Float64Array(n);
        this.hear = new Float64Array(total).fill(1);
        this.hearShaped = new Float64Array(total).fill(1);
        this.held = new Uint8Array(n);
        this.free = new Uint8Array(n);
        this.awake = new Uint8Array(n);
        strings.forEach((s, i) => {
            this.tune(i, s.hertz);
            s.decay.forEach((d, p) => { this.keepFree[(this.first[i] ?? 0) + p] = Math.exp(-d / rate); });
            (s.heard ?? []).forEach((h, p) => { this.hearShaped[(this.first[i] ?? 0) + p] = h; });
            this.dampers(i);
        });

        this.modes = soundboard.hertz.length;
        this.bRe = new Float64Array(this.modes);
        this.bIm = new Float64Array(this.modes);
        this.bCos = new Float64Array(this.modes);
        this.bSin = new Float64Array(this.modes);
        this.bGain = new Float64Array(this.modes);
        this.bMoves = new Float64Array(this.modes * this.places);
        this.bHeard = Float64Array.from(soundboard.heard);
        soundboard.hertz.forEach((hertz, m) => {
            const left = Math.exp(-(soundboard.decay[m] ?? 0) / rate);
            const turn = (2 * Math.PI * hertz) / rate;
            this.bCos[m] = left * Math.cos(turn);
            this.bSin[m] = left * Math.sin(turn);
            // so that a resonance answers a steady push at its own pitch about one for one
            this.bGain[m] = 1 - left;
            (soundboard.moves[m] ?? []).forEach((v, z) => { this.bMoves[m * this.places + z] = v; });
        });
        this.pull = new Float64Array(this.places);
        this.shake = new Float64Array(this.places);
        this.shakeNext = new Float64Array(this.places);
        this.voice = new Float64Array(this.places);
        this.past = new Float64Array(this.places * ECHO);
    }

    /** a string's overtones moved to new pitches: its tuning pin has been turned */
    tune(index: number, hertz: readonly number[]): void {
        const from = this.first[index] ?? 0;
        for (let p = 0; p < (this.count[index] ?? 0); p++) {
            const turn = (2 * Math.PI * (hertz[p] ?? 0)) / this.rate;
            this.cos[from + p] = Math.cos(turn);
            this.sin[from + p] = Math.sin(turn);
        }
    }

    /** whether the sound is shaped by the real piano's measured body, or left as the worked-out board alone gives it */
    setShaped(on: boolean): void {
        this.shaped = on;
        if (on) this.hear.set(this.hearShaped);
        else this.hear.fill(1);
    }

    /** the case and its lid put between the soundboard and the ear: for each place on the bridge, the ways its sound arrives; null leaves the case out */
    setAir(taps: readonly (readonly Tap[])[] | null): void {
        this.past.fill(0);
        this.dull = 0;
        if (!taps) { this.air = null; return; }
        const flat = taps.flatMap((list, place) => list.map((tap) => ({ place, ...tap }))).filter((tap) => tap.place < this.places && tap.late >= 0 && tap.late < ECHO);
        this.air = { place: Int32Array.from(flat.map((t) => t.place)), late: Int32Array.from(flat.map((t) => Math.round(t.late))), strength: Float64Array.from(flat.map((t) => t.strength)), dulled: Uint8Array.from(flat.map((t) => (t.dulled ? 1 : 0))) };
    }

    /** sets a string's damper where the key and the pedal leave it */
    private dampers(index: number): void {
        const free = (this.strings[index]?.key ?? 0) > DAMPERS_TO || this.held[index] === 1 || this.pedal;
        this.free[index] = free ? 1 : 0;
        if (free && this.strings[index]?.lead !== false) this.awake[index] = 1;
        const from = this.first[index] ?? 0;
        for (let p = 0; p < (this.count[index] ?? 0); p++) this.keep[from + p] = free ? (this.keepFree[from + p] ?? 0) : this.keepDamped;
    }

    /** a key goes down: its damper lifts and the hammer sets each overtone going by so much */
    strike(index: number, levels: readonly number[]): void {
        this.quiet = 0;
        this.held[index] = 1;
        this.used[index] = this.count[index] ?? 0;
        this.dampers(index);
        this.awake[index] = 1;
        const from = this.first[index] ?? 0;
        let blow = 0;
        for (let p = 0; p < (this.count[index] ?? 0); p++) {
            this.im[from + p] = (this.im[from + p] ?? 0) - (levels[p] ?? 0);
            blow = Math.max(blow, levels[p] ?? 0);
        }
        // the blow knocks the board itself, where this string crosses the bridge
        const z = this.place[index] ?? 0;
        for (let m = 0; m < this.modes; m++) this.bIm[m] = (this.bIm[m] ?? 0) - MIX.knock * blow * (this.bMoves[m * this.places + z] ?? 0);
    }

    /** a key comes up: its damper falls, unless the pedal holds it off */
    release(index: number): void {
        this.held[index] = 0;
        this.dampers(index);
    }

    /** the sustaining pedal: down, it lifts every damper */
    setPedal(down: boolean): void {
        this.pedal = down;
        for (let i = 0; i < this.strings.length; i++) this.dampers(i);
    }

    /** how strongly each string is ringing now */
    levels(): Float32Array {
        const out = new Float32Array(this.strings.length);
        for (let i = 0; i < out.length; i++) {
            const from = this.first[i] ?? 0;
            let sum = 0;
            for (let p = from; p < from + (this.count[i] ?? 0); p++) sum += (this.re[p] ?? 0) ** 2 + (this.im[p] ?? 0) ** 2;
            out[i] = Math.sqrt(sum);
        }
        return out;
    }

    /**
     * the engine's housekeeping, done twenty times a second, so that it is never asked for more work than it can do
     * in the time the sound takes to play (Phil, 11 December 2026, playing Clair de Lune: "the sound definitely
     * crashed". It was being asked for seven tenths of all the time there was, with nothing in hand):
     *   - a damped string that has all but stopped is left alone until it is struck or freed again;
     *   - a string held free by the pedal that has rung down to a whisper goes back to its few lowest overtones;
     *   - if there is still more ringing than the engine can keep up with, the quietest strings whose keys are not
     *     held are stopped first, as a real instrument's sound is lost under louder notes;
     *   - and when nothing at all is sounding, nothing is worked out until a key is next struck.
     */
    private rest(): void {
        const n = this.strings.length;
        let working = 0;
        let anything = false;
        const energy = this.energyNow;
        for (let i = 0; i < n; i++) {
            energy[i] = -1;
            if (this.awake[i] === 0) continue;
            const from = this.first[i] ?? 0;
            const count = this.count[i] ?? 0;
            let sum = 0;
            for (let p = from; p < from + count; p++) sum += (this.re[p] ?? 0) ** 2 + (this.im[p] ?? 0) ** 2;
            const few = Math.min(MIX.unstruck, count);
            const heldFree = this.free[i] === 1 && this.strings[i]?.lead !== false;
            if (!heldFree && sum < MIX.stopped) {
                this.re.fill(0, from, from + count);
                this.im.fill(0, from, from + count);
                this.awake[i] = 0;
                this.used[i] = few;
                continue;
            }
            if (heldFree && this.held[i] === 0 && (this.used[i] ?? 0) > few && sum < MIX.whisper) {
                this.re.fill(0, from + few, from + count);
                this.im.fill(0, from + few, from + count);
                this.used[i] = few;
            }
            if (sum > MIX.stopped) anything = true;
            working += this.used[i] ?? 0;
            if (this.held[i] === 0) energy[i] = sum;
        }
        // (only when there is too much: the quietest string not held is found and stopped, again and again, until there is not)
        while (working > MIX.most) {
            let index = -1;
            for (let i = 0; i < n; i++) if ((energy[i] ?? -1) >= 0 && (index < 0 || (energy[i] ?? 0) < (energy[index] ?? 0))) index = i;
            if (index < 0) break;
            energy[index] = -1;
            {
                const from = this.first[index] ?? 0;
                const count = this.count[index] ?? 0;
                const few = Math.min(MIX.unstruck, count);
                const heldFree = this.free[index] === 1 && this.strings[index]?.lead !== false;
                const keep = heldFree ? few : 0;
                working -= (this.used[index] ?? 0) - keep;
                this.re.fill(0, from + keep, from + count);
                this.im.fill(0, from + keep, from + count);
                this.used[index] = few;
                if (!heldFree) this.awake[index] = 0;
            }
        }
        // the board itself may still be ringing after the strings have stopped
        if (!anything) for (let m = 0; m < this.modes; m++) if ((this.bRe[m] ?? 0) ** 2 + (this.bIm[m] ?? 0) ** 2 > MIX.stopped) { anything = true; break; }
        this.quiet = anything ? 0 : this.quiet + 1;
    }

    /** the next stretch of sound */
    process(out: Float32Array): void {
        // nothing sounding: silence, and no work
        if (this.quiet > 6 && !this.pedal) {
            out.fill(0);
            return;
        }
        const [direct, boardOut] = this.shaped ? [MIX.shapedDirect, MIX.shapedBoard] : [MIX.direct, MIX.boardOut];
        const { voice, past, air } = this;
        const dulling = 1 - Math.exp((-2 * Math.PI * MIX.dulledBelow) / this.rate);
        const { re, im, cos, sin, keep, hear, first, used, place, awake, pull, shake, shakeNext, places, modes, bRe, bIm, bCos, bSin, bGain, bMoves, bHeard } = this;
        const middle = places >> 1;
        const nudge = MIX.sympathy / this.rate;
        const strings = this.strings.length;
        for (let i = 0; i < out.length; i++) {
            pull.fill(0);
            let all = 0;
            voice.fill(0);
            for (let s = 0; s < strings; s++) {
                if (awake[s] === 0) continue;
                const z = place[s] ?? 0;
                // the board's movement at the bridge works against the string: that is how a string loses its sound to it
                const push = -nudge * (shake[z] ?? 0);
                const from = first[s] ?? 0;
                const to = from + (used[s] ?? 0);
                let sum = 0;
                let sounded = 0;
                for (let p = from; p < to; p++) {
                    const r = re[p] ?? 0;
                    const q = im[p] ?? 0;
                    const c = cos[p] ?? 0;
                    const n = sin[p] ?? 0;
                    const k = keep[p] ?? 0;
                    const next = k * (r * c - q * n) + push;
                    re[p] = next;
                    im[p] = k * (r * n + q * c);
                    sum += next;
                    sounded += (hear[p] ?? 0) * next;
                }
                pull[z] = (pull[z] ?? 0) + sum;
                voice[z] = (voice[z] ?? 0) + direct * sounded;
                all += sum;
            }
            shakeNext.fill(0);
            let heard = 0;
            for (let m = 0; m < modes; m++) {
                const row = m * places;
                let force = 0;
                for (let z = 0; z < places; z++) force += (bMoves[row + z] ?? 0) * (pull[z] ?? 0);
                const r = bRe[m] ?? 0;
                const q = bIm[m] ?? 0;
                const next = r * (bCos[m] ?? 0) - q * (bSin[m] ?? 0) + (bGain[m] ?? 0) * force;
                bRe[m] = next;
                bIm[m] = r * (bSin[m] ?? 0) + q * (bCos[m] ?? 0);
                for (let z = 0; z < places; z++) shakeNext[z] = (shakeNext[z] ?? 0) + (bMoves[row + z] ?? 0) * next;
                heard += (bHeard[m] ?? 0) * next;
            }
            // the bridge is one long stiff bar: a pull anywhere on it is felt most where it lands and a little all along it
            for (let z = 0; z < places; z++) shake[z] = MIX.board * (shakeNext[z] ?? 0) + MIX.bridge * ((pull[z] ?? 0) + MIX.along * all);
            // the worked-out board's own ring and knock leave from the middle of the bridge
            voice[middle] = (voice[middle] ?? 0) + boardOut * heard;
            let ear = 0;
            if (!air) for (let z = 0; z < places; z++) ear += voice[z] ?? 0;
            else {
                // each place's sound is kept a moment, and every way it reaches the ear is added in at its own lateness
                const now = this.pastAt;
                for (let z = 0; z < places; z++) past[z * ECHO + now] = voice[z] ?? 0;
                let dulled = 0;
                for (let t = 0; t < air.late.length; t++) {
                    const was = (past[(air.place[t] ?? 0) * ECHO + ((now - (air.late[t] ?? 0)) & (ECHO - 1))] ?? 0) * (air.strength[t] ?? 0);
                    if (air.dulled[t] === 1) dulled += was;
                    else ear += was;
                }
                this.dull += dulling * (dulled - this.dull);
                ear += this.dull;
                this.pastAt = (now + 1) & (ECHO - 1);
            }
            out[i] = Math.tanh(MIX.out * ear);
        }
        this.sinceRest += out.length;
        if (this.sinceRest > this.rate / 20) {
            this.sinceRest = 0;
            this.rest();
        }
    }
}

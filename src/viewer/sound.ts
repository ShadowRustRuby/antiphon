// The three voices made audible for whoever is watching. The beings never hear this: they are given a description of
// each note (hearing.ts). The dove coos soft and round with a slow swell and a little waver; the two songbird voices
// are clean whistles, the second a shade brighter. A note's pitch is its frequency in its voice's reach, and it slides
// as it sounds (voice.ts).
import { ENGINE } from '../piano/bank';
import { pianoSetup, releaseOf, strikeOf } from '../piano/setup';
import { hertz, hertzAtEnd, type VoiceName } from '../voice';

export interface Sounded {
    readonly voice: VoiceName;
    readonly pitch: number;
    readonly length: number;
    readonly slide: number;
}

/** the gap left between one note and the next, seconds */
export const GAP = 0.06;

/** the garden's four recordings, and how loud each is against the others */
const GARDEN_SOUNDS = [['garden-1.ogg', 0.5], ['garden-2.ogg', 0.5], ['fountain.ogg', 0.35], ['hive.ogg', 0.2]] as const;

export class Voices {
    private readonly ctx = new AudioContext();
    private readonly out = this.ctx.createGain();
    private readonly garden = this.ctx.createGain();
    private gardenBegun = false;
    /** the piano's own sound engine (piano/engine.ts), made the first time a being touches the piano */
    private pianoNode: Promise<AudioWorkletNode | null> | null = null;
    /** everything on its way to the watcher's ears passes through here, so the page can show that sound is coming out */
    private readonly ear = this.ctx.createAnalyser();
    private readonly heard = new Float32Array(1024);

    constructor() {
        this.garden.gain.value = 0.2;
        this.out.gain.value = 0.5;
        this.ear.fftSize = 1024;
        this.out.connect(this.ear);
        this.garden.connect(this.ear);
        this.ear.connect(this.ctx.destination);
    }

    /** whether sound can come out yet (a browser holds it back until the watcher has pressed something), and how loud it is now, 0 to 1 */
    state(): { awake: boolean; level: number } {
        this.ear.getFloatTimeDomainData(this.heard);
        let sum = 0;
        for (const v of this.heard) sum += v * v;
        return { awake: this.ctx.state === 'running', level: Math.min(1, Math.sqrt(sum / this.heard.length) * 4) };
    }

    /** sound may only start after the watcher has pressed something; the garden's own sounds begin then too */
    wake(): void {
        void this.ctx.resume();
        if (this.gardenBegun) return;
        this.gardenBegun = true;
        for (const [file, share] of GARDEN_SOUNDS) {
            void fetch(`sound/${file}`).then((got) => got.arrayBuffer()).then((bytes) => this.ctx.decodeAudioData(bytes)).then((sound) => {
                const loop = this.ctx.createBufferSource();
                loop.buffer = sound;
                loop.loop = true;
                const level = this.ctx.createGain();
                level.gain.value = share;
                loop.connect(level).connect(this.garden);
                loop.start();
            }).catch(() => undefined);
        }
    }

    /**
     * the piano sounded for the watcher: these strings (1 the lowest) struck so hard, so many seconds from now, and let
     * go a few seconds after. It is the same worked-out piano as on its own page
     */
    piano(keys: readonly number[], after: number, hardness = 0.5, held = 3): void {
        this.pianoNode ??= this.ctx.audioWorklet.addModule('piano-engine.js').then(() => {
            const node = new AudioWorkletNode(this.ctx, ENGINE, { numberOfInputs: 0, outputChannelCount: [1], processorOptions: pianoSetup() });
            node.port.postMessage({ type: 'shape', on: true });
            node.connect(this.out);
            return node;
        }).catch(() => null);
        void this.pianoNode.then((node) => {
            if (!node) return;
            setTimeout(() => { for (const key of keys) for (const message of strikeOf(key, hardness)) node.port.postMessage(message); }, after * 1000);
            setTimeout(() => { for (const key of keys) for (const message of releaseOf(key)) node.port.postMessage(message); }, (after + held) * 1000);
        });
    }

    /** all sound held while the page cannot be seen (the story page, when its tab is hidden); `wake` lets it out again */
    sleep(): void {
        void this.ctx.suspend();
    }

    /** how loud the garden's own sounds are for the watcher (the beings' is another matter: world.ts, AMBIENT) */
    gardenLoudness(level: number): void {
        this.garden.gain.value = Math.min(1, Math.max(0, level));
    }

    loudness(level: number): void {
        this.out.gain.value = Math.min(1, Math.max(0, level));
    }

    /** a phrase sounded from now, a little to one side; says when each note starts (seconds from now) and how long it all is */
    sing(phrase: readonly Sounded[], side: number): { starts: number[]; seconds: number } {
        const pan = this.ctx.createStereoPanner();
        pan.pan.value = side;
        pan.connect(this.out);
        const starts: number[] = [];
        let at = 0.05;
        for (const note of phrase) {
            starts.push(at);
            this.note(note, this.ctx.currentTime + at, pan);
            at += note.length + GAP;
        }
        return { starts, seconds: at };
    }

    private note(note: Sounded, when: number, to: AudioNode): void {
        const dove = note.voice === 'dove';
        const [from, end] = [hertz(note.voice, note.pitch), hertzAtEnd(note.voice, note.pitch, note.slide)];
        const gain = this.ctx.createGain();
        const [attack, release] = dove ? [0.09, 0.14] : [0.015, 0.05];
        const peak = dove ? 0.5 : 0.22;
        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(peak, when + Math.min(attack, note.length / 2));
        gain.gain.setValueAtTime(peak, when + Math.max(attack, note.length - release));
        gain.gain.linearRampToValueAtTime(0, when + note.length);
        gain.connect(to);
        // the tone itself, and a quieter overtone that gives each voice its colour
        for (const [times, share, shape] of dove ? ([[1, 1, 'sine'], [2, 0.18, 'sine'], [3, 0.05, 'sine']] as const) : note.voice === 'first' ? ([[1, 1, 'sine'], [2, 0.06, 'sine']] as const) : ([[1, 1, 'sine'], [2, 0.14, 'triangle']] as const)) {
            const tone = this.ctx.createOscillator();
            tone.type = shape;
            tone.frequency.setValueAtTime(from * times, when);
            tone.frequency.exponentialRampToValueAtTime(Math.max(20, end * times), when + note.length);
            const part = this.ctx.createGain();
            part.gain.value = share;
            if (dove) {
                // the coo's waver
                const waver = this.ctx.createOscillator();
                waver.frequency.value = 5.5;
                const depth = this.ctx.createGain();
                depth.gain.value = from * times * 0.006;
                waver.connect(depth).connect(tone.frequency);
                waver.start(when);
                waver.stop(when + note.length + 0.05);
            }
            tone.connect(part).connect(gain);
            tone.start(when);
            tone.stop(when + note.length + 0.05);
        }
    }
}

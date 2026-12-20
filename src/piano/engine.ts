// The piano's sound engine as the browser runs it: off the page's own thread, a small stretch of sound at a time
// (bank.ts does the working out). The page tells it what the hands and the foot do; it tells the page, a couple of
// dozen times a second, how strongly each string is ringing.
import { Bank, ENGINE, type Board, type StringSound, type Tap } from './bank';

// A strike, a release or the pedal may be given a time (`when`, in the sound clock's seconds): it is then done at that
// moment to within a few thousandths of a second, however busy the page is. That is what lets a piece of music be
// played in time (by the piano experiment, which reads MIDI files). `hush` lets every key go, lifts the pedal and forgets anything still waiting its time.
export type ToEngine =
    | { readonly type: 'strike'; readonly index: number; readonly levels: readonly number[]; readonly when?: number }
    | { readonly type: 'release'; readonly index: number; readonly when?: number }
    | { readonly type: 'pedal'; readonly down: boolean; readonly when?: number }
    | { readonly type: 'hush' }
    | { readonly type: 'shape'; readonly on: boolean }
    | { readonly type: 'air'; readonly taps: readonly (readonly Tap[])[] | null }
    | { readonly type: 'tune'; readonly index: number; readonly hertz: readonly number[] };

export interface EngineSetup {
    readonly strings: readonly StringSound[];
    readonly board: Board;
}

interface Port {
    onmessage: ((e: { data: ToEngine }) => void) | null;
    postMessage(message: Float32Array): void;
}
declare const sampleRate: number;
declare const currentTime: number;
declare function registerProcessor(name: string, maker: new (options: { processorOptions: EngineSetup }) => unknown): void;
declare class AudioWorkletProcessor {
    readonly port: Port;
}

class PianoEngine extends AudioWorkletProcessor {
    private readonly bank: Bank;
    private sinceTold = 0;
    /** what is waiting its time, soonest first; and which strings are down, so that a hush can let them all go */
    private waiting: (ToEngine & { readonly when: number })[] = [];
    private readonly down = new Set<number>();

    constructor(options: { processorOptions: EngineSetup }) {
        super();
        this.bank = new Bank(sampleRate, options.processorOptions.strings, options.processorOptions.board);
        this.port.onmessage = ({ data }) => {
            if ((data.type === 'strike' || data.type === 'release' || data.type === 'pedal') && data.when !== undefined && data.when > currentTime) {
                const timed = { ...data, when: data.when };
                const at = this.waiting.findIndex((w) => w.when > timed.when);
                this.waiting.splice(at < 0 ? this.waiting.length : at, 0, timed);
            } else this.act(data);
        };
    }

    private act(data: ToEngine): void {
        if (data.type === 'strike') { this.down.add(data.index); this.bank.strike(data.index, data.levels); }
        else if (data.type === 'release') { this.down.delete(data.index); this.bank.release(data.index); }
        else if (data.type === 'pedal') this.bank.setPedal(data.down);
        else if (data.type === 'shape') this.bank.setShaped(data.on);
        else if (data.type === 'air') this.bank.setAir(data.taps);
        else if (data.type === 'hush') {
            this.waiting = [];
            for (const index of this.down) this.bank.release(index);
            this.down.clear();
            this.bank.setPedal(false);
        } else this.bank.tune(data.index, data.hertz);
    }

    process(_inputs: Float32Array[][], outputs: Float32Array[][]): boolean {
        const out = outputs[0]?.[0];
        if (!out) return true;
        // whatever has come to its time is done before this stretch of sound is worked out
        const until = currentTime + out.length / sampleRate;
        while (this.waiting[0] && this.waiting[0].when <= until) { const next = this.waiting.shift(); if (next) this.act(next); }
        this.bank.process(out);
        this.sinceTold += out.length;
        if (this.sinceTold >= sampleRate / 25) {
            this.sinceTold = 0;
            this.port.postMessage(this.bank.levels());
        }
        return true;
    }
}

registerProcessor(ENGINE, PianoEngine);

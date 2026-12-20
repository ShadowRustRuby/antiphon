// The garden's own sounds, turned into something a being can be given (Phil, 6 December 2026: "Can we also have the
// sounds of the environment transferred across (as these are digital) to see what they make of them?"). The four
// recordings are the Workplace garden's (public/sound, copied the same day: Phil's own recordings of the garden and its
// bees, the hive's hum and the fountain's splash). A being cannot be played a recording: it is given descriptions. So
// each recording is listened to here once, a tenth of a second at a time, and what is kept is its strongest frequency
// and its loudness at each moment (a trace). world.ts gives a being a few seconds of a trace at a time.
//
//   bun src/scenery/analyse-sounds.ts        writes src/scenery/sounds.json   (needs ffmpeg)
const RATE = 16000;
const WINDOW = 2048;
const HOP = RATE / 10;
/** where each recording is heard from, in the garden's own metres (garden.json), or all round */
const SOURCES = [
    { file: 'fountain.ogg', at: [-1.0, 0.2], base: 0.9 },
    { file: 'hive.ogg', at: [-3.3, 14.1], base: 0.8 },
    { file: 'garden-1.ogg', at: null, base: 0.5 },
    { file: 'garden-2.ogg', at: null, base: 0.5 },
] as const;

/** the strengths of the frequencies in a stretch of sound (its length a power of two), by the fast Fourier transform */
function spectrum(samples: Float32Array): Float32Array {
    const n = samples.length;
    const [re, im] = [new Float32Array(n), new Float32Array(n)];
    // a bell-shaped window, so the stretch's cut ends do not ring; and the samples put in bit-reversed order
    for (let i = 0, j = 0; i < n; i++) {
        re[j] = (samples[i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
        let bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
    }
    for (let size = 2; size <= n; size *= 2) {
        const turn = (-2 * Math.PI) / size;
        for (let start = 0; start < n; start += size) {
            for (let k = 0; k < size / 2; k++) {
                const [c, s] = [Math.cos(turn * k), Math.sin(turn * k)];
                const [a, b] = [start + k, start + k + size / 2];
                const [tr, ti] = [(re[b] ?? 0) * c - (im[b] ?? 0) * s, (re[b] ?? 0) * s + (im[b] ?? 0) * c];
                re[b] = (re[a] ?? 0) - tr;
                im[b] = (im[a] ?? 0) - ti;
                re[a] = (re[a] ?? 0) + tr;
                im[a] = (im[a] ?? 0) + ti;
            }
        }
    }
    const strength = new Float32Array(n / 2);
    for (let i = 0; i < n / 2; i++) strength[i] = Math.hypot(re[i] ?? 0, im[i] ?? 0);
    return strength;
}

const dir = `${import.meta.dir}/../../public/sound`;
const sounds = [];
for (const source of SOURCES) {
    const decoded = Bun.spawn(['ffmpeg', '-v', 'error', '-i', `${dir}/${source.file}`, '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-'], { stdout: 'pipe' });
    const samples = new Float32Array(await new Response(decoded.stdout).arrayBuffer());
    const trace: [number, number][] = [];
    let loudest = 0;
    for (let from = 0; from + WINDOW <= samples.length; from += HOP) {
        const stretch = samples.subarray(from, from + WINDOW);
        const strength = spectrum(stretch);
        // the strongest frequency between 100 and 7,500 hertz
        let peak = Math.ceil((100 * WINDOW) / RATE);
        const [low, high] = [Math.ceil((100 * WINDOW) / RATE), Math.floor((7500 * WINDOW) / RATE)];
        for (let k = low; k <= high; k++) if ((strength[k] ?? 0) > (strength[peak] ?? 0)) peak = k;
        const loud = Math.sqrt(stretch.reduce((sum, v) => sum + v * v, 0) / WINDOW);
        loudest = Math.max(loudest, loud);
        trace.push([Math.round((peak * RATE) / WINDOW), loud]);
    }
    sounds.push({ file: source.file, at: source.at, base: source.base, seconds: Math.round(samples.length / RATE), trace: trace.map(([hz, loud]) => [hz, Math.round((loud / (loudest || 1)) * 100) / 100]) });
    console.log(`${source.file}: ${Math.round(samples.length / RATE)} s, ${trace.length} moments, strongest frequencies from ${Math.min(...trace.map((t) => t[0]))} to ${Math.max(...trace.map((t) => t[0]))} Hz`);
}
await Bun.write(`${import.meta.dir}/sounds.json`, `${JSON.stringify(sounds)}\n`);

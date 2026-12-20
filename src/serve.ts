// The viewer's local server: the page, its script bundled on asking, the garden's recordings, and the saved runs to
// play back. It listens on this machine only and answers only to its own name (guard.ts). From the viewer's side menu
// Phil may ask for more turns of a run (the runner is started for him, one at a time to a run) and set how loud the
// garden is to the beings (an event added to the run); both must come from this server's own page, as JSON.
//   bun src/serve.ts          (PORT, default 4780)
import { hint, HINT } from './hint';
import { appendFile, readdir } from 'node:fs/promises';
import { guard, needsJson } from './guard';
import { SIBLINGS } from './mind';
import { latestRun, readRun } from './story-run';

/** the minds a being may be given from the menu */
const MINDS: readonly string[] = ['plain', ...SIBLINGS];
/** the runners now at work, by run */
const running = new Map<string, ReturnType<typeof Bun.spawn>>();
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** what the side menu asks of a run: more turns, a stop, or the garden's loudness for the beings */
/**
 * the runners of a run that this server did not start itself (it was started again while they were at work): found by
 * what they were asked to do, so that they still count as running and can still be stopped
 */
async function strays(run: string): Promise<number[]> {
    const found = Bun.spawn(['pgrep', '-f', `src/(run|live).ts --run ${run} `], { stdout: 'pipe', stderr: 'ignore' });
    const pids = (await new Response(found.stdout).text()).split('\n').map(Number).filter((pid) => Number.isInteger(pid) && pid > 0 && pid !== process.pid && pid !== found.pid);
    return pids;
}
const going = async (run: string): Promise<boolean> => running.has(run) || (await strays(run)).length > 0;

async function asked(run: string, what: string, req: Request): Promise<Response> {
    const notJson = needsJson(req);
    if (notJson) return notJson;
    const body: unknown = await req.json().catch(() => null);
    const said = isRecord(body) ? body : {};
    const dir = `${runsDir}/${run}`;
    if (what === 'hint') {
        // Phil's words to a being, or to both: each is told when its own turn next ends (hint.ts), so the answer does
        // not wait for that
        const words = typeof said.words === 'string' ? said.words.trim() : '';
        const to = said.to === 'a' || said.to === 'b' ? [said.to] as const : said.to === 'both' ? (['a', 'b'] as const) : [];
        if (!words || words.length > HINT.longest || to.length === 0) return Response.json({ error: `some words, at most ${HINT.longest} letters, to a, b or both` }, { status: 400 });
        if (!(await Bun.file(`${dir}/events.jsonl`).exists())) return Response.json({ error: 'there is no such run' }, { status: 404 });
        for (const who of to) hint(dir, who, words).catch((problem: unknown) => console.error(`a word from above was not heard: ${String(problem)}`));
        return Response.json({ waiting: true });
    }
    if (what === 'stop') {
        running.get(run)?.kill();
        running.delete(run);
        for (const pid of await strays(run)) process.kill(pid);
        return Response.json({ running: false });
    }
    if (what === 'record') {
        // Phil changes the record on the turntable
        if (said.name !== 'ode' && said.name !== 'elise') return Response.json({ error: 'a record there is: ode or elise' }, { status: 400 });
        // not while they are being run: a runner begun before a kind of happening existed cannot read it, and would fall over
        if (await going(run)) return Response.json({ error: 'Stop the run first, change the record, then run them again.' }, { status: 409 });
        if (!(await Bun.file(`${dir}/events.jsonl`).exists())) return Response.json({ error: 'no such run' }, { status: 404 });
        await appendFile(`${dir}/events.jsonl`, `${JSON.stringify({ type: 'record', name: said.name })}\n`);
        return Response.json({ record: said.name });
    }
    if (what === 'ambient') {
        if (typeof said.level !== 'number' || !(said.level >= 0 && said.level <= 1)) return Response.json({ error: 'a level from 0 to 1' }, { status: 400 });
        if (!(await Bun.file(`${dir}/events.jsonl`).exists())) return Response.json({ error: 'no such run' }, { status: 404 });
        await appendFile(`${dir}/events.jsonl`, `${JSON.stringify({ type: 'set', ambient: Math.round(said.level * 100) / 100 })}\n`);
        return Response.json({ ambient: said.level });
    }
    if (what === 'turns') {
        const turns = typeof said.turns === 'number' && Number.isInteger(said.turns) ? said.turns : 0;
        const [a, b] = [String(said.a ?? ''), String(said.b ?? '')];
        if (turns < 1 || turns > 200 || !MINDS.includes(a) || !MINDS.includes(b)) return Response.json({ error: 'from 1 to 200 turns, and a mind for each being' }, { status: 400 });
        if (await going(run)) return Response.json({ error: 'this run is already being run' }, { status: 409 });
        const seed = typeof said.seed === 'number' && Number.isInteger(said.seed) ? said.seed : 1;
        // with turns, or without: each being a listener and a forebrain, time in beats (live.ts)
        // real sight, if asked for: a being that opens its eyes is given the picture of what it saw (this server draws it)
        const eyes = said.eyes === true ? ['--eyes', 'true'] : [];
        const job = Bun.spawn(said.live === true ? ['bun', `${root}/src/live.ts`, '--run', run, '--beats', String(turns), '--a', a, '--b', b, '--seed', String(seed), ...eyes] : ['bun', `${root}/src/run.ts`, '--run', run, '--turns', String(turns), '--a', a, '--b', b, '--seed', String(seed), ...eyes], { stdout: 'ignore', stderr: 'ignore', env: { ...process.env, PORT: String(port) } });
        running.set(run, job);
        void job.exited.then(() => { if (running.get(run) === job) running.delete(run); });
        return Response.json({ running: true });
    }
    return new Response('Not found', { status: 404 });
}

const port = Number(process.env.PORT ?? 4780);
const root = `${import.meta.dir}/..`;
/** where the runs are kept: the repository's own folder, unless ANTIPHON_RUNS names another (a working copy without them) */
const runsDir = process.env.ANTIPHON_RUNS ?? `${root}/runs`;
const NAME = /^[a-z0-9][a-z0-9-]{0,40}$/;
/**
 * the workshop's side experiments, where this copy has them: their routes are kept in a file of their own beside this
 * one, asked only when that file is there, so a copy of Antiphon without them serves the garden and the story alone
 */
const EXPERIMENTS = `${import.meta.dir}/experiments.ts`;
const experiments: ((path: string) => Promise<Response | null>) | null = (await Bun.file(EXPERIMENTS).exists()) ? ((await import(EXPERIMENTS)) as { route: (path: string) => Promise<Response | null> }).route : null;

async function lines(path: string): Promise<unknown[]> {
    const file = Bun.file(path);
    return (await file.exists()) ? (await file.text()).split('\n').filter(Boolean).map((line): unknown => JSON.parse(line)) : [];
}

/** the runs there are, the latest worked on first */
async function runs(): Promise<string[]> {
    const names = (await readdir(`${runsDir}`, { withFileTypes: true })).filter((e) => e.isDirectory() && NAME.test(e.name)).map((e) => e.name);
    const when = await Promise.all(names.map(async (name) => ({ name, at: (await Bun.file(`${runsDir}/${name}/events.jsonl`).stat().catch(() => null))?.mtimeMs ?? 0 })));
    return when.sort((a, b) => b.at - a.at).map((w) => w.name);
}

Bun.serve({
    hostname: '127.0.0.1',
    port,
    async fetch(req) {
        const refused = guard(req, port);
        if (refused) return refused;
        const path = new URL(req.url).pathname;
        const post = path.match(/^\/api\/run\/([a-z0-9-]+)\/(turns|stop|ambient|hint|record)$/);
        if (req.method === 'POST' && post && NAME.test(post[1] ?? '')) return asked(post[1] ?? '', post[2] ?? '', req);
        if (req.method !== 'GET') return new Response('Method not allowed', { status: 405 });
        const sound = path.match(/^\/sound\/([a-z0-9-]+\.ogg)$/)?.[1];
        if (sound) {
            const file = Bun.file(`${root}/public/sound/${sound}`);
            return (await file.exists()) ? new Response(file, { headers: { 'Cache-Control': 'max-age=86400' } }) : new Response('Not found', { status: 404 });
        }
        if (path === '/' || path === '/index.html') return new Response(Bun.file(`${root}/public/index.html`));
        if (path === '/style.css') return new Response(Bun.file(`${root}/public/style.css`));
        // the story: a run told for a reader, as it is published (tools/build-story.ts), read from the run's own files
        if (path === '/story') return new Response(Bun.file(`${root}/public/story.html`));
        if (path === '/story.css') return new Response(Bun.file(`${root}/public/story.css`));
        if (path === '/story.js') {
            const built = await Bun.build({ entrypoints: [`${root}/src/viewer/story.ts`], target: 'browser' });
            const js = built.outputs[0];
            if (!built.success || !js) return new Response(built.logs.map(String).join('\n'), { status: 500 });
            return new Response(await js.text(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
        }
        if (path === '/run.json') {
            const name = new URL(req.url).searchParams.get('run') ?? (await latestRun(runsDir)) ?? '';
            if (!NAME.test(name)) return new Response('Not found', { status: 404 });
            return Response.json(await readRun(`${runsDir}/${name}`), { headers: { 'Cache-Control': 'no-store' } });
        }
        if (path === '/app.js') {
            const built = await Bun.build({ entrypoints: [`${root}/src/viewer/main.ts`], target: 'browser' });
            const js = built.outputs[0];
            if (!built.success || !js) return new Response(built.logs.map(String).join('\n'), { status: 500 });
            return new Response(await js.text(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
        }
        // the garden's piano (src/piano/engine.ts): the sound engine the browser runs beside the page, which the viewer and the story ask for by this name (sound.ts)
        if (path === '/piano-engine.js') {
            const built = await Bun.build({ entrypoints: [`${root}/src/piano/engine.ts`], target: 'browser' });
            const js = built.outputs[0];
            if (!built.success || !js) return new Response(built.logs.map(String).join('\n'), { status: 500 });
            return new Response(await js.text(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' } });
        }
        if (experiments) {
            const answered = await experiments(path);
            if (answered) return answered;
        }
        if (path === '/api/runs') return Response.json(await runs());
        const run = path.match(/^\/api\/run\/([a-z0-9-]+)$/)?.[1];
        if (run && NAME.test(run)) {
            const dir = `${runsDir}/${run}`;
            // a run not yet begun is an empty one: the menu may name a new run and ask for its first turns
            return Response.json({ events: await lines(`${dir}/events.jsonl`), thoughts: await lines(`${dir}/thoughts.jsonl`), running: await going(run) }, { headers: { 'Cache-Control': 'no-store' } });
        }
        return new Response('Not found', { status: 404 });
    },
});
console.log(`Antiphon's viewer: http://127.0.0.1:${port}/`);

// A word from above: Phil may tell a being something, in plain words, as the garden itself tells it things (Phil, 6
// December 2026, of the youngest left alone in the garden: "can you drop a godly hint into its world?"). It is put
// into the run's events as news for that being, just after its own turn has ended, so that it is in what the being
// is given at its next turn and is not lost under a turn already being thought.
//
//   bun src/hint.ts --run genesis --to a "words"        ({door} becomes that being's own name for the garden's door)

import { appendFile } from 'node:fs/promises';
import { placeOf, worldOf, type BeingId, type Event } from './world';

/** how every word from above begins, so that the being, and whoever studies the run, knows where it came from */
export const FROM_ABOVE = 'A voice from above the garden, kind and unhurried: ';
export const HINT = { longest: 600 } as const;

/** tells a being something once its own turn has ended; says what it was told, or throws if the moment never comes */
export async function hint(dir: string, who: BeingId, words: string, waitSeconds = 600): Promise<string> {
    const file = `${dir}/events.jsonl`;
    const said = words.replace(/\s+/g, ' ').trim().slice(0, HINT.longest);
    if (!said) throw new Error('nothing to say');
    for (let tries = 0; tries < waitSeconds; tries++) {
        const events = (await Bun.file(file).text()).trim().split('\n').map((line): Event => JSON.parse(line));
        const last = events.at(-1);
        // the moment to speak: the being's own turn has just ended, or nothing has happened since it was last told something
        if ((last?.type === 'turned' && last.who === who) || (last?.type === 'told' && last.who === who && last.news.startsWith(FROM_ABOVE))) {
            const world = worldOf(events);
            const door = world.things.find((t) => t.kind === 'door' && placeOf(t) === placeOf(world.beings[who]));
            const news = FROM_ABOVE + said.replaceAll('{door}', door ? `${world.beings[who].names[door.id] ?? 'the door'} (at ${door.x}, ${door.z})` : 'the door');
            await appendFile(file, `${JSON.stringify({ type: 'told', who, news } satisfies Event)}\n`);
            return news;
        }
        await Bun.sleep(1000);
    }
    throw new Error('the moment never came: the being’s turn did not end in time');
}

if (import.meta.main) {
    const args = process.argv.slice(2);
    const flag = (name: string): string | undefined => { const k = args.indexOf(`--${name}`); return k < 0 ? undefined : args[k + 1]; };
    const [run, to, words] = [flag('run'), flag('to'), args.at(-1)];
    if (!run || (to !== 'a' && to !== 'b') || !words) throw new Error('usage: bun src/hint.ts --run <name> --to a|b "words"');
    console.log(await hint(`${import.meta.dir}/../runs/${run}`, to, words));
}

// Carried from above: Phil may lift a being and set it down beside a thing in the place it is in (Phil, 9 December
// 2026, of the second being, who would not go to the piano: "can you teleport them?"). Like a word from above
// (hint.ts), it is put into the run's events just after the being's own turn has ended, and the being is told, truly,
// that it was carried and where it now is.
//
//   bun src/carry.ts --run genesis --who b --beside piano
import { appendFile } from 'node:fs/promises';
import { FROM_ABOVE } from './hint';
import { placeOf, SENSES, worldOf, type BeingId, type Event } from './world';

/** sets a being down within reach of a kind of thing in its own place, once its turn has ended; says what it was told */
export async function carry(dir: string, who: BeingId, kind: string, waitSeconds = 600): Promise<string> {
    const file = `${dir}/events.jsonl`;
    for (let tries = 0; tries < waitSeconds; tries++) {
        const events = (await Bun.file(file).text()).trim().split('\n').map((line): Event => JSON.parse(line));
        const last = events.at(-1);
        if ((last?.type === 'turned' && last.who === who) || (last?.type === 'told' && last.who === who && last.news.startsWith(FROM_ABOVE))) {
            const world = worldOf(events);
            const me = world.beings[who];
            const thing = world.things.find((t) => t.kind === kind && placeOf(t) === placeOf(me));
            if (!thing) throw new Error(`there is no ${kind} in the place ${who} is in`);
            // set down a little toward the middle of the place from the thing, well within reach of it
            const off = SENSES.feel * 0.7;
            const [x, z] = [Math.round((thing.x - Math.sign(thing.x) * (Math.abs(thing.x) > Math.abs(thing.z) ? off : 0)) * 10) / 10, Math.round((thing.z - Math.sign(thing.z) * (Math.abs(thing.x) > Math.abs(thing.z) ? 0 : off)) * 10) / 10];
            const news = `${FROM_ABOVE}I have lifted you and set you down somewhere new in this room. You are at ${x}, ${z} now, right beside ${me.names[thing.id] ?? 'a thing'}: the thing the other has been touching.`;
            const added: Event[] = [{ type: 'moved', who, x, z }, { type: 'told', who, news }];
            await appendFile(file, added.map((e) => `${JSON.stringify(e)}\n`).join(''));
            return news;
        }
        await Bun.sleep(1000);
    }
    throw new Error('the moment never came: the being’s turn did not end in time');
}

if (import.meta.main) {
    const args = process.argv.slice(2);
    const flag = (name: string): string | undefined => { const k = args.indexOf(`--${name}`); return k < 0 ? undefined : args[k + 1]; };
    const [run, who, beside] = [flag('run'), flag('who'), flag('beside')];
    if (!run || (who !== 'a' && who !== 'b') || !beside) throw new Error('usage: bun src/carry.ts --run <name> --who a|b --beside <kind of thing>');
    console.log(await carry(`${import.meta.dir}/../runs/${run}`, who, beside));
}

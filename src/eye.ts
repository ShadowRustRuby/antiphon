// A being's eyes: one picture of the garden from where it hovered at the end of a turn, looking where it chose. The
// viewer draws it (its ?eye= page, which shows nothing the being may not know), and a browser with no window takes the
// picture. It is kept beside the run as sight/t<turn>-<who>.png. The viewer's server must be running.
//
//   bun src/eye.ts --run <name> --turn <n> --who a|b
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { pictureName, type BeingId } from './world';

/** the picture's size: enough to make things out, small enough to be cheap for a mind to look at */
export const PICTURE = { width: 768, height: 512 } as const;

export async function picture(run: string, turn: number, who: BeingId, port = Number(process.env.PORT ?? 4780)): Promise<string> {
    const path = `${import.meta.dir}/../runs/${run}/${pictureName(turn, who)}`;
    await mkdir(`${import.meta.dir}/../runs/${run}/sight`, { recursive: true });
    const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    try {
        const page = await browser.newPage({ viewport: PICTURE, deviceScaleFactor: 1 });
        await page.goto(`http://127.0.0.1:${port}/?run=${run}&eye=${who}&turn=${turn}`);
        await page.waitForFunction(() => document.body.dataset.eye === 'ready', null, { timeout: 60000 });
        await Bun.write(path, await page.screenshot({ type: 'png' }));
    } finally {
        await browser.close();
    }
    return path;
}

if (import.meta.main) {
    const arg = (name: string): string => process.argv[process.argv.indexOf(`--${name}`) + 1] ?? '';
    const [run, who] = [arg('run'), arg('who')];
    if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(run) || (who !== 'a' && who !== 'b')) throw new Error('usage: bun src/eye.ts --run <name> --turn <n> --who a|b');
    console.log(await picture(run, Number(arg('turn')), who));
}

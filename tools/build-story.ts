// Build a publishable copy of one run as a story (public/story.html, src/viewer/story.ts) into dist/story: the page,
// its stylesheet (the viewer's own and the story's, in one file without their comments), its script bundled and
// minified, the piano's sound engine as a file of its own, the garden's four recordings, the run trimmed to what the
// page reads, the credits, and a generated .htaccess with the security and cache headers for the Apache host. After
// the dioramas' publishing builds, with the same policy and the same refusals: only the page's own files, no script or style
// written into the page, and nothing private, local or third-party. It only builds; it never uploads.
// Usage: bun tools/build-story.ts [outDir] [--run name] [--pages]   (default dist/story and the run lived most recently; ANTIPHON_RUNS names where
// the runs are kept, if not in this repository's runs folder)
// With --pages it is built for GitHub Pages instead of the Apache host: Pages sends none of our headers, so there is no
// .htaccess, the security policy travels in the page's own <meta http-equiv> tag only (as it already does, beside the
// headers), and an empty .nojekyll asks Pages to serve the folder as it is. Every address in the page is relative, so it
// works under any repository's name.
import { copyFile, mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { FROM_ABOVE } from '../src/hint';
import { latestRun, readRun } from '../src/story-run';

/**
 * the dioramas' standard policy, with one difference said here: none. The piano's sound engine is an
 * AudioWorklet, and a worklet's module is fetched under script-src (the worklet specification), not worker-src, so
 * `worker-src 'none'` stands and `script-src 'self'` already lets the engine's own same-origin file in
 */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; media-src 'self'; connect-src 'self'; font-src 'self'; frame-src 'self'; object-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'";
const FRAMED_BY = "frame-ancestors 'self'";
const TITLE = 'Antiphon: two minds learn to sing to each other';
const ABOUT = 'Two minds live as lights in a garden and can only sing to each other, on three voices, each hearing the other blurred. Watch them find their first words.';

const repo = join(import.meta.dir, '..');
const args = process.argv.slice(2);
const runAt = args.indexOf('--run');
const pages = args.includes('--pages');
const runsDir = process.env.ANTIPHON_RUNS ?? join(repo, 'runs');
const runName = runAt >= 0 ? (args[runAt + 1] ?? '') : (await latestRun(runsDir)) ?? '';
const out = args.find((a, k) => !a.startsWith('--') && args[k - 1] !== '--run') ?? join(repo, 'dist/story');
if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(runName)) throw new Error(`a run's name is small letters, numbers and dashes, not "${runName}"`);
const runDir = join(runsDir, runName);
const stamp = (bytes: string | ArrayBuffer): string => new Bun.CryptoHasher('sha256').update(bytes).digest('hex').slice(0, 10);
const once = (text: string, find: string | RegExp, put: string, what: string): string => {
    const found = typeof find === 'string' ? text.split(find).length - 1 : (text.match(new RegExp(find.source, `${find.flags.replace('g', '')}g`)) ?? []).length;
    if (found !== 1) throw new Error(`story.html: ${what} found ${found} times, wanted once`);
    return text.replace(find, () => put);
};
const bundle = async (entry: string): Promise<string> => {
    const built = await Bun.build({ entrypoints: [join(repo, entry)], target: 'browser', minify: true });
    const js = built.outputs[0];
    if (!built.success || !js) throw new Error(`could not build ${entry}:\n${built.logs.map(String).join('\n')}`);
    return js.text();
};

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'sound'), { recursive: true });

//==== the scripts: the page's, and the piano's engine, which the page asks for by its relative name (sound.ts)
const script = await bundle('src/viewer/story.ts');
await Bun.write(join(out, 'story.js'), script);
const engine = await bundle('src/piano/engine.ts');
await Bun.write(join(out, 'piano-engine.js'), engine);
if (!script.includes('piano-engine.js')) throw new Error('story.js no longer asks for piano-engine.js by that name: the engine file would be orphaned');

//==== the stylesheet: the viewer's and the story's in one, without their comments (working notes, not public text)
const strip = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map((line) => line.trim()).filter((line) => line !== '').join('\n');
// (the working viewer's own controls are not in the story: the styles of its side menu, its token mark and its chat
// box are left out, and the build refuses if anything of them is still there; Phil, 20 December 2026: "We are not
// providing a live antiphon experience for folks")
const WORKSHOP = /^(body\.eye\b|\.menu\b|\.mini-blob\b|\.token-mark\b|\.chat-said\b|\.chat-row\b|\.chat textarea\b)/;
const viewerCss = strip(await Bun.file(join(repo, 'public/style.css')).text()).split('\n').filter((line) => !WORKSHOP.test(line)).join('\n');
const css = `${viewerCss}\n${strip(await Bun.file(join(repo, 'public/story.css')).text())}\n`;
if (/token|\.menu\b|chat-row|chat-said/.test(css)) throw new Error('story.css still carries styles of the working viewer\'s controls');
const storyPage = await Bun.file(join(repo, 'public/story.html')).text();
for (const id of ['tokens', 'go', 'stop', 'run-name', 'mind-a', 'mind-b', 'turns', 'live', 'eyes', 'ambient', 'record', 'chat-words', 'chat-send']) {
    if (storyPage.includes(`id="${id}"`)) throw new Error(`story.html still has the working viewer's control #${id}`);
}
await Bun.write(join(out, 'story.css'), css);

//==== the page: the policy, its description, one stylesheet, the script by its hash
let page = await Bun.file(join(repo, 'public/story.html')).text();
page = once(page, /\s*<link href="style\.css" rel="stylesheet">\s*<link href="story\.css" rel="stylesheet">/, `\n    <meta http-equiv="Content-Security-Policy" content="${CSP}">\n    <meta name="description" content="${ABOUT}">\n    <meta name="referrer" content="no-referrer">\n    <link rel="stylesheet" href="story.css?v=${stamp(css)}">`, 'the stylesheets');
page = once(page, /<title>[^<]*<\/title>/, `<title>${TITLE}</title>`, 'the title');
page = once(page, '<script type="module" src="story.js"></script>', `<script type="module" src="story.js?v=${stamp(script)}"></script>`, 'the script tag');
if (/\sstyle="/.test(page) || /<style/.test(page) || /\son[a-z]+="/.test(page) || /<script(?![^>]*\ssrc=)/.test(page)) throw new Error('story.html: a style or a script is still written into the page, which the policy refuses');
await Bun.write(join(out, 'index.html'), page);

//==== the garden's four recordings (sound.ts, GARDEN_SOUNDS)
const SOUNDS = ['fountain.ogg', 'garden-1.ogg', 'garden-2.ogg', 'hive.ogg'];
for (const name of SOUNDS) await copyFile(join(repo, 'public/sound', name), join(out, 'sound', name));

//==== the run: every event, and of each thought only whose, its mind, its part and its words (story-run.ts)
const run = await readRun(runDir);
if (run.events.length === 0) throw new Error(`there is no run at ${runName} (set ANTIPHON_RUNS if the runs are kept elsewhere)`);
const runText = JSON.stringify(run);
await Bun.write(join(out, 'run.json'), runText);

//==== the credits
const pianoCredit: string = (await Bun.file(join(repo, 'src/piano/measured.json')).json()).credit;
await Bun.write(join(out, 'credits.txt'), `Antiphon: two minds learn to sing to each other
Made by Phil Rust with Claude (Anthropic), December 2026. The run shown is "${runName}".

The two beings' minds are Claude models (Anthropic): what they think, sing and do is theirs, recorded as it happened,
and only shortened here (what each had learned, and what it cost, are left out). The words "from above" are Phil's.

The garden is drawn with three.js (https://threejs.org), copyright 2010-2026 three.js authors, under the MIT licence:
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice
and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS
PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

The garden itself is the walled garden of Phil Rust's own "Workplace", modelled by him with Claude.

The piano is worked out from the physics of its strings and soundboard. Its tone is shaped by measurements of a real
grand. ${pianoCredit}
(Creative Commons Attribution 3.0: https://creativecommons.org/licenses/by/3.0/). Only the strengths of each note's
overtones were measured from those recordings; no recording of the piano is on this page.

The tunes on the turntable are the openings of Beethoven's Ode to Joy and Für Elise, long out of copyright, written
out note by note for this project.

The garden's sounds (the garden twice, the fountain, the hive) are Phil Rust's own, made with ElevenLabs under his Pro plan.
`);

//==== the host's headers: on Apache, a file of them; on GitHub Pages, which sends none of ours, only the policy in the
// page's <meta> tag (above). A <meta> policy cannot carry frame-ancestors (the CSP specification ignores it there) and
// Pages cannot send X-Frame-Options, so the Pages copy may be framed by another site; it holds nothing a frame could misuse
if (pages) await Bun.write(join(out, '.nojekyll'), '');
else await Bun.write(join(out, '.htaccess'), `# Made by tools/build-story.ts. Security and cache headers for the Antiphon story.
Options -Indexes
<IfModule mod_headers.c>
    Header always set Content-Security-Policy "${CSP}; ${FRAMED_BY}"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "no-referrer"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set Cross-Origin-Opener-Policy "same-origin"
    Header always set Permissions-Policy "accelerometer=(), gyroscope=(), camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), midi=(), serial=(), hid=(), bluetooth=(), display-capture=(), browsing-topics=()"
    <FilesMatch "^story\\.(js|css)$">
        Header set Cache-Control "public, max-age=31536000, immutable"
    </FilesMatch>
    <FilesMatch "\\.(html|txt|json)$|^piano-engine\\.js$">
        Header set Cache-Control "no-cache"
    </FilesMatch>
    <FilesMatch "\\.ogg$">
        Header set Cache-Control "public, max-age=604800"
    </FilesMatch>
</IfModule>
<IfModule mod_mime.c>
    AddType text/javascript .js
    AddType audio/ogg .ogg
    AddType application/json .json
</IfModule>
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json text/plain
</IfModule>
`);

//==== nothing private, local or third-party
const WANTED = [pages ? '.nojekyll' : '.htaccess', 'credits.txt', 'index.html', 'piano-engine.js', 'run.json', 'sound', 'sound/fountain.ogg', 'sound/garden-1.ogg', 'sound/garden-2.ogg', 'sound/hive.ogg', 'story.css', 'story.js'];
const leaks: string[] = [];
const names = (await readdir(out, { recursive: true })).map(String).sort();
if (names.join() !== WANTED.join()) leaks.push(`the folder holds ${names.join(', ')}; wanted exactly ${WANTED.join(', ')}`);
const LEAK = /\/home\/|\/Users\/|file:\/\/|127\.0\.0\.1|localhost|fonts\.googleapis|gstatic|sourceMappingURL|xi-api-key|API_KEY|sk-[A-Za-z0-9]{20}|googlemail|gmail|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z0-9.-]*[A-Za-z]{2,}|@\/|\.jsonl|memory-[ab]|knowledge-[ab]|forgotten-[ab]|runs\/|sight\//;
// (the only addresses on other hosts allowed are the credits' links and the ones three.js names in its own comments and messages)
const HOSTS = /^https?:\/\/(threejs\.org|www\.w3\.org\/|creativecommons\.org\/licenses\/by\/3\.0|github\.com\/sfzinstruments\/SalamanderGrandPiano|github\.com\/ShadowRustRuby\/antiphon$)/;
const LIBRARY_HOSTS = /^https?:\/\/(github\.com\/mrdoob|jcgt\.org|en\.wikipedia\.org|www\.khronos\.org|registry\.khronos\.org|iquilezles\.org|blog\.selfshadow\.com|www\.unrealengine\.com|learnopengl\.com|momentsingraphics\.de|developer\.mozilla\.org|bugs\.chromium\.org|crbug\.com|bugs\.webkit\.org|graphicrants\.blogspot\.com|advances\.realtimerendering\.com|google\.github\.io|whatwg\.org)/;
const sizes: string[] = [];
let bytes = 0;
for (const name of names) {
    const file = Bun.file(join(out, name));
    if (name === 'sound') continue;
    bytes += file.size;
    const raw = await file.arrayBuffer();
    sizes.push(`  ${name.padEnd(20)} ${(file.size / 1024).toFixed(0).padStart(6)} KB${name.endsWith('.ogg') ? '' : `, ${(Bun.gzipSync(new Uint8Array(raw)).length / 1024).toFixed(0).padStart(5)} KB gzipped`}`);
    // (a recording has no text in it to read)
    if (name.endsWith('.ogg')) continue;
    const text = new TextDecoder().decode(raw);
    const found = LEAK.exec(text);
    // (three.js's minified code has "x@y" shapes in none of its text that look like addresses; if it ever does, this says so)
    if (found) leaks.push(`${name}: contains "${found[0]}" at ${found.index}: …${text.slice(Math.max(0, found.index - 40), found.index + 40)}…`);
    if (/api\/run|api\/runs|method:"POST"|method: 'POST'/.test(text)) leaks.push(`${name}: asks the workshop's server for something the published page has not got`);
    if (name.endsWith('.css') && text.includes('/*')) leaks.push(`${name}: a stylesheet with its comments left in`);
    for (const address of text.match(/https?:\/\/[^\s"'`)<>\\]+/g) ?? []) if (!HOSTS.test(address) && !(name.endsWith('.js') && LIBRARY_HOSTS.test(address))) leaks.push(`${name}: names another host, ${address}`);
}
if (leaks.length > 0) throw new Error(`dist would publish something private, local or third-party:\n${leaks.join('\n')}`);

//==== what Phil said to them that goes out with it: his own words, listed for him to see before anything is published
const above = run.events.flatMap((e) => (e.type === 'told' && e.news.startsWith(FROM_ABOVE) ? [`  to the ${e.who === 'a' ? 'first' : 'second'}: ${e.news.slice(FROM_ABOVE.length)}`] : []));
console.log(`built ${out}${pages ? ' for GitHub Pages' : ''} from the run "${runName}": ${names.length - 1} files, ${(bytes / 1024).toFixed(0)} KB\n${sizes.join('\n')}`);
console.log(`\n${above.length} words from above go out with it:\n${above.join('\n')}`);

// A being's knowledge written out as a tree of files, one to a branch, beside its run (Phil, 9 December 2026: "a
// knowledge tree where deeper knowledge resides classified in sub files"). The being's memory file is where its
// knowledge is kept and worked on; these files are that same knowledge laid out to be read, by Phil or anyone, and are
// written afresh each time the being's memory is saved:
//   runs/<run>/knowledge-a/piano.md, runs/<run>/knowledge-a/piano/pairs.md, ...
import { appendFile, mkdir, rm } from 'node:fs/promises';
import { branchOf, knowledgeOf, outlineOf, type Memory } from './memory';

/**
 * the notes that have just fallen out of a being's short store are not destroyed: they are added to a file beside its
 * memory (forgotten-a.jsonl), where the being no longer sees them but whoever studies the run can
 */
export async function keepForgotten(dir: string, who: string, before: Memory, after: Memory): Promise<void> {
    const still = new Set(after.memos.map((m) => m.id));
    const gone = before.memos.filter((m) => !still.has(m.id));
    if (gone.length > 0) await appendFile(`${dir}/forgotten-${who}.jsonl`, gone.map((m) => `${JSON.stringify(m)}\n`).join(''));
}

export async function writeTree(dir: string, who: string, memory: Memory): Promise<void> {
    const root = `${dir}/knowledge-${who}`;
    // (only ever this folder, which holds nothing but what is written here)
    await rm(root, { recursive: true, force: true });
    const outline = outlineOf(memory);
    if (outline.length === 0) return;
    await mkdir(root, { recursive: true });
    await Bun.write(`${root}/TREE.md`, `# What the ${who === 'a' ? 'first' : 'second'} being knows\n\n${outline.map((b) => `- **${b.branch}** (${b.holds})`).join('\n')}\n`);
    for (const { branch } of outline) {
        const facts = knowledgeOf(memory).filter((f) => branchOf(f) === branch);
        await mkdir(`${root}/${branch.split('/').slice(0, -1).join('/')}`, { recursive: true });
        await Bun.write(`${root}/${branch}.md`, `# ${branch}\n\n${facts.map((f) => `- ${f.text} _(${f.id}, moment ${f.made})_`).join('\n')}\n`);
    }
}

import { UnknownCommand } from './failures.js';
/**
 * A group of commands under one name.
 *
 * @example
 * const cli = defineCli({ name: 'app', version: '1.0.0', commands: {
 *   users: group('Manage users', { list: () => import('./commands/users/list.js') }),
 * } });
 */
export function group(describe, commands) {
    return { kind: 'group', describe, commands };
}
export function isGroup(node) {
    return 'kind' in node;
}
/** The node behind an entry, importing it when it is lazy. A module's `default` export is unwrapped. */
export async function load(entry) {
    if (typeof entry !== 'function')
        return entry;
    const loaded = await entry();
    return 'default' in loaded ? loaded.default : loaded;
}
/** Every child of a group, lazy ones imported (one level, never deeper). A child that fails to import is reported, not thrown. */
export async function loadChildren(node) {
    const entries = Object.entries(node.commands);
    const settled = await Promise.allSettled(entries.map(([, entry]) => load(entry)));
    return entries.map(([name], index) => {
        const result = settled[index];
        if (result === undefined || result.status === 'rejected')
            return { name, error: result?.reason };
        return { name, node: result.value };
    });
}
/** Damerau–Levenshtein distance (optimal string alignment): a swap of two letters counts once. */
export function editDistance(a, b) {
    const rows = a.length + 1;
    const columns = b.length + 1;
    const table = Array.from({ length: rows * columns }, () => 0);
    const at = (row, column) => table[row * columns + column] ?? 0;
    for (let row = 0; row < rows; row += 1)
        table[row * columns] = row;
    for (let column = 0; column < columns; column += 1)
        table[column] = column;
    for (let row = 1; row < rows; row += 1) {
        for (let column = 1; column < columns; column += 1) {
            const cost = a[row - 1] === b[column - 1] ? 0 : 1;
            let best = Math.min(at(row - 1, column) + 1, at(row, column - 1) + 1, at(row - 1, column - 1) + cost);
            if (row > 1 && column > 1 && a[row - 1] === b[column - 2] && a[row - 2] === b[column - 1]) {
                best = Math.min(best, at(row - 2, column - 2) + 1);
            }
            table[row * columns + column] = best;
        }
    }
    return at(rows - 1, columns - 1);
}
/** The names and aliases within distance 2 of `received`, closest first. */
export function suggestionsFor(received, names) {
    return names
        .map(name => ({ name, distance: editDistance(received, name) }))
        .filter(entry => entry.distance <= 2)
        .sort((a, b) => a.distance - b.distance || a.name.localeCompare(b.name))
        .map(entry => entry.name);
}
/** A command's aliases; a group has none. */
function aliasesOf(node) {
    return isGroup(node) ? [] : (node.aliases ?? []);
}
/** The child of `node` that has `alias` among its aliases. Loads the level's lazy children; one that fails to import is skipped. */
async function byAlias(node, alias) {
    const children = await loadChildren(node);
    for (const child of children) {
        if ('node' in child && aliasesOf(child.node).includes(alias))
            return child.node;
    }
    return undefined;
}
/**
 * Walk `argv` from `root`: each leading word names a child of the current
 * group. Only the branch taken is imported. A name that is neither a key nor
 * an eager child's alias loads that level's lazy children to check their
 * aliases, then fails with `cli.unknown_command`.
 */
export async function resolvePath(root, argv) {
    let node = root;
    const path = [];
    let index = 0;
    while (isGroup(node)) {
        const word = argv[index];
        if (word === undefined || word.startsWith('-'))
            break;
        const entry = node.commands[word];
        const next = entry === undefined ? await byAlias(node, word) : await load(entry);
        if (next === undefined) {
            const children = await loadChildren(node);
            const names = children.flatMap(child => 'node' in child ? [child.name, ...aliasesOf(child.node)] : [child.name]);
            return UnknownCommand({ received: [...path, word].join(' '), suggestions: [...suggestionsFor(word, names)] });
        }
        node = next;
        path.push(word);
        index += 1;
    }
    return { node, path, rest: argv.slice(index) };
}
//# sourceMappingURL=tree.js.map
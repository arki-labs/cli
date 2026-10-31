/**
 * The command tree: commands, groups and lazy entries. Resolving a path
 * imports only the branch taken; an unknown name fails with the close names
 * at that level ("did you mean").
 */
import type { AnyCommand } from './command.js';
import { UnknownCommand } from './failures.js';
/** A command or group, or a loader that imports one: `() => import('./commands/seed.js')`. */
export type TreeEntry<TServices = unknown> = AnyCommand<TServices> | Group<TServices> | (() => Promise<TreeNode<TServices> | {
    readonly default: TreeNode<TServices>;
}>);
/** Named entries at one level of the tree. */
export type CommandTree<TServices = unknown> = Readonly<Record<string, TreeEntry<TServices>>>;
/** A named level of the tree with its own help line. */
export type Group<TServices = unknown> = {
    readonly kind: 'group';
    readonly describe: string;
    readonly commands: CommandTree<TServices>;
};
/** What a loaded entry is: a command or a group. */
export type TreeNode<TServices = unknown> = AnyCommand<TServices> | Group<TServices>;
/**
 * A group of commands under one name.
 *
 * @example
 * const cli = defineCli({ name: 'app', version: '1.0.0', commands: {
 *   users: group('Manage users', { list: () => import('./commands/users/list.js') }),
 * } });
 */
export declare function group<TServices = unknown>(describe: string, commands: CommandTree<TServices>): Group<TServices>;
export declare function isGroup<TServices>(node: TreeNode<TServices>): node is Group<TServices>;
/** The node behind an entry, importing it when it is lazy. A module's `default` export is unwrapped. */
export declare function load<TServices>(entry: TreeEntry<TServices>): Promise<TreeNode<TServices>>;
/** One loaded child of a group, or the error its import threw. */
export type LoadedChild<TServices> = {
    readonly name: string;
    readonly node: TreeNode<TServices>;
} | {
    readonly name: string;
    readonly error: unknown;
};
/** Every child of a group, lazy ones imported (one level, never deeper). A child that fails to import is reported, not thrown. */
export declare function loadChildren<TServices>(node: Group<TServices>): Promise<readonly LoadedChild<TServices>[]>;
/** Damerau–Levenshtein distance (optimal string alignment): a swap of two letters counts once. */
export declare function editDistance(a: string, b: string): number;
/** The names and aliases within distance 2 of `received`, closest first. */
export declare function suggestionsFor(received: string, names: readonly string[]): readonly string[];
/** Where a path resolved: the node, the names walked, and the argv left after them. */
export type Resolved<TServices> = {
    readonly node: TreeNode<TServices>;
    readonly path: readonly string[];
    readonly rest: readonly string[];
};
/**
 * Walk `argv` from `root`: each leading word names a child of the current
 * group. Only the branch taken is imported. A name that is neither a key nor
 * an eager child's alias loads that level's lazy children to check their
 * aliases, then fails with `cli.unknown_command`.
 */
export declare function resolvePath<TServices>(root: Group<TServices>, argv: readonly string[]): Promise<Resolved<TServices> | ReturnType<typeof UnknownCommand>>;
//# sourceMappingURL=tree.d.ts.map
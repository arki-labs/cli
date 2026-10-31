/**
 * Help text from the tree and the flag specs. Group help imports each lazy
 * child once to read its `describe` (one level, never deeper); command help
 * reads the command's own input schema. Nothing here runs a command.
 */
import type { AnyCommand } from './command.js';
import type { FlagSpec } from './flags.js';
import type { Group } from './tree.js';
/** Help for a group: its children with their `describe`. Hidden commands are left out. */
export declare function groupHelp<TServices>(name: string, path: readonly string[], node: Group<TServices>): Promise<string>;
/** Help for a command: positionals, its options, the global options and examples. */
export declare function commandHelp<TServices>(name: string, path: readonly string[], command: AnyCommand<TServices>, specs: readonly FlagSpec[]): string;
//# sourceMappingURL=help.d.ts.map
import type { FlagSpec } from './flags.js';
export type ParseIssue = {
    /** The input key, when the issue is about one. */
    readonly key: string | undefined;
    /** The flag or argument as the user typed it. */
    readonly flag: string | undefined;
    readonly message: string;
};
export type ParseResult = {
    readonly ok: true;
    readonly value: Readonly<Record<string, unknown>>;
} | {
    readonly ok: false;
    readonly issues: readonly ParseIssue[];
};
/**
 * Parse `argv` against `specs`. Unknown flags, duplicate scalars, a missing
 * flag value, uncoercible numbers and extra positionals are issues; all
 * issues are collected, not just the first.
 */
export declare function parse(specs: readonly FlagSpec[], argv: readonly string[]): ParseResult;
//# sourceMappingURL=parse.d.ts.map
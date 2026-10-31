import type { CommandTree } from './tree.js';
/** What `main` reads and writes instead of the process. Tests pass their own. */
export type Io = {
    readonly stdout: (text: string) => void;
    readonly stderr: (text: string) => void;
    /** Read only for `--input-file -`. */
    readonly stdin: AsyncIterable<Uint8Array | string> | null;
    /** Whether stdout is a terminal: decides `auto` output. */
    readonly tty: boolean;
    readonly env: Readonly<Record<string, string | undefined>>;
    /** Aborted on SIGINT/SIGTERM by `run`. */
    readonly signal: AbortSignal;
};
/**
 * A CLI definition. Standalone commands written in their own files have no
 * services (`ctx.services` is `{}`); a command written inline in `commands`
 * sees `ctx.services` as `unknown`. Typed services come from a feature-bound
 * tree (Dot), not from here.
 */
export type Cli = {
    /** The program name, as typed: shown in usage lines. */
    readonly name: string;
    readonly version: string;
    /** One line under the program name in root help. */
    readonly describe?: string;
    readonly commands: CommandTree;
    /**
     * What every command's `ctx.services` is. Resolved once, after parsing and
     * before `run`; never for help, `--version` or a parse failure. Without it,
     * commands get an empty object.
     */
    readonly services?: () => unknown;
    /** Base URL of the error docs: an envelope's `error.docsUrl` is `<docsUrl>#<code with . and _ as ->`. */
    readonly docsUrl?: string;
};
export type Program = Cli & {
    /** Run one command line. Returns the exit code; never calls `process.exit`. A missing `io` field writes nowhere. */
    readonly main: (argv: readonly string[], io?: Partial<Io>) => Promise<number>;
};
/**
 * Define a CLI. Checks the definition once (duplicate names or aliases at a
 * level, input keys that collide with global flags) and returns a `Program`.
 *
 * @example
 * const program = defineCli({ name: 'app', version: '1.0.0', commands: { hello } });
 * const exitCode = await program.main(['hello', '--name', 'Ada'], { stdout: text => out.push(text) });
 */
export declare function defineCli(def: Cli): Program;
//# sourceMappingURL=cli.d.ts.map
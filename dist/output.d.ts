import type { Mode } from './command.js';
import type { Envelope } from './envelope.js';
import type { Ui } from './ui.js';
import { OUTPUT_CHOICES } from './flags.js';
export type OutputChoice = (typeof OUTPUT_CHOICES)[number];
export declare function isOutputChoice(value: string): value is OutputChoice;
/**
 * The mode of a run: `--json` first, then `-o`, then `ARKI_OUTPUT`, then
 * `auto`. `auto` is json when stdout is not a terminal (a pipe or an agent),
 * else text. An `ARKI_OUTPUT` that is not a mode is ignored.
 */
export declare function resolveMode(options: {
    readonly json: boolean;
    readonly output: OutputChoice | undefined;
    readonly env: Readonly<Record<string, string | undefined>>;
    readonly tty: boolean;
}): Mode;
/** `a,b.c` → `[['a'], ['b', 'c']]`. */
export declare function parseFields(raw: string): readonly (readonly string[])[];
/**
 * Keep only `paths` of `value`. An array keeps the paths of each element; a
 * path that is missing is left out, never filled with null.
 */
export declare function pickFields(value: unknown, paths: readonly (readonly string[])[]): unknown;
/** The default text for a result: `key: value` lines for an object, a table for an array of objects. */
export declare function renderText(data: unknown): string;
export type WriteOptions = {
    readonly mode: Mode;
    /** The program name, for the text-mode failure line. */
    readonly name: string;
    readonly ui: Ui;
    readonly render: ((data: unknown, ui: Ui) => void) | undefined;
    readonly stdout: (text: string) => void;
    readonly stderr: (text: string) => void;
};
/**
 * Write an envelope in the run's mode. json: the envelope on one line.
 * ndjson: one line per element of `data.items`, then the envelope without
 * `data`. text: `render` or the default on stdout; a failure on stderr.
 */
export declare function writeEnvelope(envelope: Envelope<unknown>, options: WriteOptions): void;
//# sourceMappingURL=output.d.ts.map
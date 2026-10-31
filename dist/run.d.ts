import type { Program } from './cli.js';
/**
 * Run `program` as this process: `process.argv.slice(2)`, stdout and stderr,
 * `tty` from `process.stdout.isTTY`, `process.env`, and an abort signal for
 * SIGINT/SIGTERM (a run that ends after it exits 130). Never returns.
 *
 * @example
 * await run(defineCli({ name: 'app', version: '1.0.0', commands: { hello } }));
 */
export declare function run(program: Program): Promise<never>;
//# sourceMappingURL=run.d.ts.map
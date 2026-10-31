/**
 * The six framework failures and the exit codes. This file is the one place
 * exit codes live: `ExitCode` names them and `FAILURE_EXIT_CODES` maps each
 * framework failure to one.
 */
import type { StandardSchemaV1 } from '@arki/schema';
/** Process exit codes. Stable: scripts and agents branch on them. */
export declare const ExitCode: {
    readonly ok: 0;
    /** A thrown error: a bug in the command or the framework. */
    readonly bug: 1;
    /** The command line was wrong: unknown command, invalid input, `--dry-run` without a preview. */
    readonly usage: 2;
    /** `run` returned a failure. */
    readonly failure: 3;
    /** `run` returned a failure worth retrying (status 429 or 503). */
    readonly retry: 4;
    /** Input or a confirmation was needed and there was no terminal to ask on. */
    readonly inputRequired: 5;
    /** Interrupted by SIGINT or SIGTERM. */
    readonly interrupted: 130;
};
/** One of the {@link ExitCode} values. */
export type ExitCodeValue = (typeof ExitCode)[keyof typeof ExitCode];
/** One input problem: the input key path, the flag the user typed, what is wrong. */
export type InputIssue = {
    readonly path: readonly string[];
    readonly flag: string | undefined;
    readonly message: string;
};
type UnknownCommandData = {
    readonly received: string;
    readonly suggestions: readonly string[];
};
type PreviewUnsupportedData = {
    readonly command: readonly string[];
};
type InvalidInputData = {
    readonly issues: readonly InputIssue[];
};
type InputRequiredData = {
    readonly field: string;
    readonly flag: string;
};
type ConfirmationRequiredData = {
    readonly flag: '--yes';
};
/**
 * The command name is not one at this level. `suggestions` holds the close names and aliases.
 * @fix Use a name from `.error.data.suggestions`, or run `--help` to list the commands.
 * @verify <bin> --help
 */
export declare const UnknownCommand: import("@arki/failure").FailureDefinition<"cli.unknown_command", StandardSchemaV1<UnknownCommandData, UnknownCommandData>>;
/**
 * The command line does not fit the command's input. `issues` names each key and flag.
 * @fix Fix the flags named in `.error.issues`; `--help` lists them.
 * @verify <bin> <command> --json | jq -e .ok
 */
export declare const InvalidInput: import("@arki/failure").FailureDefinition<"cli.invalid_input", StandardSchemaV1<InvalidInputData, InvalidInputData>>;
/**
 * `--dry-run` on a command without `preview`.
 * @fix Run the command without `--dry-run`, or give the command a `preview`.
 * @verify <bin> <command> --json | jq -e .ok
 */
export declare const PreviewUnsupported: import("@arki/failure").FailureDefinition<"cli.preview_unsupported", StandardSchemaV1<PreviewUnsupportedData, PreviewUnsupportedData>>;
/**
 * A required value is missing and there is no terminal to ask for it.
 * @fix Pass the flag named in `.error.data.flag`.
 * @verify <bin> <command> --json | jq -e .ok
 */
export declare const InputRequired: import("@arki/failure").FailureDefinition<"cli.input_required", StandardSchemaV1<InputRequiredData, InputRequiredData>>;
/**
 * The command asks for confirmation and there is no terminal to ask on.
 * @fix Pass `--yes` to confirm without a terminal.
 * @verify <bin> <command> --json | jq -e .ok
 */
export declare const ConfirmationRequired: import("@arki/failure").FailureDefinition<"cli.confirmation_required", StandardSchemaV1<ConfirmationRequiredData, ConfirmationRequiredData>>;
/**
 * The run was interrupted by SIGINT or SIGTERM.
 * @fix Check what the interrupted run changed, then run the command again.
 * @verify <bin> <command> --json | jq -e .ok
 */
export declare const Cancelled: import("@arki/failure").FailureDefinition<"cli.cancelled", undefined>;
/** The exit code of each framework failure. */
export declare const FAILURE_EXIT_CODES: Readonly<Record<string, ExitCodeValue>>;
/** The code of a thrown error in an envelope. Not a failure definition: nothing returns it. */
export declare const BUG_CODE = "cli.bug";
/**
 * The exit code for a failure: the framework's own from the table above; for
 * a failure `run` returned, `retry` when its status is 429 or 503, else `failure`.
 */
export declare function exitCodeOf(failure: {
    readonly code: string;
    readonly status: number;
}): ExitCodeValue;
/** Status 429 (too many requests) or 503 (unavailable): trying again later may work. */
export declare function isRetryable(status: number): boolean;
export {};
//# sourceMappingURL=failures.d.ts.map
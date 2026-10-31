import { BUG_CODE, ExitCode, exitCodeOf, InvalidInput } from './failures.js';
export const ENVELOPE_SCHEMA = 'arki.cli/1';
function metaOf(context) {
    return {
        schema: ENVELOPE_SCHEMA,
        version: context.version,
        durationMs: context.durationMs,
        dryRun: context.dryRun,
    };
}
/** `https://x/docs#cli-invalid-input` for `cli.invalid_input`, or null without a base. */
export function docsUrlFor(base, code) {
    return base === undefined ? null : `${base}#${code.replaceAll(/[._]/g, '-')}`;
}
export function okEnvelope(data, context) {
    return { ok: true, command: context.command, data: data ?? null, error: null, meta: metaOf(context) };
}
/** A failure, returned by `run` or raised by the framework. */
export function failureEnvelope(failure, context) {
    const exitCode = exitCodeOf(failure);
    const invalid = InvalidInput.is(failure);
    return {
        ok: false,
        command: context.command,
        data: null,
        error: {
            code: failure.code,
            message: failure.message,
            remediation: failure.remediation ?? null,
            issues: invalid ? failure.data.issues : [],
            data: invalid ? null : (failure.data ?? null),
            retryable: exitCode === ExitCode.retry,
            outcome: exitCode === ExitCode.usage || exitCode === ExitCode.inputRequired ? 'unchanged' : 'unknown',
            exitCode,
            docsUrl: docsUrlFor(context.docsUrl, failure.code),
        },
        meta: metaOf(context),
    };
}
/** A thrown error: `cli.bug`, exit 1, the message only. The stack goes to the log, never into the envelope. */
export function bugEnvelope(error, context) {
    return {
        ok: false,
        command: context.command,
        data: null,
        error: {
            code: BUG_CODE,
            message: error instanceof Error ? error.message : String(error),
            remediation: 'This is a bug in the command; report it with the command line that caused it.',
            issues: [],
            data: null,
            retryable: false,
            outcome: 'unknown',
            exitCode: ExitCode.bug,
            docsUrl: docsUrlFor(context.docsUrl, BUG_CODE),
        },
        meta: metaOf(context),
    };
}
/** The process exit code an envelope stands for. */
export function exitCodeOfEnvelope(envelope) {
    return envelope.ok ? ExitCode.ok : envelope.error.exitCode;
}
//# sourceMappingURL=envelope.js.map
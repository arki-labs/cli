/**
 * The flags of a command, read from its input schema's JSON Schema. One
 * `FlagSpec` per top-level property: the property is the camelCase key, the
 * flag its kebab-case form. Validation stays with the schema; this file only
 * says how argv maps onto the keys. The global flags every command takes
 * live here too, so a schema key that collides with one is caught in one place.
 */
import type { SchemaWithJson } from '@arki/schema';
export type FlagKind = 'boolean' | 'integer' | 'number' | 'string';
export type FlagSpec = {
    /** The input key, camelCase, as the schema names it. */
    readonly key: string;
    /** The flag without dashes, kebab-case: `max-batches`. */
    readonly flag: string;
    /** A one-letter alias without the dash (`o` for `-o`). Only global flags have one. */
    readonly short: string | undefined;
    /** How a raw string is coerced; for an array, the kind of each item. */
    readonly kind: FlagKind;
    /** Repeated flag or comma list. */
    readonly array: boolean;
    /** The allowed values, from a JSON Schema `enum`. */
    readonly choices: readonly string[] | undefined;
    /** Required by the schema and without a default. */
    readonly required: boolean;
    /** The schema's default, for help only: defaults are applied by validation, not by the parser. */
    readonly defaultValue: unknown;
    /** The index among the command's `args`; undefined for a flag-only key. */
    readonly position: number | undefined;
    /** A positional array that takes every remaining argument. Only the last one. */
    readonly variadic: boolean;
    /** The schema's `description` (Zod `.describe()`): help text. */
    readonly description: string | undefined;
};
/** `maxBatches` → `max-batches`. */
export declare function kebabCase(key: string): string;
/** The output modes `-o` takes. `auto` is json when stdout is not a terminal, else text. */
export declare const OUTPUT_CHOICES: readonly ['auto', 'text', 'json', 'ndjson'];
/** The flags every command takes. Their keys and flags are reserved: an input schema may not use them. */
export declare const GLOBAL_FLAGS: readonly FlagSpec[];
/** True when a spec's key or flag is a global one. */
export declare function isGlobal(spec: FlagSpec): boolean;
/**
 * One `FlagSpec` per property of the schema's JSON Schema input. `args` names
 * the positionals in order; an array may only be the last one. A schema that
 * is not an object, `args` that name a missing key, or a key that collides
 * with a global flag is a programming error and throws.
 */
export declare function flagsOf(schema: SchemaWithJson, args?: readonly string[]): readonly FlagSpec[];
//# sourceMappingURL=flags.d.ts.map
import { isFailure } from '@arki/failure';
/*
 * The runtime tells a step from an around by `fn.length`: an around must declare `next`, so it has two
 * or more parameters. A step must declare at most one. A default value (`(ctx, next = x) => ...`) or a
 * rest parameter stops `.length` counting, so an around with either is taken for a step; a step with a
 * second parameter is taken for an around. Write them with plain parameters.
 */
export function isAround(fn) {
    return fn.length >= 2;
}
/**
 * Run `last` inside `items`, in order. A step's keys are merged into the context for what follows; a
 * refusal is returned as the result without calling anything after it. An around receives a `next`
 * that runs the rest of the list.
 */
export async function runWith(items, ctx, last) {
    const [head, ...rest] = items;
    if (head === undefined)
        return last(ctx);
    if (isAround(head))
        return head(ctx, async () => runWith(rest, ctx, last));
    const added = await head(ctx);
    if (isFailure(added))
        return added;
    return runWith(rest, Object.assign({}, ctx, added), last);
}
//# sourceMappingURL=with.js.map
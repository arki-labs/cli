function line(text) {
    return text.endsWith('\n') ? text : `${text}\n`;
}
export function createUi({ mode, quiet, stdout, stderr }) {
    const text = mode === 'text';
    const talk = text && !quiet;
    return {
        out: value => {
            if (text)
                stdout(line(value));
        },
        info: value => {
            if (talk)
                stderr(line(value));
        },
        warn: value => {
            if (talk)
                stderr(line(`warning: ${value}`));
        },
    };
}
//# sourceMappingURL=ui.js.map
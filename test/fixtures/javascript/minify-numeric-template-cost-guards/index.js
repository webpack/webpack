function tag(parts, value) { console.log(parts.raw[0], value); }
tag`${4 ** 14}`;
console.log(`prefix ${4 ** 14}`, `${4 ** 11}`, `${4 ** 12}`, `${4 ** 14}`);
console.log(`${undefined}`, `${Infinity}`, `${NaN}`);
console.log(`${{ toString() { console.log("convert"); return "object"; } }}`);
console.log(`${/* kept */ 4 ** 14}`);
console.log(`quote " ${1 / 0}`, `backtick \` ${1 / 0}`, `slash \\ ${1 / 0}`);
console.log(`dollar \${ ${1 / 0}`, `\u2603 ${1 / 0}`, `line\n${1 / 0}`);
console.log(`</script>${1 / 0}`, `${-0}`);

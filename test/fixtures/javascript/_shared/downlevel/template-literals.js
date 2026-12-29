const log = [];
const tag = (strings, ...values) => { log.push(Object.isFrozen(strings)); return strings.raw.join("|") + values.join("+") + strings[0]; };
const name = "x"; const object = { toString: () => "string", valueOf: () => "value" };
const same = () => ((s) => s)`a${name}`;
console.log(`a${1 + 1}b${name}`, `${object}`, `${name}${name}`, `line
\t"quoted" 'single' \``, tag`one\n${name}two${2}`, tag``, same() === same(), log.join());
try { `${Symbol("s")}`; console.log("none"); } catch (error) { console.log(error instanceof TypeError); }

// Mangling renames the property not quoted, so the two calls stay apart.
const calls = [];
const holder = { run: () => calls.push("renamed") };
holder["run"] = () => calls.push("quoted");
const pick = (quoted) => (quoted ? holder["run"]() : holder.run());
pick(true);
pick(false);
console.log(calls.join());

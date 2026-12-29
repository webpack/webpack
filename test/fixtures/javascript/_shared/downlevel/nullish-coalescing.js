const log = [];
const note = (value) => { log.push(value); return value; };
const pick = (value) => { if (value ?? false) return "set"; return value ?? note("default"); };
for (const value of [0, "", false, null, undefined, "x"]) {
	const { a } = { a: value };
	console.log(pick(value), value ?? "d", (value ?? null) === null, !(value ?? true), note(a) ?? note("b") ?? "c", (value?.length ?? -1) + 1);
	value ?? note("unread");
}
console.log(JSON.stringify(log));

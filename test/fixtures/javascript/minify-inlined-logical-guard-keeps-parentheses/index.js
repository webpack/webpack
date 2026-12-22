function orGuard(a, b, c, g) {
	const x = a() || b();
	if (!x) return;
	if (c()) g();
}

function nullishGuard(a, b, c, g) {
	const x = a() ?? b();
	if (!x) return;
	if (c()) g();
}

function isMatch(items, key, conditions) {
	const matches = items.includes("*") || items.includes(key);
	if (!matches) return false;
	if (conditions.every((condition) => condition())) {
		return true;
	}
	return false;
}

globalThis.orGuard = orGuard;
globalThis.nullishGuard = nullishGuard;
globalThis.isMatch = isMatch;

const calls = [];
const yes = () => 1;
const no = () => 0;
globalThis.orGuard(yes, no, no, () => calls.push("or"));
globalThis.orGuard(no, yes, yes, () => calls.push("or rest"));
globalThis.nullishGuard(yes, no, no, () => calls.push("nullish"));
globalThis.nullishGuard(() => null, yes, yes, () => calls.push("nullish rest"));
console.log(
	calls.join(","),
	globalThis.isMatch(["*"], "example", [() => false]),
	globalThis.isMatch(["*"], "example", [() => true])
);

const log = [];
function step(name) {
	log.push(name);
}
function guarded(ready, value) {
	if (!ready || !value) return;
	step("first");
	step("second");
}
function chained(ready, value, extra) {
	if (!ready || !value) return;
	if (!extra) return;
	step("chained");
}
function nested(ready, value, other) {
	if (!(ready && other) || !value) return;
	step("nested");
}
for (const ready of [true, false]) {
	for (const value of [0, 1]) {
		guarded(ready, value);
		chained(ready, value, value);
		nested(ready, value, !ready);
	}
}
console.log(log.join(","));

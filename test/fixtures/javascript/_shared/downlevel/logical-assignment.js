const log = [];
const box = { get v() { log.push("get"); return this.x; }, set v(y) { log.push("set" + y); this.x = y; } };
const of = () => { log.push("of"); return box; };
for (const start of [null, 0, 1]) {
	box.x = start; of().v ??= "n"; console.log(box.x);
	box.x = start; of()["v"] ||= "o"; console.log(box.x);
	box.x = start; of().v &&= "a"; console.log(box.x);
	let local = start; local ??= log.push("local"); local ||= "or"; local &&= local + 1;
	if (local ??= 0) console.log(local);
	console.log((box.y ??= start) ?? "none");
}
console.log(log.join());

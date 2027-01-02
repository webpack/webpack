const values = seed => {
	console.log("values", seed);
	return [seed, seed + 1];
};

(() => {
	let list;
	list = values(1);
	for (var item of list) console.log(item);
})();
(() => {
	let record;
	record = values(2);
	for (var key in record) console.log(key);
})();
(() => {
	let twice;
	twice = values(3);
	for (const item of twice) console.log(item, twice.length);
})();

// The head's own name is in its dead zone where the value would read it.
globalThis.b = 4;
const shadowed = values(b);
for (let b of shadowed) console.log(b);
(() => {
	var hidden = values(b);
	for (let b of hidden) console.log(b);
	var kept = values(b);
	for (const b in kept) console.log(b);
})();

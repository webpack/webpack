const seen = [];
function sets(target, key, on) {
	if (on) {
		seen.push(key);
		target[key] = on;
	}
	seen.push("after");
	return target;
}
function record(cache, item) {
	if (!cache[item.name]) {
		const made = { name: item.name };
		if (item.root) made.root = item.root;
		if (item.base) made.base = item.base;
		cache[item.name] = made;
	}
	return cache[item.name];
}
function clears(events, all) {
	if (!all) {
		for (const name in events) seen.push(name);
		seen.push("all");
	} else if (events[all]) {
		seen.push(events[all]);
		delete events[all];
	}
	return events;
}
function route(state, name) {
	if (name == null) name = state.name;
	name = name.replace("#", "");
	if (state.current === name) return;
	state.current = name;
	seen.push(name);
}
function primes(count) {
	const first = [];
	const all = [];
	for (let found = 0, i = 2; found < count; i++) {
		if (all.every((other) => i % other)) {
			if (found < 2) first[found] = i;
			all[found] = i;
			found++;
		}
	}
	return [first, all];
}
const state = { name: "#home" };
route(state);
route(state, "home");
route(state, "#next");
console.log(JSON.stringify([state, primes(4)]));
const cache = {};
console.log(JSON.stringify([sets({}, "a", 1), sets({}, "b", 0)]));
console.log(record(cache, { name: "n", root: 1 }) === record(cache, { name: "n" }));
console.log(JSON.stringify([cache, clears({ x: 1, y: 2 }, "x"), clears({ z: 1 })]));
console.log(seen.join());

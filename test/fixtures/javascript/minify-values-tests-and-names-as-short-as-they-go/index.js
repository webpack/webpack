// Each prints the shorter of two forms giving the same value, test or name.
var log = [];
function note(value) {
	log.push(String(value));
	return value;
}
function given(value, other) {
	var kept;
	var next = (kept = other.first) != null ? kept : 1;
	kept -= value;
	return [next, kept];
}
function negated(first, second, third) {
	var tested = !(first == 1 || second == 2) ? note("neither") : note("either");
	var unless = !(first || second) ? false : note(third);
	var boolean = !(first == 1 || second == 2) ? false : note(third);
	return [tested, unless, boolean, third ?? !(first == 1 || second == 2)];
}
function guards(value, first, second) {
	if (value === 1 || value === 2 || value === 3) {
		note(first);
		note(second);
	}
	!(note(value), first) && note("last");
}
function beside(list) {
	var found = [];
	for (var i = 0; i < list.length; i++) {
		var item = list[i];
		if (!item) continue;
		var value;
		try {
			value = item.get();
		} catch (_error) {
			continue;
		}
		found.push(value, item.name);
	}
	return found;
}
function choose(kind) {
	var picked = [];
	if (kind === 1) picked.push("one");
	else picked.push("other");
	return picked;
}
function fixed() {
	return { member: 1 };
}
function read() {
	var held = fixed();
	return held.member;
}
[note(5) ? 1 : 2, note(6) ? note(7) : null];
({ key: note(0) ? null : note(8) });
console.log(fixed(), fixed(), read());
console.log(String(given(2, {})), String(given(2, { first: 5 })));
console.log(String(negated(0, 0)), String(negated(1, 0, 3)));
guards(1, 2, 3);
guards(4, 0, 6);
console.log(String(beside([null, { name: "a", get: Object }, { name: "b" }])));
console.log(String(choose(1)), String(choose(2)));
console.log(log.join());

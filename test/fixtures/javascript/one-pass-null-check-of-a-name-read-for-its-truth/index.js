var seen = [];
function loose(value) {
	if (value != null && value) seen.push("loose");
}
function strict(value) {
	return undefined !== value && value ? "set" : "unset";
}
function negated(value) {
	return !(value !== null && value);
}
function joined(value, other) {
	return value != null && value && other ? 1 : 2;
}
function looped(node) {
	var steps = 0;
	while (node != null && node) {
		steps++;
		node = node.next;
	}
	return steps;
}
var values = [null, undefined, 0, "", "set", 2];
values.forEach(loose);
console.log(
	seen,
	values.map(strict),
	values.map(negated),
	values.map((value) => joined(value, 1)),
	looped({ next: { next: null } })
);

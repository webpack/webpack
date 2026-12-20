function selected(value) {
	var result = value.member;
	if (result) return result;
	return value;
}

let reads = 0;
const truthy = { get member() { reads++; return "hit"; } };
const falsy = { get member() { reads++; return 0; } };
console.log(selected(truthy), selected(falsy) === falsy, reads);

let observed;
function shadowed(value, result) {
	var result = value.member;
	if (result) return result;
	return value;
}
const aliasing = {
	get member() {
		observed = shadowed.arguments;
		return "after";
	}
};
console.log(shadowed(aliasing, "before"), observed[1]);

function separated(value) {
	var result = value.member;
	value.member = "changed";
	if (result) return result;
	return value;
}
const changed = { member: "before" };
console.log(separated(changed), changed.member);

function captured(value) {
	var result = value.member;
	function read() { return result; }
	if (result) return result;
	return read;
}
const empty = { member: 0 };
const read = captured(empty);
empty.member = "later";
console.log(read());

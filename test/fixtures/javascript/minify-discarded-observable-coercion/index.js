const events = [];
function make() {
	events.push("make");
	return {
		valueOf() {
			events.push("valueOf");
			return 1;
		}
	};
}
function key() {
	events.push("key");
	return {
		[Symbol.toPrimitive]() {
			events.push("convert");
			return "x";
		}
	};
}
events.push("eq");
make() == 1;
events.push("neq");
make() != 1;
events.push("nested");
(1 == make()) | 3;
events.push("instance");
(class {
	[key()]() {}
});
events.push("static");
(class {
	static [key()] = 2;
});
events.push("nullish");
make() == null;
const bound = {
	[Symbol.toPrimitive]() {
		events.push("bound:convert");
		return 1;
	}
};
events.push("bound:eq");
bound == 1;
events.push("bound:neq");
bound != 1;
events.push("bound:nested");
(1 == bound) | 3;
console.log(events.join(","));

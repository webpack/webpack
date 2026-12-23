function guarded() {
	if (typeof inner === "function") return;
	label: function inner() {}
	console.log("guarded");
}
function chained(first, second) {
	if (first) return "first";
	if (typeof inner !== "function") return "second";
	outer: label: function inner() {}
	console.log("chained");
}
function broken() {
	block: {
		if (typeof inner === "function") break block;
		label: function inner() {}
		console.log("broken");
	}
	console.log("after");
}
function branched(value) {
	console.log(typeof inner);
	switch (value) {
		default:
			label: function inner() {}
			console.log("branched");
	}
}
function defaulted(value) {
	console.log(typeof inner);
	switch (value) {
		default:
			label: function inner() {}
	}
}
function matched() {
	console.log(typeof inner);
	switch (1) {
		case 1:
			label: function inner() {}
			console.log("matched");
	}
}
function unmatched() {
	switch (1) {
		case 1:
			console.log(typeof inner);
			break;
		case 2:
			label: function inner() {}
	}
}
function nested(value) {
	if (value) {
		label: function inner() {}
		console.log(typeof inner);
	}
}
guarded();
console.log(chained(0));
broken();
branched(1);
defaulted(1);
matched();
unmatched();
nested(1);
function shadowed(inner) {
	class Reader {
		read() {
			return inner;
		}
	}
	{
		label: function inner() {}
		console.log(new Reader().read(), typeof inner);
	}
}
function assigned(value) {
	var inner;
	switch (value) {
		case 1:
			inner = 1;
			console.log(inner);
			break;
		case 2:
			label: function inner() {}
			console.log("assigned");
			break;
		default:
			console.log(typeof inner);
	}
}
shadowed(5);
assigned(1);
assigned(2);
assigned(3);

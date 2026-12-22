var events = [];
function attempt(call) {
	try {
		call();
	} catch (error) {
		events.push(error.name);
	}
}
attempt(function () {
	[events.push("callee")]({ method() { return missing; } }, events.push("argument"));
});
attempt(function () {
	[]({ [({ toString() { events.push("key"); return "x"; } })]: 1 });
});
attempt(function () {
	[](...{
		[Symbol.iterator]() {
			events.push("iterator");
			return { next() { events.push("next"); return { done: true }; } };
		}
	});
});
attempt(function () {
	[](class extends [void 0][0] { static [events.push("unreached")]() {} });
});
attempt(function () {
	[]({ method() {} }, missingArgument);
});
(/* @__PURE__ */ (() => true)() ? () => events.push("known") : () => events.push("wrong"))();
function selector(value) {
	events.push("select");
	return value;
}
(selector(true) ? () => events.push("yes") : () => events.push("no"))();
(selector(false) ? () => events.push("yes") : () => events.push("no"))();
(selector(true) ? function (value) { events.push(this === undefined, value); } : function () {})(events.push("value"));
function wrap(value) {
	if (arguments.length === 1) value = [value];
	return value;
}
console.log(JSON.stringify(events), JSON.stringify(wrap(3)), JSON.stringify(wrap(3, 4)));
console.log(String.fromCharCode(0, 48, 0, 57), String.fromCharCode(0) + "1");

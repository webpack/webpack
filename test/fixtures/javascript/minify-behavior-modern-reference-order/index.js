let events = [];
let stored;
const object = {
	get value() { events.push("get"); return stored; },
	set value(value) { events.push("set:" + value); stored = value; }
};
const key = { [Symbol.toPrimitive](hint) { events.push("key:" + hint); return "value"; } };
function base() { events.push("base"); return object; }
function right() { events.push("right"); return 7; }
for (const value of [undefined, null, false, 0, 1]) {
	stored = value; events = [];
	base()[key] ??= right();
	console.log("nullish", String(value), stored, events.join("|"));
	stored = value; events = [];
	base()[key] ||= right();
	console.log("or", String(value), stored, events.join("|"));
	stored = value; events = [];
	base()[key] &&= right();
	console.log("and", String(value), stored, events.join("|"));
}

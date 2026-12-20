const events = [];
function key(value) { events.push("key:" + value); return value; }
class Base {
	constructor() { events.push("base"); this.value = 1; }
}
function heritage() { events.push("extends"); return Base; }
class Value extends heritage() {
	[key("field")] = (events.push("instance field"), 2);
	#secret = (events.push("private field"), 3);
	static [key("staticField")] = (events.push("static field"), 4);
	static { events.push("static block"); }
	constructor() {
		events.push("before super");
		super();
		events.push("after super:" + this.#secret);
	}
	[key("read")]() { return this.#secret + this.field + this.value; }
}
console.log(events.join("|"));
events.length = 0;
const value = new Value();
console.log(value.read(), Value.staticField, events.join("|"));

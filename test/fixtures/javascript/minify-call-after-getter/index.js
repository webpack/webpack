const events = [];
const log = console.log;
const descriptor = Object.getOwnPropertyDescriptor(console, "log");
Object.defineProperty(console, "log", {
	configurable: true,
	get() {
		events.push("callee");
		return (value) => events.push(value);
	}
});
Object.defineProperty(Number.prototype, "conditionalFixtureValue", {
	configurable: true,
	get() {
		events.push("test");
		return true;
	}
});
if ((1).conditionalFixtureValue) console.log("yes");
else console.log("no");
delete Number.prototype.conditionalFixtureValue;
Object.defineProperty(console, "log", descriptor);
log(events.join(","));

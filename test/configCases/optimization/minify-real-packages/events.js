// The slash bundles the npm implementation instead of Node's external builtin.
const EventEmitter = require("events/");

it("events preserves once listeners and nested emission order", () => {
	const emitter = new EventEmitter();
	const log = [];
	emitter.once("message", (value) => {
		log.push(`once:${value}`);
		emitter.emit("message", "nested");
	});
	emitter.on("message", (value) => log.push(`on:${value}`));
	expect(emitter.emit("message", "outer")).toBe(true);
	expect(log).toEqual(["once:outer", "on:nested", "on:outer"]);
	expect(emitter.listenerCount("message")).toBe(1);
});

it("events removes listeners and propagates unhandled errors", () => {
	const emitter = new EventEmitter();
	const listener = jest.fn();
	emitter.on("update", listener);
	emitter.emit("update", 7);
	emitter.removeListener("update", listener);
	expect(emitter.emit("update", 8)).toBe(false);
	expect(listener).toHaveBeenCalledTimes(1);
	expect(listener).toHaveBeenCalledWith(7);
	const failure = new Error("offline");
	expect(() => emitter.emit("error", failure)).toThrow(failure);
});

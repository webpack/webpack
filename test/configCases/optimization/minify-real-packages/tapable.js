const {
	AsyncSeriesWaterfallHook,
	SyncBailHook,
	SyncWaterfallHook
} = require("tapable");

it("tapable compiles ordered waterfall and bail hooks", () => {
	const waterfall = new SyncWaterfallHook(["value"]);
	const calls = [];
	waterfall.tap({ name: "last", stage: 10 }, (value) => {
		calls.push("last");
		return value * 2;
	});
	waterfall.tap({ name: "first", stage: -10 }, (value) => {
		calls.push("first");
		return value + 1;
	});
	expect(waterfall.call(3)).toBe(8);
	expect(calls).toEqual(["first", "last"]);
	const bail = new SyncBailHook(["value"]);
	bail.tap("empty", () => undefined);
	bail.tap("answer", (value) => value + 2);
	bail.tap("unreachable", () => {
		throw new Error("too late");
	});
	expect(bail.call(5)).toBe(7);
});

it("tapable compiles callback and promise waterfall taps", async () => {
	const hook = new AsyncSeriesWaterfallHook(["value"]);
	hook.tapAsync("callback", (value, callback) => callback(null, value + 2));
	hook.tapPromise("promise", (value) => Promise.resolve(value * 3));
	expect(await hook.promise(4)).toBe(18);
});

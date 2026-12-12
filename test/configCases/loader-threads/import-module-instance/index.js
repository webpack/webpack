it("keeps on a thread a loader whose imports a clone keeps as they are", () => {
	expect(require("./kept.txt")).toEqual({
		thread: true,
		thrown: true,
		key: [1],
		value: 1,
		default: "default"
	});
});

it("builds on the main thread a loader importing point.js", () => {
	expect(require("./changed.txt?point")).toEqual({ thread: false, read: 1 });
});

it("builds on the main thread a loader importing bytes.js", () => {
	expect(require("./changed.txt?bytes")).toEqual({ thread: false, read: true });
});

it("builds on the main thread a loader importing nested.js", () => {
	expect(require("./changed.txt?nested")).toEqual({ thread: false, read: true });
});

it("builds on the main thread a loader importing registry.js", () => {
	expect(require("./changed.txt?registry")).toEqual({ thread: false, read: "Registry" });
});

it("builds on the main thread a loader importing bag.js", () => {
	expect(require("./changed.txt?bag")).toEqual({ thread: false, read: "Bag" });
});

it("builds on the main thread a loader importing coded.js", () => {
	expect(require("./changed.txt?coded")).toEqual({ thread: false, read: "E_CODE" });
});

it("builds on the main thread a loader importing hidden.js", () => {
	expect(require("./changed.txt?hidden")).toEqual({ thread: false, read: "E_HIDDEN" });
});

it("builds on the main thread a loader importing caused.js", () => {
	expect(require("./changed.txt?caused")).toEqual({ thread: false, read: "cause" });
});

it("builds on the main thread a loader importing custom.js", () => {
	expect(require("./changed.txt?custom")).toEqual({ thread: false, read: "CustomError" });
});

it("builds on the main thread a loader importing pattern.js", () => {
	expect(require("./changed.txt?pattern")).toEqual({ thread: false, read: 3 });
});

it("builds on the main thread a loader importing empty.js", () => {
	expect(require("./changed.txt?empty")).toEqual({ thread: false, read: null });
});

it("builds on the main thread a loader importing list.js", () => {
	expect(require("./changed.txt?list")).toEqual({ thread: false, read: "List" });
});

it("builds on the main thread a loader importing getter.js", () => {
	expect(require("./changed.txt?getter")).toEqual({ thread: false, read: ["thrown"] });
});

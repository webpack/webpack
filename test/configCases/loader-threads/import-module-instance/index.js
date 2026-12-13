/** @typedef {Record<string, string | number | boolean | number[] | string[] | null>} Result */
/** @typedef {{ name: string, result: Result, next: Link | null }} Link */

// A loader's import still pending sends every module that starts meanwhile to
// the main thread unasked, so the modules build one after another
/** @type {Map<string, Result>} */
const results = new Map();
for (
	let link = /** @type {Link | null} */ (require("./kept.txt"));
	link;
	link = link.next
) {
	results.set(link.name, link.result);
}

it("keeps on a thread a loader whose imports a clone keeps as they are", () => {
	expect(results.get("kept")).toEqual({
		thread: true,
		thrown: true,
		key: [1],
		value: 1,
		default: "default"
	});
});

it("builds on the main thread a loader importing point.js", () => {
	expect(results.get("point")).toEqual({ thread: false, read: 1 });
});

it("builds on the main thread a loader importing bytes.js", () => {
	expect(results.get("bytes")).toEqual({ thread: false, read: true });
});

it("builds on the main thread a loader importing nested.js", () => {
	expect(results.get("nested")).toEqual({ thread: false, read: true });
});

it("builds on the main thread a loader importing registry.js", () => {
	expect(results.get("registry")).toEqual({ thread: false, read: "Registry" });
});

it("builds on the main thread a loader importing bag.js", () => {
	expect(results.get("bag")).toEqual({ thread: false, read: "Bag" });
});

it("builds on the main thread a loader importing coded.js", () => {
	expect(results.get("coded")).toEqual({ thread: false, read: "E_CODE" });
});

it("builds on the main thread a loader importing hidden.js", () => {
	expect(results.get("hidden")).toEqual({ thread: false, read: "E_HIDDEN" });
});

it("builds on the main thread a loader importing caused.js", () => {
	expect(results.get("caused")).toEqual({ thread: false, read: "cause" });
});

it("builds on the main thread a loader importing custom.js", () => {
	expect(results.get("custom")).toEqual({ thread: false, read: "CustomError" });
});

it("builds on the main thread a loader importing pattern.js", () => {
	expect(results.get("pattern")).toEqual({ thread: false, read: 3 });
});

it("builds on the main thread a loader importing empty.js", () => {
	expect(results.get("empty")).toEqual({ thread: false, read: null });
});

it("builds on the main thread a loader importing list.js", () => {
	expect(results.get("list")).toEqual({ thread: false, read: "List" });
});

it("builds on the main thread a loader importing getter.js", () => {
	expect(results.get("getter")).toEqual({ thread: false, read: ["thrown"] });
});

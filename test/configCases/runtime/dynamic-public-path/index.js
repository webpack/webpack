import { calls } from "./setup";
import file from "./file.txt";

it("should resolve asset urls through __webpack_dynamic_public_path__", () => {
	expect(file.startsWith("dynamic/")).toBe(true);
	expect(file.endsWith(".txt")).toBe(true);
	expect(calls).toContain(file.slice("dynamic/".length));
});

it("should resolve chunk urls through __webpack_dynamic_public_path__ on every load", () => {
	const before = calls.length;
	const promise = import(/* webpackChunkName: "lazy" */ "./lazy");

	// the script tag was created with the url the function returned
	expect(document.head._children).toHaveLength(1);
	const script = document.head._children[0];
	expect(script.src).toMatch(/\/dynamic\/lazy\.chunk\.js$/);
	expect(calls.length).toBeGreaterThan(before);
	expect(calls[calls.length - 1]).toBe("lazy.chunk.js");

	// the test environment does not load scripts, so do what a browser would
	__non_webpack_require__("./lazy.chunk.js");
	script.onload();

	return promise.then((module) => {
		expect(module).toEqual(nsObj({ default: "lazy" }));
	});
});

it("should expose a function to reassign", () => {
	expect(typeof __webpack_dynamic_public_path__).toBe("function");
});

it("should use reassigned resolver on subsequent chunk loads", () => {
	const secondCalls = [];
	__webpack_dynamic_public_path__ = (path) => {
		secondCalls.push(path);
		return "reassigned/" + path;
	};

	const promise = import(/* webpackChunkName: "async" */ "./async");
	const scripts = document.head._children;
	const script = scripts[scripts.length - 1];
	expect(script.src).toMatch(/\/reassigned\/async\.chunk\.js$/);
	expect(secondCalls).toEqual(["async.chunk.js"]);

	__non_webpack_require__("./async.chunk.js");
	script.onload();

	return promise.then((module) => {
		expect(module).toEqual(nsObj({ default: "chunk-loaded" }));
	});
});

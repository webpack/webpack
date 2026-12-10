import * as style from "./style.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should work with js", done => {
	import('./async.js').then(x => {
		expect(x.name).toBe("async")
		done();
	}, done);
});

it("should work with css", done => {
	expect(style).toEqual({});

	const computedStyle = getComputedStyle(document.body);

	expect(computedStyle.getPropertyValue("background")).toBe("green");
	// The minimizer spells a color its shortest way.
	expect(computedStyle.getPropertyValue("color")).toBe(
		MINIMIZE ? "#ff0" : "yellow"
	);

	import("./async.css").then(x => {
		expect(x).toEqual({});

		const style = getComputedStyle(document.body);

		expect(style.getPropertyValue("background")).toBe(
			MINIMIZE ? "#ff0" : "yellow"
		);
		expect(style.getPropertyValue("color")).toBe("green");

		done();
	}, done);
});

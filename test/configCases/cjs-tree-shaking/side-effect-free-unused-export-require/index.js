import { NodeSDK } from "./sdk-node.cjs";

export const sdk = new NodeSDK();

// `tracing` is never imported; the side-effect-free reexport target is dropped.
it("drops a side-effect-free module behind an unused cjs re-export", () => {
	expect(sdk).toBeInstanceOf(NodeSDK);
	expect("./utility.cjs" in __webpack_modules__).toBe(false);
	const src = String(__webpack_modules__["./sdk-node.cjs"]);
	expect(src).not.toMatch(/utility\.cjs/);
	// a minimizer drops the comment and the unused value
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(src).toMatch(/\/\* unused reexport \*\/ 0/);
	}
});

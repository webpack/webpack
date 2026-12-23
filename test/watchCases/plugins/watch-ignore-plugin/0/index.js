import value from "./file"
import globValue from "./glob-ignored"
import a from "./a"
import globalA from "./global-a"
import globalB from "./global-b"
import stickyA from "./sticky-a"
import stickyB from "./sticky-b"
const req = require.context("./foo", false, /^.*\.js$/);
it("should ignore change to file and directory", function() {
	expect(a).toBe(+WATCH_STEP);
	expect(req.keys()).toEqual(["./0.js"])
	expect(value).toBe(1);
	expect(globValue).toBe(1);
});

it("should ignore every file a global or sticky regexp matches", function() {
	expect([globalA, globalB]).toEqual([1, 1]);
	expect([stickyA, stickyB]).toEqual([1, 1]);
});

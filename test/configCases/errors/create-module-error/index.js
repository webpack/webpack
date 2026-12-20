// `var` (not `const`) so the parser cannot fold the branch away and drop the
// dependency — the module must be created, only never executed.
var never = false;

it("should report what a createModule tap failed with", () => {
	if (never) {
		require("./rejected.js");
	}
});

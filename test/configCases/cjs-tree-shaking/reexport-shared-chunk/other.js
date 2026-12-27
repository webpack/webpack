const reexport = require("./reexport");

it("should run the shared module in a runtime that uses none of its re-exports", () => {
	expect(reexport.own).toBe("own");
	// the side effects of the targets stay
	expect(require("./log")).toEqual(["effect", "nested"]);
});

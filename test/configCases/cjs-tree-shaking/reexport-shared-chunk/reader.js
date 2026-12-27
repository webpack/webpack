const reexport = require("./reexport");

it("should read every re-export in the runtime that uses them", () => {
	expect(reexport.whole.value).toBe("whole");
	expect(reexport.defined.value).toBe("whole");
	expect(reexport.deep).toBe("deep");
	expect(reexport.lazy).toBe("deep");
	expect(reexport.inline.value).toBe("inline");
	expect(reexport.inlineNested).toBe("inline nested");
});

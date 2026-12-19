it("should compile", () => {});

// never called: the module fails to build
export function load() {
	return require("./loader!./data.js");
}

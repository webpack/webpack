it("should compile", () => {});

// never called: both modules are restored with the same id
export function load() {
	return require("./a") + require("./b");
}

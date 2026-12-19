it("should compile", () => {});

// never called: the context module fails to build
export function load() {
	return require.context("./dir", false, /\.js$/, "bogus");
}

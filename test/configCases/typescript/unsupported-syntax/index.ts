it("reports syntax Node.js does not strip as a module error", () => {
	expect(() => require("./enum.ts")).toThrow(
		/TypeScript enum is not supported in strip-only mode/
	);
});

it("reports a namespace whose line break makes its type a value", () => {
	expect(() => require("./namespace.ts")).toThrow(
		/TypeScript namespace declaration is not supported in strip-only mode/
	);
});

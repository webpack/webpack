it("should not add the TSX loader hint to other TypeScript errors", () => {
	expect(() => require("./component.tsx")).toThrow(
		/TypeScript enum is not supported in strip-only mode/
	);
	expect(() => require("./component.tsx")).not.toThrow(
		/does not support \.tsx\/JSX/
	);
});

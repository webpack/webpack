it("should report JSX in a .tsx file with a custom parse function", () => {
	expect(() => require("./component.tsx")).toThrow(
		/experiments\.typescript does not support \.tsx\/JSX/
	);
});

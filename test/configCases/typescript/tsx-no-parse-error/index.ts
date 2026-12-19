it("should report JSX in an unparsed .tsx file", () => {
	expect(() => require("./component.tsx")).toThrow(
		/experiments\.typescript does not support \.tsx\/JSX/
	);
});

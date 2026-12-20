it("should report JSX left by a loader in a .tsx file", () => {
	expect(() => require("./component.tsx")).toThrow(
		/experiments\.typescript does not support \.tsx\/JSX/
	);
});

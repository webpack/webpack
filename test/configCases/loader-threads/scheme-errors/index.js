it("reports a scheme no readResource tap reads", () => {
	expect(() => require("./unhandled")).toThrow(
		/Reading from "unhandled:value" is not handled by plugins \(Unhandled scheme\)/
	);
});

it("reports a readResource tap that fails", () => {
	expect(() => require("./failing")).toThrow(/read failed/);
});

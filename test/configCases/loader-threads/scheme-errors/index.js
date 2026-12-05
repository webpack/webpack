it("reports a scheme no readResource tap reads", () => {
	expect(() => require("./unhandled")).toThrow(/unhandled:value/);
});

it("reports a readResource tap that fails", () => {
	expect(() => require("./failing")).toThrow(/read failed/);
});

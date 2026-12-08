import "./index";

it("should keep the third consumer executable", async () => {
	expect((await import("./legacy")).default).toBe("shared:legacy");
});

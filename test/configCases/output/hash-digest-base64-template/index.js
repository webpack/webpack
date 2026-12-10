it("should compile an unloaded async chunk", () => {
	if (Math.random() < 0) import("./lazy");
});

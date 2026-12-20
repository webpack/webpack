const start = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "classic" });
if (Math.random() < 0) start();

it("should report a classic worker a plugin split", () => {
	expect(typeof start).toBe("function");
});

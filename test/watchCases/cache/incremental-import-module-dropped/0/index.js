import generated from "./generated.txt";

it("should run the loader's import", () => {
	expect(generated).toBe("run 0");
	expect(STATS_JSON.assets.some(({ name }) => name === "run.txt")).toBe(true);
});

const result = require("./a.txt");

it("runs rebuild 2 on the same thread, with the loader still loaded", () => {
	expect(result.value).toBe("step-2");
	// The thread's module cache still holds the loader: no second load
	expect(result.loads).toBe(1);
	// The same loader instance ran every build's job
	expect(result.jobs).toBe(3);
});

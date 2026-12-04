const result = require("./a.txt");

it("runs rebuild 1 on the same thread, with the loader still loaded", () => {
	expect(result.value).toBe("step-1");
	// The thread's module cache still holds the loader: no second load
	expect(result.loads).toBe(1);
	// The same loader instance ran every build's job
	expect(result.jobs).toBe(2);
});

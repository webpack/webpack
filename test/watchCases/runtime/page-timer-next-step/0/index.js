import "./changing-file";

// Set while the page loads, which for a later step is before the previous
// step's tests have ended.
const timer = new Promise((resolve) => {
	setTimeout(() => resolve("fired"), 300);
});

it("should run a timer set while the page loaded", async () => {
	await expect(timer).resolves.toBe("fired");
});

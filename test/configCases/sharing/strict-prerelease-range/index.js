it("should load a prerelease inside a range of two comparators", async () => {
	const { default: comparators } = await import("comparators");
	expect(comparators).toBe("comparators@2.0.0-beta.2");
});

it("should load a prerelease inside a hyphen range", async () => {
	const { default: hyphen } = await import("hyphen");
	expect(hyphen).toBe("hyphen@2.0.0-beta.2");
});

it("should reject a prerelease of the excluded next major", async () => {
	await expect(import("next-major")).rejects.toThrow(
		/Unsatisfied version 3\.0\.0-beta\.2/
	);
});

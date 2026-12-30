const fs = require("fs");
const path = require("path");

const readReport = (variant, directory) =>
	JSON.parse(
		fs.readFileSync(path.join(__dirname, variant, `${directory}.json`), "utf8")
	);

for (const variant of [
	"deterministic",
	"named",
	"natural",
	"max-size",
	"aggressive"
]) {
	it(`should emit the same assets in two directories (${variant})`, () => {
		const first = readReport(variant, "first");
		const second = readReport(variant, "second");

		expect(Object.keys(first.contents).length).toBeGreaterThan(1);
		expect(second.contents).toEqual(first.contents);
	});

	it(`should record the same ids in two directories (${variant})`, () => {
		const first = readReport(variant, "first");
		const second = readReport(variant, "second");

		expect(second.records).toEqual(first.records);
	});
}

it("should keep the original expose requests in the identifier", () => {
	// Manifest plugins parse this JSON and resolve the requests themselves.
	const { entry } = readReport("deterministic", "first");
	const [[key, { import: requests }]] = JSON.parse(
		entry.slice(entry.indexOf("["))
	);

	expect(key).toBe("./module");
	expect(requests).toHaveLength(1);
	expect(path.isAbsolute(requests[0])).toBe(true);
});

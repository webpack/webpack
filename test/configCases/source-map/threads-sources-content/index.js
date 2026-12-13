const fs = require("fs");
const path = require("path");

it("should keep the sources content of large maps stringified on threads", () => {
	const LARGE = require("./large-value");
	for (const name of ["a", "b"]) {
		const map = JSON.parse(
			fs.readFileSync(path.join(__dirname, `${name}.js.map`), "utf8")
		);
		const index = map.sources.findIndex((source) =>
			source.includes("/large.js")
		);
		expect(map.sourcesContent[index]).toBe(
			`module.exports = ${JSON.stringify(LARGE)};\n`
		);
		expect(map.file).toBe(`${name}.js`);
		expect(map.mappings.length).toBeGreaterThan(0);
	}
});

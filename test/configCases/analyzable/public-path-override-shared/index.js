import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

it("should keep the runtime form where a runtime reading the asset assigns nothing", () => {
	// `silent` reads `output.publicPath`, so `assigning`'s value cannot be baked into
	// a generated result both of them read.
	for (const name of ["assigning.mjs", "silent.mjs"]) {
		expect(read(name)).toContain('__webpack_require__.p + "shared.txt"');
	}
});

it("should spell the assigning runtime's value in neither of them", () => {
	for (const name of ["assigning.mjs", "silent.mjs"]) {
		expect(read(name)).not.toContain(
			`https://assigning.example.com/shared${".txt"}`
		);
	}
});

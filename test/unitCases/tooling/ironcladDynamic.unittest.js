"use strict";

const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-dynamic");

describeCompiled("ironclad's dynamic mode", () => {
	for (const name of fs.readdirSync(FIXTURES)) {
		it(`runs ${name} as Node.js does`, async () => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			expect(await compareDynamic(path.join(FIXTURES, name))).toEqual([]);
		}, 60000);
	}

	it("holds the runtime's places to the table of intrinsics", () => {
		const {
			INTRINSICS
		} = require("../../../tooling/ironclad/dynamic/intrinsics");

		const directory = path.join(__dirname, "../../../tooling/ironclad/dynamic");
		for (const file of ["objects.js", "operators.js", "runtime.js"]) {
			const code = fs.readFileSync(path.join(directory, file), "utf8");
			for (const [, name, place] of code.matchAll(
				/^const ((?:HOOK|WORD|SYMBOL|KEY)_\w+|\w+_PROTOTYPE|ARRAY_VALUES|ARRAY_ITERATOR_NEXT|GLOBAL_\w+) = (\d+);$/gm
			)) {
				if (/^(?:IS|FAIL)_/.test(name)) continue;
				expect([file, name, INTRINSICS[name]]).toEqual([
					file,
					name,
					Number(place)
				]);
			}
		}
	});
});

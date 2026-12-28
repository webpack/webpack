import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

it("should bake each runtime's url against the base that runtime reads", () => {
	// One module in both runtimes: the entry with a base reads the relative path
	// against it, the one without names the file beside its own url.
	expect(read("withbase.mjs")).toMatch(
		/"https:\/\/base\.example\.com\/app\/workers\/worker_js\.mjs"\s*,\s*import\.meta\.url/
	);
	expect(read("nobase.mjs")).toMatch(
		/"workers\/worker_js\.mjs"\s*,\s*import\.meta\.url/
	);
	// Built at runtime so the assertion doesn't self-match this file's source.
	expect(read("nobase.mjs")).not.toContain(`${"__webpack_require__"}.u(`);
});

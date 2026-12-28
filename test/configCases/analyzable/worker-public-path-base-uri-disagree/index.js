import fs from "fs";
import path from "path";

it("should keep the runtime form where the entries disagree about the base", async () => {
	const mod = await import(/* webpackChunkName: "shared" */ "./async.js");
	expect(typeof mod.spawn).toBe("function");

	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "shared.chunk.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;

	// `other` sets no base, so a url resolved against this entry's would be wrong
	// there - the runtime reads the path against each runtime's own `.b` instead.
	expect(source).toContain(`"workers/" + ${chunkFilename}(`);
	expect(source).not.toContain("https://base.example.com/app/");
});

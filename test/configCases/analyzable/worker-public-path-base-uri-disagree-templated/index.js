import fs from "fs";
import path from "path";

it("should keep naming the file where the runtime form would lose the hash", async () => {
	const mod = await import(/* webpackChunkName: "shared" */ "./async.js");
	expect(typeof mod.spawn).toBe("function");

	const source = fs.readFileSync(
		path.join(__STATS__.outputPath, "shared.chunk.mjs"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const chunkFilename = `${"__webpack_require__"}.u`;

	// The runtime form writes the public path as configured, so `[fullhash]` would
	// reach the output: the url is baked with the hash resolved instead.
	const specifier = /"workers\/([0-9a-f]+)\/([^"]*worker_js\.mjs)"/.exec(
		source
	);
	expect(specifier).not.toBe(null);
	expect(source).not.toContain("[fullhash]");
	expect(source).not.toContain(`${chunkFilename}(`);
	expect(__STATS__.assets.map((a) => a.name)).toContain(specifier[2]);
});

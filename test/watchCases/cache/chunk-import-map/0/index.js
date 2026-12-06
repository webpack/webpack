import fs from "fs";
import path from "path";

/**
 * Returns the current file of each named chunk, the import map and the sources.
 * @returns {{ files: Record<string, string>, map: Record<string, string>, sources: Record<string, string> }} the output
 */
const readOutput = () => {
	const stats = STATS_JSON.children.find((child) => child.name === NAME);
	expect(stats.errors).toHaveLength(0);
	const index = NAME.slice("compiler-".length);
	/** @type {Record<string, string>} */
	const files = {};
	/** @type {Record<string, string>} */
	const sources = {};
	for (const chunk of stats.chunks) {
		const name = chunk.names[0];
		if (!name || name === "bundle") continue;
		const [file] = chunk.files;
		files[name] = file;
		sources[name] = fs.readFileSync(path.join(stats.outputPath, file), "utf8");
	}
	const { imports } = JSON.parse(
		fs.readFileSync(
			path.join(stats.outputPath, `importmap-${index}.json`),
			"utf8"
		)
	);
	return { files, map: imports, sources };
};

it("should import chunks by aliases the import map resolves", () => {
	const { files, map, sources } = readOutput();
	expect(Object.keys(files).sort()).toEqual([
		"a",
		"b",
		"lib",
		"main",
		"other",
		"shared"
	]);
	const imported = new Set();
	for (const source of Object.values(sources)) {
		const importPattern = /from "\.\/([^"]+)"/g;
		let match;
		while ((match = importPattern.exec(source)) !== null) {
			imported.add(map[`/${match[1]}`]);
		}
	}
	expect([...imported].sort()).toEqual(
		[`/${files.lib}`, `/${files.shared}`].sort()
	);
	expect(Object.values(map)).toContain(`/${files.main}`);
});

it("should rename only the chunks whose modules changed", () => {
	const { files } = readOutput();
	if (WATCH_STEP === "0") {
		STATE[NAME] = files;
		return;
	}
	const before = STATE[NAME];
	for (const name of ["main", "other", "a", "b"]) {
		expect(files[name]).toBe(before[name]);
	}
	for (const name of ["lib", "shared"]) {
		expect(files[name]).not.toBe(before[name]);
	}
});

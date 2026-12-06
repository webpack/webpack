"use strict";

const { RawSource, SourceMapSource } = require("webpack-sources");
const Module = require("../../lib/module/Module");
const getOriginalLocation = require("../../lib/util/getOriginalLocation");

/** @typedef {import("webpack-sources").Source} Source */

/**
 * A module whose source after its loaders is `source`.
 * @param {Source | null} source the source
 * @returns {Module} the module
 */
const moduleWith = (source) => {
	const module = new Module("javascript/auto");
	module.originalSource = () => source;
	return module;
};

// "b" and "c" are generated lines 1 and 2, read from original lines 3 and 4,
// with generated line 2 mapped from column 2 on; line 3 has a segment with
// no original position.
const generated = "b = 1;\nc = 2;\nd = 3;";
const map = {
	version: 3,
	file: "x",
	sources: ["original.js"],
	sourcesContent: ["\n\nb = 1;\nc = 2;"],
	names: [],
	// cspell:disable-next-line
	mappings: "AAEA;EACE;A"
};

/**
 * Maps a location with a cache of its own.
 * @param {Module} module the module
 * @param {import("../../lib/graph/Dependency").DependencyLocation} loc the location
 * @returns {import("../../lib/graph/Dependency").DependencyLocation} the mapped location
 */
const locate = (module, loc) => getOriginalLocation(module, loc, new Map());

describe("getOriginalLocation", () => {
	const mapped = moduleWith(new SourceMapSource(generated, "x", map));

	it("maps start and end, keeping the distance from the segment", () => {
		expect(
			locate(mapped, {
				start: { line: 1, column: 4 },
				end: { line: 2, column: 5 },
				index: 7
			})
		).toEqual({
			start: { line: 3, column: 4 },
			end: { line: 4, column: 5 },
			index: 7
		});
	});

	it("maps a position without a column to its line", () => {
		expect(
			locate(mapped, {
				start: { line: 2 },
				end: { line: 2 }
			})
		).toEqual({ start: { line: 4 }, end: { line: 4 } });
		expect(
			locate(mapped, {
				start: { line: 2, column: 4 },
				end: { line: 2 }
			})
		).toEqual({ start: { line: 4, column: 4 }, end: { line: 4 } });
	});

	it("keeps a location in an unmapped span after a mapped one", () => {
		const loaderAdded = moduleWith(
			// cspell:disable-next-line
			new SourceMapSource(generated, "x", { ...map, mappings: "AAEA,I" })
		);
		const afterSpan = { start: { line: 1, column: 4 } };
		expect(locate(loaderAdded, afterSpan)).toBe(afterSpan);
		expect(locate(loaderAdded, { start: { line: 1, column: 3 } })).toEqual({
			start: { line: 3, column: 3 }
		});
	});

	it("keeps a location whose start has no mapping", () => {
		const beforeSegment = { start: { line: 2, column: 1 } };
		const unmappedLine = { start: { line: 3, column: 0 } };
		const pastTheEnd = { start: { line: 9, column: 0 } };
		const unmappedLineOnly = { start: { line: 3 } };
		expect(locate(mapped, unmappedLineOnly)).toBe(unmappedLineOnly);
		expect(locate(mapped, beforeSegment)).toBe(beforeSegment);
		expect(locate(mapped, unmappedLine)).toBe(unmappedLine);
		expect(locate(mapped, pastTheEnd)).toBe(pastTheEnd);
	});

	it("drops an end that has no mapping or maps before the start", () => {
		expect(
			locate(mapped, {
				start: { line: 2, column: 4 },
				end: { line: 3, column: 2 }
			})
		).toEqual({ start: { line: 4, column: 4 } });
		expect(
			locate(mapped, {
				start: { line: 2, column: 4 },
				end: { line: 1, column: 0 }
			})
		).toEqual({ start: { line: 4, column: 4 } });
		expect(
			locate(mapped, {
				start: { line: 2, column: 4 },
				end: { line: 2, column: 3 }
			})
		).toEqual({ start: { line: 4, column: 4 } });
	});

	it("reads each source's map once per cache", () => {
		const source = new SourceMapSource(generated, "x", map);
		const read = jest.spyOn(source, "map");
		const cache = new Map();
		const module = moduleWith(source);
		const loc = { start: { line: 1, column: 0 } };
		getOriginalLocation(module, loc, cache);
		getOriginalLocation(module, loc, cache);
		expect(read).toHaveBeenCalledTimes(1);
	});

	it("maps through the closest segment when segments are unsorted", () => {
		const unsorted = moduleWith(
			// cspell:disable-next-line
			new SourceMapSource(generated, "x", { ...map, mappings: "IAEI,FAAF" })
		);
		expect(locate(unsorted, { start: { line: 1, column: 3 } })).toEqual({
			start: { line: 3, column: 3 }
		});
	});

	it("keeps a location it can't map", () => {
		const loc = { start: { line: 1, column: 0 } };
		const synthetic = { name: "main", index: 0 };
		const twoSources = new SourceMapSource(generated, "x", {
			...map,
			sources: ["original.js", "other.js"],
			sourcesContent: ["", ""]
		});
		expect(locate(mapped, synthetic)).toBe(synthetic);
		expect(locate(moduleWith(null), loc)).toBe(loc);
		expect(locate(moduleWith(new RawSource("a")), loc)).toBe(loc);
		expect(locate(moduleWith(twoSources), loc)).toBe(loc);
		const invalid = new SourceMapSource(generated, "x", {
			...map,
			mappings: "!"
		});
		expect(locate(moduleWith(invalid), loc)).toBe(loc);
	});
});

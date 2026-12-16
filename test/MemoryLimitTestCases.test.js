"use strict";

/** @import { Stats } from "../" */

require("./helpers/warmup-webpack");

const os = require("os");
const path = require("path");
const fs = require("graceful-fs");
const rimraf = require("rimraf");
const webpack = require("..");
const expectNoDeprecations = require("./helpers/expectNoDeprecations");

const HEAP_SIZE_LIMIT_BYTES = 250 * 1024 * 1024;

/**
 * Creates nested objects and coordinate arrays comparable to the original JSON workload.
 * @param {number} geometryCount number of polygon objects
 * @param {number} arcCount number of coordinate arrays
 * @param {number} pointsPerArc average number of coordinate pairs per arc
 * @returns {string} serialized JSON
 */
const createJson = (geometryCount, arcCount, pointsPerArc) =>
	JSON.stringify({
		type: "Topology",
		objects: {
			polygons: {
				type: "GeometryCollection",
				geometries: Array.from({ length: geometryCount }, (_, index) => ({
					type: "Polygon",
					arcs: [
						Array.from(
							{ length: 3 + (index % 6) },
							(_, arc) => ((index + arc) % arcCount) * (arc % 2 ? -1 : 1)
						)
					],
					properties: {
						id: String(24000000 + index),
						dp: index * 3,
						de: index % 5
					}
				}))
			}
		},
		arcs: Array.from({ length: arcCount }, (_, index) =>
			Array.from({ length: pointsPerArc + (index % 5) - 2 }, (_, point) => [
				(index % 100) - 50,
				(point % 100) - 50
			])
		),
		box: [-74, 45, -73, 46],
		transform: { scale: [0.00005, 0.00003], translate: [-74, 45] }
	});

/**
 * Writes seven JSON modules without retaining their generated data during the build.
 * @param {string} directory temporary project directory
 * @returns {void}
 */
const createFixtures = (directory) => {
	const sourceDirectory = path.join(directory, "src");
	fs.mkdirSync(sourceDirectory);
	fs.writeFileSync(
		path.join(directory, "index.js"),
		'const ctx = require.context("./src", false, /\\.json$/);\n'
	);
	fs.writeFileSync(path.join(sourceDirectory, "1.json"), createJson(1, 1, 253));
	const json = createJson(3200, 8600, 6);
	for (let index = 2; index <= 7; index++) {
		fs.writeFileSync(path.join(sourceDirectory, `${index}.json`), json);
	}
};

expectNoDeprecations();

describe("MemoryLimitTestCases", () => {
	jest.setTimeout(40000);
	/** @type {string} */
	let directory;

	beforeEach(() => {
		// Module resources resolve symlinks, including macOS's temporary directory.
		directory = fs.realpathSync(
			fs.mkdtempSync(path.join(os.tmpdir(), "webpack-memory-limit-"))
		);
		createFixtures(directory);
		// Exclude fixture generation from the build's heap-growth measurement.
		if (global.gc) {
			global.gc();
			global.gc();
		}
	});

	afterEach(() => {
		rimraf.sync(directory);
	});

	it('should build "json" with heap limit of 250MiB', async () => {
		const heapSizeStart = process.memoryUsage().heapUsed;
		const compiler = webpack({
			mode: "development",
			context: directory,
			entry: "./index",
			output: {
				path: path.join(directory, "dist"),
				filename: "bundle.js"
			},
			optimization: { minimize: false }
		});
		try {
			/** @type {Promise<Stats>} */
			const build = new Promise((resolve, reject) => {
				compiler.run((err, stats) => {
					if (err) return reject(err);
					resolve(/** @type {Stats} */ (stats));
				});
			});
			const stats = await build;
			const heapUsed = process.memoryUsage().heapUsed - heapSizeStart;
			expect(heapUsed).toBeLessThanOrEqual(HEAP_SIZE_LIMIT_BYTES);
			expect(stats.toJson({ all: false, errors: true }).errors).toEqual([]);
			expect(
				[...stats.compilation.modules]
					.filter((module) => module.type === "json")
					.map((module) => module.nameForCondition())
					.sort()
			).toEqual(
				Array.from({ length: 7 }, (_, index) =>
					path.join(directory, "src", `${index + 1}.json`)
				)
			);
		} finally {
			/** @type {Promise<void>} */
			const close = new Promise((resolve, reject) => {
				compiler.close((err) => {
					if (err) return reject(err);
					resolve();
				});
			});
			await close;
		}
	});
});

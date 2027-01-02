"use strict";

const path = require("path");
const { pathToFileURL } = require("url");
const {
	getNormalizedWebpackOptions
} = require("../../lib/config/normalization");

describe("getNormalizedWebpackOptions", () => {
	describe("file URLs", () => {
		const directory = path.resolve("/dir");
		const url = pathToFileURL(directory).href;

		it("converts the options that take an absolute path", () => {
			const options = getNormalizedWebpackOptions({
				context: url,
				output: { path: url },
				recordsPath: url,
				cache: {
					type: "filesystem",
					cacheDirectory: url,
					cacheLocation: url
				},
				snapshot: {
					immutablePaths: [url],
					managedPaths: [url],
					unmanagedPaths: [url]
				}
			});

			expect(options.context).toBe(directory);
			expect(options.output.path).toBe(directory);
			expect(options.recordsInputPath).toBe(directory);
			expect(options.recordsOutputPath).toBe(directory);
			expect(options.cache).toMatchObject({
				type: "filesystem",
				cacheDirectory: directory,
				cacheLocation: directory
			});
			expect(options.snapshot.immutablePaths).toEqual([directory]);
			expect(options.snapshot.managedPaths).toEqual([directory]);
			expect(options.snapshot.unmanagedPaths).toEqual([directory]);
		});

		it("leaves a plain path and a regular expression alone", () => {
			const expression = /node_modules/;
			const options = getNormalizedWebpackOptions({
				context: directory,
				recordsPath: false,
				snapshot: { managedPaths: [directory, expression] }
			});

			expect(options.context).toBe(directory);
			expect(options.recordsInputPath).toBe(false);
			expect(options.snapshot.managedPaths).toEqual([directory, expression]);
		});
	});

	describe("cache unaffected options", () => {
		it("preserves memoryCacheUnaffected for filesystem cache", () => {
			expect(
				getNormalizedWebpackOptions({
					cache: { type: "filesystem", memoryCacheUnaffected: true }
				}).cache
			).toMatchObject({
				type: "filesystem",
				memoryCacheUnaffected: true
			});
			expect(
				getNormalizedWebpackOptions({
					cache: { type: "filesystem", memoryCacheUnaffected: false }
				}).cache
			).toMatchObject({
				type: "filesystem",
				memoryCacheUnaffected: false
			});
		});

		it("preserves cacheUnaffected for memory cache", () => {
			expect(
				getNormalizedWebpackOptions({
					cache: { type: "memory", cacheUnaffected: true }
				}).cache
			).toMatchObject({
				type: "memory",
				cacheUnaffected: true
			});
			expect(
				getNormalizedWebpackOptions({
					cache: { type: "memory", cacheUnaffected: false }
				}).cache
			).toMatchObject({
				type: "memory",
				cacheUnaffected: false
			});
		});
	});
});

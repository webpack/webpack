"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
/** @type {{ sync: (directory: string) => void }} */
const rimraf = require("rimraf");
const copyDiff = require("../helpers/copyDiff");

describe("copyDiff", () => {
	it("dates initial files to yesterday, including nested files", () => {
		const directory = fs.mkdtempSync(path.join(os.tmpdir(), "copy-diff-"));
		const source = path.join(directory, "source");
		const destination = path.join(directory, "destination");
		const files = ["entry.js", "nested/entry.js"];
		try {
			fs.mkdirSync(path.join(source, "nested"), { recursive: true });
			for (const file of files) {
				fs.writeFileSync(path.join(source, file), file);
			}
			const before = Date.now() - 24 * 60 * 60 * 1000;
			copyDiff(source, destination, true);
			const after = Date.now() - 24 * 60 * 60 * 1000;
			for (const file of files) {
				const copied = path.join(destination, file);
				const { atimeMs, mtimeMs } = fs.statSync(copied);
				for (const timestamp of [atimeMs, mtimeMs]) {
					// File systems may round timestamps to whole seconds.
					expect(timestamp).toBeGreaterThanOrEqual(before - 1000);
					expect(timestamp).toBeLessThanOrEqual(after + 1000);
				}
				expect(fs.readFileSync(copied, "utf8")).toBe(file);
			}
		} finally {
			rimraf.sync(directory);
		}
	});
});

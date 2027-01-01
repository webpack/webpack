"use strict";

const path = require("path");
const fs = require("graceful-fs");
/** @type {{ sync: (p: string) => void }} */
const rimraf = require("rimraf");

let threadId = 0;
try {
	({ threadId } = require("worker_threads"));
} catch (_err) {
	// Node.js 10 has no threads without a flag
}

// A step's file lands whole: written in place, a watcher could read it truncated, or
// see the truncation and the write as two changes and rebuild once more. Staged
// beside the suites' sources, on their file system and outside what they watch.
const STAGING_DIRECTORY = path.join(__dirname, "..", "js", ".watch-staging");
let staged = 0;

/**
 * Replace a file with its next content in one rename, or write it in place where the
 * file system refuses, as Windows does while the file is open.
 * @param {string} file the file
 * @param {Buffer} content its next content
 */
function writeWhole(file, content) {
	fs.mkdirSync(STAGING_DIRECTORY, { recursive: true });
	// Under Bun the suites run as threads of one process, so its id is not enough.
	const staging = path.join(
		STAGING_DIRECTORY,
		`${process.pid}-${threadId}-${staged++}`
	);
	fs.writeFileSync(staging, content);
	try {
		fs.renameSync(staging, file);
	} catch (_err) {
		fs.unlinkSync(staging);
		fs.writeFileSync(file, content);
	}
}

/**
 * @param {string} src src
 * @param {string} dest dest
 * @param {boolean} initial is initial?
 * @param {Set<string>=} changed collects the files written or deleted
 */
function copyDiff(src, dest, initial, changed) {
	if (!fs.existsSync(dest)) fs.mkdirSync(dest);
	const files = fs.readdirSync(src);
	for (const filename of files) {
		const srcFile = path.join(src, filename);
		const destFile = path.join(dest, filename);
		const directory = fs.statSync(srcFile).isDirectory();
		if (directory) {
			copyDiff(srcFile, destFile, initial, changed);
		} else {
			const content = fs.readFileSync(srcFile);
			if (changed) changed.add(destFile);
			if (/^DELETE\s*$/.test(content.toString("utf8"))) {
				fs.unlinkSync(destFile);
			} else if (/^DELETE_DIRECTORY\s*$/.test(content.toString("utf8"))) {
				rimraf.sync(destFile);
			} else if (initial) {
				fs.writeFileSync(destFile, content);
				const longTimeAgo = new Date(Date.now() - 1000 * 60 * 60 * 24);
				fs.utimesSync(destFile, longTimeAgo, longTimeAgo);
			} else {
				writeWhole(destFile, content);
			}
		}
	}
}

module.exports = copyDiff;

/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Keeps each instrumented file on disk. What is found in one depends on the
 * types and methods of any other, so all are kept under one key of everything
 * they may read: the directory's sources, and the tool's own.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const v8 = require("v8");
const { filesRead } = require("./externals");

/** @import { Instrumented } from "./definitions.js" */

const SOURCE_REGEXP = /\.(?:[cm]?[jt]s|json)$/;
// What the tool is made of: itself, and the parser it reads JavaScript with.
const TOOL = [__dirname, path.join(__dirname, "../../lib")];
// The last few states of a directory's sources, so going back to one finds its files.
const KEYS_KEPT = 4;
// More than this takes longer to read than it may save.
const SOURCES_LIMIT = 8192;

/**
 * @typedef {object} Entry
 * @property {Instrumented} instrumented the file
 * @property {[string, string][]} outside each file read for it that the key does not cover, with a hash of it
 */

/**
 * @param {string} directory a directory
 * @param {string[]} found where each source in it goes, at any depth
 * @returns {string[]} `found`, in the same order every time
 */
const sourcesIn = (directory, found = []) => {
	const entries = fs.readdirSync(directory, { withFileTypes: true });
	entries.sort((a, b) => (a.name < b.name ? -1 : 1));
	for (const entry of entries) {
		const name = path.join(directory, entry.name);
		if (found.length > SOURCES_LIMIT) break;
		if (entry.isDirectory()) {
			if (entry.name !== "node_modules" && !entry.name.startsWith(".")) {
				sourcesIn(name, found);
			}
		} else if (SOURCE_REGEXP.test(entry.name)) {
			found.push(name);
		}
	}
	return found;
};

/**
 * @param {string} root the directory instrumented
 * @returns {string | null} what all that is read for it has in common, and nothing else does, `null` for too many files
 */
const keyOf = (root) => {
	/** @type {Set<string>} */
	const sources = new Set();
	for (const directory of [...TOOL, root]) {
		for (const filename of sourcesIn(directory)) sources.add(filename);
	}
	if (sources.size > SOURCES_LIMIT) return null;
	const hash = crypto.createHash("sha256");
	hash.update(process.version);
	for (const filename of sources) {
		hash.update(`\0${filename}\0`);
		hash.update(fs.readFileSync(filename));
	}
	return hash.digest("hex").slice(0, 32);
};

/**
 * @param {string} root the directory instrumented
 * @returns {string | null} where packages above it keep their caches, `null` without any
 */
const placeFor = (root) => {
	for (let at = root; ; at = path.dirname(at)) {
		const modules = path.join(at, "node_modules");
		if (fs.existsSync(modules)) return path.join(modules, ".cache/ironclad");
		if (at === path.dirname(at)) return null;
	}
};

/**
 * Removes the files of the states of the sources used longest ago.
 * @param {string} states where one directory's are
 * @returns {void}
 */
const forgetOld = (states) => {
	const keys = fs
		.readdirSync(states)
		.map((name) => path.join(states, name))
		.map((name) => ({ name, used: fs.statSync(name).mtimeMs }))
		.sort((a, b) => b.used - a.used);
	for (const { name } of keys.slice(KEYS_KEPT)) {
		fs.rmSync(name, { recursive: true, force: true });
	}
};

/** The instrumented files of one state of a directory's sources. */
class InstrumentCache {
	/**
	 * @param {string} root the directory instrumented
	 * @param {string} mode what is checked, as each instruments a file its own way
	 * @param {string | null=} place where the cache is, `null` for none
	 */
	constructor(root, mode, place = placeFor(root)) {
		/** @type {string} */
		this.mode = mode;
		/** @type {string[]} */
		this.covered = [...TOOL, root].map((name) => name + path.sep);
		// What each file the key does not cover hashes to now.
		/** @type {Map<string, string>} */
		this.hashes = new Map();
		/** @type {string | null} */
		this.directory = null;
		const key = place === null ? null : keyOf(root);
		if (place === null || key === null) return;
		const states = path.join(
			place,
			crypto.createHash("sha256").update(root).digest("hex").slice(0, 16)
		);
		const directory = path.join(states, key);
		try {
			if (fs.existsSync(directory)) {
				const now = new Date();
				fs.utimesSync(directory, now, now);
			} else {
				fs.mkdirSync(directory, { recursive: true });
				forgetOld(states);
			}
			this.directory = directory;
		} catch (_err) {
			// What cannot be written is instrumented each time.
		}
	}

	/**
	 * @param {string} filename a file the key does not cover
	 * @returns {string} what its source hashes to, empty when it is gone
	 */
	hashOf(filename) {
		let hash = this.hashes.get(filename);
		if (hash === undefined) {
			try {
				hash = crypto
					.createHash("sha256")
					.update(fs.readFileSync(filename))
					.digest("hex");
			} catch (_err) {
				hash = "";
			}
			this.hashes.set(filename, hash);
		}
		return hash;
	}

	/**
	 * @param {string} file a file, relative to the directory
	 * @param {string} source its source
	 * @param {() => Instrumented} instrument instruments it
	 * @returns {Instrumented} it, from disk where it is there
	 */
	get(file, source, instrument) {
		if (this.directory === null) return instrument();
		const name = path.join(
			this.directory,
			crypto
				.createHash("sha256")
				.update(`${this.mode}\0${file}\0${source}`)
				.digest("hex")
				.slice(0, 32)
		);
		try {
			/** @type {Entry} */
			const { instrumented, outside } = v8.deserialize(fs.readFileSync(name));
			if (outside.every(([read, hash]) => this.hashOf(read) === hash)) {
				return instrumented;
			}
		} catch (_err) {
			// Not there yet, or cut short.
		}
		const instrumented = instrument();
		const written = `${name}.${process.pid}`;
		try {
			/** @type {[string, string][]} */
			const outside = filesRead()
				.filter((read) => this.covered.every((name) => !read.startsWith(name)))
				.map((read) => [read, this.hashOf(read)]);
			fs.writeFileSync(written, v8.serialize({ instrumented, outside }));
			// Another process may be writing the same one.
			fs.renameSync(written, name);
		} catch (_err) {
			// It is instrumented again the next time.
		}
		return instrumented;
	}
}

module.exports = InstrumentCache;

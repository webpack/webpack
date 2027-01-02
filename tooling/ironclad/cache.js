/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Keeps what was found of each file on disk, by what it was found from: its own
 * source, the outline of every other, and which methods of those it requires as
 * it loads write `this`, all that their bodies tell it. So a change within a body
 * costs that file, and those that call what starts or stops writing `this`.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const v8 = require("v8");
const { threadId } = require("worker_threads");
const { filesRead } = require("./externals");
const { mutatingMethodsOf } = require("./mutability");
const { withTags } = require("./tags");

const LIB = path.join(__dirname, "../../lib");
const SOURCE_REGEXP = /\.(?:[cm]?[jt]s|json)$/;
const REQUIRE_REGEXP =
	/^(?:const|let)\b[^;]*?\brequire\("(\.{1,2}\/[^"]+)"\)/gm;
// More than this takes longer to read than it may save.
const SOURCES_LIMIT = 8192;
const HASH_LENGTH = 32;
// How many entries are kept for each source: two for each state of it.
const ENTRIES_KEPT = 6;

/**
 * @template T
 * @typedef {object} Entry
 * @property {T} found what was found of the file
 * @property {[string, string][]} outside each file read for it that its key does not cover, with a hash of it
 */

/**
 * @param {...(string | Buffer)} parts what to hash
 * @returns {string} their hash
 */
const hashOf = (...parts) => {
	const hash = crypto.createHash("sha256");
	for (const part of parts) hash.update(part).update("\0");
	return hash.digest("hex").slice(0, HASH_LENGTH);
};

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
 * What a file tells any other: all but the bodies of its functions and methods,
 * as Prettier lays them out. What is laid out otherwise is all kept, and so are
 * a constructor, which declares fields, and each JSDoc comment.
 * @param {string} source a file's source
 * @returns {string} its outline
 */
const outlineOf = (source) => {
	/** @type {string[]} */
	const kept = [];
	// What ends the body being left out, `""` outside of one.
	let end = "";
	let isClass = false;
	let isConstructor = false;
	let isComment = false;
	for (const line of source.split("\n")) {
		const wasComment = isComment;
		const starts = line.lastIndexOf("/**");
		if (wasComment || starts !== -1) {
			isComment = line.lastIndexOf("*/") < Math.max(0, starts);
		}
		if (end !== "") {
			if (line.startsWith(end)) end = "";
			else if (!wasComment && starts === -1) continue;
			kept.push(line);
			continue;
		}
		kept.push(line);
		if (wasComment) continue;
		if (/^(?:module\.exports = )?class\b.*\{$/.test(line)) isClass = true;
		else if (line.startsWith("}")) isClass = false;
		if (isClass) {
			if (/^\t[^\s})]/.test(line)) {
				isConstructor = line.startsWith("\tconstructor(");
			}
			if (!isConstructor && /^\t\S.*\) \{$|^\t\) \{$/.test(line)) end = "\t}";
		} else if (
			/^(?:async )?function\b.*\) \{$|^const .* => \{$|^\) (?:=> )?\{$/.test(
				line
			)
		) {
			end = "}";
		}
	}
	return kept.join("\n");
};

/**
 * @param {string} root the directory checked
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
 * Removes the entries used longest ago.
 * @param {string} directory where they are
 * @param {number} limit how many to keep
 * @returns {void}
 */
const forgetOld = (directory, limit) => {
	const names = fs.readdirSync(directory);
	if (names.length <= limit) return;
	const entries = names
		.map((name) => path.join(directory, name))
		.map((name) => ({ name, used: fs.statSync(name).mtimeMs }))
		.sort((a, b) => b.used - a.used);
	for (const { name } of entries.slice(limit)) fs.rmSync(name, { force: true });
};

/**
 * What a tool found of each file of a directory.
 * @template T
 */
class FileCache {
	/**
	 * @param {string} root the directory checked
	 * @param {string} mode what is found, as each tool and way to run it finds its own
	 * @param {string | null=} place where the cache is, `null` for none
	 */
	constructor(root, mode, place = placeFor(root)) {
		// Each source's hash, by its absolute path.
		/** @type {Map<string, string>} */
		this.sources = new Map();
		// The files each one's key has whole, by its absolute path.
		/** @type {Map<string, string[]>} */
		this.required = new Map();
		// What each file the keys do not cover hashes to now.
		/** @type {Map<string, string>} */
		this.outside = new Map();
		/** @type {string} */
		this.common = "";
		// Whether nothing was found yet with these outlines.
		this.isEmpty = true;
		// What the bodies each file reaches tell it, by its absolute path.
		/** @type {Map<string, string>} */
		this.writes = new Map();
		/** @type {string | null} */
		this.directory = null;
		// The files that install what another declares, which reads them for it.
		/** @type {string[]} */
		this.installers = [];
		if (place === null) return;
		const names = sourcesIn(root);
		if (names.length > SOURCES_LIMIT) return;
		const common = [process.version, mode];
		// The tool itself, and what of webpack it runs on.
		const loaded = Object.keys(require.cache).filter((name) =>
			name.startsWith(LIB + path.sep)
		);
		for (const name of new Set([...sourcesIn(__dirname), ...loaded.sort()])) {
			common.push(name, hashOf(fs.readFileSync(name)));
		}
		for (const name of names) {
			const source = fs.readFileSync(name, "utf8");
			this.sources.set(name, hashOf(source));
			this.required.set(name, this.requiredBy(name, source));
			if (source.includes("parseSteps")) this.installers.push(name);
			common.push(name, outlineOf(source));
		}
		this.common = hashOf(...common);
		const directory = path.join(place, `${mode}-${hashOf(root)}`);
		try {
			fs.mkdirSync(directory, { recursive: true });
			forgetOld(directory, ENTRIES_KEPT * names.length);
			this.directory = directory;
			const marker = path.join(directory, this.common);
			this.isEmpty = !fs.existsSync(marker);
			fs.writeFileSync(marker, "");
		} catch (_err) {
			// What cannot be written is found each time.
		}
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @returns {string[]} each file it requires as it loads
	 */
	requiredBy(filename, source) {
		return Array.from(source.matchAll(REQUIRE_REGEXP), ([, request]) =>
			path.resolve(path.dirname(filename), request)
		);
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @returns {string} a hash of all it may reach as it loads
	 */
	reachOf(filename, source) {
		/** @type {Set<string>} */
		const reached = new Set();
		const queue = this.requiredBy(filename, source);
		for (const request of queue) {
			const name = [
				request,
				`${request}.js`,
				`${request}.ts`,
				path.join(request, "index.js")
			].find((candidate) => this.sources.has(candidate));
			if (name === undefined || reached.has(name)) continue;
			reached.add(name);
			queue.push(.../** @type {string[]} */ (this.required.get(name)));
		}
		if (
			this.installers.some((name) => name === filename || reached.has(name))
		) {
			for (const name of this.installers) reached.add(name);
		}
		return hashOf(
			this.common,
			filename,
			source,
			...[...reached].sort().map((name) => `${name}\0${this.sources.get(name)}`)
		);
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @returns {string} which methods it names write `this`, of all it reaches, kept on disk while nothing it reaches changes
	 */
	writesOf(filename, source) {
		let writes = this.writes.get(filename);
		if (writes !== undefined) return writes;
		const name = path.join(
			/** @type {string} */ (this.directory),
			`${this.reachOf(filename, source)}-writes`
		);
		try {
			writes = fs.readFileSync(name, "latin1");
		} catch (_err) {
			writes = "";
		}
		if (writes.length !== HASH_LENGTH) {
			// `Class.method` of a method it never names is nothing to it.
			writes = hashOf(
				...[...mutatingMethodsOf(withTags(source, filename), filename)]
					.filter((method) => source.includes(method.split(".").pop() || ""))
					.sort()
			);
			this.write(name, writes);
		}
		this.writes.set(filename, writes);
		return writes;
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @returns {string} what it is found from, and nothing else is
	 */
	keyOf(filename, source) {
		return hashOf(
			this.common,
			filename,
			source,
			this.writesOf(filename, source)
		);
	}

	/**
	 * Writes an entry, which another process may be writing too.
	 * @param {string} name its path
	 * @param {string | Buffer} content what goes there
	 * @returns {void}
	 */
	write(name, content) {
		const written = `${name}.${process.pid}.${threadId}`;
		try {
			fs.writeFileSync(written, content);
			fs.renameSync(written, name);
		} catch (_err) {
			// It is found again the next time.
		}
	}

	/**
	 * @param {string} filename a file the keys do not cover
	 * @returns {string} what its source hashes to, empty when it is gone
	 */
	outsideHash(filename) {
		let hash = this.outside.get(filename);
		if (hash === undefined) {
			try {
				hash = hashOf(fs.readFileSync(filename));
			} catch (_err) {
				hash = "";
			}
			this.outside.set(filename, hash);
		}
		return hash;
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @returns {T | undefined} what was found of the file, where it is on disk
	 */
	read(filename, source) {
		if (this.directory === null || this.isEmpty) return undefined;
		const name = path.join(this.directory, this.keyOf(filename, source));
		try {
			/** @type {Entry<T>} */
			const { found, outside } = v8.deserialize(fs.readFileSync(name));
			if (outside.some(([read, hash]) => this.outsideHash(read) !== hash)) {
				return undefined;
			}
			const now = new Date();
			fs.utimesSync(name, now, now);
			return found;
		} catch (_err) {
			// Not there yet, or cut short.
			return undefined;
		}
	}

	/**
	 * @param {string} filename a file's absolute path
	 * @param {string} source its source
	 * @param {() => T} find finds it
	 * @returns {T} what is found of the file, from disk where it is there
	 */
	get(filename, source, find) {
		const known = this.read(filename, source);
		if (known !== undefined) return known;
		const found = find();
		if (this.directory === null) return found;
		const name = path.join(this.directory, this.keyOf(filename, source));
		/** @type {[string, string][]} */
		const outside = filesRead()
			.filter((read) => !this.sources.has(read))
			.map((read) => [read, this.outsideHash(read)]);
		this.write(name, v8.serialize({ found, outside }));
		return found;
	}
}

module.exports = FileCache;

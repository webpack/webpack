"use strict";

const { Writable } = require("stream");
const zlib = require("zlib");
const FileMiddleware = require("../../lib/serialization/FileMiddleware");

/** @import { IntermediateFileSystem, IStats, NoParamCallback, NumberCallback, BufferCallback, PathLike } from "../../lib/fs/fs" */

/**
 * The methods a fake file system implements, each in the one call form
 * FileMiddleware uses.
 * @typedef {object} FakeFsMethods
 * @property {(file: string, callback: BufferCallback) => void=} readFile
 * @property {(file: string, callback: (err: NodeJS.ErrnoException | null, stats?: IStats) => void) => void=} stat
 * @property {(file: string, flags: string, callback: NumberCallback) => void=} open
 * @property {(fd: number, buffer: Buffer, offset: number, length: number, position: number, callback: (err: NodeJS.ErrnoException | null, bytesRead?: number) => void) => void=} read
 * @property {(fd: number, callback: NoParamCallback) => void=} close
 * @property {(path: PathLike, callback: NoParamCallback) => void=} mkdir
 * @property {(path: PathLike) => NodeJS.WritableStream=} createWriteStream
 * @property {(from: string, to: string, callback: NoParamCallback) => void=} rename
 */

/**
 * @param {FakeFsMethods} methods the methods a test needs
 * @returns {IntermediateFileSystem} the fake file system
 */
const fakeFs = (methods) => /** @type {IntermediateFileSystem} */ (methods);

// Internal `deserialize(middleware, name, readFile)` exposed for this test.
const deserialize = FileMiddleware._deserialize;

// Matches VERSION in lib/serialization/FileMiddleware.js.
const VERSION = 0x01637077;

/**
 * @param {number[]} sectionLengths positive content section lengths
 * @returns {Buffer} the pack header (version, section count, section lengths)
 */
const buildHeader = (sectionLengths) => {
	const header = Buffer.allocUnsafe(8 + sectionLengths.length * 4);
	header.writeUInt32LE(VERSION, 0);
	header.writeUInt32LE(sectionLengths.length, 4);
	for (const [i, len] of sectionLengths.entries()) {
		header.writeInt32LE(len, 8 + i * 4);
	}
	return header;
};

describe("FileMiddleware deserialize", () => {
	it("reads content that starts exactly at a content-buffer boundary", async () => {
		const content = Buffer.from([1, 2, 3, 4, 5]);
		const header = buildHeader([content.length]);
		// `readFile` returns multiple buffers (as it does for large caches read in
		// chunks). The header fills the first buffer exactly, so the content run
		// begins on a content-buffer boundary — the case that regressed.
		const readFile = () => Promise.resolve([header, content]);

		const result = await deserialize(
			new FileMiddleware(fakeFs({}), "xxhash64"),
			"test",
			readFile
		);

		expect(result).toHaveLength(1);
		expect(Buffer.from(/** @type {Buffer} */ (result[0]))).toEqual(content);
	});

	// A build cannot stage either of the next two: shrinking a cache file between
	// `stat` and `read` is a race, and the compressed-write ordering only shows
	// when the destination is slower than the transform. Hence the fake fs.

	/**
	 * A file that reports `size` from `stat` but only ever hands out `available`
	 * bytes — what a cache file truncated between `stat` and `read` looks like.
	 * @param {Buffer} content bytes the file actually holds
	 * @param {number} size size reported by `stat`
	 * @param {Error=} closeError error `close` reports, if any
	 * @returns {{ state: { reads: number }, fs: IntermediateFileSystem }} fake fs plus the read counter
	 */
	const truncatedFs = (content, size, closeError) => {
		let position = 0;
		const state = { reads: 0 };
		/** @type {jest.Mock<void, [number, NoParamCallback], void>} */
		const close = jest.fn((_fd, callback) =>
			process.nextTick(() => callback(closeError || null))
		);
		return {
			state,
			fs: fakeFs({
				stat: (_file, callback) =>
					process.nextTick(() =>
						callback(null, /** @type {IStats} */ ({ size }))
					),
				open: (_file, _flags, callback) =>
					process.nextTick(() => callback(null, 1)),
				read: (_fd, buffer, offset, length, _position, callback) => {
					state.reads++;
					if (state.reads > 32) {
						process.nextTick(() =>
							callback(new Error("read retried after end of file"))
						);
						return;
					}
					const slice = content.subarray(position, position + length);
					slice.copy(buffer, offset);
					position += slice.length;
					process.nextTick(() => callback(null, slice.length));
				},
				close
			})
		};
	};

	it("rejects when a cache file is truncated after stat", async () => {
		const content = buildHeader([]);
		const { fs, state } = truncatedFs(content, content.length + 1);

		await expect(
			new FileMiddleware(fs, "xxhash64").deserialize(true, {
				filename: "cache.pack"
			})
		).rejects.toThrow(/Unexpected end of file/);
		// the read that returns 0 bytes ends it; without the guard it loops
		expect(state.reads).toBe(2);
		expect(fs.close).toHaveBeenCalled();
	});

	it("rejects when a cache file is truncated mid-section", async () => {
		const header = buildHeader([64]);
		const { fs, state } = truncatedFs(
			Buffer.concat([header, Buffer.alloc(8)]),
			header.length + 64
		);

		await expect(
			new FileMiddleware(fs, "xxhash64").deserialize(true, {
				filename: "cache.pack"
			})
		).rejects.toThrow(/Unexpected end of file/);
		expect(state.reads).toBeLessThan(32);
	});

	it("reports the close error when closing a truncated file fails", async () => {
		const content = buildHeader([]);
		const { fs } = truncatedFs(
			content,
			content.length + 1,
			new Error("close failed")
		);

		await expect(
			new FileMiddleware(fs, "xxhash64").deserialize(true, {
				filename: "cache.pack"
			})
		).rejects.toThrow(/close failed/);
	});
});

describe("FileMiddleware serialize", () => {
	const content = Buffer.from("content".repeat(64));

	/**
	 * @param {string} filename cache file name
	 * @param {number} writeDelay ms each write takes to flush
	 * @returns {Promise<{ finishedWhenReplaced: boolean, written: number, maxBufferSize: number }>} result
	 */
	const serializeTo = async (filename, writeDelay) => {
		let maxBufferSize = 0;
		let written = 0;
		const output = new Writable({
			write(chunk, _encoding, callback) {
				maxBufferSize = Math.max(maxBufferSize, chunk.buffer.byteLength);
				written += chunk.length;
				setTimeout(callback, writeDelay);
			}
		});
		let finishedWhenReplaced = false;
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () => output,
			rename: (from, _to, callback) => {
				if (from.endsWith("_")) {
					finishedWhenReplaced = output.writableFinished;
				}
				callback(null);
			}
		});

		await new FileMiddleware(fs, "xxhash64").serialize([content], {
			filename
		});

		if (!output.writableFinished) {
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					output.once("finish", () => resolve(undefined));
				})
			);
		}
		return { finishedWhenReplaced, written, maxBufferSize };
	};

	const codecs = /** @type {[string, boolean][]} */ ([
		["gz", true],
		["br", true],
		["zst", "createZstdCompress" in zlib]
	]);
	for (const [extension, supported] of codecs) {
		(supported ? it : it.skip)(
			`bounds the output buffer for a small .${extension} cache file`,
			async () => {
				const { maxBufferSize, written } = await serializeTo(
					`/cache/index.pack.${extension}`,
					0
				);
				expect(written).toBeLessThan(content.length);
				expect(maxBufferSize).toBeGreaterThan(0);
				expect(maxBufferSize).toBeLessThanOrEqual(32 * 1024 * 1024);
			}
		);
	}

	it("waits for gzip output before replacing the cache file", async () => {
		const { finishedWhenReplaced, written } = await serializeTo(
			"/cache/index.pack.gz",
			25
		);
		expect(finishedWhenReplaced).toBe(true);
		expect(written).toBeGreaterThan(0);
	});

	it("waits for brotli output before replacing the cache file", async () => {
		const { finishedWhenReplaced } = await serializeTo(
			"/cache/index.pack.br",
			25
		);
		expect(finishedWhenReplaced).toBe(true);
	});

	it("still replaces the cache file for uncompressed output", async () => {
		const { finishedWhenReplaced } = await serializeTo("/cache/index.pack", 5);
		expect(finishedWhenReplaced).toBe(true);
	});

	it("rejects when the compressed output stream fails", async () => {
		const output = new Writable({
			write(_chunk, _encoding, callback) {
				callback(new Error("disk full"));
			}
		});
		/** @type {jest.Mock<void, [string, string, NoParamCallback], void>} */
		const rename = jest.fn((_from, _to, callback) => callback(null));
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () => output,
			rename
		});

		await expect(
			new FileMiddleware(fs, "xxhash64").serialize([Buffer.from("content")], {
				filename: "/cache/index.pack.gz"
			})
		).rejects.toThrow(/disk full/);
		expect(rename).not.toHaveBeenCalled();
	});

	it("rejects when the index file cannot be replaced", async () => {
		const output = new Writable({
			write(_chunk, _encoding, callback) {
				callback();
			}
		});
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () => output,
			rename: (_from, to, callback) =>
				callback(
					to === "/cache/index.pack" ? new Error("rename refused") : null
				)
		});

		await expect(
			new FileMiddleware(fs, "xxhash64").serialize([Buffer.from("content")], {
				filename: "/cache/index.pack"
			})
		).rejects.toThrow(/rename refused/);
	});
});

describe("FileMiddleware getReferencedFilenames", () => {
	const { getReferencedFilenames } = FileMiddleware;

	/**
	 * @param {string} name referenced file name
	 * @returns {Buffer} a lazy pointer section (u64 size + utf-8 name)
	 */
	const buildPointer = (name) => {
		const nameBuffer = Buffer.from(name);
		const buf = Buffer.alloc(8 + nameBuffer.length);
		nameBuffer.copy(buf, 8);
		return buf;
	};

	/**
	 * @param {(Buffer | string)[]} sections content buffers or pointer names
	 * @returns {Buffer} serialized file content
	 */
	const buildFile = (sections) => {
		const buffers = sections.map((s) =>
			typeof s === "string" ? buildPointer(s) : s
		);
		const header = buildHeader(
			sections.map((s, i) =>
				typeof s === "string" ? -buffers[i].length : buffers[i].length
			)
		);
		return Buffer.concat([header, ...buffers]);
	};

	/**
	 * @param {Buffer} content file content returned for any file
	 * @param {number=} maxBytesPerRead cap for a single positional read
	 * @returns {FakeFsMethods} fake fs methods
	 */
	// callbacks fire asynchronously like a real fs, so a `throw` inside them
	// is not swallowed by a surrounding Promise executor
	const fsWithFile = (content, maxBytesPerRead = Infinity) => ({
		readFile: (_file, callback) =>
			process.nextTick(() => callback(null, content)),
		open: (_file, _flags, callback) =>
			process.nextTick(() => callback(null, 1)),
		read: (_fd, buffer, offset, length, position, callback) => {
			const slice = content.subarray(
				position,
				position + Math.min(length, maxBytesPerRead)
			);
			slice.copy(buffer, offset);
			process.nextTick(() => callback(null, slice.length));
		},
		close: (_fd, callback) => process.nextTick(() => callback(null)),
		stat: (_file, callback) =>
			process.nextTick(() =>
				callback(null, /** @type {IStats} */ ({ size: content.length }))
			)
	});

	it("extracts pointer names between content sections", async () => {
		const content = buildFile([
			Buffer.from([1, 2, 3]),
			"file-a",
			Buffer.from([4]),
			"file-b"
		]);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content)), "index.pack")
		).resolves.toEqual(["file-a", "file-b"]);
	});

	it("returns no names for files without pointers", async () => {
		const content = buildFile([Buffer.from([1, 2, 3])]);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content)), "index.pack")
		).resolves.toEqual([]);
	});

	it("handles partial positional reads", async () => {
		const content = buildFile([Buffer.from([1, 2, 3]), "file-a"]);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content, 3)), "index.pack")
		).resolves.toEqual(["file-a"]);
	});

	it("rejects on a truncated file", async () => {
		const content = buildFile(["file-a"]).subarray(0, 10);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content)), "index.pack")
		).rejects.toThrow(/Unexpected end of file/);
	});

	it("rejects on a corrupt section count instead of crashing", async () => {
		// valid magic but an absurd section count that must not be allocated
		const content = Buffer.alloc(8);
		content.writeUInt32LE(VERSION, 0);
		content.writeUInt32LE(0xffffffff, 4);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content)), "index.pack")
		).rejects.toThrow(/Invalid section size/);
	});

	it("supports gzip and brotli compressed files", async () => {
		const content = buildFile(["file-a"]);
		await expect(
			getReferencedFilenames(
				fakeFs(fsWithFile(zlib.gzipSync(content))),
				"index.pack.gz"
			)
		).resolves.toEqual(["file-a"]);
		await expect(
			getReferencedFilenames(
				fakeFs(fsWithFile(zlib.brotliCompressSync(content))),
				"index.pack.br"
			)
		).resolves.toEqual(["file-a"]);
	});

	// zstd is only available on Node.js >= 22.15
	("zstdCompressSync" in zlib ? it : it.skip)(
		"supports zstd compressed files",
		async () => {
			const content = buildFile(["file-a"]);
			await expect(
				getReferencedFilenames(
					fakeFs(fsWithFile(zlib.zstdCompressSync(content))),
					"index.pack.zst"
				)
			).resolves.toEqual(["file-a"]);
		}
	);

	it("rejects on version mismatch", async () => {
		const content = buildFile(["file-a"]);
		content.writeUInt32LE(0, 0);
		await expect(
			getReferencedFilenames(fakeFs(fsWithFile(content)), "index.pack")
		).rejects.toThrow(/Invalid file version/);
	});

	it("rejects on read errors", async () => {
		const fs = fakeFs({
			readFile: (_file, callback) => callback(new Error("read failed")),
			open: (_file, _flags, callback) => callback(new Error("open failed"))
		});
		await expect(getReferencedFilenames(fs, "index.pack")).rejects.toThrow(
			/open failed/
		);
		await expect(getReferencedFilenames(fs, "index.pack.gz")).rejects.toThrow(
			/read failed/
		);
	});

	it("rejects when the section table does not match the file size", async () => {
		const content = buildFile([Buffer.from([1, 2, 3]), "file-a"]);
		const fs = fsWithFile(content);
		// the table sums to fewer bytes than the file actually has
		fs.stat = (_file, callback) =>
			process.nextTick(() =>
				callback(null, /** @type {IStats} */ ({ size: content.length + 10 }))
			);
		await expect(
			getReferencedFilenames(fakeFs(fs), "index.pack")
		).rejects.toThrow(/Section table does not match size/);
	});

	it("rejects when stat errors", async () => {
		const content = buildFile([Buffer.from([1, 2, 3]), "file-a"]);
		const fs = fsWithFile(content);
		fs.stat = (_file, callback) =>
			process.nextTick(() => callback(new Error("stat failed")));
		await expect(
			getReferencedFilenames(fakeFs(fs), "index.pack")
		).rejects.toThrow(/stat failed/);
	});
});

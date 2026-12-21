"use strict";

const { Writable } = require("stream");
const zlib = require("zlib");
const FileMiddleware = require("../../lib/serialization/FileMiddleware");
const SerializerMiddleware = require("../../lib/serialization/SerializerMiddleware");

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
 * @property {(file: string, callback: NoParamCallback) => void=} unlink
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
				if (from !== filename) {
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

	it("gives two writers of one file separate temporary files", async () => {
		const files = /** @type {Map<string, Buffer[]>} */ (new Map());
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: (file) => {
				const chunks = /** @type {Buffer[]} */ ([]);
				files.set(String(file), chunks);
				return new Writable({
					write(chunk, _encoding, callback) {
						chunks.push(chunk);
						callback();
					}
				});
			},
			rename: (from, to, callback) => {
				const chunks = files.get(from);
				if (chunks === undefined) {
					callback(
						Object.assign(
							new Error("ENOENT: no such file or directory, rename"),
							{ code: "ENOENT" }
						)
					);
					return;
				}
				files.set(to, chunks);
				files.delete(from);
				callback(null);
			}
		});
		const first = Buffer.from("first writer");
		const second = Buffer.from("second writer");

		await Promise.all([
			new FileMiddleware(fs, "xxhash64").serialize([first], {
				filename: "/cache/index.pack"
			}),
			new FileMiddleware(fs, "xxhash64").serialize([second], {
				filename: "/cache/index.pack"
			})
		]);

		const published = /** @type {Buffer[]} */ (files.get("/cache/index.pack"));
		expect([first, second]).toContain(published[1]);
		expect(published[0]).toEqual(buildHeader([published[1].length]));
		expect([...files.keys()].filter((file) => file.includes("_"))).toEqual([]);
	});

	it("rejects when the index file cannot be replaced", async () => {
		const output = new Writable({
			write(_chunk, _encoding, callback) {
				callback();
			}
		});
		const removed = /** @type {string[]} */ ([]);
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () => output,
			rename: (from, _to, callback) =>
				callback(
					from === "/cache/index.pack"
						? null
						: Object.assign(
								new Error("ENOENT: no such file or directory, rename"),
								{ code: "ENOENT" }
							)
				),
			unlink: (file, callback) => {
				removed.push(file);
				callback(null);
			}
		});

		await expect(
			new FileMiddleware(fs, "xxhash64").serialize([Buffer.from("content")], {
				filename: "/cache/index.pack"
			})
		).rejects.toThrow(/ENOENT/);
		expect(removed).toEqual([
			expect.stringMatching(/^\/cache\/index\.pack_[0-9a-f]{6}$/)
		]);
	});

	it.each(["EACCES", "EPERM", "EBUSY"])(
		"tries a %s rename again when the file system refuses it",
		async (code) => {
			const attempts = /** @type {string[]} */ ([]);
			const fs = fakeFs({
				mkdir: (_path, callback) => callback(null),
				createWriteStream: () =>
					new Writable({
						write(_chunk, _encoding, callback) {
							callback();
						}
					}),
				rename: (from, to, callback) => {
					const final = to === "/cache/index.pack";
					if (final) attempts.push(from);
					callback(
						final && attempts.length < 3
							? Object.assign(new Error(`${code}: rename refused`), {
									code
								})
							: null
					);
				}
			});

			const clock = jest.spyOn(Date, "now").mockReturnValue(0);
			try {
				await new FileMiddleware(fs, "xxhash64").serialize(
					[Buffer.from("content")],
					{
						filename: "/cache/index.pack"
					}
				);

				expect(attempts).toHaveLength(3);
				expect(new Set(attempts).size).toBe(1);
			} finally {
				clock.mockRestore();
			}
		}
	);

	it("rejects when the file system keeps refusing the rename", async () => {
		let attempts = 0;
		const removed = /** @type {string[]} */ ([]);
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () =>
				new Writable({
					write(_chunk, _encoding, callback) {
						callback();
					}
				}),
			rename: (_from, to, callback) => {
				const final = to === "/cache/index.pack";
				if (final) attempts++;
				callback(
					final
						? Object.assign(new Error("EPERM: operation not permitted"), {
								code: "EPERM"
							})
						: null
				);
			},
			unlink: (file, callback) => {
				removed.push(file);
				callback(null);
			}
		});

		const clock = jest.spyOn(Date, "now").mockReturnValue(0);
		try {
			await expect(
				new FileMiddleware(fs, "xxhash64").serialize([Buffer.from("content")], {
					filename: "/cache/index.pack"
				})
			).rejects.toThrow(/EPERM/);
			expect(attempts).toBe(4);
			expect(removed).toHaveLength(1);
		} finally {
			clock.mockRestore();
		}
	});

	it("stops trying when the refused renames take too long", async () => {
		let now = 0;
		const clock = jest
			.spyOn(Date, "now")
			.mockImplementation(() => (now += 600));
		let attempts = 0;
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: () =>
				new Writable({
					write(_chunk, _encoding, callback) {
						callback();
					}
				}),
			rename: (_from, to, callback) => {
				const final = to === "/cache/index.pack";
				if (final) attempts++;
				callback(
					final
						? Object.assign(new Error("EPERM: operation not permitted"), {
								code: "EPERM"
							})
						: null
				);
			}
		});

		try {
			await expect(
				new FileMiddleware(fs, "xxhash64").serialize([Buffer.from("content")], {
					filename: "/cache/index.pack"
				})
			).rejects.toThrow(/EPERM/);
			expect(attempts).toBe(2);
		} finally {
			clock.mockRestore();
		}
	});

	it("tries a refused rename of a content file again", async () => {
		const files = /** @type {Map<string, Buffer[]>} */ (new Map());
		const attempts = /** @type {string[]} */ ([]);
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: (file) => {
				const chunks = /** @type {Buffer[]} */ ([]);
				files.set(String(file), chunks);
				return new Writable({
					write(chunk, _encoding, callback) {
						chunks.push(chunk);
						callback();
					}
				});
			},
			rename: (from, to, callback) => {
				if (to === "/cache/0.pack") {
					attempts.push(from);
					if (attempts.length < 2) {
						callback(
							Object.assign(
								new Error("EBUSY: resource busy or locked, rename"),
								{ code: "EBUSY" }
							)
						);
						return;
					}
				}
				if (from !== "/cache/index.pack") {
					files.set(to, /** @type {Buffer[]} */ (files.get(from)));
					files.delete(from);
				}
				callback(null);
			}
		});
		const segment = Buffer.from("segment");
		const middleware = new FileMiddleware(fs, "xxhash64");

		const clock = jest.spyOn(Date, "now").mockReturnValue(0);
		try {
			await middleware.serialize(
				[
					SerializerMiddleware.createLazy(() => [segment], middleware, {
						name: "0"
					}),
					Buffer.from("content")
				],
				{
					filename: "/cache/index.pack",
					extension: ".pack"
				}
			);

			expect(attempts).toHaveLength(2);
			expect(attempts[0]).toMatch(/^\/cache\/0\.pack_[0-9a-f]{6}$/);
			expect(attempts[1]).toBe(attempts[0]);
			expect(files.get("/cache/0.pack")).toEqual([
				buildHeader([segment.length]),
				segment
			]);
			expect(files.has("/cache/index.pack")).toBe(true);
		} finally {
			clock.mockRestore();
		}
	});

	it("removes the temporary files when a content file cannot be renamed", async () => {
		const files = /** @type {Map<string, Buffer[]>} */ (new Map());
		const removed = /** @type {string[]} */ ([]);
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: (file) => {
				files.set(String(file), []);
				return new Writable({
					write(_chunk, _encoding, callback) {
						callback();
					}
				});
			},
			rename: (from, to, callback) => {
				if (to === "/cache/0.pack") {
					callback(
						Object.assign(new Error("EPERM: operation not permitted"), {
							code: "EPERM"
						})
					);
					return;
				}
				const chunks = files.get(from);
				if (chunks) {
					files.set(to, chunks);
					files.delete(from);
				}
				callback(null);
			},
			unlink: (file, callback) => {
				removed.push(file);
				files.delete(file);
				callback(null);
			}
		});
		const middleware = new FileMiddleware(fs, "xxhash64");

		await expect(
			middleware.serialize(
				[
					SerializerMiddleware.createLazy(
						() => [Buffer.from("segment")],
						middleware,
						{
							name: "0"
						}
					),
					Buffer.from("content")
				],
				{
					filename: "/cache/index.pack",
					extension: ".pack"
				}
			)
		).rejects.toThrow(/EPERM/);

		expect(removed).toHaveLength(2);
		expect(removed[0]).toMatch(/^\/cache\/0\.pack_[0-9a-f]{6}$/);
		expect(removed[1]).toMatch(/^\/cache\/index\.pack_[0-9a-f]{6}$/);
		expect([...files.keys()]).toEqual([]);
	});

	it("writes no file for an item that resolves after the store failed", async () => {
		const written = /** @type {string[]} */ ([]);
		const fs = fakeFs({
			mkdir: (_path, callback) => callback(null),
			createWriteStream: (file) => {
				written.push(String(file));
				return new Writable({
					write(_chunk, _encoding, callback) {
						callback();
					}
				});
			},
			rename: (_from, _to, callback) => callback(null)
		});
		const middleware = new FileMiddleware(fs, "xxhash64");
		const segment = Buffer.from("segment");
		let resolveLate = () => {};
		const lateContent = /** @type {Promise<Buffer[]>} */ (
			new Promise((resolve) => {
				resolveLate = () => resolve([segment]);
			})
		);
		await expect(
			middleware.serialize(
				[
					SerializerMiddleware.createLazy(() => lateContent, middleware, {
						name: "0"
					}),
					SerializerMiddleware.createLazy(
						() => Promise.reject(new Error("item could not be serialized")),
						middleware,
						{ name: "1" }
					)
				],
				{
					filename: "/cache/index.pack",
					extension: ".pack"
				}
			)
		).rejects.toThrow(/item could not be serialized/);

		resolveLate();
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => setImmediate(resolve))
		);

		expect(written).toEqual([]);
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

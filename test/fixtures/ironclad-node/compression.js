// `zlib`: the bytes Node.js writes, read back in parts, and what is wrong with others.
const { Readable } = require("stream");
const { pipeline } = require("stream/promises");
const util = require("util");
const zlib = require("zlib");

const words = "the quick brown fox jumps over a lazy dog while it rains".split(
	" "
);

/**
 * @param {number} count how many words
 * @returns {Buffer} a text that is neither all new nor all the same
 */
const textOf = (count) => {
	let state = 7;
	let text = "";
	for (let i = 0; i < count; i++) {
		state = (state * 1103515245 + 12345) % 2147483648;
		text += `${words[(state >> 8) % words.length]}${i % 11 === 0 ? `, ${i}\n` : " "}`;
	}
	return Buffer.from(text);
};

const digest = (bytes) => [bytes.length, zlib.crc32(bytes)];

exports.writesTheSameBytes = () => {
	const text = textOf(9000);
	return [
		["", "a", "aaaaaaaaaaaaaaaaaaaaaaaaaaaa", "hello hello"].map((item) =>
			[zlib.deflateSync, zlib.gzipSync, zlib.deflateRawSync].map((write) =>
				write(item).toString("hex")
			)
		),
		[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) =>
			digest(zlib.deflateSync(text, { level }))
		),
		[1, 2, 3, 4].map((strategy) =>
			digest(zlib.deflateSync(text, { strategy }))
		),
		[9, 12, 14].map((windowBits) =>
			digest(zlib.deflateSync(text, { windowBits, memLevel: 4 }))
		),
		digest(
			zlib.deflateSync(text, { dictionary: Buffer.from("lazy dog while") })
		)
	];
};

exports.readsWhatItWrote = () => {
	const text = textOf(3000);
	const isSame = (bytes) => text.equals(bytes);
	const dictionary = Buffer.from("the quick brown fox");
	return [
		isSame(zlib.inflateSync(zlib.deflateSync(text))),
		isSame(zlib.gunzipSync(zlib.gzipSync(text, { level: 0 }))),
		isSame(zlib.inflateRawSync(zlib.deflateRawSync(text))),
		isSame(zlib.unzipSync(zlib.gzipSync(text))),
		isSame(zlib.unzipSync(zlib.deflateSync(text))),
		isSame(
			zlib.inflateSync(zlib.deflateSync(text, { dictionary }), { dictionary })
		),
		zlib
			.gunzipSync(Buffer.concat([zlib.gzipSync("one "), zlib.gzipSync("two")]))
			.toString(),
		zlib
			.gunzipSync(Buffer.concat([zlib.gzipSync("one"), Buffer.alloc(9)]))
			.toString(),
		zlib.inflateSync(Uint8Array.from(zlib.deflateSync("x")).buffer).toString()
	];
};

exports.tellsWhatIsWrong = () => {
	const good = zlib.gzipSync("some text that is long enough to be cut");
	const flipped = Buffer.from(good);
	flipped[good.length - 6] ^= 1;
	return [
		() => zlib.gunzipSync("no gzip at all"),
		() => zlib.inflateSync(good),
		() => zlib.inflateRawSync(Buffer.from([7, 7, 7])),
		() => zlib.gunzipSync(good.subarray(0, 20)),
		() => zlib.gunzipSync(flipped),
		() =>
			zlib.inflateSync(zlib.deflateSync("a", { dictionary: Buffer.from("a") })),
		() =>
			zlib.gunzipSync(good.subarray(0, 25), {
				finishFlush: zlib.constants.Z_SYNC_FLUSH
			}).length > 0,
		() => zlib.inflateSync(zlib.deflateSync("abcdef"), { maxOutputLength: 3 }),
		() => zlib.deflateSync(5),
		() => zlib.deflateSync("a", { level: 10 }),
		() => zlib.deflateSync("a", { level: "a" }),
		() => zlib.gzipSync("a", { windowBits: 8 }),
		() => zlib.gzip("a")
	].map((run) => {
		try {
			return run();
		} catch (error) {
			return [error.name, error.message, error.code, error.errno];
		}
	});
};

exports.streams = async () => {
	const text = textOf(20000);
	const parts = [];
	for (let i = 0; i < text.length; i += 5000) {
		parts.push(text.subarray(i, i + 5000));
	}
	const compressed = [];
	await pipeline(Readable.from(parts), zlib.createGzip(), async (source) => {
		for await (const chunk of source) compressed.push(chunk);
	});
	const whole = Buffer.concat(compressed);
	const small = [];
	for (let i = 0; i < whole.length; i += 100) {
		small.push(whole.subarray(i, i + 100));
	}
	const back = [];
	await pipeline(Readable.from(small), zlib.createGunzip(), async (source) => {
		for await (const chunk of source) back.push(chunk);
	});
	return [
		digest(whole),
		compressed.map((chunk) => chunk.length),
		text.equals(Buffer.concat(back))
	];
};

exports.flushes = async () => {
	const stream = zlib.createDeflateRaw();
	const chunks = [];
	stream.on("data", (chunk) => chunks.push(chunk.toString("hex")));
	stream.write("first part ");
	await new Promise((resolve) => {
		stream.flush(resolve);
	});
	const early = chunks.length;
	await new Promise((resolve) => {
		stream.params(1, zlib.constants.Z_DEFAULT_STRATEGY, resolve);
	});
	stream.write("second part ");
	await new Promise((resolve) => {
		stream.flush(zlib.constants.Z_SYNC_FLUSH, resolve);
	});
	stream.end("last part");
	await new Promise((resolve) => {
		stream.on("end", resolve);
	});
	return [early > 0, chunks.join(""), stream.bytesWritten];
};

exports.answersLater = async () => {
	const deflate = util.promisify(zlib.deflate);
	const gunzip = util.promisify(zlib.gunzip);
	const failing = zlib.createInflate();
	const events = [];
	for (const event of ["error", "close", "end"]) {
		failing.on(event, (error) =>
			events.push(error ? `${event} ${error.code}` : event)
		);
	}
	failing.end("wrong");
	await new Promise((resolve) => {
		failing.on("close", resolve);
	});
	return [
		(await deflate("abc")).toString("hex"),
		await gunzip("x").catch((error) => [error.code, error.errno]),
		events
	];
};

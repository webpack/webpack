// cspell:ignore prefinish unshifts
// Streams, in the order Node.js tells their events in.
const {
	Duplex,
	PassThrough,
	Readable,
	Stream,
	Transform,
	Writable,
	addAbortSignal,
	finished,
	pipeline,
	promises
} = require("stream");

/**
 * @param {object} stream a stream
 * @param {string[]} log where its events go
 * @param {string=} name what it is called there
 * @returns {object} the stream
 */
const watch = (stream, log, name = "") => {
	for (const event of [
		"data",
		"end",
		"finish",
		"close",
		"error",
		"drain",
		"readable",
		"pause",
		"resume",
		"pipe",
		"unpipe",
		"prefinish"
	]) {
		if (event === "data" || event === "readable") continue;
		stream.on(event, (value) => {
			log.push(
				`${name}${event}${value instanceof Error ? ` ${value.message}` : ""}`
			);
		});
	}
	return stream;
};

const done = (stream) =>
	new Promise((resolve) => {
		finished(stream, (error) => {
			setImmediate(resolve, error && `${error.name} ${error.code}`);
		});
	});

const numbers = (count, options) => {
	let next = 0;
	return new Readable({
		...options,
		read() {
			if (next === count) this.push(null);
			else
				this.push(options && options.objectMode ? { n: next++ } : `${next++};`);
		}
	});
};

exports.reads = async () => {
	const log = [];
	const stream = watch(numbers(3), log);
	stream.on("data", (chunk) => log.push(`${chunk}`));
	log.push(await done(stream), stream.readableEnded, stream.destroyed);
	return log;
};

exports.readsWhenReadable = async () => {
	const log = [];
	const stream = watch(numbers(5, { highWaterMark: 4 }), log);
	stream.on("readable", () => {
		log.push("readable");
		let chunk;
		while ((chunk = stream.read(3)) !== null) log.push(`${chunk}`);
	});
	log.push(await done(stream));
	return log;
};

exports.writes = async () => {
	const log = [];
	const stream = watch(
		new Writable({
			highWaterMark: 3,
			write(chunk, encoding, callback) {
				log.push(`write ${chunk} ${encoding}`);
				if (chunk.length > 1) setTimeout(callback, 1);
				else callback();
			},
			final(callback) {
				log.push("final");
				callback();
			}
		}),
		log
	);
	log.push(
		stream.write("a", () => log.push("wrote a")),
		stream.write("bcd", "latin1", () => log.push("wrote bcd")),
		stream.write("e"),
		stream.writableLength
	);
	stream.end("f", () => log.push("ended"));
	log.push(await done(stream), stream.writableFinished);
	return log;
};

exports.writesTogether = async () => {
	const log = [];
	const stream = watch(
		new Writable({
			decodeStrings: false,
			writev(chunks, callback) {
				log.push(chunks.map(({ chunk, encoding }) => `${chunk}/${encoding}`));
				setImmediate(callback);
			}
		}),
		log
	);
	stream.cork();
	stream.write("a");
	stream.write("b", "hex");
	stream.uncork();
	stream.write("c");
	stream.write("d");
	stream.end();
	log.push(await done(stream));
	return log;
};

exports.transforms = async () => {
	const log = [];
	const upper = watch(
		new Transform({
			transform(chunk, _encoding, callback) {
				this.push(String(chunk).toUpperCase());
				callback(null, "-");
			},
			flush(callback) {
				callback(null, "!");
			}
		}),
		log
	);
	upper.setEncoding("utf8");
	upper.on("data", (chunk) => log.push(chunk));
	upper.write("ab");
	upper.end("é");
	log.push(await done(upper));
	return log;
};

exports.pipes = async () => {
	const log = [];
	const source = watch(numbers(6, { highWaterMark: 2 }), log, "source ");
	const slow = watch(
		new Writable({
			highWaterMark: 3,
			write(chunk, _encoding, callback) {
				log.push(`got ${chunk}`);
				setTimeout(callback, 1);
			}
		}),
		log,
		"slow "
	);
	const other = new PassThrough();
	source.pipe(slow);
	source.pipe(other);
	const chunks = [];
	other.on("data", (chunk) => chunks.push(String(chunk)));
	log.push(await done(slow), chunks.join(""));
	return log;
};

exports.fails = async () => {
	const log = [];
	const failing = watch(
		new Writable({
			write(chunk, _encoding, callback) {
				callback(new Error(`no ${chunk}`));
			}
		}),
		log
	);
	failing.write("a", (error) => log.push(`callback ${error.message}`));
	failing.write("b", (error) => log.push(`callback ${error.message}`));
	log.push(await done(failing), failing.errored.message);
	const late = watch(new PassThrough(), log);
	late.end();
	late.write("x", (error) => log.push(error.code));
	log.push(await done(late));
	const over = watch(numbers(1), log);
	over.on("data", () => over.destroy(new Error("enough")));
	log.push(await done(over));
	for (const run of [
		() => new Writable().write(null),
		() => new Writable({ write() {} }).write(5),
		() => new Writable({ highWaterMark: -1 }),
		() => new Readable({ highWaterMark: "x" }),
		() => new PassThrough().write("a", "nope"),
		() => pipeline(new PassThrough()),
		() => finished({}, () => {}),
		() => Readable.from(5)
	]) {
		try {
			run();
		} catch (error) {
			log.push(`${error.name} ${error.code}: ${error.message}`);
		}
	}
	return log;
};

exports.runsPipelines = async () => {
	const log = [];
	// Where ticks and jobs take turns alike, whoever called this.
	await new Promise((resolve) => {
		setImmediate(resolve);
	});
	const result = await promises.pipeline(
		numbers(4),
		async function* (source) {
			for await (const chunk of source) yield `<${chunk}>`;
		},
		new PassThrough(),
		async (source) => {
			let text = "";
			for await (const chunk of source) text += chunk;
			return text;
		}
	);
	log.push(result);
	await new Promise((resolve) => {
		pipeline(
			numbers(3),
			new Transform({
				transform(chunk, _encoding, callback) {
					callback(new Error("broken"));
				}
			}),
			new PassThrough(),
			(error) => {
				log.push(error.message);
				resolve();
			}
		);
	});
	try {
		await promises.pipeline(
			["a", "b"],
			new Writable({
				write(chunk, _encoding, callback) {
					log.push(String(chunk));
					callback();
				}
			})
		);
		await promises.pipeline(async function* () {
			yield "a";
			throw new Error("source");
		}, new PassThrough().resume());
	} catch (error) {
		log.push(error.message);
	}
	return log;
};

exports.iterates = async () => {
	const log = [];
	for await (const chunk of numbers(3, { objectMode: true })) log.push(chunk);
	const early = watch(numbers(5), log);
	for await (const chunk of early) {
		log.push(String(chunk));
		break;
	}
	log.push(early.destroyed);
	try {
		const failing = new Readable({
			read() {
				this.destroy(new Error("cannot"));
			}
		});
		for await (const chunk of failing) log.push(chunk);
	} catch (error) {
		log.push(error.message);
	}
	return log;
};

exports.makesStreamsOfLists = async () => {
	const from = (value, options) => Readable.from(value, options);
	const list = await from([1, 2, 3, 4, 5]).toArray();
	return [
		list,
		await from("text").toArray(),
		await from([Promise.resolve(1), 2]).toArray(),
		await from([1, 2, 3])
			.map(async (value) => value * 2)
			.toArray(),
		await from([1, 2, 3, 4])
			.filter((value) => value % 2)
			.toArray(),
		await from([1, 2, 3, 4]).drop(1).take(2).toArray(),
		await from([1, 2, 3]).reduce((sum, value) => sum + value, 10),
		await from([1, 2]).some((value) => value === 2),
		await from([1, 2]).every((value) => value === 2),
		await from([1, 2]).find((value) => value > 1),
		await from([1, 2])
			.flatMap((value) => [value, value])
			.toArray()
	];
};

exports.keepsTwoSides = async () => {
	const log = [];
	const stream = watch(
		new Duplex({
			allowHalfOpen: false,
			read() {
				this.push("r");
				this.push(null);
			},
			write(chunk, _encoding, callback) {
				log.push(`w ${chunk}`);
				callback();
			}
		}),
		log
	);
	stream.write("x");
	stream.on("data", (chunk) => log.push(String(chunk)));
	log.push(await done(stream));
	return [
		log,
		stream instanceof Writable,
		stream instanceof Readable,
		new Writable() instanceof Duplex,
		stream instanceof Stream
	];
};

exports.waitsForConstruct = async () => {
	const log = [];
	class Late extends Writable {
		_construct(callback) {
			log.push("construct");
			setTimeout(callback, 1);
		}

		_write(chunk, _encoding, callback) {
			log.push(String(chunk));
			callback();
		}

		_destroy(error, callback) {
			log.push("destroy");
			callback(error);
		}
	}
	const stream = watch(new Late(), log);
	stream.write("a");
	stream.end("b");
	log.push(await done(stream));
	return log;
};

exports.stopsBySignal = async () => {
	const controller = new AbortController();
	const stream = addAbortSignal(controller.signal, new Readable({ read() {} }));
	const log = [];
	watch(stream, log);
	stream.resume();
	setTimeout(() => controller.abort(), 1);
	log.push(await done(stream));
	log.push(controller.signal.reason.name, controller.signal.reason.code);
	return log;
};

exports.keepsText = async () => {
	const stream = new PassThrough({ encoding: "utf8" });
	const bytes = Buffer.from("a€b");
	for (const byte of bytes) stream.write(Buffer.from([byte]));
	stream.end();
	return stream.toArray();
};

exports.unshifts = async () => {
	const stream = numbers(2);
	const log = [];
	await new Promise((resolve) => {
		stream.once("readable", () => {
			const chunk = stream.read();
			stream.unshift(chunk.slice(1));
			stream.unshift("Z");
			resolve();
		});
	});
	for await (const chunk of stream) log.push(String(chunk));
	return log;
};

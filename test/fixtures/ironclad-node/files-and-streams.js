// `fs`: what changes files, their errors, and their streams.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pipeline } = require("stream/promises");
const util = require("util");

/**
 * @template T
 * @param {(directory: string) => T} run what is done in a new directory
 * @returns {Promise<T>} what it returned, once the directory is gone
 */
const within = async (run) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-files-"));
	try {
		const result = await run(directory);
		return JSON.parse(JSON.stringify(result).split(directory).join("<D>"));
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};

const outcomes = (calls) =>
	calls.map((call) => {
		try {
			const result = call();
			return result === undefined ? "nothing" : result;
		} catch (error) {
			return [
				error.name,
				error.message,
				error.code,
				error.errno,
				error.syscall,
				error.path,
				error.dest
			];
		}
	});

exports.changesFiles = () =>
	within((directory) => {
		const at = (...names) => path.join(directory, ...names);
		return outcomes([
			() => fs.mkdirSync(at("a", "b", "c"), { recursive: true }),
			() => fs.mkdirSync(at("a", "b"), { recursive: true }),
			() => fs.mkdirSync(at("a")),
			() => fs.writeFileSync(at("a", "x"), "one"),
			() => fs.appendFileSync(at("a", "x"), " two"),
			() => fs.writeFileSync(at("a", "x"), "no", { flag: "wx" }),
			() => fs.writeFileSync(at("a", "y"), "mode", { mode: 0o600 }),
			() => fs.statSync(at("a", "y")).mode.toString(8),
			() => fs.chmodSync(at("a", "y"), "644"),
			() => fs.statSync(at("a", "y")).mode.toString(8),
			() => fs.readFileSync(at("a", "x"), "utf8"),
			() => fs.renameSync(at("a", "x"), at("z")),
			() => fs.renameSync(at("a", "x"), at("z")),
			() => fs.copyFileSync(at("z"), at("copy")),
			() => fs.copyFileSync(at("z"), at("copy"), fs.constants.COPYFILE_EXCL),
			() => fs.copyFileSync(at("none"), at("copy")),
			() => fs.symlinkSync("z", at("link")),
			() => fs.readlinkSync(at("link")),
			() => fs.readlinkSync(at("z")),
			() => fs.lstatSync(at("link")).isSymbolicLink(),
			() => fs.statSync(at("link")).isSymbolicLink(),
			() => fs.realpathSync(at("link")),
			() => fs.linkSync(at("z"), at("hard")),
			() => fs.statSync(at("z")).nlink,
			() => fs.truncateSync(at("z"), 2),
			() => fs.readFileSync(at("hard"), "utf8"),
			() => fs.utimesSync(at("z"), 10, new Date(20500)),
			() => fs.statSync(at("z")).mtimeMs,
			() => fs.statSync(at("z")).mtime,
			() => fs.statSync(at("z")).atime.getTime(),
			() => fs.accessSync(at("z"), fs.constants.R_OK),
			() => fs.accessSync(at("none")),
			() => fs.readdirSync(directory),
			() => fs.readdirSync(directory, { recursive: true }).sort(),
			() =>
				fs
					.readdirSync(directory, { withFileTypes: true })
					.map((item) => [
						item.name,
						item.isFile(),
						item.isDirectory(),
						item.isSymbolicLink(),
						item.parentPath
					]),
			() => fs.cpSync(at("a"), at("d"), { recursive: true }),
			() => fs.readdirSync(at("d")),
			() => fs.rmdirSync(at("a")),
			() => fs.rmSync(at("a")),
			() => fs.rmSync(at("a"), { recursive: true }),
			() => fs.rmSync(at("a")),
			() => fs.rmSync(at("a"), { force: true }),
			() => fs.unlinkSync(at("none")),
			() => fs.unlinkSync(at("copy")),
			() => fs.existsSync(at("copy")),
			() => fs.statSync(at("none"), { throwIfNoEntry: false }),
			() => fs.lstatSync(at("none")),
			() => fs.mkdtempSync(at("none", "x")),
			() => fs.openSync(at("none")),
			() => fs.openSync(at("z"), "q")
		]);
	});

exports.readsAndWritesByDescriptor = () =>
	within((directory) => {
		const name = path.join(directory, "f");
		const file = fs.openSync(name, "w+");
		const buffer = Buffer.alloc(6, ".");
		const result = outcomes([
			() => fs.writeSync(file, "abcdef"),
			() => fs.writeSync(file, Buffer.from("XYZ"), 1, 1, 2),
			() => fs.readSync(file, buffer, 1, 3, 1),
			() => buffer.toString(),
			() => fs.readSync(file, buffer, { position: 4 }),
			() => buffer.toString(),
			() => fs.fstatSync(file).size,
			() => fs.ftruncateSync(file, 3),
			() => fs.readFileSync(name, "latin1"),
			() => fs.writevSync(file, [Buffer.from("1"), Buffer.from("23")], 3),
			() => fs.readFileSync(name, "latin1"),
			() => fs.readSync(file, buffer, 9, 3),
			() => fs.closeSync(file),
			() => fs.closeSync(-1),
			() => fs.closeSync("x")
		]);
		return result;
	});

exports.answersLater = () =>
	within(async (directory) => {
		const at = (name) => path.join(directory, name);
		const call = (run, ...args) =>
			new Promise((resolve) => {
				run(...args, (...answer) => {
					resolve(
						answer.map((item) => (item instanceof Error ? item.message : item))
					);
				});
			});
		return [
			await call(fs.writeFile, at("f"), "text"),
			await call(fs.readFile, at("f"), "utf8"),
			await call(fs.access, at("f")),
			await call(fs.stat, at("none")),
			await call(fs.readlink, at("f")),
			await util.promisify(fs.exists)(at("f")),
			await fs.promises.readdir(directory),
			await fs.promises.rm(at("f")),
			await fs.promises.stat(at("f")).catch((error) => error.code)
		];
	});

exports.hasHandles = () =>
	within(async (directory) => {
		const name = path.join(directory, "f");
		const handle = await fs.promises.open(name, "w+");
		await handle.writeFile("0123456789");
		const { bytesRead, buffer } = await handle.read(Buffer.alloc(4), 0, 4, 3);
		const { size } = await handle.stat();
		await handle.truncate(5);
		await handle.close();
		const items = [];
		for await (const item of await fs.promises.opendir(directory)) {
			items.push(item.name);
		}
		return [bytesRead, buffer.toString(), size, handle.fd, items];
	});

exports.streams = () =>
	within(async (directory) => {
		const at = (name) => path.join(directory, name);
		const log = [];
		const target = fs.createWriteStream(at("f"));
		for (const event of ["open", "ready", "finish", "close"]) {
			target.on(event, () => log.push(event));
		}
		target.write("ab");
		target.write(Buffer.from("cd"));
		target.end("é".repeat(50000));
		await new Promise((resolve) => {
			target.on("close", resolve);
		});
		log.push(target.bytesWritten, target.path);
		const sizes = [];
		for await (const chunk of fs.createReadStream(at("f"))) {
			sizes.push(chunk.length);
		}
		await pipeline(
			fs.createReadStream(at("f"), { start: 1, end: 4 }),
			fs.createWriteStream(at("g"))
		);
		log.push(sizes, fs.readFileSync(at("g"), "hex"));
		const missing = fs.createReadStream(at("none"));
		for (const event of ["error", "close"]) {
			missing.on(event, (error) =>
				log.push(error ? `${event} ${error.message}` : event)
			);
		}
		await new Promise((resolve) => {
			missing.on("close", resolve);
		});
		await pipeline(["x", "y"], fs.createWriteStream(at("g"), { flags: "a" }));
		log.push(fs.readFileSync(at("g"), "latin1").slice(-2));
		return log;
	});

exports.watches = () =>
	within(async (directory) => {
		const name = path.join(directory, "f");
		fs.writeFileSync(name, "a");
		const seen = await new Promise((resolve) => {
			fs.watchFile(name, { interval: 10 }, (current, previous) => {
				fs.unwatchFile(name);
				resolve([current.size, previous.size]);
			});
			setTimeout(() => {
				fs.writeFileSync(name, "abc");
			}, 30);
		});
		const watcher = fs.watch(directory);
		const file = await new Promise((resolve) => {
			watcher.on("change", (_event, item) => resolve(item));
			setTimeout(() => {
				fs.writeFileSync(path.join(directory, "new"), "");
			}, 30);
		});
		watcher.close();
		return [seen, file];
	});

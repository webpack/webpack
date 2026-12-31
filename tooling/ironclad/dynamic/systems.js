/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore utime futime

/**
 * What the modules of Node.js in `library/node/` ask of the system, by the
 * numbers of `library/node/system.js`. An answer is bytes, a list's items ended
 * by a zero; what fails gives the number of its error. What goes on by itself, a
 * process, a socket or a server, is a handle, whose events wait to be asked for.
 */

const childProcess = require("child_process");
const crypto = require("crypto");
const dns = require("dns");
const fs = require("fs");
const net = require("net");
const os = require("os");
const tls = require("tls");
const util = require("util");

/** @import { Readable, Writable } from "stream" */
/** @import { ChildProcess, SpawnOptions, StdioOptions } from "child_process" */
/** @import { ConnectionOptions } from "tls" */
/** @import { NetConnectOpts, ListenOptions } from "net" */

/**
 * What the host gives the program.
 * @typedef {object} SystemOptions
 * @property {Record<string, string | undefined>} env its `process.env`
 * @property {string[]} args its `process.argv`
 * @property {(descriptor: number, bytes: Uint8Array) => void} write where `process.stdout` (`1`) and `process.stderr` (`2`) write
 * @property {(code: number) => void} exit what `process.exit` does
 */

/**
 * Something that goes on while the program does other things.
 * @typedef {object} Handle
 * @property {(Readable | null)=} source what is read of it
 * @property {(Writable | null)=} target what is written to it
 * @property {(isReferenced: boolean) => void} refer has the process go on for it, or not
 * @property {() => void} close ends it at once
 * @property {ChildProcess=} child the process it is
 */

/**
 * A value JSON can write.
 * @typedef {string | number | boolean | null | undefined | EXPECTED_OBJECT} JsonValue
 */

/**
 * What the program asks a new process to be.
 * @typedef {object} ProcessRequest
 * @property {string} file what it runs
 * @property {string[]} args its arguments
 * @property {{ stdio: StdioOptions, maxBuffer: number } & SpawnOptions} options how
 * @property {boolean} hasInput whether bytes are given to it
 */

const NONE = Buffer.alloc(0);

const list = (/** @type {(string | number)[]} */ items) =>
	Buffer.from(items.map((item) => `${item}\0`).join(""));

const text = (/** @type {JsonValue} */ value) =>
	Buffer.from(JSON.stringify(value));

/**
 * @param {fs.Stats} stat what the system says of a file
 * @returns {Buffer} it, for the program
 */
const statList = (stat) =>
	list([
		stat.mode,
		stat.size,
		stat.mtimeMs,
		stat.atimeMs,
		stat.ctimeMs,
		stat.birthtimeMs,
		stat.dev,
		stat.ino,
		stat.nlink,
		stat.uid,
		stat.gid,
		stat.rdev,
		stat.blksize,
		stat.blocks
	]);

/**
 * @param {string} name a name and what goes with it, a zero between
 * @returns {string[]} them
 */
const partsOf = (name) => name.split("\0");

/**
 * @param {Error & Partial<NodeJS.ErrnoException> & { address?: string, port?: number, spawnargs?: string[] }} error an error of Node.js
 * @returns {JsonValue} what the program makes the same of
 */
const errorOf = ({
	message,
	code,
	errno,
	syscall,
	path,
	address,
	port,
	spawnargs
}) => ({ message, code, errno, syscall, path, address, port, spawnargs });

/** @type {Record<string, () => JsonValue>} */
const facts = {
	hostname: os.hostname,
	release: os.release,
	version: () =>
		/** @type {{ version?: () => string }} */ (/** @type {unknown} */ (os))
			.version === undefined
			? ""
			: /** @type {{ version: () => string }} */ (
					/** @type {unknown} */ (os)
				).version(),
	machine: () => {
		const { machine } =
			/** @type {{ machine?: () => string }} */
			(/** @type {unknown} */ (os));
		return machine === undefined ? os.arch() : machine();
	},
	homedir: os.homedir,
	uptime: os.uptime,
	loadavg: os.loadavg,
	totalmem: os.totalmem,
	freemem: os.freemem,
	cpus: () => os.cpus(),
	networkInterfaces: () => os.networkInterfaces(),
	userInfo: () => {
		const { username, uid, gid, shell, homedir } = os.userInfo();
		return { uid, gid, username, homedir, shell };
	},
	constants: () => os.constants,
	memoryUsage: () => process.memoryUsage(),
	parent: () => process.ppid,
	user: () => {
		const { getuid, getgid, geteuid, getegid } = process;
		return getuid === undefined
			? null
			: [
					getuid(),
					/** @type {() => number} */ (getgid)(),
					/** @type {() => number} */ (geteuid)(),
					/** @type {() => number} */ (getegid)()
				];
	}
};

/** @type {Record<string, (parts: string[]) => void>} */
const changes = {
	mkdir: ([name, mode]) => fs.mkdirSync(name, Number(mode)),
	unlink: ([name]) => fs.unlinkSync(name),
	rmdir: ([name]) => fs.rmdirSync(name),
	rename: ([from, to]) => fs.renameSync(from, to),
	link: ([from, to]) => fs.linkSync(from, to),
	symlink: ([target, name, type]) =>
		fs.symlinkSync(
			target,
			name,
			type === "" ? undefined : /** @type {fs.symlink.Type} */ (type)
		),
	chmod: ([name, mode]) => fs.chmodSync(name, Number(mode)),
	fchmod: ([descriptor, mode]) =>
		fs.fchmodSync(Number(descriptor), Number(mode)),
	chown: ([name, user, group]) =>
		fs.chownSync(name, Number(user), Number(group)),
	utime: ([name, access, change]) =>
		fs.utimesSync(name, Number(access), Number(change)),
	futime: ([descriptor, access, change]) =>
		fs.futimesSync(Number(descriptor), Number(access), Number(change)),
	access: ([name, mode]) => fs.accessSync(name, Number(mode)),
	ftruncate: ([descriptor, length]) =>
		fs.ftruncateSync(Number(descriptor), Number(length)),
	fsync: ([descriptor]) => fs.fsyncSync(Number(descriptor)),
	close: ([descriptor]) => fs.closeSync(Number(descriptor)),
	chdir: ([name]) => process.chdir(name),
	kill: ([id, signal]) => {
		process.kill(
			Number(id),
			signal === "0" ? 0 : /** @type {NodeJS.Signals} */ (signal)
		);
	}
};

/**
 * The handles of one program, and their events.
 */
class Handles {
	/**
	 * @param {() => void} wake has the program ask for its events
	 */
	constructor(wake) {
		/** @type {() => void} */
		this.wake = wake;
		/** @type {Map<string, Handle>} */
		this.handles = new Map();
		/** @type {number} */
		this.count = 0;
		/** @type {Buffer[]} */
		this.events = [];
		/** @type {boolean} */
		this.isWaking = false;
	}

	/**
	 * @param {string} id the handle
	 * @param {string} kind what happened
	 * @param {JsonValue=} about what goes with it
	 * @param {Buffer=} bytes the bytes read
	 * @returns {void}
	 */
	tell(id, kind, about = null, bytes = NONE) {
		this.events.push(
			Buffer.concat([
				Buffer.from(`${JSON.stringify([id, kind, about])}\n`),
				bytes
			])
		);
		if (this.isWaking) return;
		this.isWaking = true;
		// Not at once: the program may be running, and have asked for this.
		process.nextTick(() => {
			this.isWaking = false;
			if (this.events.length > 0) this.wake();
		});
	}

	/**
	 * @param {Handle} handle a new one
	 * @returns {string} its number, as a text: a program keeps the texts of the last numbers it wrote
	 */
	add(handle) {
		const id = `${++this.count}`;
		this.handles.set(id, handle);
		return id;
	}

	/**
	 * @param {string} id its number
	 * @returns {Handle} it
	 */
	find(id) {
		const handle = this.handles.get(id);
		if (handle === undefined) {
			throw Object.assign(new Error("closed"), { code: "EBADF" });
		}
		return handle;
	}

	/**
	 * @param {string} id the handle's number
	 * @param {Readable | Writable} stream what tells its errors and its end
	 * @returns {void}
	 */
	follow(id, stream) {
		stream.on("error", (error) => {
			this.tell(id, "error", errorOf(error));
		});
		stream.on("close", () => {
			this.handles.delete(id);
			this.tell(id, "close");
		});
	}

	/**
	 * @param {Readable | null} source what is read
	 * @param {Writable | null} target what is written to
	 * @returns {string} the number of the handle for both
	 */
	addStream(source, target) {
		const stream = /** @type {net.Socket} */ (source || target);
		const id = this.add({
			source,
			target,
			refer: (isReferenced) => {
				if (isReferenced && stream.ref) stream.ref();
				if (!isReferenced && stream.unref) stream.unref();
			},
			close: () => {
				stream.destroy();
			}
		});
		if (source !== null) {
			source.on("data", (bytes) => {
				this.tell(id, "data", null, bytes);
			});
			source.on("end", () => {
				this.tell(id, "end");
			});
		}
		this.follow(id, stream);
		return id;
	}

	/**
	 * Tells once nothing is left to do, and as the process ends.
	 * @returns {string} the number of what tells it
	 */
	awaitEnd() {
		const id = this.add({ refer: () => {}, close: () => {} });
		for (const kind of ["beforeExit", "exit"]) {
			process.on(kind, (code) => {
				this.tell(id, kind, code);
				// No tick comes after this.
				this.wake();
			});
		}
		return id;
	}

	/**
	 * @param {ProcessRequest} request the process to start
	 * @param {NodeJS.ProcessEnv} env the environment it has when it is given none
	 * @returns {JsonValue} its numbers, and those of its streams
	 */
	spawn({ file, args, options }, env) {
		const child = childProcess.spawn(file, args, { env, ...options });
		const id = this.add({
			child,
			refer: (isReferenced) => {
				if (isReferenced) child.ref();
				else child.unref();
			},
			close: () => {}
		});
		const finish = (
			/** @type {string} */ kind,
			/** @type {JsonValue} */ about
		) => {
			this.handles.delete(id);
			this.tell(id, kind, about);
			this.tell(id, "close");
		};
		child.on("error", (error) => {
			finish("error", errorOf(error));
		});
		child.on("exit", (code, signal) => {
			finish("exit", [code, signal]);
		});
		return {
			id,
			pid: child.pid,
			streams: child.stdio.map((stream, i) =>
				!stream
					? null
					: i === 0
						? this.addStream(null, /** @type {Writable} */ (stream))
						: this.addStream(
								/** @type {Readable} */ (stream),
								i > 2 ? /** @type {net.Socket} */ (stream) : null
							)
			)
		};
	}

	/**
	 * @param {net.Socket} socket a socket
	 * @returns {JsonValue} where its two ends are
	 */
	endsOf({
		localAddress,
		localPort,
		localFamily,
		remoteAddress,
		remotePort,
		remoteFamily
	}) {
		return {
			localAddress,
			localPort,
			localFamily,
			remoteAddress,
			remotePort,
			remoteFamily
		};
	}

	/**
	 * @param {{ isSecure: boolean, options: NetConnectOpts & ConnectionOptions }} request where to
	 * @returns {string} the number of the new socket
	 */
	connect({ isSecure, options }) {
		// The program itself ends its side once the other did.
		const own = { ...options, allowHalfOpen: true };
		const socket = isSecure ? tls.connect(own) : net.connect(own);
		const id = this.addStream(socket, socket);
		socket.on("connect", () => {
			this.tell(id, "connect", this.endsOf(socket));
		});
		socket.on("lookup", (error, address, family, host) => {
			this.tell(id, "lookup", [
				error ? errorOf(error) : null,
				address,
				Number(family),
				host
			]);
		});
		if (isSecure) {
			const secure = /** @type {tls.TLSSocket} */ (socket);
			secure.on("secureConnect", () => {
				this.tell(id, "secureConnect", {
					isAuthorized: secure.authorized,
					reason: secure.authorizationError
						? String(secure.authorizationError)
						: null,
					protocol: secure.alpnProtocol || false,
					version: secure.getProtocol()
				});
			});
		}
		return id;
	}

	/**
	 * @param {ListenOptions} options where
	 * @returns {string} the number of the new server
	 */
	listen(options) {
		const server = net.createServer({ allowHalfOpen: true });
		const id = this.add({
			refer: (isReferenced) => {
				if (isReferenced) server.ref();
				else server.unref();
			},
			close: () => {
				server.close();
			}
		});
		server.on("connection", (socket) => {
			this.tell(id, "connection", [
				this.addStream(socket, socket),
				this.endsOf(socket)
			]);
		});
		server.on("listening", () => {
			this.tell(id, "listening", server.address());
		});
		this.follow(id, /** @type {Readable} */ (/** @type {unknown} */ (server)));
		server.on("error", () => {
			// One that never listened does not close.
			if (!server.listening) server.emit("close");
		});
		server.listen(options);
		return id;
	}

	/**
	 * @param {{ host: string, options: dns.LookupAllOptions }} request a name
	 * @returns {string} the number of what tells its addresses
	 */
	lookup({ host, options }) {
		const id = this.add({ refer: () => {}, close: () => {} });
		dns.lookup(host, { ...options, all: true }, (error, addresses) => {
			this.handles.delete(id);
			this.tell(
				id,
				"lookup",
				error
					? { error: errorOf(error) }
					: {
							addresses: addresses.map(({ address, family }) => ({
								address,
								family
							}))
						}
			);
			this.tell(id, "close");
		});
		return id;
	}

	/**
	 * @param {{ name: string, options: { recursive: boolean } }} request a file or a directory
	 * @returns {string} the number of what tells its changes
	 */
	watch({ name, options }) {
		const watcher = fs.watch(name, options);
		const id = this.add({
			refer: (isReferenced) => {
				if (!isReferenced && "unref" in watcher) {
					/** @type {{ unref: () => void }} */
					(/** @type {unknown} */ (watcher)).unref();
				}
			},
			close: () => {
				watcher.close();
			}
		});
		watcher.on("change", (kind, file) => {
			this.tell(id, "change", [kind, file === null ? null : String(file)]);
		});
		this.follow(id, /** @type {Readable} */ (/** @type {unknown} */ (watcher)));
		return id;
	}
}

/**
 * @param {ProcessRequest} request the process to run
 * @param {Buffer} input what it reads
 * @param {NodeJS.ProcessEnv} env the environment it has when it is given none
 * @returns {Buffer} how it ended and what it wrote
 */
const runProcess = ({ file, args, options, hasInput }, input, env) => {
	const result = childProcess.spawnSync(file, args, {
		env,
		...options,
		...(hasInput && { input })
	});
	const outputs = (result.output || []).map((output) =>
		output === null ? null : Buffer.from(output)
	);
	const head = JSON.stringify({
		pid: result.pid,
		status: result.status,
		signal: result.signal,
		error: result.error && errorOf(result.error),
		lengths: outputs.map((output) => (output === null ? -1 : output.length))
	});
	return Buffer.concat([
		Buffer.from(`${head}\n`),
		...outputs.map((output) => output || NONE)
	]);
};

/**
 * What a program that requires a module of Node.js asks of the system.
 * @param {SystemOptions} options what the host gives the program
 * @param {() => ArrayBuffer} memoryOf its memory
 * @param {() => void} wake has the program ask for the events of its handles
 * @returns {Record<string, (...args: number[]) => number | void>} the functions it imports
 */
const systemImports = ({ env, args, write, exit }, memoryOf, wake) => {
	/** @type {Uint8Array} */
	let answer = NONE;
	const handles = new Handles(wake);
	/** @type {NodeJS.ProcessEnv} */
	const environment = env;
	const none = (/** @type {void} */ _done) => NONE;
	/** @type {((name: string) => Uint8Array)[]} */
	const questions = [
		(name) => fs.readFileSync(name),
		(name) => list(fs.readdirSync(name)),
		(name) => statList(fs.statSync(name)),
		() =>
			list(
				Object.entries(env).map(([name, value]) => `${name}=${String(value)}`)
			),
		() => list(args),
		() => list([process.cwd()]),
		() => list([process.platform, process.arch, process.pid]),
		(descriptor) =>
			list([
				Number(
					Boolean(
						/** @type {{ isTTY?: boolean }} */ (
							descriptor === "0"
								? process.stdin
								: descriptor === "1"
									? process.stdout
									: process.stderr
						).isTTY
					)
				)
			]),
		(count) => crypto.randomBytes(Number(count)),
		(name) => list([fs.realpathSync(name)]),
		(name) => statList(fs.lstatSync(name)),
		(name) => list([fs.readlinkSync(name)]),
		(name) => {
			const [what, ...parts] = partsOf(name);
			return none(changes[what](parts));
		},
		(name) => list([fs.mkdtempSync(name)]),
		(name) => {
			const [path, flags, mode] = partsOf(name);
			return list([fs.openSync(path, Number(flags), Number(mode))]);
		},
		(name) => {
			const [descriptor, length, position] = partsOf(name);
			const bytes = Buffer.alloc(Number(length));
			return bytes.slice(
				0,
				fs.readSync(
					Number(descriptor),
					bytes,
					0,
					bytes.length,
					position === "" ? null : Number(position)
				)
			);
		},
		(descriptor) => statList(fs.fstatSync(Number(descriptor))),
		(number) => {
			const known =
				/** @type {{ getSystemErrorMap?: () => Map<number, [string, string]> }} */ (
					/** @type {unknown} */ (util)
				).getSystemErrorMap;
			return list(
				(known !== undefined && known().get(Number(number))) || [
					"UNKNOWN",
					"unknown error"
				]
			);
		},
		(name) => text(facts[name]()),
		() => handles.events.shift() || NONE,
		(request) => text(handles.spawn(JSON.parse(request), environment)),
		(request) => text(handles.connect(JSON.parse(request))),
		(request) => text(handles.listen(JSON.parse(request))),
		(request) => text(handles.lookup(JSON.parse(request))),
		(request) => text(handles.watch(JSON.parse(request))),
		() => {
			process.stdin.pause();
			return text(handles.addStream(process.stdin, null));
		},
		(name) => {
			const [id, what, value] = partsOf(name);
			const handle = handles.handles.get(id);
			// It may have closed since: its last events are still to come.
			if (handle === undefined) return NONE;
			const { source, target, child } = handle;
			switch (what) {
				case "pause":
					if (source) source.pause();
					break;
				case "resume":
					if (source) source.resume();
					break;
				case "refer":
					handle.refer(value === "1");
					break;
				case "close":
					handle.close();
					break;
				case "end":
					if (target) {
						target.end(() => {
							handles.tell(id, "ended");
						});
					}
					break;
				case "set": {
					const [name, ...rest] = JSON.parse(value);
					/** @type {Record<string, (...rest: unknown[]) => void>} */
					(/** @type {unknown} */ (source))[name](...rest);
					break;
				}
			}
			if (what === "kill" && child) {
				const signal =
					value === "" ? undefined : /** @type {NodeJS.Signals} */ (value);
				return list([child.kill(signal) ? 1 : 0]);
			}
			return NONE;
		},
		() => text(handles.awaitEnd())
	];
	/**
	 * @param {() => number} run asks the system
	 * @returns {number} what it returned, below `0` the number of the error it threw
	 */
	const attempt = (run) => {
		try {
			return run();
		} catch (err) {
			const { code } = /** @type {NodeJS.ErrnoException} */ (err);
			const number = Object.entries(os.constants.errno).find(
				([name]) => name === code
			);
			return number === undefined ? -os.constants.errno.EIO : -number[1];
		}
	};
	const bytesAt = (/** @type {number} */ at, /** @type {number} */ length) =>
		Buffer.from(memoryOf(), at, length);
	/** @type {((name: string, bytes: Buffer) => number | void)[]} */
	const gifts = [
		() => {},
		(_name, bytes) => write(1, bytes),
		(_name, bytes) => write(2, bytes),
		(name, bytes) => fs.writeFileSync(name, bytes),
		(name, bytes) => fs.appendFileSync(name, bytes),
		(name, bytes) => {
			const [descriptor, position] = partsOf(name);
			return fs.writeSync(
				Number(descriptor),
				bytes,
				0,
				bytes.length,
				position === "" ? null : Number(position)
			);
		},
		(name, bytes) => {
			answer = runProcess(JSON.parse(name), bytes, environment);
			return answer.length;
		},
		(id, bytes) => {
			/** @type {Writable} */
			(handles.find(id).target).write(bytes, (error) => {
				handles.tell(id, "written", error ? errorOf(error) : null);
			});
		}
	];
	return {
		ask: (what, at, length) =>
			attempt(() => {
				answer = questions[what](bytesAt(at, length).toString());
				return answer.length;
			}),
		takeAnswer: (at) => {
			new Uint8Array(memoryOf()).set(answer, at);
			answer = NONE;
		},
		give: (what, nameAt, nameLength, at, length) =>
			attempt(() => {
				// A copy: the memory may move before the bytes are written.
				const result = gifts[what](
					bytesAt(nameAt, nameLength).toString(),
					Buffer.from(bytesAt(at, length))
				);
				return result === undefined ? length : result;
			}),
		exit
	};
};

module.exports = { systemImports };

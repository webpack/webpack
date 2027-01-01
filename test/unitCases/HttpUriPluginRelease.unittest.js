"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");

// Bun's collector scans the stack conservatively, so it does not promise to
// collect an object on demand.
const collectsOnDemand = !process.versions.bun;

/** @import { Compilation, Compiler } from "../../" */

// A finalizer, unlike `WeakRef#deref()`, never keeps its target alive. A
// registry that is itself collected never calls back, so it lives here.
/** @type {FinalizationRegistry<() => void>} */
const registry = new FinalizationRegistry((resolve) => resolve());

/**
 * Built apart from the compilation, so the callback's scope cannot keep it.
 * @returns {{ freed: Promise<true>, onFree: () => void }} a promise and the callback that settles it
 */
const createWatch = () => {
	/** @type {() => void} */
	let onFree = () => {};
	/** @type {Promise<true>} */
	const freed = new Promise((resolve) => {
		onFree = () => resolve(true);
	});
	return { freed, onFree };
};

/**
 * @param {Compilation} compilation the compilation to watch
 * @returns {{ freed: Promise<true> }} settled once it is collected
 */
const watchFree = (compilation) => {
	const { freed, onFree } = createWatch();
	registry.register(compilation, onFree);
	return { freed };
};

/**
 * @param {{ freed: Promise<true> }} watched what `watchFree` returned
 * @returns {Promise<boolean>} whether it was collected within ten collections
 */
const collected = async ({ freed }) => {
	for (let round = 0; round < 10; round++) {
		/** @type {() => void} */ (global.gc)();
		// the finalizer runs in a later task, so give it 50ms before collecting again
		const result = await Promise.race([
			freed,
			new Promise((resolve) => {
				setTimeout(() => resolve(false), 50);
			})
		]);
		if (result) return true;
	}
	return false;
};

/**
 * @param {Compiler} compiler the compiler to run
 * @returns {Promise<void>} resolves once the build ran without errors
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((err, stats) => {
			if (err) return reject(err);
			if (/** @type {NonNullable<typeof stats>} */ (stats).hasErrors()) {
				return reject(
					new Error(
						/** @type {NonNullable<typeof stats>} */ (stats).toString({
							all: false,
							errors: true
						})
					)
				);
			}
			resolve();
		});
	});

describe("HttpUriPlugin", () => {
	(collectsOnDemand ? it : it.skip)(
		"keeps no build through a redirect response once the compiler closed",
		async () => {
			const directory = fs.mkdtempSync(
				path.join(os.tmpdir(), "http-uri-release-")
			);
			// keep-alive keeps the socket a redirect response arrives on open
			const server = http.createServer((req, res) => {
				if (req.url === "/redirect.js") {
					res.writeHead(301, { location: "/target.js" });
					res.end("moved");
					return;
				}
				res.writeHead(200, { "content-type": "text/javascript" });
				res.end("module.exports = 1;\n");
			});
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					server.listen(0, "127.0.0.1", () => resolve());
				})
			);
			const { port } = /** @type {import("net").AddressInfo} */ (
				server.address()
			);
			const base = `http://127.0.0.1:${port}/`;
			fs.writeFileSync(
				path.join(directory, "index.js"),
				`require(${JSON.stringify(`${base}redirect.js`)});\n`
			);
			const webpack = require("../../");

			/** @type {{ freed: Promise<true> }[]} */
			const watched = [];
			const compiler = webpack({
				mode: "development",
				devtool: false,
				context: directory,
				entry: "./index.js",
				target: "node",
				experiments: {
					buildHttp: {
						allowedUris: [base],
						lockfileLocation: path.join(directory, "webpack.lock"),
						cacheLocation: false,
						frozen: false,
						upgrade: true
					}
				},
				output: { path: path.join(directory, "dist") },
				infrastructureLogging: { level: "none" }
			});
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				watched.push(watchFree(compilation));
			});
			try {
				await run(compiler);
				await /** @type {Promise<void>} */ (
					new Promise((resolve) => {
						compiler.close(() => resolve());
					})
				);
				// the server still runs: only the response it sent may keep the build
				expect(await collected(watched[0])).toBe(true);
			} finally {
				server.closeAllConnections();
				server.close();
				fs.rmSync(directory, { recursive: true, force: true });
			}
		}
	);

	it("closes the connection to a proxy that refuses the tunnel", async () => {
		const directory = fs.mkdtempSync(path.join(os.tmpdir(), "http-uri-proxy-"));
		const proxy = http.createServer();
		/** @type {import("stream").Duplex | undefined} */
		let socket;
		/** @type {Promise<boolean>} */
		const closed = new Promise((resolve) => {
			proxy.on("connect", (req, connection) => {
				socket = connection;
				connection.on("end", () => resolve(true));
				connection.on("error", () => resolve(true));
				// a connection left open fails the test, which still cleans up
				setTimeout(() => resolve(false), 5000).unref();
				// flowing, so the end the other side sends is seen
				connection.resume();
				// as a proxy that waits for the same connection to log in
				connection.write(
					"HTTP/1.1 407 Proxy Authentication Required\r\nContent-Length: 0\r\n\r\n"
				);
			});
		});
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				proxy.listen(0, "127.0.0.1", () => resolve());
			})
		);
		const { port } = /** @type {import("net").AddressInfo} */ (proxy.address());
		fs.writeFileSync(
			path.join(directory, "index.js"),
			'require("http://proxied.test/index.js");\n'
		);
		const webpack = require("../../");

		const compiler = webpack({
			mode: "development",
			context: directory,
			entry: "./index.js",
			experiments: {
				buildHttp: {
					allowedUris: ["http://proxied.test/"],
					lockfileLocation: path.join(directory, "webpack.lock"),
					cacheLocation: false,
					proxy: `http://127.0.0.1:${port}`
				}
			},
			output: { path: path.join(directory, "dist") },
			infrastructureLogging: { level: "none" }
		});
		try {
			await expect(run(compiler)).rejects.toThrow(
				"407 Proxy Authentication Required"
			);
			// an open connection would keep the process from exiting
			expect(await closed).toBe(true);
		} finally {
			if (socket) socket.destroy();
			proxy.close();
			fs.rmSync(directory, { recursive: true, force: true });
		}
	});
});

"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const http = require("http");
const https = require("https");
const net = require("net");
const os = require("os");
const path = require("path");

/** @import { AddressInfo, Server } from "net" */
/** @import { IncomingMessage, RequestOptions } from "http" */
/** @import { Duplex } from "stream" */

const CERTIFICATES = path.join(__dirname, "../hotCases/lazy-compilation/https");

/**
 * @param {Server} server the server to start
 * @returns {Promise<number>} the port it listens on
 */
const listen = (server) =>
	new Promise((resolve) => {
		server.listen(0, "127.0.0.1", () =>
			resolve(/** @type {AddressInfo} */ (server.address()).port)
		);
	});

describe("HttpUriPlugin proxy", () => {
	/** @type {Server[]} */
	let servers;
	/** @type {Set<Duplex>} */
	let sockets;
	/** @type {string} */
	let directory;
	/** @type {IncomingMessage[]} */
	let connects;

	beforeEach(() => {
		servers = [];
		sockets = new Set();
		connects = [];
		directory = fs.mkdtempSync(path.join(os.tmpdir(), "http-uri-proxy-"));
	});

	afterEach(() => {
		jest.restoreAllMocks();
		for (const socket of sockets) socket.destroy();
		for (const server of servers) server.close();
		fs.rmSync(directory, { recursive: true, force: true });
	});

	/**
	 * @param {Server} server the server to start, and to close after the test
	 * @returns {Promise<number>} the port it listens on
	 */
	const start = (server) => {
		servers.push(server);
		server.on("connection", (socket) => {
			sockets.add(socket);
			socket.on("error", () => {});
		});
		return listen(server);
	};

	/**
	 * @param {(socket: Duplex) => void} answer answers a CONNECT request
	 * @returns {Promise<number>} the port of the proxy
	 */
	const startProxy = (answer) => {
		const proxy = http.createServer();
		proxy.on("connect", (req, socket) => {
			connects.push(req);
			answer(socket);
		});
		return start(proxy);
	};

	/**
	 * @param {number} port the port every tunnel leads to
	 * @param {string=} status the status that opens the tunnel
	 * @returns {Promise<number>} the port of the proxy
	 */
	const startTunnel = (port, status = "200 Connection Established") =>
		startProxy((socket) => {
			const upstream = net.connect(port, "127.0.0.1", () => {
				socket.write(`HTTP/1.1 ${status}\r\n\r\n`);
				socket.pipe(upstream).pipe(socket);
			});
			sockets.add(upstream);
			upstream.on("error", () => {});
		});

	const startOrigin = () =>
		start(
			http.createServer((req, res) => {
				res.writeHead(200, { "content-type": "text/javascript" });
				res.end("module.exports = 'from origin';\n");
			})
		);

	/**
	 * @param {string} proxy the proxy url
	 * @param {string[]=} urls what the entry requires
	 * @returns {Promise<{ errors: string, logs: string, output: string }>} what the build printed
	 */
	const build = (proxy, urls = ["http://proxied.test/index.js"]) => {
		fs.writeFileSync(
			path.join(directory, "index.js"),
			urls.map((url) => `require(${JSON.stringify(url)});\n`).join("")
		);
		const webpack = require("../../");

		/** @type {string[]} */
		const logs = [];
		const compiler = webpack({
			mode: "development",
			devtool: false,
			context: directory,
			entry: "./index.js",
			experiments: {
				buildHttp: {
					allowedUris: ["http://proxied.test/", "https://localhost/"],
					lockfileLocation: path.join(directory, "webpack.lock"),
					cacheLocation: false,
					proxy
				}
			},
			output: { path: path.join(directory, "dist") },
			infrastructureLogging: { level: "none" }
		});
		compiler.hooks.infrastructureLog.tap("Test", (name, type, args) => {
			if (type === "warn") logs.push((args || []).join(" "));
			return true;
		});
		return new Promise((resolve, reject) => {
			compiler.run((err, stats) => {
				if (err || !stats) return reject(err);
				const { errors = [] } = stats.toJson({ all: false, errors: true });
				const file = path.join(directory, "dist/main.js");
				resolve({
					errors: errors.map(({ message }) => message).join("\n"),
					logs: logs.join("\n"),
					output: fs.existsSync(file) ? fs.readFileSync(file, "utf8") : ""
				});
			});
		});
	};

	it("fetches an https url without a port through the proxy", async () => {
		const ca = fs.readFileSync(path.join(CERTIFICATES, "cert.pem"));
		const origin = await start(
			https.createServer(
				{ cert: ca, key: fs.readFileSync(path.join(CERTIFICATES, "key.pem")) },
				(req, res) => {
					res.writeHead(200, { "content-type": "text/javascript" });
					res.end("module.exports = 'from tls origin';\n");
				}
			)
		);
		const proxy = await startTunnel(origin);
		const { options } = https.globalAgent;
		const { ca: previous } = options;
		options.ca = ca;
		try {
			const { errors, output } = await build(`http://127.0.0.1:${proxy}`, [
				"https://localhost/index.js"
			]);
			expect(errors).toBe("");
			expect(output).toContain("from tls origin");
			expect(connects[0].url).toBe("localhost:443");
		} finally {
			options.ca = previous;
		}
	});

	it("warns once and keeps the login from an https proxy url", async () => {
		const proxy = await startTunnel(await startOrigin());
		const { errors, logs, output } = await build(
			`https://user:secret@127.0.0.1:${proxy}`,
			["http://proxied.test/a.js", "http://proxied.test/b.js"]
		);
		expect(errors).toBe("");
		expect(output).toContain("from origin");
		expect(connects).toHaveLength(2);
		for (const { headers } of connects) {
			expect(headers["proxy-authorization"]).toBeUndefined();
		}
		expect(logs.match(/without TLS/g)).toHaveLength(1);
		expect(logs).toContain("login was not sent");
		expect(logs).not.toContain("secret");
	});

	it("says why an https proxy url got no login when the proxy asks for it", async () => {
		const proxy = await startProxy((socket) => {
			socket.end("HTTP/1.1 407 Proxy Authentication Required\r\n\r\n");
		});
		const { errors } = await build(`https://user:secret@127.0.0.1:${proxy}`);
		expect(errors).toContain(
			`Failed to connect to proxy server "https://127.0.0.1:${proxy}": 407 Proxy Authentication Required (connected without TLS, so the login was not sent)`
		);
		expect(errors).not.toContain("secret");
	});

	it("warns about an https proxy url without a login", async () => {
		const proxy = await startTunnel(await startOrigin());
		const { errors, logs } = await build(`https://127.0.0.1:${proxy}`);
		expect(errors).toBe("");
		expect(logs).toContain("without TLS");
		expect(logs).not.toContain("login");
	});

	it("accepts every 2xx answer of the proxy", async () => {
		const proxy = await startTunnel(await startOrigin(), "204 No Content");
		const { errors, output } = await build(`http://127.0.0.1:${proxy}`);
		expect(errors).toBe("");
		expect(output).toContain("from origin");
	});

	it("connects to the IPv6 address of a proxy", async () => {
		const proxy = await startTunnel(await startOrigin());
		const { request } = http;
		/** @type {(string | null | undefined)[]} */
		const hosts = [];
		// not every machine has IPv6, so the request goes to the IPv4 address
		jest.spyOn(http, "request").mockImplementation((options) => {
			const requestOptions = /** @type {RequestOptions} */ (options);
			hosts.push(requestOptions.host);
			return request({ ...requestOptions, host: "127.0.0.1" });
		});
		const { errors } = await build(`http://[::1]:${proxy}`);
		expect(errors).toBe("");
		expect(hosts).toEqual(["::1"]);
	});

	it.each(["http://user:secret@proxy.test:99999", "user:secret@proxy.test:80"])(
		"reports the invalid proxy url %s without its login",
		async (proxy) => {
			const { errors } = await build(proxy);
			expect(errors).toContain("Invalid proxy URL");
			expect(errors).not.toContain("secret");
		}
	);

	it("gives up on a proxy that never answers", async () => {
		const proxy = await startProxy(() => {});
		const { request } = http;
		/** @type {(number | undefined)[]} */
		const timeouts = [];
		jest.spyOn(http, "request").mockImplementation((options) => {
			const requestOptions = /** @type {RequestOptions} */ (options);
			timeouts.push(requestOptions.timeout);
			return request({ ...requestOptions, timeout: 50 });
		});
		const { errors } = await build(`http://127.0.0.1:${proxy}`);
		expect(timeouts).toEqual([60000]);
		expect(errors).toContain("no answer within 60 seconds");
	});
});

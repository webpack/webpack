"use strict";

/** @import webpackDevServer, { Configuration as DevServerConfiguration } from "webpack-dev-server" */
/** @import { Page, Browser } from "playwright-core" */
/** @import { RequestHandler } from "express" */
/** @import { Configuration, Watching } from "../../" */

const fs = require("fs");
const net = require("net");
const os = require("os");
const path = require("path");
const webpack = require("../../");
const launchBrowser = require("../helpers/launchBrowser");

/**
 * @typedef {object} TextCheck
 * @property {string} selector element to read
 * @property {string} text its expected trimmed text content
 */

/**
 * @typedef {object} StyleCheck
 * @property {string} selector element to read
 * @property {string} style computed style property
 * @property {string} value its expected value
 */

/** @typedef {TextCheck | StyleCheck} Check */

/**
 * The page's window, holding the step index set before an edit until a reload drops it.
 * @typedef {Window & { __devServerCaseMarker?: number }} MarkedWindow
 */

/**
 * @typedef {object} Step
 * @property {Record<string, string | null>=} edit files to write, relative to the case, `null` deletes one
 * @property {"hot" | "reload"=} update how the page takes the edit: in place, or by loading again
 * @property {Check[]=} expect what the page shows once it took the edit
 * @property {boolean=} overlay whether the error overlay shows
 */

/**
 * @typedef {object} DevServerCaseConfig
 * @property {DevServerConfiguration=} devServer options beside the runner's own
 * @property {string=} page markup served at `/`; left out, the runner's default page loads
 * `/main.js`, and `page: undefined` serves the build's own `index.html`
 * @property {Step[]} steps the first loads the page, each later one edits it
 */

// webpack-dev-server needs Node.js >= 22.15 and the matrix goes down to 10, so
// the suite is skipped there; a Chrome that will not launch is a failure.
const [nodeMajor, nodeMinor] = process.versions.node.split(".").map(Number);
const nodeSupported = nodeMajor > 22 || (nodeMajor === 22 && nodeMinor >= 15);

const casesPath = path.join(__dirname, "..", "devServerCases");

const DEFAULT_PAGE = `<!doctype html>
<html><head><meta charset="utf-8"><title>dev server case</title></head>
<body><div id="app"></div><script src="/main.js"></script></body></html>`;

// webpack-dev-server resolves `webpack/hot/dev-server` from its own location, but
// this repo is the `webpack` package and is not installed under node_modules, so
// self-link it once. node_modules is gitignored, so this is a test-time effect.
const ensureWebpackSelfLink = () => {
	const root = path.resolve(__dirname, "..", "..");
	const link = path.join(root, "node_modules", "webpack");
	try {
		if (fs.realpathSync(link) === fs.realpathSync(root)) return;
	} catch (_err) {
		// not linked yet — fall through and create it
	}
	try {
		fs.symlinkSync(root, link, "junction");
	} catch (_err) {
		// a real node_modules/webpack already exists — nothing to do
	}
};

/**
 * @param {number} ms milliseconds
 * @returns {Promise<void>} promise
 */
const sleep = (ms) =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

/**
 * Stop the dev server, bounded by a timeout. Under jest-on-Bun `server.stop()`
 * can hang on a lingering client socket; the run force-exits regardless.
 * @param {webpackDevServer} server server
 * @returns {Promise<void>} promise
 */
const stopServer = (server) => {
	/** @type {NodeJS.Timeout | undefined} */
	let timer;
	return Promise.race([
		server.stop().catch(() => {}),
		/** @type {Promise<void>} */ (
			new Promise((resolve) => {
				timer = setTimeout(resolve, 8000);
			})
		)
	]).finally(() => clearTimeout(timer));
};

/**
 * @returns {Promise<number>} a free TCP port on the loopback interface
 */
const findPort = () =>
	new Promise((resolve, reject) => {
		const srv = net.createServer();
		srv.unref();
		srv.on("error", reject);
		srv.listen(0, "127.0.0.1", () => {
			const { port } = /** @type {net.AddressInfo} */ (srv.address());
			srv.close(() => resolve(port));
		});
	});

/**
 * Resolve once the port accepts a TCP connection (the server is listening).
 * @param {number} port port
 * @returns {Promise<void>} promise
 */
const waitForPort = (port) =>
	new Promise((resolve, reject) => {
		const deadline = Date.now() + 10000;
		const attempt = () => {
			const socket = net.connect(port, "127.0.0.1");
			socket.once("connect", () => {
				socket.destroy();
				resolve();
			});
			socket.once("error", () => {
				socket.destroy();
				if (Date.now() > deadline) {
					reject(new Error("dev server did not start listening"));
				} else {
					setTimeout(attempt, 100);
				}
			});
		};
		attempt();
	});

/**
 * Whether an evaluation failed because a reload tore its document down.
 * @param {ThrownValue} err the error
 * @returns {boolean} true when the page was navigating
 */
const isNavigationError = (err) =>
	/context was destroyed|Target closed|navigation/i.test(String(err));

/**
 * What the page shows for each check and whether the overlay is up. Read with
 * `page.evaluate` rather than `waitForFunction`, which hangs under jest-on-Bun.
 * @param {Page} page page
 * @param {Check[]} checks checks
 * @returns {Promise<{ values: (string | null)[], overlay: boolean, marker: number | undefined }>} the page's state
 */
const readPage = (page, checks) =>
	page.evaluate((list) => {
		const values = list.map((check) => {
			const element = document.querySelector(check.selector);
			if (!element) return null;
			if ("style" in check) {
				return getComputedStyle(element).getPropertyValue(check.style);
			}
			return (element.textContent || "").trim();
		});
		return {
			values,
			overlay: Boolean(
				document.getElementById("webpack-dev-server-client-overlay")
			),
			marker: /** @type {MarkedWindow} */ (window).__devServerCaseMarker
		};
	}, checks);

/**
 * Poll until every check and the overlay match, through any reload on the way.
 * @param {Page} page page
 * @param {Step} step step
 * @param {number} timeout ms
 * @param {string[]} logs what the page logged so far, quoted on a timeout
 * @returns {Promise<number | undefined>} the marker the page holds once it matches
 */
const waitForStep = async (page, step, timeout, logs) => {
	const checks = step.expect || [];
	const overlay = step.overlay === true;
	const expected = checks.map((check) =>
		"style" in check ? check.value : check.text
	);
	const deadline = Date.now() + timeout;
	/** @type {{ values: (string | null)[], overlay: boolean, marker: number | undefined } | undefined} */
	let state;
	for (;;) {
		try {
			state = await readPage(page, checks);
			if (
				state.overlay === overlay &&
				state.values.every((value, index) => value === expected[index])
			) {
				return state.marker;
			}
		} catch (err) {
			if (!isNavigationError(err)) throw err;
		}
		if (Date.now() > deadline) {
			throw new Error(
				`timed out waiting for ${JSON.stringify({ expected, overlay })}, got ${JSON.stringify(state)}\npage console:\n${logs.join("\n")}`
			);
		}
		await sleep(150);
	}
};

/**
 * Copy a case into a fresh temp dir, so its edits never touch the repository.
 * @param {string} caseDir case directory
 * @returns {string} the copy
 */
const copyCase = (caseDir) => {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wds-"));
	fs.cpSync(caseDir, dir, { recursive: true });
	return dir;
};

/**
 * Start the dev server as a compiler plugin and wait until it is listening and
 * the first compilation is done.
 * @param {string} caseDir case directory, which its `webpack.config.js` is read from
 * @param {string} dir case copy, which is built and edited
 * @param {number} port port to listen on
 * @param {DevServerCaseConfig} testConfig the case's test config
 * @param {{ server?: webpackDevServer, watching?: Watching }} resources filled with each handle as soon as it exists, for the caller to stop
 * @returns {Promise<void>} resolves once the server listens and the first build is done
 */
const startServer = (caseDir, dir, port, testConfig, resources) => {
	const Server = /** @type {typeof webpackDevServer} */ (
		require("webpack-dev-server")
	);

	const { page } = testConfig;
	// Serve the page ourselves: dev-server's `static` handler pulls in serve-index
	// and chokidar, whose dynamic imports fail under jest-on-Bun.
	/** @type {(middlewares: { name?: string, path?: string, middleware: RequestHandler }[]) => typeof middlewares} */
	const setupMiddlewares = (middlewares) => {
		if (page === undefined) return middlewares;
		middlewares.unshift({
			name: "case-page",
			middleware: (req, res, next) => {
				if (req.url !== "/") return next();
				res.setHeader("Content-Type", "text/html");
				res.end(page);
			}
		});
		return middlewares;
	};
	/** @type {DevServerConfiguration} */
	const devServer = testConfig.devServer || {};
	const caseMiddlewares = devServer.setupMiddlewares;
	/**
	 * Runs the case's own `setupMiddlewares` first, then adds the page route.
	 * @param {{ name?: string, path?: string, middleware: RequestHandler }[]} middlewares the stack
	 * @param {webpackDevServer} devServerInstance the server
	 * @returns {{ name?: string, path?: string, middleware: RequestHandler }[]} the stack
	 */
	const composedMiddlewares = (middlewares, devServerInstance) =>
		setupMiddlewares(
			caseMiddlewares
				? caseMiddlewares(middlewares, devServerInstance)
				: middlewares
		);
	const server = new Server({
		static: false,
		hot: true,
		liveReload: false,
		client: { logging: "none", overlay: false },
		...devServer,
		// The runner probes and opens this address, and serves the case's page.
		port,
		host: "127.0.0.1",
		setupMiddlewares: composedMiddlewares
	});
	resources.server = server;

	// Read from the checkout, so a package the config requires resolves there.
	/** @type {Configuration} */
	const options = require(path.join(caseDir, "webpack.config.js"));

	const compiler = webpack({
		mode: "development",
		target: "web",
		entry: "./index.js",
		...options,
		context: dir,
		output: {
			path: path.join(dir, "dist"),
			publicPath: "/",
			...options.output
		},
		infrastructureLogging: { level: "error" },
		stats: "none",
		plugins: [...(options.plugins || []), server]
	});

	return new Promise((resolve, reject) => {
		let started = false;
		compiler.hooks.done.tap("DevServerTestCases", () => {
			if (started) return;
			started = true;
			waitForPort(port).then(() => resolve(), reject);
		});
		// Poll instead of native file watching: libuv's Windows fs.watch aborts the
		// process on temp-dir paths ("Assertion failed ... fs-event.c"), and it keeps
		// edit detection reliable under Bun/Deno too.
		resources.watching = /** @type {Watching} */ (
			compiler.watch({ poll: 200 }, (err) => {
				if (err) reject(err);
			})
		);
	});
};

/**
 * Drive one case: load the page, then apply each step's edit and wait until the
 * page shows it, the way the step says it takes the edit.
 * @param {Browser} browser browser
 * @param {string} caseDir case directory
 * @returns {Promise<void>} promise
 */
const runCase = async (browser, caseDir) => {
	/** @type {DevServerCaseConfig} */
	const testConfig = require(path.join(caseDir, "test.config.js"));

	const dir = copyCase(caseDir);
	/** @type {{ server?: webpackDevServer, watching?: Watching }} */
	const resources = {};
	/** @type {Page | undefined} */
	let page;
	/** @type {string[]} */
	const pageErrors = [];
	/** @type {string[]} */
	const logs = [];
	try {
		const port = await findPort();
		await startServer(
			caseDir,
			dir,
			port,
			{ page: DEFAULT_PAGE, ...testConfig },
			resources
		);
		page = await browser.newPage();
		page.on("pageerror", (err) => pageErrors.push(String(err)));
		page.on("console", (message) => logs.push(message.text()));
		await page.goto(`http://127.0.0.1:${port}/`, {
			waitUntil: "domcontentloaded"
		});
		const [first, ...edits] = testConfig.steps;
		await waitForStep(page, first, 20000, logs);
		for (let index = 0; index < edits.length; index++) {
			const step = edits[index];
			// A marker on window survives an in-place update but not a reload.
			await page.evaluate((marker) => {
				/** @type {MarkedWindow} */ (window).__devServerCaseMarker = marker;
			}, index);
			// A step the page already shows would pass before its edit lands.
			const before = await readPage(page, step.expect || []);
			const expected = (step.expect || []).map((check) =>
				"style" in check ? check.value : check.text
			);
			if (
				before.overlay === (step.overlay === true) &&
				before.values.every((value, at) => value === expected[at])
			) {
				throw new Error(
					`step ${index + 1} expects what the page shows before its edit, so it cannot tell the edit landed`
				);
			}
			for (const [file, content] of Object.entries(step.edit || {})) {
				const target = path.join(dir, file);
				if (content === null) fs.rmSync(target);
				else fs.writeFileSync(target, content);
			}
			const marker = await waitForStep(page, step, 20000, logs);
			if (step.update !== undefined) {
				expect({ step: index + 1, update: marker === index ? "hot" : "reload" })
					.toEqual({ step: index + 1, update: step.update });
			}
		}
		expect(pageErrors).toEqual([]);
	} finally {
		// Every step runs even when one before it fails, so nothing is left open.
		/** @type {ThrownValue[]} */
		const cleanupErrors = [];
		/**
		 * @param {() => Promise<void> | void} cleanup one cleanup step
		 * @returns {Promise<void>} resolves once it ran, whether or not it threw
		 */
		const attempt = async (cleanup) => {
			try {
				await cleanup();
			} catch (err) {
				cleanupErrors.push(err);
			}
		};
		const { server, watching } = resources;
		if (page) await attempt(() => /** @type {Page} */ (page).close());
		if (watching) {
			await attempt(
				() =>
					new Promise((resolve, reject) => {
						watching.close((err) => (err ? reject(err) : resolve(undefined)));
					})
			);
		}
		if (server) await attempt(() => stopServer(server));
		await attempt(() => fs.rmSync(dir, { recursive: true, force: true }));
		if (cleanupErrors.length > 0) {
			console.error("dev server case cleanup failed:", cleanupErrors);
		}
	}
};

/**
 * Lists the cases, one per `<group>/<case>` directory holding a `test.config.js`.
 * @returns {{ group: string, name: string, dir: string }[]} the cases
 */
const listCases = () => {
	/** @type {{ group: string, name: string, dir: string }[]} */
	const cases = [];
	for (const group of fs.readdirSync(casesPath).sort()) {
		const groupDir = path.join(casesPath, group);
		if (!fs.statSync(groupDir).isDirectory()) continue;
		for (const name of fs.readdirSync(groupDir).sort()) {
			const dir = path.join(groupDir, name);
			if (fs.existsSync(path.join(dir, "test.config.js"))) {
				cases.push({ group, name, dir });
			}
		}
	}
	return cases;
};

const describeCases = () => {
	describe("DevServerTestCases in real Chrome", () => {
		/** @type {Browser} */
		let browser;

		const itChrome = nodeSupported ? it : it.skip;

		beforeAll(async () => {
			if (!nodeSupported) return;
			ensureWebpackSelfLink();
			browser = await launchBrowser();
		}, 120000);

		afterAll(async () => {
			if (browser) await browser.close();
		}, 120000);

		const getBrowser = () => browser;

		for (const { group, name, dir } of listCases()) {
			describe(group, () => {
				itChrome(name, () => runCase(getBrowser(), dir), 120000);
			});
		}
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;

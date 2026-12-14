const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const build = path.basename(__dirname);

/**
 * @typedef {object} FallbackWindow
 * @property {string=} app set by the page's script
 * @property {number=} count how often a module both scripts import ran
 * @property {string=} inline set by the page's inline script
 * @property {string=} plain set by a classic script ES module output upgrades
 * @property {string=} inlinePlain set by an inline classic script it upgrades
 * @property {string=} loaded set by a script an inline loader writes
 */

/**
 * @param {string} name emitted file
 * @returns {string} its content
 */
const read = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");

/**
 * @param {string} text text to search
 * @param {RegExp} regexp a global regexp
 * @returns {RegExpExecArray[]} every match (`matchAll` needs Node.js 12)
 */
const matchAll = (text, regexp) => {
	/** @type {RegExpExecArray[]} */
	const matches = [];
	/** @type {RegExpExecArray | null} */
	let match;
	while ((match = regexp.exec(text)) !== null) matches.push(match);
	return matches;
};

/**
 * @param {string} html a page
 * @returns {string[]} the files its `nomodule` scripts load
 */
const nomoduleScripts = (html) =>
	matchAll(html, /<script nomodule defer src="([^"]+)"/g).map(
		(match) => match[1]
	);

/**
 * @returns {string[]} the fallback files written
 */
const fallbackFiles = () =>
	fs.readdirSync(__dirname).filter((file) => file.endsWith(".legacy.js"));

/**
 * Runs a page's `nomodule` scripts in order, as a browser without ES modules.
 * @param {string} html the page
 * @returns {FallbackWindow} the window they ran in
 */
const runFallback = (html) => {
	/** @type {FallbackWindow} */
	const window = {};
	const context = vm.createContext({
		window,
		self: window,
		document: {
			currentScript: { tagName: "SCRIPT", src: "https://test.cases/page.js" },
			head: { append() {}, appendChild() {} },
			createElement: () => ({ setAttribute() {} }),
			getElementsByTagName: () => []
		},
		setTimeout: () => 0,
		clearTimeout() {}
	});
	// a server decodes the url once to find the file
	for (const url of nomoduleScripts(html)) {
		vm.runInContext(read(decodeURIComponent(url)), context);
	}
	return window;
};

if (build === "implicit" || build === "enabled" || build === "web") {
	it("should load a classic fallback ahead of each module script", () => {
		const html = read("page.html");
		expect(nomoduleScripts(html)).toEqual(["app.legacy.js", "page.legacy.js"]);
		expect(html).toMatch(
			/<script nomodule defer src="app\.legacy\.js"><\/script><script type="module" src="app\.mjs">/
		);
		expect(fallbackFiles().sort()).toEqual([
			"app.legacy.js",
			"lazy_js.chunk.legacy.js",
			"page.legacy.js"
		]);
	});

	it("should write the fallback as classic scripts sharing one runtime", () => {
		expect(read("app.legacy.js")).not.toMatch(/^\s*(?:import|export)\b/m);
		expect(read("lazy_js.chunk.legacy.js")).toContain("webpackChunk");
		const window = runFallback(read("page.html"));
		expect(window.app).toBe("app");
		expect(window.inline).toBe("dep");
		// a module both scripts import runs once
		expect(window.count).toBe(1);
	});
}

if (build === "percent") {
	it("should escape `%` in the url of each fallback", () => {
		const html = read("page%50.html");
		expect(nomoduleScripts(html)).toEqual([
			"app%2550.legacy.js",
			"page%2550.legacy.js"
		]);
		expect(fallbackFiles().sort()).toEqual([
			"app%50.legacy.js",
			"lazy_js%50.chunk.legacy.js",
			"page%50.legacy.js"
		]);
		expect(runFallback(html).app).toBe("app");
	});
}

if (build === "implicit") {
	it("should write the module build's runtime for the browsers running it", () => {
		// chrome 100 alone reads arrow functions; ie 11 does not
		expect(read("app.mjs")).toMatch(/=>/);
		expect(read("app.legacy.js")).not.toMatch(/=>/);
	});
}

if (build === "disabled" || build === "classic" || build === "classic-enabled") {
	it("should build no fallback", () => {
		expect(nomoduleScripts(read("page.html"))).toEqual([]);
		expect(fallbackFiles()).toEqual([]);
	});
}

if (build === "classic-enabled") {
	it("should keep the classic output for every target", () => {
		expect(read("app.js")).not.toMatch(/=>/);
	});
}

if (build === "safari") {
	it("should stop Safari 10.1 running both builds, once a page", () => {
		const html = read("page.html");
		expect(html.split('"onbeforeload"in').length - 1).toBe(1);
		expect(html.indexOf('"onbeforeload"in')).toBeLessThan(
			html.indexOf("<script nomodule")
		);
	});
}

if (build === "shared") {
	it("should load a shared runtime once, with the integrity of its bytes", () => {
		const html = read("page.html");
		expect(nomoduleScripts(html)).toEqual([
			"runtime.legacy.js",
			"app.legacy.js",
			"page.legacy.js"
		]);
		const tags = matchAll(
			html,
			/<script nomodule defer src="([^"]+)"[^>]* integrity="sha384-([^"]+)"/g
		);
		expect(tags).toHaveLength(3);
		for (const [, file, hash] of tags) {
			expect(hash).toBe(
				crypto
					.createHash("sha384")
					.update(fs.readFileSync(path.resolve(__dirname, file)))
					.digest("base64")
			);
		}
	});

	it("should drop the fallback's integrity on a page opting out", () => {
		const html = read("fields.html");
		expect(nomoduleScripts(html)).toEqual([
			"runtime.legacy.js",
			"fields.legacy.js"
		]);
		expect(html).not.toContain("integrity");
		expect(html).not.toContain("__WEBPACK_");
	});
}

if (build === "syntax") {
	it("should load the fallback of code its browsers can't parse", () => {
		expect(nomoduleScripts(read("arrow.html"))).toEqual(["arrow.legacy.js"]);
	});
}

if (build === "extra") {
	it("should load a fallback for scripts ES module output upgrades", () => {
		const html = read("extra.html");
		expect(nomoduleScripts(html)).toEqual([
			"plain.legacy.js",
			"extra.legacy.js",
			"message.legacy.js"
		]);
		const window = runFallback(html);
		expect(window.plain).toBe("plain");
		expect(window.inlinePlain).toBe("plain");
	});

	it("should keep the module script's nonce", () => {
		expect(read("extra.html")).toContain(
			'<script nomodule defer src="plain.legacy.js" nonce="abc"></script>'
		);
	});

	it("should apply the loaders a request names inline", () => {
		expect(runFallback(read("extra.html")).loaded).toBe("HELLO");
	});

	it("should give each frame its own fallback, escaped for its attribute", () => {
		const frames = matchAll(read("extra.html"), /<iframe srcdoc="([^"]*)"/g);
		expect(frames).toHaveLength(2);
		for (const [, srcdoc] of frames) {
			expect(srcdoc).toContain(
				"<script nomodule defer src=&quot;extra1.legacy.js&quot;></script>"
			);
		}
	});
}

if (build === "collision") {
	it("should keep the module build's file", () => {
		expect(read("app.legacy.js")).toContain("window.plain");
	});
}

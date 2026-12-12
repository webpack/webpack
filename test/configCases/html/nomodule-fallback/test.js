const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const build = path.basename(__dirname);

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

if (build === "implicit" || build === "enabled") {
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

	it("should write the fallback as classic scripts loading chunks over JSONP", () => {
		expect(read("app.legacy.js")).not.toMatch(/^\s*(?:import|export)\b/m);
		expect(read("lazy_js.chunk.legacy.js")).toContain("webpackChunk");
		/** @type {Record<string, unknown>} */
		const window = {};
		vm.runInNewContext(read("page.legacy.js"), { window, self: window });
		expect(window.inline).toBe("dep");
	});
}

if (build === "implicit") {
	it("should write the module build's runtime for the browsers running it", () => {
		// chrome 100 alone reads arrow functions; ie 11 does not
		expect(read("app.mjs")).toMatch(/=>/);
		expect(read("app.legacy.js")).not.toMatch(/=>/);
	});
}

if (build === "disabled" || build === "classic") {
	it("should build no fallback", () => {
		expect(nomoduleScripts(read("page.html"))).toEqual([]);
		expect(fallbackFiles()).toEqual([]);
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

if (build === "syntax") {
	it("should load the fallback of code its browsers can't parse", () => {
		expect(nomoduleScripts(read("arrow.html"))).toEqual(["arrow.legacy.js"]);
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
}

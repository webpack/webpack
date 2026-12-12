import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

const here = path.dirname(fileURLToPath(import.meta.url));

const readChunk = (name) => fs.readFileSync(path.resolve(here, name), "utf-8");

const chunkFor = (regex) => {
	const m = page.match(regex);
	if (!m) throw new Error(`No chunk match for ${regex}`);
	return m[1];
};

it("should rewrite <link rel=modulepreload> and <script type=module src> to chunk URLs", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
	expect(page).not.toContain('href="./preload.js"');
	expect(page).not.toContain('href="./preload-other.js"');
	expect(page).not.toContain('src="./entry.js"');
	expect(page).toMatch(/<link rel="modulepreload" href="preload\.mjs">/);
	expect(page).toMatch(/<script type="module" src="entry\.mjs">/);
	// Data URI in modulepreload is also bundled.
	expect(page).not.toContain('href="data:text/javascript');
	// webpackIgnore leaves modulepreload and module-script entries untouched.
	expect(page).toContain(
		'<link rel="modulepreload" href="./ignored-preload.js">'
	);
	expect(page).toContain('<script type="module" src="./ignored-entry.js">');
});

it("should emit module-format chunks (no IIFE wrapper) when output.module is enabled", () => {
	const preloadChunkName = chunkFor(
		/<link rel="modulepreload" href="([\w-]+\.mjs)">/
	);
	const preloadChunk = readChunk(preloadChunkName);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(preloadChunk).toMatchSnapshot();
	}
	// No IIFE wrapper because output.module is on.
	expect(preloadChunk).not.toContain("// webpackBootstrap");
	expect(preloadChunk).not.toMatch(/^\/\*+\/ \(\(\) => \{/);
	expect(preloadChunk).toMatch(/globalThis\.__preloadLoaded\s*=/);
	// The minifier drops the unused default export
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(preloadChunk).toContain('"preload module"');
	}

	const entryChunkName = chunkFor(
		/<script type="module" src="([\w-]+\.mjs)">/
	);
	const entryChunk = readChunk(entryChunkName);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(entryChunk).toMatchSnapshot();
	}
	expect(entryChunk).not.toContain("// webpackBootstrap");
});

it("should keep <link rel=modulepreload> entries independent of the module script chunk", () => {
	// Modulepreload entries are emitted as independent chunks with no `dependOn`, so
	// no later module script imports them — which is what preserves modulepreload's
	// "preload but do not execute" contract.
	const preloadChunkUrls = [
		...page.matchAll(/<link rel="modulepreload" href="([\w-]+\.mjs)">/g)
	].map((m) => m[1]);
	const moduleScriptUrl = chunkFor(
		/<script type="module" src="([\w-]+\.mjs)">/
	);
	expect(preloadChunkUrls.length).toBeGreaterThanOrEqual(2);
	const moduleScriptChunk = readChunk(moduleScriptUrl);
	for (const preloadChunkUrl of preloadChunkUrls) {
		expect(moduleScriptChunk).not.toContain(preloadChunkUrl);
	}
});

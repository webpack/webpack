"use strict";

const { resolveObjectURL } = require("buffer");
const fs = require("fs");
const path = require("path");
const { fileURLToPath } = require("url");
const vm = require("vm");
const { decodeUrlPath } = require("../harness/runner/RunnerHelpers");

/** @import { Blob as BufferBlob } from "buffer" */

// Simulates a worklet: `addModule(url)` evaluates the referenced chunk in one
// persistent global scope, so the bootstrap blob, split chunks and entry chunk
// share state. Each is an ES module, evaluated via `vm.SourceTextModule`.
module.exports = (
	/** @type {{ outputDirectory: string }} */ { outputDirectory }
) => {
	const urlToPath = (/** @type {string} */ url) => {
		if (/^https:\/\/test\.cases\/path\//.test(url)) {
			url = url.slice("https://test.cases/path/".length);
		} else if (/^file:/i.test(url)) {
			return fileURLToPath(url);
		}
		return path.resolve(outputDirectory, `./${decodeUrlPath(url)}`);
	};

	/**
	 * What a test worklet registers under a name: a function of the string
	 * the test calls it with, answering a string or its promise.
	 * @typedef {(input: string) => string | Promise<string>} Registration
	 */

	const createWorklet = () => {
		/** @type {Map<string, Registration>} */
		const registrations = new Map();
		const sandbox = {
			URL,
			TextEncoder,
			TextDecoder,
			console,
			registerProcessor: (
				/** @type {string} */ name,
				/** @type {Registration} */ ctor
			) => {
				registrations.set(name, ctor);
			},
			registerPaint: (
				/** @type {string} */ name,
				/** @type {Registration} */ ctor
			) => {
				registrations.set(name, ctor);
			}
		};
		const context = vm.createContext(sandbox);

		const readCode = async (/** @type {string} */ url) =>
			url.startsWith("blob:")
				? await /** @type {BufferBlob} */ (resolveObjectURL(url)).text()
				: fs.readFileSync(urlToPath(url), "utf8");

		/** @type {Map<string, vm.SourceTextModule>} */
		const compiled = new Map();
		const compile = (/** @type {string} */ u, /** @type {string} */ src) => {
			const record = new vm.SourceTextModule(src, {
				context,
				identifier: u,
				initializeImportMeta: (meta) => {
					meta.url = u;
				}
			});
			compiled.set(u, record);
			return record;
		};
		const link = async (
			/** @type {string} */ specifier,
			/** @type {vm.Module} */ referencing
		) => {
			const childUrl = new URL(specifier, referencing.identifier).href;
			return (
				compiled.get(childUrl) || compile(childUrl, await readCode(childUrl))
			);
		};

		const addModule = async (/** @type {string | URL} */ resource) => {
			const url = String(resource);
			const entry = compile(url, await readCode(url));
			await entry.link(link);
			await entry.evaluate();
		};

		return { addModule, registrations };
	};

	return { createWorklet };
};

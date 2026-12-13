/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const Template = require("../template/Template");
const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import Compilation from "../Compilation.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */

class ToBinaryRuntimeModule extends RuntimeModule {
	constructor() {
		super("to binary");
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = /** @type {Compilation} */ (this.compilation);
		const fn = RuntimeGlobals.toBinary;
		const { runtimeTemplate } = compilation;
		const isBuildTimeExecution = /** @type {ChunkGraph} */ (this.chunkGraph)
			.buildTimeExecution;

		// Inspired by esbuild

		const isNodePlatform =
			!isBuildTimeExecution && compilation.compiler.platform.node;
		const isWebPlatform =
			!isBuildTimeExecution && compilation.compiler.platform.web;
		const isNeutralPlatform =
			isBuildTimeExecution || runtimeTemplate.isNeutralPlatform();
		const toImmutableBytes = runtimeTemplate.basicFunction("value", [
			runtimeTemplate.destructureObject(["buffer"], "value"),
			`${runtimeTemplate.renderRuntimeDeclaration()} throwErr = ${runtimeTemplate.basicFunction("", ["throw new TypeError('ArrayBuffer is immutable');"])};`,
			"Object.defineProperties(buffer, { immutable: { value: true },  resize: { value: throwErr }, transfer: { value: throwErr }, transferToFixedLength: { value: throwErr } });",
			"Object.freeze(buffer);",
			"return value;"
		]);

		return Template.asString([
			"// define to binary helper",
			`${runtimeTemplate.renderRuntimeDeclaration()} toImmutableBytes = ${toImmutableBytes}`,
			// The build host may lack APIs supported by the output target.
			!isBuildTimeExecution && runtimeTemplate.supportsUint8ArrayFromBase64()
				? `${fn} = ${runtimeTemplate.returningFunction("toImmutableBytes(Uint8Array.fromBase64(base64))", "base64")};`
				: `${fn} = ${isNeutralPlatform ? "typeof Buffer !== 'undefined' ? " : ""}${
						isNodePlatform || isNeutralPlatform
							? `${runtimeTemplate.returningFunction("toImmutableBytes(new Uint8Array(Buffer.from(base64, 'base64')))", "base64")}`
							: ""
					} ${isNeutralPlatform ? ": " : ""}${
						isWebPlatform || isNeutralPlatform
							? `(${runtimeTemplate.basicFunction("", [
									`${runtimeTemplate.renderRuntimeDeclaration()} table = new Uint8Array(128);`,
									"for (var i = 0; i < 64; i++) table[i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i * 4 - 205] = i;",
									`return ${runtimeTemplate.basicFunction("base64", [
										`${runtimeTemplate.renderRuntimeDeclaration()} n = base64.length, bytes = new Uint8Array((n - (base64[n - 1] == '=') - (base64[n - 2] == '=')) * 3 / 4 | 0);`,
										"for (var i = 0, j = 0; i < n;) {",
										Template.indent([
											`${runtimeTemplate.renderRuntimeDeclaration()} c0 = table[base64.charCodeAt(i++)], c1 = table[base64.charCodeAt(i++)];`,
											`${runtimeTemplate.renderRuntimeDeclaration()} c2 = table[base64.charCodeAt(i++)], c3 = table[base64.charCodeAt(i++)];`,
											"bytes[j++] = (c0 << 2) | (c1 >> 4);",
											"bytes[j++] = (c1 << 4) | (c2 >> 2);",
											"bytes[j++] = (c2 << 6) | c3;"
										]),
										"}",
										"return toImmutableBytes(bytes)"
									])}`
								])})();`
							: ""
					}`
		]);
	}
}

module.exports = ToBinaryRuntimeModule;

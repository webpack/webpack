/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Template = require("../template/Template");
const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Compilation from "../Compilation.js" */

class AutoPublicPathRuntimeModule extends RuntimeModule {
	constructor() {
		super("publicPath", RuntimeModule.STAGE_BASIC);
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
		// The virtual build-time chunk has no script url and sits at the output
		// root, so urls resolve against the `importModule` baseUri.
		if (/** @type {ChunkGraph} */ (this.chunkGraph).buildTimeExecution) {
			return `${RuntimeGlobals.publicPath} = "";`;
		}
		const { scriptType, importMetaName } = compilation.options.output;
		const chunk = /** @type {Chunk} */ (this.chunk);
		const undoPath = compilation.runtimeTemplate.chunkRootOutputDir(
			chunk,
			false
		);

		const entryOptions = chunk.getEntryOptions();
		// A worklet chunk is always loaded as a module via `addModule`, so it can
		// read `import.meta.url` directly instead of the worker-scope detection.
		const fromImportMeta =
			scriptType === "module" || Boolean(entryOptions && entryOptions.worklet);
		// A classic worker is a script, where `import.meta` does not parse, but its
		// `location` is its own url.
		const classicWorker = Boolean(entryOptions && entryOptions.classicWorker);

		// The base url names the page, not a chunk, so it takes no `undoPath`.
		const undoAfterScript =
			Boolean(undoPath) && !fromImportMeta && !classicWorker;

		const runtimeTemplate = compilation.runtimeTemplate;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const lt = runtimeTemplate.renderRuntimeDeclaration();
		return Template.asString([
			`${lt} scriptUrl${
				undoAfterScript ? `, undoPath = ${JSON.stringify(undoPath)}` : ""
			};`,
			classicWorker
				? 'scriptUrl = location + "";'
				: fromImportMeta
					? `if (typeof ${importMetaName}.url === "string") scriptUrl = ${importMetaName}.url`
					: Template.asString([
							// Only a window has `document`, and `window.document` can't be replaced,
							// so `importScripts` is only consulted where there is no `document`.
							'if (typeof document !== "undefined") {',
							Template.indent([
								// Technically we could use `document.currentScript instanceof window.HTMLScriptElement`,
								// but an attacker could try to inject `<script>HTMLScriptElement = HTMLImageElement</script>`
								// and use `<img name="currentScript" src="https://attacker.controlled.server/"></img>`
								`${cst} currentScript = document.currentScript;`,
								// WHY: a `currentScript` that isn't a `<script>` (or is null) gives no usable url, and the
								// page's other scripts may come from anywhere, so fall back to the document's base url.
								`scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || ${
									undoAfterScript
										? '(undoPath = "", document.baseURI)'
										: "document.baseURI"
								};`
							]),
							'} else if (typeof importScripts !== "undefined") scriptUrl = location + "";'
						]),
			"// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration",
			'// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.',
			'if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");',
			// One pass for the `blob:` prefix and the query/fragment: both stop at the
			// first `?` or `#`, so stripping either first leaves the same url.
			`${RuntimeGlobals.publicPath} = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\\/[^/]+$/, "/")${
				undoPath
					? ` + ${undoAfterScript ? "undoPath" : JSON.stringify(undoPath)}`
					: ""
			};`
		]);
	}
}

module.exports = AutoPublicPathRuntimeModule;

/**
 * @typedef {object} BabelResult
 * @property {string | null=} code transformed code
 * @property {import("webpack-sources").RawSourceMap | null=} map source map
 */

/**
 * @typedef {object} Babel
 * @property {(code: string, options: BabelOptions, callback: (err: Error | null, result: BabelResult | null) => void) => void} transform transforms code
 */

/** @typedef {{ node: { value: number } }} NumericLiteralPath */
/** @typedef {{ visitor: { NumericLiteral: (path: NumericLiteralPath) => void } }} BabelPlugin */

/**
 * The options of `babel.transform` this loader passes.
 * @typedef {object} BabelOptions
 * @property {string} filename file name
 * @property {string} sourceFileName file name in the source map
 * @property {Parameters<import("../../../../").LoaderDefinition>[1]} inputSourceMap source map of the input
 * @property {boolean=} sourceMaps whether to make a source map
 * @property {(() => BabelPlugin)[]} plugins plugins
 */

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source, inputSourceMap) {
	const callback = this.async();
	const { resourcePath, sourceMap } = this;

	// @babel/core v8 is ESM-only, load it via dynamic import from this CJS loader.
	// The cast keeps tsc from checking babel's own declarations (~530 MB).
	import(/** @type {string} */ ("@babel/core")).then((/** @type {Babel} */ babel) => {
		babel.transform(
			source,
			{
				filename: resourcePath,
				sourceFileName: resourcePath,
				inputSourceMap,
				sourceMaps: sourceMap,
				plugins: [
					function () {
						return {
							visitor: {
								/**
								 * @param {NumericLiteralPath} path path
								 */
								NumericLiteral(path) {
									path.node.value = 43;
								}
							}
						};
					}
				]
			},
			(err, result) => {
				if (err) {
					callback(err);
					return;
				}

				const { code, map } = /** @type {BabelResult} */ (result);

				callback(
					null,
					/** @type {string} */ (code),
					/** @type {import("webpack-sources").RawSourceMap} */ (map)
				);
			}
		);
	}, callback);
};

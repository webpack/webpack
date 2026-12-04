/** @type {import("../../../../").LoaderDefinitionFunction} */
module.exports = async function () {
	const requests = [
		"./style.module.css",
		"./style.module.css?exportsOnly",
		"./style.css?module",
		"./style.css?module&exportsOnly"
	];
	/** @typedef {{ button: string, title: string }} ClassNames */
	/** @type {Record<string, ClassNames>} */
	const result = {};
	for (const request of requests) {
		const exports = /** @type {ClassNames} */ (
			await this.importModule(request)
		);
		result[request] = { button: exports.button, title: exports.title };
	}
	return `module.exports = ${JSON.stringify(result)};`;
};

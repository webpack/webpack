/** @type {import("../../../../").LoaderDefinition<{ value: string }>} */
module.exports = function (source) {
	const options = this.getOptions();
	return `${source}
export const __layerTag = ${JSON.stringify(options.value)};`;
};

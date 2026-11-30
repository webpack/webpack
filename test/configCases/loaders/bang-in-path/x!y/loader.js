/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function (source) {
	return `module.exports = ${JSON.stringify(`${this.resourceQuery} ${source.trim()}`)};`;
};

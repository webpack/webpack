/** @type {import("../../../../").LoaderDefinition} */
module.exports = function(source) {
	return source.replace("}", ', "attribute": true }');
};

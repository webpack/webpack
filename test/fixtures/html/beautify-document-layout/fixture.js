"use strict";

const {
	SourceProcessor,
	parser: { Field, NodeType, namespaceOf }
} = require("webpack").html.syntax;

/**
 * @param {string} source HTML source
 * @returns {string[]} element boundaries, decoded attributes and exact text
 */
const contents = (source) => {
	/** @type {string[]} */
	const entries = [];
	new SourceProcessor()
		.use({
			[NodeType.Element]: {
				enter: (path) => {
					entries.push(`<${namespaceOf(path.node)}:${path.name()}>`);
					for (let i = 0; i < path.fieldCount(Field.attributes); i++) {
						const attribute = path.field(i, Field.attributes);
						entries.push(`${path.name(attribute)}=${JSON.stringify(path.value(attribute))}`);
					}
				},
				exit: (path) => entries.push(`</${path.name()}>`)
			},
			[NodeType.Text]: (path) => {
				entries.push(JSON.stringify(path.value()));
			},
			[NodeType.Comment]: (path) => {
				entries.push(`<!--${path.value()}-->`);
			}
		})
		.process(source);
	return entries;
};

/** @type {import("../../../helpers/fixture").Check} */
const preservesDom = (result, { source }) => {
	if (result === undefined || Array.isArray(result) || result.code === undefined) {
		throw new Error("Expected printed HTML");
	}
	return {
		domPreserved: JSON.stringify(contents(source)) === JSON.stringify(contents(result.code))
	};
};

module.exports = { preservesDom };

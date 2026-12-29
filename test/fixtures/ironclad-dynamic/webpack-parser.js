// Webpack's own JavaScript parser and minifier, as they are.
const syntax = require("../../../lib/javascript/syntax");

const { NodeType } = syntax.parser;

exports.walksATree = () => {
	const names = [];
	new syntax.SourceProcessor()
		.use({
			[NodeType.Identifier]: (path) => {
				names.push([path.name(), path.start()]);
			}
		})
		.process(syntaxOfMinify, { sourceType: "script" });
	return names;
};

const syntaxOfMinify = `
	const sum = (first, ...rest) => rest.reduce((a, b) => a + b, first);
	class Counter { #count = 0; add() { return ++this.#count; } }
	const text = \`a\${sum(1, 2, 3)}b\`, pattern = /[a-z]+/gu;
	if (process.env.NODE_ENV === "production" && !false) { console.log(text, pattern); } else { throw new Error("never"); }
`;

exports.minifies = () =>
	new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin)
		.process(syntaxOfMinify, { mode: "minify", sourceType: "module" }).code;

exports.reportsAnError = () => {
	new syntax.SourceProcessor()
		.use({})
		.process("let x = ;", { sourceType: "script" });
};

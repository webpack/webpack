"use strict";

const { NormalModule } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /value\.js$/,
				use: ["./loader"],
				threads: true
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("VirtualScheme", (compilation) => {
					NormalModule.getCompilationHooks(compilation)
						.readResource.for("virtual")
						.tap("VirtualScheme", () => "module.exports = 'virtual';");
				});
			}
		}
	]
};

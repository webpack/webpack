"use strict";

const fs = require("fs");
const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	entry: ["./generated.txt", "./other.txt", "./index.js"],
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Test", (factory) => {
				factory.hooks.afterResolve.tap("Test", ({ createData }) => {
					const resource = createData.resource;
					if (
						resource &&
						path.basename(resource) === "value.json" &&
						fs.readFileSync(resource, "utf8").includes("use alternate")
					) {
						const alternate = path.join(path.dirname(resource), "alternate.js");
						createData.resource = alternate;
						createData.userRequest = alternate;
						createData.request = alternate;
						createData.type = "javascript/auto";
						createData.parser = factory.getParser("javascript/auto");
						createData.generator = factory.getGenerator("javascript/auto");
					}
				});
			});
		}
	]
};

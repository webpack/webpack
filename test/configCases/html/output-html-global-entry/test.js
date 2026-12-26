const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);
const vm = require("vm");

/**
 * @param {string} file a file in the output directory
 * @returns {string} its content
 */
const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");
/**
 * `RegExp.exec` keeps this Node 10 safe.
 * @param {string} html a page
 * @returns {string[]} the `src` of each script it loads
 */
const scriptSrcs = (html) => {
	const re = /src="([^"]+)"/g;
	const srcs = [];
	let match;
	while ((match = re.exec(html)) !== null) srcs.push(match[1]);
	return srcs;
};

it("builds the page with a global entry, its script running the startup code first", () => {
	const srcs = scriptSrcs(quoteAttributes(read("main.html")));
	expect(srcs).toHaveLength(1);

	const sandbox = {};
	sandbox.self = sandbox;
	vm.createContext(sandbox);
	vm.runInContext(read(srcs[0]), sandbox);
	expect(sandbox.order).toEqual(["STARTUP", "APP"]);
});

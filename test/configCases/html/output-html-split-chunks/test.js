const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);
const vm = require("vm");

const read = (file) => fs.readFileSync(path.resolve(__dirname, file), "utf-8");
// Match the `src` attribute rather than the whole tag: the page only puts `src` on
// `<script>`, and an attribute regexp avoids CodeQL's bad-HTML-tag-filter rule.
// `RegExp.exec` keeps this Node 10 safe.
const scriptSrcs = (html) => {
	const re = /src="([^"]+)"/g;
	const srcs = [];
	let match;
	while ((match = re.exec(html)) !== null) srcs.push(match[1]);
	return srcs;
};

it("injects the runtime and vendor chunks before the entry chunk", () => {
	const srcs = scriptSrcs(quoteAttributes(read("app.html")));
	// runtime, vendor, app
	expect(srcs).toHaveLength(3);
	expect(srcs[0]).toMatch(/runtime/);
	expect(srcs[1]).toMatch(/vendor/);
});

it("executes with the split chunks loaded in order", () => {
	const contents = scriptSrcs(quoteAttributes(read("app.html"))).map(read);
	const sandbox = {};
	sandbox.self = sandbox;
	vm.createContext(sandbox);
	for (const content of contents) vm.runInContext(content, sandbox);
	expect(sandbox.order).toEqual(["APP:LIB_VALUE"]);
});

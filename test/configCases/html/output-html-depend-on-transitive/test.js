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

it("injects the whole transitive dependOn chain in load order", () => {
	const srcs = scriptSrcs(quoteAttributes(read("app.html")));
	// base, mid1, mid2, app
	expect(srcs).toHaveLength(4);
});

it("loads the diamond's shared base exactly once", () => {
	const contents = scriptSrcs(quoteAttributes(read("app.html"))).map(read);
	const baseFiles = contents.filter((c) => c.includes('"BASE"'));
	expect(baseFiles).toHaveLength(1);
});

it("executes the diamond in topological order", () => {
	const contents = scriptSrcs(quoteAttributes(read("app.html"))).map(read);
	const sandbox = {};
	sandbox.self = sandbox;
	vm.createContext(sandbox);
	for (const content of contents) vm.runInContext(content, sandbox);
	expect(sandbox.order).toEqual(["BASE", "MID1:B", "MID2:B", "APP:M1M2"]);
});

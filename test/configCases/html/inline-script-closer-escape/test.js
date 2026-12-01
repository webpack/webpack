const fs = require("fs");
const path = require("path");
const vm = require("vm");

it("should inline a chunk whose code reads `</script` and `</noscript` as operators", () => {
	const html = fs
		.readFileSync(path.resolve(__dirname, "page.html"))
		.toString("utf-8");
	expect(html).not.toMatch(/<script[^>]*\bsrc=/);
	const scripts = html.match(/<script>[\s\S]*?<\/script>/g) || [];
	expect(scripts).toHaveLength(1);
	const body = scripts[0].slice("<script>".length, -"</script>".length);
	// nothing in the body ends the tag, or the `<noscript>`, early
	expect(body).not.toMatch(/<\/(?:script|noscript)/i);
	const sandbox = {};
	sandbox.window = sandbox;
	sandbox.self = sandbox;
	vm.runInNewContext(body, sandbox);
	expect(sandbox.__closers).toEqual({
		lessThan: true,
		shift: 2,
		noscript: true,
		upper: true,
		string: "</script></noscript>",
		template: "</script>script",
		regExp: true,
		regExpClass: "</script"
	});
});

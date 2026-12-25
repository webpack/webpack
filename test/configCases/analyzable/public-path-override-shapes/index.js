import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");

it("should put nothing in front of the name when the slot is set to the empty string", () => {
	expect(read("empty.mjs")).toContain('import("./empty-lazy_js.mjs")');
});

it("should spell a path placeholder in the assigned value as the program assigns it", () => {
	// Nothing resolves a string the program assigns, so a baked specifier that
	// resolved it would name a file the runtime form never asked for.
	expect(read("templated.mjs")).toContain(
		`import("https://cdn.example.com/${"[fullhash]"}/templated-lazy_js.mjs")`
	);
});

it("should spell a settled value in a url read against the bundle", () => {
	// The shortcut that answers with `output.publicPath` would name the configured
	// host, which nothing reads once the assignment has run.
	expect(read("urldep.mjs")).toContain(
		`"https://cdn.example.com/settled/shape${".txt"}", import.meta.url)`
	);
});

it("should keep the runtime form where the assigned value names no scheme", () => {
	// A scheme carries no underscore, so `a_b://` is a relative reference: a url
	// reads it against the bundle, while `.p` as an href reads it against the
	// document, and no one literal spells both.
	expect(read("badscheme.mjs")).toContain(
		'__webpack_require__.p + "shape.txt"'
	);
});

it("should spell the string a top-level const the assignment reads binds", () => {
	expect(read("constbind.mjs")).toContain(
		'import("https://const.example.com/constbind-lazy_js.mjs")'
	);
});

it("should spell a const the module joined from literals alone", () => {
	expect(read("constjoined.mjs")).toContain(
		'import("https://joined.example.com/constjoined-lazy_js.mjs")'
	);
});

it("should keep the runtime form where a let binds the assigned value", () => {
	// A `let` can be written again anywhere, including by code this hook never
	// sees, so the value it holds when the assignment runs is not settled.
	expect(read("letbind.mjs")).toContain('__webpack_require__.p + "shape.txt"');
});

it("should keep the runtime form where the const is declared after the assignment", () => {
	expect(read("constlate.mjs")).toContain(
		'__webpack_require__.p + "shape.txt"'
	);
});

it("should keep a url the asset rule's own public path built", () => {
	// The program replaces `output.publicPath`, which this url was never built
	// from: the rule named its own host, and nothing the program assigns is it.
	expect(read("rulepath.mjs")).toContain(
		`"https://rule.example.com/ruled${".txt"}", import.meta.url)`
	);
});

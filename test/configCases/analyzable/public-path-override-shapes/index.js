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

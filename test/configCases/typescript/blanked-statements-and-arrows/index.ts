import fs from "fs";

// a local function, so a minimizer can't fold the needle into one literal
const join = (separator, ...parts) => parts.join(separator);

const log: string[] = [];

// each skipped declaration is followed by a line that would otherwise call
// or index the value before it, once the types are blanked
let first = "first"
interface Shape {
	size: number;
}
(function () {
	log.push("call");
})()

let second = "second"
type Alias = number
[1, 2].forEach((n: number) => log.push(String(n)))

let third = "third" as string
(function () {
	log.push("after as");
})()

// a line break between `)` and the return type
const next = (value: number)
	: number => value + 1;

if (first) type InBranch = 1;

it("runs the code the types were skipped from", () => {
	expect([first, second, third]).toEqual(["first", "second", "third"]);
	expect(log).toEqual(["call", "1", "2", "after as"]);
	expect(next(1)).toBe(2);
});

it("blanks the types in the emitted code, keeping every line", () => {
	const code = fs.readFileSync(__filename, "utf8");
	// built from parts, as this test's own text is in the bundle too
	expect(code).not.toContain(join(" ", "interface", "Shape"));
	expect(code).not.toContain(join(" ", "type", "Alias"));
	expect(code).not.toContain(join(" ", '"third"', "as", "string"));
	// a minimizer joins the lines; a Windows checkout ends them with CRLF
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(code).toMatch(new RegExp(join("\\r?\\n", 'let first = "first"', ";")));
	}
});

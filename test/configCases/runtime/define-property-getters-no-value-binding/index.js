import { make, counter } from "./dep";

const fs = __non_webpack_require__("fs");

it("should read the mutable bindings back", () => {
	expect(make() + counter).toBe(2);
});

it("should drop the array branch of __webpack_require__.d", () => {
	// a minimizer renames the runtime and joins its lines, so there match the
	// start of the body, and the snapshot holds the unminified one
	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		const source = fs.readFileSync(__filename, "utf-8");
		expect(source).toMatch(/[\w$]\.d\s*=\s*\(/);
		expect(source).not.toMatch(
			/[\w$]\.d\s*=\s*\([\w$]+,\s*[\w$]+\)\s*=>\s*\{\s*if\s*\(\s*Array\.isArray\(/
		);
	} else {
		expect(runtimeBody()).toMatchSnapshot();
	}
});

// The whole `__webpack_require__.d` body, so which branches it carries is
// reviewed as one diff rather than pinned by a substring.
function runtimeBody() {
	const lines = fs
		.readFileSync(__filename, "utf-8")
		.split("\n")
		.map(line => line.replace(/^\/\*+\/\s?/, "").trimEnd());
	const start = lines.findIndex(line =>
		line.trim().startsWith("__webpack_require__.d = ")
	);
	const end = lines.findIndex(
		(line, i) => i > start && line.trim() === "};"
	);
	return lines.slice(start, end + 1);
}

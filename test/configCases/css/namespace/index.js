import "./style.css";
import * as scoped from "./style.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should compile with warning", done => {
	const style = getComputedStyle(document.body);
	expect(style.getPropertyValue("background")).toBe("red");
	done();
});

it("should scope a module that also declares a namespace", () => {
	expect(scoped.local).toBe("_local");
});

it("should emit the namespace URIs unchanged", () => {
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(
			fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8")
		).toMatchSnapshot();
	}
});

it("should not emit an asset for a namespace URI", () => {
	// A namespace URI is an opaque identifier, not a request for a file.
	expect(fs.readdirSync(__dirname).filter(f => f.endsWith(".svg"))).toEqual([]);
});

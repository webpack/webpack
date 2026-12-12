import fs from "fs";
import path from "path";
import "./style.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should report a module-not-found error rather than stall code generation", () => {
	const name = fs.readdirSync(__dirname).find((f) => f.endsWith(".css"));
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(fs.readFileSync(path.join(__dirname, name), "utf-8")).toMatchSnapshot();
	}
});

import * as layout from "./layout.module.css";
import * as style from "./style.module.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should write the current imported @value into the local @value naming it", () => {
	const md = WATCH_STEP === "0" ? "768px" : "600px";
	expect(layout.mdUp).toBe(`(min-width: ${md})`);
	expect(style.mdUp).toBe(`(min-width: ${md})`);
	expect(style.half).toBe(`calc(${md} / 2)`);
	const css = fs.readFileSync(path.join(__dirname, "main.css"), "utf-8");
	expect(css).toMatch(new RegExp(`@media \\(min-width:\\s*${md}\\)`));
	// a minimized build computes the `calc()`
	expect(css).toMatch(
		new RegExp(`width:\\s*(?:calc\\(${md} / 2\\)|${parseInt(md, 10) / 2}px)[;}]`)
	);
});

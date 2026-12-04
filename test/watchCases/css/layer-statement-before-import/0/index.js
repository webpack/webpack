import "./main.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const readCss = () =>
	fs
		.readFileSync(path.join(__dirname, "bundle.css"), "utf-8")
		.replace(/\/\*[^]*?\*\//g, "")
		.trim();

it("should write a stylesheet's layer statements ahead of the styles its imports bring after every change", () => {
	const css = readCss();
	if (WATCH_STEP === "0") {
		expect(css).toMatch(/^@layer a,\s*c;\s*@layer c\s*\{[^}]*blue/);
	} else if (WATCH_STEP === "1") {
		expect(css).toMatch(
			/^@layer a,\s*c;\s*@layer c\s*\{[^}]*blue[^}]*\}\s*\}\s*@layer a\s*\{\s*\.in-a\s*\{/
		);
	} else if (WATCH_STEP === "2") {
		expect(css).toMatch(
			/^@layer a,\s*c;\s*@layer c\s*\{[^}]*green[^}]*\}\s*\}\s*@layer a\s*\{\s*\.in-a\s*\{/
		);
	} else {
		expect(css).not.toContain("@layer a,");
		expect(css).toMatch(
			/^@layer c\s*\{[^}]*green[^}]*\}\s*\}\s*@layer b;\s*@layer b\s*\{\s*\.in-b\s*\{/
		);
	}
});

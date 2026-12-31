import "./style.css";
import value from "./value";

const fs = require("fs");
const path = require("path");

it("should extract the current css while a plugin watches the build queue", () => {
	expect(value).toBe(WATCH_STEP === "2" ? "value2" : "value0");
	const css = fs.readFileSync(path.join(__dirname, "main.css"), "utf8");
	expect(css).toContain(WATCH_STEP === "0" ? "color: red" : "color: blue");
});

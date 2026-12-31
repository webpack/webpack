import lost from "./lost";
import emitted from "./emitted.css";
import text from "./text.css";
import * as exported from "./exported.css";
import "./linked.css";

it("should report only what ends up in JavaScript, which alone gets a map from eval", () => {
	const files = require("fs").readdirSync(__dirname);

	expect(lost).toEqual([1]);
	expect(text).toContain("order: 1");
	expect(exported.order).toBe("1");
	expect(require("./required.css")).toEqual({});
	expect(emitted).toMatch(/emitted\.css$/);
	expect(files.filter((file) => file.endsWith(".map"))).toEqual([]);
});

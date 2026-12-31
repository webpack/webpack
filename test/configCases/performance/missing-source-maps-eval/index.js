import lost from "./lost";
import emitted from "./emitted.css";
import "./linked.css";

it("should report only JavaScript, which alone gets a map from eval", () => {
	const files = require("fs").readdirSync(__dirname);

	expect(lost).toEqual([1]);
	expect(emitted).toMatch(/emitted\.css$/);
	expect(files.filter((file) => file.endsWith(".map"))).toEqual([]);
});

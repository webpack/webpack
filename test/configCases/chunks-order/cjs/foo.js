import fs from "fs";
import "./style.css";
import "./dependency.js";

it("The dependOn chunk must be loaded before the common chunk.", () => {
	const source = fs.readFileSync(__filename, "utf-8");

	expect(source).toMatch(
		/\.X\(0,\s*\[(["'`])shared\1,\s*\1nested-shared\1,\s*\1commons-dependency_js\1\]/
	);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatchSnapshot();
	}
});
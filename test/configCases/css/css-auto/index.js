import "./global.less";
import * as style1 from "./style1.module.less";
import * as style2 from "./style2.modules.less";
import * as style3 from "./style3.module.less!=!./loader.js!./style3.module.js";
import * as style4 from "./style4.module.less!=!./loader.js!./style4.js";
import * as style5 from "./style5.module.css!=!./loader.js!./style4.js";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should correctly compile css/auto", () => {
	const style = getComputedStyle(document.body);
	expect(style.getPropertyValue("color")).toBe("green");
	// The minimizer spells a color its shortest way.
	expect(style.getPropertyValue("background")).toBe(
		MINIMIZE ? "red" : "#f00"
	);
	expect(style1.class).toBe("style1_module_less-class");
	expect(style2.class).toBe("style2_modules_less-class");
	expect(style3.class).toBe("style3_module_less-class");
	expect(style4.class).toBe("style4_module_less-class");
	expect(style5.class).toBe("style5_module_css-class");
});

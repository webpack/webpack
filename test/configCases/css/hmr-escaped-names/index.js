import * as styles from "./style.module.css";
import "./style.css?\u2028";

// a name ESM output reserves, spelled so this source does not hold it
const reserved = ["c@", "webpackFullHash@@"].join("@");

it("should keep export names a line separator or a reserved name spells", () => {
	expect(styles["a\u2028b"]).toBe("style_module_css-a\u2028b");
	expect(styles[reserved]).toBe(`style_module_css-${reserved}`);
});

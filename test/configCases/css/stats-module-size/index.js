import "./style.css";
import { scoped } from "./style.module.css";

it("should report the CSS source size as the module size", () => {
	expect(scoped).toBeDefined();
	const cssModules = __STATS__.modules.filter(
		(module) => module.sizes && typeof module.sizes.css === "number"
	);
	expect(cssModules.length).toBe(2);
	for (const module of cssModules) {
		expect(module.size).toBe(module.sizes.css);
	}
});

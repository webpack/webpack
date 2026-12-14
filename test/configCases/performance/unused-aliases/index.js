import used from "@alias/used?theme=dark";
import exact from "exact#section";
import internal from "#internal?theme=dark#section";
import literal from "literal#section";
import source from "raw-loader?esModule=true!./real.js#section";

it("should report the alias nothing matched", () => {
	expect(used).toBe("used");
	expect(exact).toBe("used");
	expect(internal).toBe("used");
	expect(literal).toBe("used");
	expect(source).toContain('export default "used"');
});

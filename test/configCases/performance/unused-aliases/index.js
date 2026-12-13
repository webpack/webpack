import used from "@alias/used?theme=dark";
import source from "raw-loader?esModule=true!./real.js";

it("should report the alias nothing matched", () => {
	expect(used).toBe("used");
	expect(source).toContain('export default "used"');
});

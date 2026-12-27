import item from "dll/item";
import manifest from "./manifest.json";

it("should use the module id the manifest gives", () => {
	expect(item).toBe(manifest.content["./item.js"].id);
});

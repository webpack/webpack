import { imported, unlisted } from "pkg";
import { reexported } from "pkg/reexport";
import { evaluated } from "pkg/evaluated";

const fs = __non_webpack_require__("fs");
const generated = /** @type {string} */ (fs.readFileSync(__filename, "utf-8"));

it("should inline the exports imported through the barrel", () => {
	expect(imported).toBe("a");
	expect(reexported).toBe("b");
	expect(unlisted).toBe("c");
	expect(generated).toContain('/* inlined export .imported */"a"');
	expect(generated).toContain('/* inlined export .unlisted */"c"');
});

it("should evaluate only the modules listed in sideEffects", () => {
	expect(evaluated).toEqual(["imported", "reexported", "reexport"]);
});

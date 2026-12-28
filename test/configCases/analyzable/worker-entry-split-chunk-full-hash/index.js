import fs from "fs";
import { value } from "./shared";

it("should install the full hash for a worker entry's chunk the runtime loads", () => {
	expect(value).toBe("shared");

	const bundle = fs.readFileSync(__filename, "utf8");
	expect(bundle).toContain(`${"__webpack_require__"}.h = `);
	expect(__STATS__.assets.map((asset) => asset.name)).toContain(
		`${__STATS__.hash}.shared.js`
	);
});

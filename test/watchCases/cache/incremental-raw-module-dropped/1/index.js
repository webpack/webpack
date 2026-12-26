import { a } from "./lib";
import fs from "fs";

it("should keep the ignored module once one importer is dropped", () => {
	expect(a).toBe("a");
	expect(fs).toEqual({});
	expect(
		STATS_JSON.modules.some((module) => /other\.js$/.test(module.name))
	).toBe(false);
});

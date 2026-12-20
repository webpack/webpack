import { url } from "resolve";

it("should keep a '!' in an evaluated __dirname as part of a path module.hot accepts", () => {
	expect(require("hot").dep).toBe("dep");
});

it("should keep a '!' in an evaluated import.meta.dirname as part of a path import.meta.resolve resolves", () => {
	expect(url).toMatch(/\/asset\.txt$/);
});

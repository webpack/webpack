import { Error, Promise, Set } from "./names";

it("should load a chunk when the entry imports names the runtime reads", () => {
	expect(new Error().message).toBe(undefined);
	expect(Promise.all).toBe(undefined);
	expect(new Set().has).toBe(undefined);

	return import("./lazy").then((ns) => {
		expect(ns.default).toBe("leaf lazy");
	});
});

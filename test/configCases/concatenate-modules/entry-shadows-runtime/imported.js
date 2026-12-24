import { Map, Promise } from "./names";

it("should load a chunk and keep the names of imported classes", () => {
	expect(Map.name).toBe("Map");
	expect(Promise.name).toBe("Promise");

	return import("./lazy").then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});

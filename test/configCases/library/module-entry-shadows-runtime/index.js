import * as helperless from "./helperless.mjs";
import * as library from "./library.mjs";

it("should load a chunk from a library that exports what the runtime reads", () => {
	expect(new library.Promise().name()).toBe("own");
	library.increment();
	expect(library.count).toBe(1);

	return library.load().then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});

it("should export bindings directly when the export helpers were dropped", () => {
	expect(new helperless.Promise().name()).toBe("own");
});

import * as concatenated from "./concatenated.mjs";
import * as concatenatedLive from "./concatenatedLive.mjs";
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

it("should load a chunk from a concatenated library", () => {
	expect(new concatenated.Promise().name()).toBe("own");
	expect(concatenated.next(1)).toBe(2);

	return concatenated.load().then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});

it("should keep a reassigned export of a concatenated library live", () => {
	concatenatedLive.increment();
	expect(concatenatedLive.count).toBe(1);
});

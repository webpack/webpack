class Error {}
class Promise {}
const document = "document";
const setTimeout = "setTimeout";

it("should load a chunk when the entry declares what the runtime reads", () => {
	expect(Error.name).toBe("Error");
	expect(Promise.name).toBe("Promise");
	expect([document, setTimeout]).toEqual(["document", "setTimeout"]);

	return import("./lazy").then((ns) => {
		expect(ns.lazy).toBe("lazy");
	});
});

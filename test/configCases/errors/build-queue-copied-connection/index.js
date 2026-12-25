import { other } from "./other.js";

it("should fail the import of a module whose build never started", () => {
	expect(other).toBe("other");
	return import("./rejected.js").then(
		() => { throw new Error("imported"); },
		(err) => expect(err.message).toMatch(/Cannot find module/)
	);
});

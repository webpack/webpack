import { value } from "external-dep";

if (Math.random() < 0) {
	new Worker(new URL("./worker.js", import.meta.url), {
		type: "classic"
	});
	new Worker(new URL("./module-worker.js", import.meta.url), {
		type: "module"
	});
}

it("should still load the external in the module entry", () => {
	expect(value).toBe(42);
});

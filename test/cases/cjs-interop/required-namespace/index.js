import { counter, namespace } from "./lib.cjs";
import { skipped, skippedCounter, wrapper } from "./skipped-barrel.js";

it("should read a namespace that CommonJS modules pass on", () => {
	expect(namespace.port).toBe(80);
	expect(namespace.inner.host).toBe("localhost");
	expect(skipped.port).toBe(80);
	expect(wrapper.default.port).toBe(80);
});

it("should not see inherited keys on the namespace", () => {
	expect("port" in namespace).toBe(true);
	expect("toString" in namespace).toBe(false);
	expect("toString" in namespace.inner).toBe(false);
	expect("toString" in skipped).toBe(false);
});

// only writes and reads use this namespace, so production can concatenate it
it("should not allow writing to the namespace", () => {
	expect(() => {
		counter.count = 2;
	}).toThrow();
	expect(() => {
		skippedCounter.count = 2;
	}).toThrow();
	expect(counter.count).toBe(1);
});

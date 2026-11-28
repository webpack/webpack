import { upper } from "./module";

const start = () => [
	new Worker(new URL("./worker.js", import.meta.url), { type: "classic" }),
	// a module worker loads split chunks itself, so it isn't reported
	new Worker(new URL("./module-worker.js", import.meta.url))
];
if (Math.random() < 0) start();

it("should report a classic worker whose code was split into a module chunk", () => {
	expect(upper("ok")).toBe("OK");
});
